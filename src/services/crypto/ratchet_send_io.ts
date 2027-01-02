//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import {
  account_sender_identity,
  type SenderIdentity,
} from "./address_sender_identity";
import { array_to_base64 } from "./base64";
import { type DoubleRatchet } from "./double_ratchet";
import { is_damaged_server_copy } from "./ratchet_damaged_copy";
import { get_vault_from_memory } from "./memory_key_store";
import {
  derive_conversation_id,
  get_sync_encryption_key,
  wait_for_sync_encryption_key,
} from "./ratchet_conversation";
import {
  long_term_lane_allowed,
  note_lane_key_present,
} from "./ratchet_lane_key_loss";
import { fetch_recipient_lane_key } from "./ratchet_lane_key_store";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import {
  seal_recovery_lane,
  RecoveryLaneSenderKeyMissingError,
  type LanePlaintext,
  type RecoveryLaneData,
  type RecoveryLaneRecipientKeys,
  type RecoveryLaneTranscript,
} from "./ratchet_recovery_lane";
import { seal_keyed_recovery_lane } from "./ratchet_recovery_lane_keyed";
import {
  archive_session_left_by_merge,
  mark_server_copy,
} from "./ratchet_merge_archive";
import { session_owner_of } from "./ratchet_session_owner";
import { merge_ratchet_states } from "./ratchet_state_merge";
import { load_ratchet_state } from "./ratchet_state_store";
import { run_serialized_for_conversation } from "./ratchet_conversation_queue";
import {
  confirm_server_state_for_send,
  confirm_without_sync_key,
  read_send_evidence_floor,
  RatchetStateMissingError,
  RatchetStateUnconfirmedError,
  RatchetStateUnusableCopyError,
  type RatchetSyncKey,
  type ServerStateRead,
} from "./ratchet_sync";

export interface DamagedServerCopy {
  damaged_version: number | null;
}

type SendStateRead = ServerStateRead | DamagedServerCopy | null;

const PREFLIGHT_TTL_MS = 30_000;
const preflight_reads = new Map<
  string,
  { read: SendStateRead; local: string; expires: number }
>();

async function confirm_or_find_damage(
  conversation_id: string,
  sync_key: RatchetSyncKey,
  ratchet: DoubleRatchet,
): Promise<SendStateRead> {
  try {
    return await confirm_server_state_for_send(
      conversation_id,
      sync_key,
      ratchet,
    );
  } catch (error) {
    if (error instanceof RatchetStateMissingError) {
      return { damaged_version: null };
    }

    if (
      error instanceof RatchetStateUnusableCopyError &&
      (await is_damaged_server_copy(error.copy, sync_key.user_id))
    ) {
      return { damaged_version: error.copy.version };
    }

    throw error;
  }
}

async function stored_ratchet_or_null(
  conversation_id: string,
): Promise<DoubleRatchet | null> {
  try {
    return await load_ratchet_state(conversation_id);
  } catch {
    return null;
  }
}

async function local_fingerprint(ratchet: DoubleRatchet): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify((await ratchet.serialize()).state)),
  );

  return array_to_base64(new Uint8Array(digest));
}

async function needs_sync_key(
  conversation_id: string,
  holds_state: boolean,
): Promise<boolean> {
  return (
    (holds_state || Boolean(await stored_ratchet_or_null(conversation_id))) &&
    (await read_send_evidence_floor(conversation_id)) > 0
  );
}

async function sync_key_or_null(): Promise<RatchetSyncKey | null> {
  try {
    return await get_sync_encryption_key();
  } catch {
    return null;
  }
}

async function sync_key_for_send(
  conversation_id: string,
  loaded: RatchetSyncKey | null,
  holds_state = false,
): Promise<RatchetSyncKey | null> {
  if (loaded) return loaded;
  if (!(await needs_sync_key(conversation_id, holds_state))) return null;

  const waited = await wait_for_sync_encryption_key().catch(() => null);

  if (!waited) throw new RatchetStateUnconfirmedError();

  return waited;
}

export async function wait_for_send_sync_key(
  conversation_id: string,
): Promise<void> {
  await sync_key_for_send(conversation_id, await sync_key_or_null());
}

export async function preflight_server_state(
  sender_email: string,
  recipients: string[],
): Promise<void> {
  let sync_key = await sync_key_or_null();
  const now = Date.now();

  for (const [id, entry] of preflight_reads) {
    if (entry.expires <= now) preflight_reads.delete(id);
  }

  for (const recipient of new Set(recipients.map((r) => r.toLowerCase()))) {
    const conversation_id = await derive_conversation_id(
      sender_email,
      recipient,
    );

    const key = await sync_key_for_send(conversation_id, sync_key);

    if (!key) continue;

    sync_key = key;

    await run_serialized_for_conversation(conversation_id, async () => {
      const local = await stored_ratchet_or_null(conversation_id);

      if (!local) return;

      const read = await confirm_or_find_damage(conversation_id, key, local);

      preflight_reads.set(conversation_id, {
        read,
        local: await local_fingerprint(local),
        expires: Date.now() + PREFLIGHT_TTL_MS,
      });
    });
  }
}

async function server_state_for_send(
  conversation_id: string,
  ratchet: DoubleRatchet,
): Promise<SendStateRead> {
  const preflight = preflight_reads.get(conversation_id);

  preflight_reads.delete(conversation_id);

  if (
    preflight &&
    preflight.expires > Date.now() &&
    preflight.local === (await local_fingerprint(ratchet))
  ) {
    return preflight.read;
  }

  const sync_key = await sync_key_for_send(
    conversation_id,
    await sync_key_or_null(),
    true,
  );

  if (!sync_key) return confirm_without_sync_key(conversation_id);

  return confirm_or_find_damage(conversation_id, sync_key, ratchet);
}

export async function adopt_server_state_before_send(
  conversation_id: string,
  ratchet: DoubleRatchet,
): Promise<DamagedServerCopy | null> {
  let found_server_copy = false;

  try {
    const server = await server_state_for_send(conversation_id, ratchet);

    if (!server) return null;
    if ("damaged_version" in server) return server;

    found_server_copy = true;

    const local = await ratchet.serialize();

    const server_copy = await mark_server_copy(local, server.state);
    const archived = await archive_session_left_by_merge(
      local,
      server_copy,
      server.versioned,
      session_owner_of(ratchet),
    );

    ratchet.adopt_state(
      merge_ratchet_states(local, server_copy, server.versioned, archived),
    );
  } catch (error) {
    if (error instanceof RatchetLookupUnavailableError) throw error;
    if (found_server_copy) throw new RatchetStateUnconfirmedError();
  }

  return null;
}

async function healed_sender_identity(
  sender_identity: SenderIdentity,
): Promise<SenderIdentity | null> {
  try {
    const { ensure_ratchet_keys } = await import("./ensure_ratchet_keys");

    if (!(await ensure_ratchet_keys())) return null;
  } catch {
    return null;
  }

  const vault = get_vault_from_memory();
  const reloaded = vault ? account_sender_identity(vault) : null;

  if (
    !reloaded ||
    reloaded.identity_public !== sender_identity.identity_public ||
    reloaded.identity_jwk === sender_identity.identity_jwk
  ) {
    return null;
  }

  return reloaded;
}

export async function seal_lane_with_heal(
  message_key: LanePlaintext,
  conversation_id: string,
  sender_identity: SenderIdentity,
  recipient_email: string,
  recipient: RecoveryLaneRecipientKeys,
  transcript: RecoveryLaneTranscript,
): Promise<RecoveryLaneData | undefined> {
  const lane_key = await fetch_recipient_lane_key(
    recipient.identity_public,
    recipient_email,
  );

  if (lane_key) {
    await note_lane_key_present(recipient_email);
  } else if (!(await long_term_lane_allowed(recipient_email))) {
    return undefined;
  }

  const seal = (identity_jwk: string): Promise<RecoveryLaneData> =>
    lane_key
      ? seal_keyed_recovery_lane(
          message_key,
          conversation_id,
          sender_identity.identity_public,
          identity_jwk,
          lane_key,
          transcript,
        )
      : seal_recovery_lane(
          message_key,
          conversation_id,
          sender_identity.identity_public,
          recipient,
          identity_jwk,
          transcript,
        );

  try {
    return await seal(sender_identity.identity_jwk);
  } catch (error) {
    if (!(error instanceof RecoveryLaneSenderKeyMissingError)) throw error;
  }

  const healed = await healed_sender_identity(sender_identity);

  if (!healed) return undefined;

  try {
    return await seal(healed.identity_jwk);
  } catch (error) {
    if (error instanceof RecoveryLaneSenderKeyMissingError) return undefined;

    throw error;
  }
}
