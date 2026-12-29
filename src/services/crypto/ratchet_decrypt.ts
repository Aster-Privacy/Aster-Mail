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
import type { RatchetEnvelope, RatchetRecipientData } from "./ratchet_types";

import {
  account_key_set,
  address_receiver_key_sets,
} from "./address_identity_entry";
import { is_own_address_identity_key } from "./address_sender_identity";
import { base64_to_array, canonical_base64_to_array } from "./base64";
import {
  DoubleRatchet,
  InvalidRatchetStateError,
  is_skip_limit_error,
  SkipLimitError,
  type EncryptedMessage,
  type RatchetKeyPair,
  type SerializedState,
} from "./double_ratchet";
import { type EncryptedVault } from "./key_manager";
import { type RatchetKeySet } from "./key_manager_core";
import {
  fetch_from_escrow,
  fetch_verified_from_escrow,
} from "./message_escrow";
import {
  derive_conversation_id,
  get_sync_encryption_key,
  run_serialized_for_conversation,
} from "./ratchet_conversation";
import {
  is_current_identity,
  is_current_key_set,
  key_set_fingerprint,
} from "./ratchet_current_keys";
import {
  jwk_to_ratchet_keypair,
  resolve_pq_identity_secret,
} from "./ratchet_keys";
import {
  get_cached_ratchet_sender_key,
  mark_cached_downgraded,
  read_cached_opening,
  set_cached_ratchet_plaintext,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import { is_uncompressed_p256_point } from "./bundle_decode";
import { plaintext_cache_reader } from "./ratchet_cache_reader";
import {
  first_contact_standing,
  is_first_contact_unconfirmed,
  is_identity_confirmed_by_user,
  lookup_owner_key_pin,
  note_first_contact_identity,
  read_peer_downgrade_floor,
} from "./ratchet_identity_pin";
import { is_owner_pin_satisfied } from "./owner_pin_gate";
import { is_replaced_key } from "./retired_identity_keys";
import { delivered, track_delivery } from "./ratchet_repeated_delivery";
import { bind_delivery, bind_position } from "./delivery_log";
import { open_as_one_item } from "./session_opening_record";
import {
  session_opening,
  unproven_opening,
  without_proof,
  type RatchetSessionPlaintext,
  type RecoveredLanePlaintext,
} from "./ratchet_session_plaintext";
import {
  record_bound_opening,
  settle_answered_floor,
} from "./weak_bootstrap_floor";
import {
  clear_unauthenticated_plaintext,
  clear_unconfirmed_sender_plaintext,
  is_unauthenticated_plaintext,
  mark_unauthenticated_plaintext,
  is_unconfirmed_sender_plaintext,
  mark_downgraded_plaintext,
  mark_unconfirmed_sender_plaintext,
  record_message_sender_identity,
  record_peer_identity_event,
  note_unbound_opening,
  type SenderIdentityStatus,
} from "./ratchet_verification_status";
import { claim_rotation_notice } from "./rotation_notice";
import { claim_bootstrap, type BootstrapClaim } from "./bootstrap_replay";
import {
  claim_lane_nonce,
  lookup_lane_sender_pin,
} from "./ratchet_lane_sender_pin";
import { escrow_and_strip_lanes } from "./ratchet_lane_strip";
import { note_escrow_sender, settle_escrow_marks } from "./escrow_marks";
import { held_escrow, opening_undecided } from "./undecided_openings";
import {
  save_checked_sender,
  sender_check_answered,
} from "./settled_sender_check";
import { escrow_settled, settles_opening } from "./unsettled_openings";
import { note_opening_claim } from "./opening_claims";
import { recovery_lane_verdict } from "./recovery_lane_trust";
import { lane_commitment, settle_lane_pin } from "./ratchet_lane_commitment";
import {
  open_recovery_lane,
  open_unauthenticated_recovery_lane,
  recovery_lane_sent_at,
  recovery_lane_transcript,
  type RecoveryLaneBinding,
} from "./ratchet_recovery_lane";
import {
  decrypt_with_peer_session,
  peer_conversation_ids,
} from "./ratchet_peer_session_fallback";
import {
  archive_ratchet_state,
  load_archived_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";
import {
  bind_session_owner,
  capture_session_owner,
} from "./ratchet_session_owner";
import { fresh_write_token } from "./ratchet_state_revision";
import {
  open_held_session,
  snapshot_ratchet_state,
} from "./ratchet_held_session";
import { reached_under_session } from "./ratchet_reached_chains";
import {
  alias_recipient_candidates,
  build_dedupe_key,
  has_case_duplicates,
  resolve_recipient_data,
} from "./ratchet_recipient_data";
import { record_received_chain } from "./ratchet_received_chains";
import { attempt_digest } from "./ratchet_skipped_keys";
import { same_point_x } from "./p256_point_form";
import {
  FloorUnsettledError,
  is_below_receive_floor,
  open_and_settle_floor,
  opened_below_receive_floor,
  was_opened_below_floor,
} from "./ratchet_receive_floor";
import {
  archived_session_supersedes,
  merge_skipped_message_keys,
  seen_chains,
  shares_session_sender,
} from "./ratchet_state_merge";
import { load_usable_server_session } from "./ratchet_server_session";
import { sync_ratchet_to_server } from "./ratchet_sync";
import { adopt_refreshed_vault, fetch_refreshed_vault } from "./vault_refresh";
import { recover_ratchet_keys_from_history } from "./vault_key_recovery";
import { is_authenticated_ratchet_enforced } from "./crypto_enforcement_policy";
import {
  check_commitment_by_date,
  is_shown_unverified_without_commitment,
  lacks_commitment,
} from "./ratchet_commitment_date";
import { is_transient_decrypt_error } from "./decrypt_readiness";
import {
  standing_confirms,
  standing_is_retired,
} from "./sender_key_retirement";
import {
  authenticate_sender_identity,
  is_sender_check_unfinished,
  accept_endorsed_sender_rotation,
  check_sender_identity_continuity,
  has_received_sender_identity,
  is_sender_identity_published,
  note_message_sender_identity,
  type SenderIdentityContinuity,
  SenderIdentityUnverifiedError,
  AccountBindingRefusedError,
} from "./sender_identity_authentication";
import {
  compute_signed_prekey_id,
  receive_handshake,
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_LEGACY,
  X3DH_VERSION_ONE_TIME_BOUND,
  type HandshakeBinding,
} from "./x3dh";
import { fingerprint_from_hex } from "./handshake_keys/bundle_signing";
import {
  is_below_remembered_x3dh,
  opened_below_handshake_floor,
  received_session_floor_allows,
} from "./handshake_version_memory";
import { session_contradicts_pin } from "./ratchet_owner_pin_reuse";
import type { ReplyBinding } from "./ratchet_state_types";
import { note_persistent_downgrade } from "./handshake_keys/downgrade_marker";
import {
  is_weak_bootstrap_session,
  note_reopened_sender,
  opened_sender_status,
  reopen_cleared_sender,
  type ReopenedSender,
} from "./first_contact_notice";
import { discard_opening_one_time_prekey } from "./opening_prekey";
import {
  published_owner_fingerprint,
  responder_binding,
} from "./ratchet_receive_io";
import {
  escrow_account_bound,
  opening_key_standing,
  type OpeningStanding,
  account_bound_floor_key,
  is_own_identity_key,
  is_unbound_handshake,
  opening_sets_floor,
  judge_first_opening,
  judge_opening,
  is_own_sender_address,
  marked,
} from "./ratchet_opening_verdict";

import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { ignore_error } from "@/lib/ignore_error";

export class AmbiguousRatchetMessageError extends Error {
  constructor() {
    super("Message opens under more than one key");
    this.name = "AmbiguousRatchetMessageError";
  }
}

function is_terminal_refusal(err: unknown): boolean {
  return (
    err instanceof AccountBindingRefusedError ||
    err instanceof AmbiguousRatchetMessageError
  );
}

interface RatchetDecryptAttempt {
  plaintext: string | null;
  error: unknown;
}

const MAX_SKIP_LIMITED_MESSAGES = 1024;
const skip_limit_hits = new Set<string>();
const skip_limited_messages = new Map<string, string>();

function note_session_decrypt_failure(
  message_key: string,
  error: unknown,
): void {
  if (message_key && is_skip_limit_error(error)) {
    skip_limit_hits.add(message_key);
  }
}

function remember_skip_limited_message(
  skip_key: string,
  conversation_id: string,
): void {
  skip_limited_messages.delete(skip_key);
  skip_limited_messages.set(skip_key, conversation_id);

  while (skip_limited_messages.size > MAX_SKIP_LIMITED_MESSAGES) {
    const oldest = skip_limited_messages.keys().next();

    if (oldest.done) return;

    skip_limited_messages.delete(oldest.value);
  }
}

function forget_skip_limited_conversation(conversation_id: string): void {
  for (const [key, conversation] of skip_limited_messages) {
    if (conversation === conversation_id) {
      skip_limited_messages.delete(key);
    }
  }
}

export function reset_skip_limited_messages(): void {
  skip_limit_hits.clear();
  skip_limited_messages.clear();
}

const MAX_ESCROW_UPGRADE_MISSES = 2048;
const escrow_upgrade_misses = new Set<string>();
const stripped_ratchets = new WeakSet<DoubleRatchet>();
const pq_stripped = new WeakSet<RatchetRecipientData>();

function note_escrow_upgrade_miss(dedupe_key: string): void {
  escrow_upgrade_misses.add(dedupe_key);

  while (escrow_upgrade_misses.size > MAX_ESCROW_UPGRADE_MISSES) {
    const oldest = escrow_upgrade_misses.values().next();

    if (oldest.done) return;

    escrow_upgrade_misses.delete(oldest.value);
  }
}

async function prefer_escrowed_plaintext(
  plaintext: string,
  dedupe_key: string,
  message_id: string | undefined,
  binding: PlaintextBinding,
): Promise<string> {
  if (!is_unauthenticated_plaintext(plaintext, dedupe_key)) return plaintext;
  if (escrow_upgrade_misses.has(dedupe_key)) return plaintext;
  if (await opening_undecided(dedupe_key, binding)) return plaintext;

  let escrowed: string | null;

  try {
    escrowed = await fetch_verified_from_escrow(dedupe_key, binding);
  } catch (error) {
    if (!(error instanceof Error && error.name === "EscrowUnavailableError")) {
      note_escrow_upgrade_miss(dedupe_key);
    }

    return plaintext;
  }

  if (escrowed === null) {
    note_escrow_upgrade_miss(dedupe_key);

    return plaintext;
  }

  clear_unauthenticated_plaintext(escrowed, dedupe_key);

  if (is_unconfirmed_sender_plaintext(escrowed, dedupe_key)) {
    record_message_sender_identity(message_id ?? dedupe_key, "unverified");
  } else {
    note_message_sender_identity(message_id ?? dedupe_key);
  }

  return escrowed;
}

async function sender_continuity(
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  vault: EncryptedVault,
  session_bound: boolean,
): Promise<SenderIdentityContinuity> {
  if (
    session_bound &&
    is_own_session_sender(our_email, sender_email, sender_identity_key, vault)
  ) {
    return "known";
  }

  return check_sender_identity_continuity(
    sender_email,
    sender_identity_key,
  ).catch(() => "unreadable" as const);
}

function is_own_session_sender(
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  vault: EncryptedVault,
): boolean {
  return (
    is_own_sender_address(sender_email, our_email) &&
    (is_own_identity_key(vault, sender_identity_key) ||
      is_own_address_identity_key(vault, [sender_email], sender_identity_key))
  );
}

async function is_first_contact(
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  vault: EncryptedVault,
): Promise<boolean> {
  if (
    is_own_session_sender(our_email, sender_email, sender_identity_key, vault)
  ) {
    return false;
  }

  const continuity = await sender_continuity(
    our_email,
    sender_email,
    sender_identity_key,
    vault,
    true,
  );

  if (continuity === "new") return true;
  if (continuity !== "known") return false;

  const standing = await first_contact_standing(
    sender_email.trim().toLowerCase(),
    sender_identity_key,
  );

  if (standing === "confirmed") return false;
  if (standing !== "absent") return true;

  return !(await has_received_sender_identity(
    sender_email,
    sender_identity_key,
  ).catch(() => false));
}

type OwnerClaimStanding =
  "none" | "matched" | "outdated" | "refused" | "unknown";

async function owner_claim_standing(
  data: RatchetRecipientData | null,
  sender_email: string,
): Promise<OwnerClaimStanding> {
  if (!data?.ephemeral_key) return "none";
  if ((data.x3dh_v ?? 0) < X3DH_VERSION_ACCOUNT_BOUND) return "none";
  if (!data.ifp || !fingerprint_from_hex(data.ifp)) return "refused";

  const peer = sender_email.trim().toLowerCase();

  try {
    const pin = await lookup_owner_key_pin(peer);

    if (pin === "unreadable" || pin?.conflict) return "unknown";
    if (is_replaced_key(pin, data.ifp)) return "outdated";
    if (pin) return pin.fingerprint === data.ifp ? "matched" : "refused";

    const published = await published_owner_fingerprint(peer);

    if (published === null) return "unknown";

    return published === data.ifp ? "matched" : "outdated";
  } catch {
    return "unknown";
  }
}

async function is_account_bound_opening(
  dedupe_key: string,
  binding: PlaintextBinding,
): Promise<boolean> {
  const opening = await read_cached_opening(dedupe_key, binding);

  return opening !== null && !opening.account_unbound;
}

async function settle_cached_plaintext(
  our_email: string,
  account_email: string,
  data: RatchetRecipientData | null,
  cached: string,
  dedupe_key: string,
  message_id: string | undefined,
  sender_email: string,
  vault: EncryptedVault,
  binding: PlaintextBinding,
  sent_at?: number,
): Promise<RatchetDecryptAttempt> {
  const claim = await owner_claim_standing(data, sender_email);
  const uncommitted = is_shown_unverified_without_commitment(data);

  if (
    claim === "refused" ||
    (claim === "outdated" &&
      !(await is_account_bound_opening(dedupe_key, binding)))
  ) {
    record_message_sender_identity(message_id ?? dedupe_key, "unverified");

    return {
      plaintext: null,
      error: new AccountBindingRefusedError(sender_email.trim().toLowerCase()),
    };
  }

  const plaintext = await prefer_escrowed_plaintext(
    cached,
    dedupe_key,
    message_id,
    binding,
  );
  const opening = await read_cached_opening(dedupe_key, binding);
  const standing: OpeningStanding = opening?.downgraded
    ? "downgraded"
    : claim === "outdated"
      ? "unknown"
      : await judge_opening(
          account_email,
          sender_email,
          opening?.account_unbound === true,
          opening?.sent_at,
          opening?.server_sent_at,
        );

  if (standing !== "clean" || uncommitted) {
    if (standing === "downgraded") {
      await mark_cached_downgraded(dedupe_key, binding);
      mark_downgraded_plaintext(plaintext, dedupe_key);
    } else {
      mark_unconfirmed_sender_plaintext(plaintext, dedupe_key);
    }

    record_message_sender_identity(message_id ?? dedupe_key, "unverified");

    return { plaintext, error: null };
  }

  const saved = [plaintext, dedupe_key, message_id, binding] as const;
  let reopened: ReopenedSender | null = null;

  await reopen_cleared_sender(...saved, sender_email);
  if (
    is_unconfirmed_sender_plaintext(plaintext, dedupe_key) &&
    !is_unauthenticated_plaintext(plaintext, dedupe_key) &&
    (await settles_opening(opening, data, ...saved))
  ) {
    const judged_key = await get_cached_ratchet_sender_key(dedupe_key, binding);
    const judge = async (): Promise<SenderIdentityContinuity> =>
      judged_key
        ? sender_continuity(our_email, sender_email, judged_key, vault, true)
        : "changed";
    const weak = await is_weak_bootstrap_session(
      binding.conversation_id,
      opening?.weak_session,
    );
    let continuity = await judge();
    let checked = false;

    if (opening?.sender_unchecked) {
      const sender = [sender_email, judged_key, sent_at] as const;
      checked = await sender_check_answered(...sender, continuity);
      continuity = checked ? await judge() : "unreadable";
    }

    if (judged_key) {
      const identity_key = judged_key;

      reopened = { sender_email, sent_at, continuity, identity_key, weak };
    }

    if (
      continuity === "known" &&
      judged_key &&
      !weak &&
      !(await is_first_contact_unconfirmed(
        sender_email.trim().toLowerCase(),
        judged_key,
      )) &&
      standing_confirms(
        await opening_key_standing(sender_email, judged_key, sent_at),
      )
    ) {
      clear_unconfirmed_sender_plaintext(plaintext, dedupe_key);
      record_message_sender_identity(
        message_id ?? dedupe_key,
        await authenticate_sender_identity(
          sender_email,
          judged_key,
          sent_at,
        ).catch(() => "unverified" as const),
      );
      await set_cached_ratchet_plaintext(
        dedupe_key,
        plaintext,
        false,
        binding,
        false,
        judged_key,
        { sender_confirmed: true },
      );
      escrow_settled(opening, ...saved);
    } else if (checked) {
      await save_checked_sender(opening, judged_key, ...saved);
    }
  }

  if (is_unconfirmed_sender_plaintext(plaintext, dedupe_key)) {
    await note_reopened_sender(message_id ?? dedupe_key, reopened, data);
  }

  return { plaintext, error: null };
}

async function attempt_ratchet_decrypt(
  owner_id: string | null,
  our_email: string,
  account_email: string,
  sender_email: string,
  envelope: RatchetEnvelope,
  vault: EncryptedVault,
  data: RatchetRecipientData | null,
  message_id?: string,
  sent_at?: number,
  owner?: string | null,
): Promise<RatchetDecryptAttempt> {
  const dedupe_key = message_id
    ? build_dedupe_key(message_id, data)
    : undefined;
  const conversation_id = await derive_conversation_id(our_email, sender_email);
  const binding = { sender: sender_email, conversation_id, owner_id };
  const bound = await bind_delivery(binding, data);
  const unproven = (text: string) =>
    is_unauthenticated_plaintext(text, dedupe_key);

  const from_cache = plaintext_cache_reader(dedupe_key, bound, (cached, key) =>
    settle_cached_plaintext(
      our_email,
      account_email,
      data,
      cached,
      key,
      message_id,
      sender_email,
      vault,
      binding,
      sent_at,
    ),
  );
  const early = await from_cache();

  if (early !== null) return early;

  return run_serialized_for_conversation(conversation_id, async () => {
    const settled = await from_cache();

    if (settled !== null) return settled;

    let decrypted: RatchetSessionPlaintext | null = null;
    let decrypt_error: unknown = null;
    const skip_key = attempt_digest([dedupe_key, data?.header, data?.kc]);
    const skip_limited =
      dedupe_key !== undefined && skip_limited_messages.has(skip_key);

    if (dedupe_key) {
      skip_limit_hits.delete(dedupe_key);
    }

    if (data && skip_limited) {
      decrypt_error = new SkipLimitError();
    } else if (data) {
      try {
        check_commitment_by_date(data);
        decrypted = await decrypt_ratchet_for_recipient(
          our_email,
          account_email,
          sender_email,
          data,
          envelope.sender_identity_key,
          vault,
          dedupe_key ?? "",
          sent_at,
          owner,
        );
      } catch (err) {
        decrypt_error = err;

        if (err instanceof SenderIdentityUnverifiedError && message_id) {
          record_message_sender_identity(message_id, "unverified");
        }
      }
    }

    if (dedupe_key && skip_limit_hits.delete(dedupe_key) && !decrypted) {
      remember_skip_limited_message(skip_key, conversation_id);
    }

    if (decrypted !== null) {
      forget_skip_limited_conversation(conversation_id);
      let plaintext = decrypted.plaintext;
      const lane_plaintext =
        decrypted.unauthenticated === true || unproven(plaintext);
      const bound_identity_key = lane_plaintext
        ? null
        : decrypted.sender_identity_key;
      const attributed = bound_identity_key !== null;
      const identity_key = bound_identity_key ?? envelope.sender_identity_key;
      const first_contact =
        decrypted.first_contact ||
        (attributed &&
          (await is_first_contact(
            our_email,
            sender_email,
            identity_key,
            vault,
          )));
      let continuity = await sender_continuity(
        our_email,
        sender_email,
        identity_key,
        vault,
        attributed,
      );
      const opened_continuity = continuity;

      if (
        continuity === "changed" &&
        (await accept_endorsed_sender_rotation(
          sender_email,
          identity_key,
          attributed,
        ).catch(() => false))
      ) {
        continuity = attributed ? "known" : "superseded";
      }

      const retired_key = standing_is_retired(decrypted.key_standing ?? null);
      const directory_unconfirmed =
        decrypted.key_standing !== undefined &&
        !standing_confirms(decrypted.key_standing);

      if (
        (retired_key || (!lane_plaintext && !attributed)) &&
        continuity === "known"
      ) {
        continuity = "new";
      }

      const first_contact_noted =
        !directory_unconfirmed &&
        (first_contact && attributed
          ? await note_first_contact_identity(
              sender_email.trim().toLowerCase(),
              identity_key,
            )
          : true);

      const sender_status = first_contact_noted
        ? await authenticate_sender_identity(
            sender_email,
            identity_key,
            sent_at,
            attributed,
          ).catch(() => "unverified" as const)
        : ("unverified" as const);

      if (
        continuity === "changed" &&
        claim_rotation_notice(sender_email, identity_key)
      ) {
        record_peer_identity_event(sender_email, "rotated");
      }

      if (continuity === "unreadable")
        record_peer_identity_event(sender_email, "unreadable");

      if (dedupe_key && lane_plaintext) {
        const kept = await from_cache("kept");

        if (kept) return kept;

        plaintext = await prefer_escrowed_plaintext(
          plaintext,
          dedupe_key,
          message_id,
          binding,
        );
      }

      const unauthenticated =
        unproven(plaintext) || (lane_plaintext && plaintext === "");
      const from_escrow = lane_plaintext && !unauthenticated;
      const opened_at = Date.now();
      const { standing, saved_sent_at: server_sent_at } =
        await judge_first_opening(
          account_email,
          sender_email,
          decrypted.account_unbound,
          opened_at,
          decrypted.session_created_at,
        );
      const downgraded = standing === "downgraded";
      const proven = !lane_plaintext && continuity === "known";
      const uncommitted = is_shown_unverified_without_commitment(data);
      const unconfirmed_sender =
        uncommitted ||
        standing !== "clean" ||
        decrypted.unsettled === true ||
        directory_unconfirmed ||
        (from_escrow
          ? is_unconfirmed_sender_plaintext(plaintext, dedupe_key)
          : continuity !== "known" ||
            decrypted.weak_bootstrap ||
            first_contact);
      const opening = {
        downgraded,
        account_unbound: decrypted.account_unbound,
        sent_at: opened_at,
        server_sent_at,
        ...(await marked(decrypted, sender_email, attributed && first_contact)),
      };

      if (downgraded) {
        mark_downgraded_plaintext(plaintext, dedupe_key ?? message_id ?? "");
        note_unbound_opening(sender_email, proven);
      }
      if (proven && pq_stripped.has(data!))
        await note_persistent_downgrade(sender_email);

      if (unconfirmed_sender) {
        mark_unconfirmed_sender_plaintext(
          plaintext,
          dedupe_key ?? message_id ?? "",
        );
      }

      const shown_status = await opened_sender_status({
        message_key: message_id ?? dedupe_key,
        sender_email,
        identity_key,
        sender_status,
        unauthenticated,
        unconfirmed_sender,
        attributed,
        first_contact,
        continuity: opened_continuity,
        standing,
        sent_at,
        data,
        decrypted,
      });

      record_message_sender_identity(
        message_id ?? dedupe_key ?? "",
        uncommitted ? "unverified" : shown_status,
      );

      if (dedupe_key && unauthenticated) {
        await set_cached_ratchet_plaintext(
          dedupe_key,
          plaintext,
          true,
          binding,
          false,
          undefined,
          opening,
        );
      } else if (dedupe_key && from_escrow) {
        await set_cached_ratchet_plaintext(
          dedupe_key,
          plaintext,
          false,
          binding,
          unconfirmed_sender,
          undefined,
          opening,
        );
      } else if (dedupe_key) {
        await set_cached_ratchet_plaintext(
          dedupe_key,
          plaintext,
          false,
          decrypted.lane
            ? await bind_position(binding, decrypted.lane_sender, data)
            : bound,
          unconfirmed_sender,
          bound_identity_key ?? undefined,
          opening,
        );
        if (!decrypted.sender_unchecked) {
          void escrow_and_strip_lanes(
            decrypted.unsettled ? undefined : message_id,
            dedupe_key,
            plaintext,
            binding,
            unconfirmed_sender,
            downgraded,
            {
              account_unbound: decrypted.account_unbound,
              account_bound: escrow_account_bound(
                decrypted.session_bound,
                unconfirmed_sender,
                downgraded,
              ),
              sent_at: opened_at,
              server_sent_at,
            },
          ).catch((caught) =>
            ignore_error(
              "services/crypto/ratchet_decrypt:attempt_ratchet_decrypt",
              caught,
            ),
          );
        }
      }

      return { plaintext, error: null };
    }

    if (is_terminal_refusal(decrypt_error)) {
      return { plaintext: null, error: decrypt_error };
    }

    if (dedupe_key) {
      const escrowed = await fetch_from_escrow(dedupe_key, binding).catch(
        () => null,
      );

      if (escrowed !== null) {
        const kept = escrowed.verified ? null : await from_cache("kept");

        if (kept) return kept;

        const escrowed_standing: OpeningStanding = escrowed.downgraded
          ? "downgraded"
          : await judge_opening(
              account_email,
              sender_email,
              escrowed.account_unbound,
              escrowed.sent_at,
              escrowed.server_sent_at,
            );

        settle_escrow_marks(escrowed, dedupe_key);

        if (await held_escrow(escrowed, dedupe_key, binding, message_id)) {
          return { plaintext: escrowed.plaintext, error: null };
        }

        if (
          escrowed_standing !== "clean" ||
          is_shown_unverified_without_commitment(data)
        ) {
          if (escrowed_standing === "downgraded") {
            await mark_cached_downgraded(dedupe_key, binding);
            mark_downgraded_plaintext(escrowed.plaintext, dedupe_key);
          } else {
            mark_unconfirmed_sender_plaintext(escrowed.plaintext, dedupe_key);
          }

          record_message_sender_identity(
            message_id ?? dedupe_key,
            "unverified",
          );

          return { plaintext: escrowed.plaintext, error: null };
        }

        note_escrow_sender(escrowed, message_id ?? dedupe_key);

        return { plaintext: escrowed.plaintext, error: null };
      }
    }

    const unverified = await from_cache("any");

    return unverified ?? { plaintext: null, error: decrypt_error };
  });
}

export async function decrypt_ratchet_message(
  our_email: string,
  sender_email: string,
  envelope: RatchetEnvelope,
  vault: EncryptedVault,
  message_id?: string,
  sent_at?: number,
  captured_owner?: string | null,
): Promise<string | null> {
  const owner =
    captured_owner !== undefined
      ? captured_owner
      : await capture_session_owner();

  if (has_case_duplicates(Object.keys(envelope.recipients))) {
    return null;
  }

  const our_match = resolve_recipient_data(our_email, envelope);
  const our_data = our_match?.data ?? null;
  const attempt = track_delivery(attempt_ratchet_decrypt);

  const primary = await attempt(
    our_match?.address ?? our_email,
    our_email,
    sender_email,
    envelope,
    vault,
    our_data,
    message_id,
    sent_at,
    owner,
  );

  if (primary.plaintext !== null) return delivered(primary);
  if (is_terminal_refusal(primary.error)) throw primary.error;

  if (!our_data && sender_email.toLowerCase() !== our_email.toLowerCase()) {
    const alias_self_match = resolve_recipient_data(sender_email, envelope);

    if (alias_self_match) {
      const fallback = await attempt(
        alias_self_match.address,
        our_email,
        sender_email,
        envelope,
        vault,
        alias_self_match.data,
        message_id,
        sent_at,
        owner,
      );

      if (fallback.plaintext !== null) return delivered(fallback);
      if (is_terminal_refusal(fallback.error)) {
        throw fallback.error;
      }
    }
  }

  if (!our_data) {
    for (const address of alias_recipient_candidates(
      our_email,
      sender_email,
      envelope,
    )) {
      const alias_data = envelope.recipients[address];

      if (!alias_data) continue;

      try {
        const alias_attempt = await attempt(
          address,
          our_email,
          sender_email,
          envelope,
          vault,
          alias_data,
          message_id,
          sent_at,
          owner,
        );

        if (alias_attempt.plaintext !== null) return delivered(alias_attempt);
        if (is_terminal_refusal(alias_attempt.error)) {
          throw alias_attempt.error;
        }
      } catch (caught) {
        if (is_terminal_refusal(caught)) throw caught;
        ignore_error(
          "services/crypto/ratchet_decrypt:decrypt_ratchet_message",
          caught,
        );
      }
    }
  }

  if (primary.error) {
    throw primary.error;
  }

  return null;
}

function receiver_key_sets(
  vault: EncryptedVault,
  address = "",
): RatchetKeySet[] {
  const current = account_key_set(vault);
  const sets: RatchetKeySet[] = current ? [current] : [];

  for (const previous of vault.ratchet_previous_keys ?? []) {
    if (
      previous.ratchet_identity_key &&
      previous.ratchet_identity_public &&
      previous.ratchet_signed_prekey &&
      previous.ratchet_signed_prekey_public
    ) {
      sets.push(previous);
    }
  }

  if (sets.length > 0 && address) {
    sets.push(...address_receiver_key_sets(vault, address));
  }

  return sets;
}

async function order_key_sets_for_signed_prekey(
  key_sets: RatchetKeySet[],
  data: RatchetRecipientData,
): Promise<RatchetKeySet[]> {
  if (
    (data.x3dh_v ?? 0) < X3DH_VERSION_ONE_TIME_BOUND ||
    typeof data.spk_id !== "string" ||
    key_sets.length < 2
  ) {
    return key_sets;
  }

  const matching: RatchetKeySet[] = [];
  const others: RatchetKeySet[] = [];

  for (const keys of key_sets) {
    let matches = false;

    try {
      matches =
        !!keys.ratchet_signed_prekey_public &&
        (await compute_signed_prekey_id(
          base64_to_array(keys.ratchet_signed_prekey_public),
        )) === data.spk_id;
    } catch {
      matches = false;
    }

    (matches ? matching : others).push(keys);
  }

  return [...matching, ...others];
}

interface RecoveryLaneCandidate {
  identity_jwk: string;
  identity_public: string;
  pq_identity_secret: string;
  pq_identity_public: string;
}

function recovery_lane_key_candidates(
  vault: EncryptedVault,
  address: string,
): RecoveryLaneCandidate[] {
  const candidates: RecoveryLaneCandidate[] = [];

  const push = (source: {
    ratchet_identity_key?: string;
    ratchet_identity_public?: string;
    ratchet_pq_identity_key?: string;
    ratchet_pq_identity_public?: string;
    ratchet_pq_identity_seed?: string;
  }) => {
    if (source.ratchet_identity_key && source.ratchet_identity_public) {
      candidates.push({
        identity_jwk: source.ratchet_identity_key,
        identity_public: source.ratchet_identity_public,
        pq_identity_secret:
          resolve_pq_identity_secret(
            source.ratchet_pq_identity_key,
            source.ratchet_pq_identity_seed,
          ) ?? "",
        pq_identity_public: source.ratchet_pq_identity_public ?? "",
      });
    }
  };

  push(vault);

  for (const previous of vault.ratchet_previous_keys ?? []) {
    push(previous);
  }

  if (address) {
    for (const derived of address_receiver_key_sets(vault, address)) {
      push(derived);
    }
  }

  return candidates;
}

async function try_recovery_lanes(
  data: RatchetRecipientData,
  conversation_ids: string[],
  sender_identity_key: string,
  vault: EncryptedVault,
  address: string,
): Promise<RecoveredLanePlaintext | null> {
  let opened: RecoveredLanePlaintext | null = null;

  for (const lane_conversation_id of conversation_ids) {
    const recovered = await try_recovery_lane(
      data,
      lane_conversation_id,
      sender_identity_key,
      vault,
      address,
    );

    if (recovered === null) continue;

    if (opened === null) {
      opened = recovered;
    } else if (opened.plaintext !== recovered.plaintext) {
      throw new AmbiguousRatchetMessageError();
    }
  }

  return opened;
}

async function try_recovery_lane(
  data: RatchetRecipientData,
  conversation_id: string,
  sender_identity_key: string,
  vault: EncryptedVault,
  address: string,
): Promise<RecoveredLanePlaintext | null> {
  const opened = await open_recovery_lane_message_key(
    data,
    conversation_id,
    sender_identity_key,
    vault,
    address,
  );

  if (opened === null) return null;

  const message_key = base64_to_array(opened.message_key);

  try {
    return {
      plaintext: await DoubleRatchet.decrypt_with_message_key(
        {
          header: data.header,
          ciphertext: data.ciphertext,
          nonce: data.nonce,
          kc: data.kc,
          uncommitted_allowed: lacks_commitment(data),
        },
        message_key,
      ),
      binding: opened.binding,
      committed: !lacks_commitment(data),
      uncommitted_allowed: lacks_commitment(data),
      opened_with: opened.opened_with,
      conversation_id,
      snonce: opened.binding === "none" ? "" : (data.recovery?.snonce ?? ""),
      sent_at:
        opened.binding === "transcript" && data.recovery
          ? (recovery_lane_sent_at(data.recovery) ?? 0)
          : 0,
    };
  } catch {
    return null;
  } finally {
    zero_uint8_array(message_key);
  }
}

async function open_recovery_lane_message_key(
  data: RatchetRecipientData,
  conversation_id: string,
  sender_identity_key: string,
  vault: EncryptedVault,
  address: string,
): Promise<{
  message_key: string;
  binding: RecoveryLaneBinding;
  opened_with: string;
} | null> {
  if (!data.recovery) return null;

  const candidates = recovery_lane_key_candidates(vault, address);

  const ordered = [
    ...candidates.filter((c) => c.identity_public === data.recovery?.rid),
    ...candidates.filter((c) => c.identity_public !== data.recovery?.rid),
  ];

  const sent_at = recovery_lane_sent_at(data.recovery);
  const bindings: RecoveryLaneBinding[] =
    sent_at === null ? ["legacy", "none"] : ["transcript", "legacy", "none"];

  let opened: {
    message_key: string;
    binding: RecoveryLaneBinding;
    opened_with: string;
  } | null = null;

  for (const binding of bindings) {
    for (const candidate of ordered) {
      const own_keys = {
        identity_jwk: candidate.identity_jwk,
        identity_public: candidate.identity_public,
        pq_identity_secret: candidate.pq_identity_secret,
      };
      const message_key =
        binding === "none"
          ? await open_unauthenticated_recovery_lane(
              data.recovery,
              conversation_id,
              sender_identity_key,
              own_keys,
              candidate.pq_identity_public,
            )
          : await open_recovery_lane(
              data.recovery,
              conversation_id,
              sender_identity_key,
              own_keys,
              candidate.pq_identity_public,
              binding === "transcript" && sent_at !== null
                ? recovery_lane_transcript(data, sent_at)
                : null,
            );

      if (message_key === null) continue;

      if (opened === null) {
        opened = {
          message_key,
          binding,
          opened_with: candidate.identity_public,
        };
      } else if (opened.message_key !== message_key) {
        throw new AmbiguousRatchetMessageError();
      }
    }
  }

  return opened;
}

async function is_sender_owner_fingerprint(
  peer: string,
  fingerprint: string,
): Promise<boolean> {
  const pin = await lookup_owner_key_pin(peer);

  if (pin === "unreadable" || pin?.conflict) return false;
  if (pin) return pin.fingerprint === fingerprint;

  return (await published_owner_fingerprint(peer)) === fingerprint;
}

export async function sender_account_binding(
  data: RatchetRecipientData,
  sender_email: string,
  keys: RatchetKeySet,
): Promise<HandshakeBinding | null> {
  if ((data.x3dh_v ?? 0) < X3DH_VERSION_ACCOUNT_BOUND) return null;

  const peer = sender_email.trim().toLowerCase();
  const initiator = data.ifp ? fingerprint_from_hex(data.ifp) : null;

  if (
    !initiator ||
    !data.ifp ||
    !(await is_sender_owner_fingerprint(peer, data.ifp))
  ) {
    throw new AccountBindingRefusedError(peer);
  }

  return responder_binding(initiator, keys);
}

const reply_candidates = new WeakMap<DoubleRatchet, ReplyBinding>();

async function may_promote_archived(
  session: SerializedState,
  our_email: string,
  sender_email: string,
  sender_identity_key: string,
  identity_status: SenderIdentityStatus,
  vault: EncryptedVault,
): Promise<boolean> {
  const { reply_binding, bootstrap, unconfirmed_start } = session.state;
  const own =
    reply_binding?.own_identity_key ?? bootstrap?.sender_identity_key ?? "";
  const peer =
    reply_binding?.peer_identity_key ?? bootstrap?.recipient_identity_key;
  const post_quantum = reply_binding
    ? reply_binding.pq_used
    : !!bootstrap?.pq_ciphertext;

  if (
    unconfirmed_start ||
    !post_quantum ||
    identity_status !== "verified" ||
    peer !== sender_identity_key ||
    !is_current_identity(vault, our_email, own)
  ) {
    return false;
  }

  const pin_id = sender_email.trim().toLowerCase();

  try {
    return (
      (await received_session_floor_allows(
        reply_binding?.x3dh_version ??
          bootstrap?.x3dh_version ??
          X3DH_VERSION_LEGACY,
        pin_id,
      )) && !(await session_contradicts_pin(pin_id, peer))
    );
  } catch {
    return false;
  }
}

function is_newer_or_crossed_start(
  archived: SerializedState,
  loaded: SerializedState | null,
): boolean {
  if (!loaded) return true;
  if (archived.state.created_at > loaded.state.created_at) return true;

  return (
    !!archived.state.bootstrap &&
    archived.state.chain_key_recv === null &&
    !loaded.state.bootstrap &&
    (loaded.state.epoch ?? 0) <= 1
  );
}

function opened_by_skipped_key(
  before: SerializedState,
  after: SerializedState,
): boolean {
  return (
    before.state.dh_remote_public === after.state.dh_remote_public &&
    before.state.recv_message_number === after.state.recv_message_number
  );
}

async function init_receiver_from_bootstrap(
  data: RatchetRecipientData,
  sender_identity_key: string,
  keys: RatchetKeySet,
  vault: EncryptedVault,
  conversation_id: string,
  sender_email: string,
): Promise<DoubleRatchet | null> {
  if (
    !keys.ratchet_identity_key ||
    !keys.ratchet_signed_prekey ||
    !keys.ratchet_signed_prekey_public ||
    !data.ephemeral_key
  ) {
    return null;
  }

  const account_binding = await sender_account_binding(
    data,
    sender_email,
    keys,
  );

  const receiver_identity_jwk: JsonWebKey = JSON.parse(
    keys.ratchet_identity_key,
  );
  const receiver_signed_prekey_jwk: JsonWebKey = JSON.parse(
    keys.ratchet_signed_prekey,
  );

  const sender_identity_raw = canonical_base64_to_array(sender_identity_key);
  const sender_ephemeral_raw = canonical_base64_to_array(data.ephemeral_key);
  const pq_ciphertext_raw = data.pq_ciphertext
    ? canonical_base64_to_array(data.pq_ciphertext)
    : null;

  if (
    !is_uncompressed_p256_point(sender_identity_raw) ||
    !is_uncompressed_p256_point(sender_ephemeral_raw) ||
    (data.pq_ciphertext && !pq_ciphertext_raw)
  ) {
    return null;
  }

  const pq_input =
    pq_ciphertext_raw && data.pq_key_id !== undefined
      ? {
          pq_ciphertext: pq_ciphertext_raw,
          pq_key_id: data.pq_key_id,
        }
      : null;

  const peer = sender_email.toLowerCase();
  const floor = await read_peer_downgrade_floor(peer);
  const floor_unreadable = floor === "unreadable";
  const pq_absent =
    !pq_input &&
    !!(keys.ratchet_pq_identity_public || vault.ratchet_pq_identity_public);
  const pq_missing = pq_absent && !floor_unreadable && floor.pq_seen;

  const weak_bootstrap =
    floor_unreadable ||
    pq_absent ||
    opened_below_handshake_floor(data.x3dh_v, data.opk_id, floor.x3dh_version);

  const handshake = await receive_handshake(
    receiver_identity_jwk,
    receiver_signed_prekey_jwk,
    sender_identity_raw,
    sender_ephemeral_raw,
    pq_input,
    resolve_pq_identity_secret(
      keys.ratchet_pq_identity_key,
      keys.ratchet_pq_identity_seed,
    ),
    data.x3dh_v,
    data.opk_id,
    account_binding,
  );
  const shared_secret = handshake.shared_secret;
  let own_keypair: RatchetKeyPair | null = null;
  let ratchet: DoubleRatchet;

  try {
    own_keypair = await jwk_to_ratchet_keypair(
      keys.ratchet_signed_prekey,
      keys.ratchet_signed_prekey_public,
    );
    ratchet = await DoubleRatchet.init_receiver(
      shared_secret,
      own_keypair,
      conversation_id,
      sender_identity_key,
      handshake.session_binding,
    );
  } finally {
    shared_secret.fill(0);
    own_keypair?.secret_key.fill(0);
  }

  if (weak_bootstrap) ratchet.mark_weak_bootstrap();
  if (pq_missing) stripped_ratchets.add(ratchet);

  if (
    pq_input &&
    !floor_unreadable &&
    !is_below_remembered_x3dh(data.x3dh_v, floor.x3dh_version)
  ) {
    reply_candidates.set(ratchet, {
      own_identity_key: keys.ratchet_identity_public ?? "",
      peer_identity_key: sender_identity_key,
      x3dh_version: data.x3dh_v ?? X3DH_VERSION_LEGACY,
      pq_used: true,
    });
  }

  return ratchet;
}

async function carry_forward_skipped_keys(
  ratchet: DoubleRatchet,
  previous: SerializedState,
): Promise<void> {
  const previous_skipped = previous.state.skipped_message_keys ?? [];
  const previous_chains = seen_chains(previous.state);

  if (previous_skipped.length === 0 && previous_chains.length === 0) return;

  const current = await snapshot_ratchet_state(ratchet);

  if (
    !previous.state.unconfirmed_start &&
    shares_session_sender(previous.state, current.state)
  ) {
    current.state.skipped_message_keys = merge_skipped_message_keys(
      previous_skipped,
      current.state.skipped_message_keys ?? [],
    );
  }

  current.state.received_chains = (current.state.received_chains ?? []).reduce(
    (chains, chain) =>
      record_received_chain(chains, chain.dh_public, chain.next),
    previous_chains,
  );

  ratchet.adopt_state(current);
  ratchet.learn_reached_chains(reached_under_session(previous, current.state));
}

async function bootstrap_may_replace_session(
  our_email: string,
  sender_email: string,
  vault: EncryptedVault,
  established_identity_key: string | null,
  bootstrap_identity_key: string | null,
  identity_status: SenderIdentityStatus,
): Promise<boolean> {
  if (!bootstrap_identity_key) return false;

  if (
    established_identity_key !== null &&
    established_identity_key === bootstrap_identity_key
  ) {
    return true;
  }

  const continuity = await sender_continuity(
    our_email,
    sender_email,
    bootstrap_identity_key,
    vault,
    true,
  );

  if (continuity === "known") return true;

  if (continuity === "new") {
    if (identity_status !== "verified") return false;
    if (established_identity_key === null) {
      return is_owner_pin_satisfied(sender_email, bootstrap_identity_key);
    }
  } else if (continuity !== "changed") {
    return false;
  }

  const published = await is_sender_identity_published(
    sender_email,
    bootstrap_identity_key,
  ).catch(() => false);

  if (!published) return false;

  return is_owner_pin_satisfied(sender_email, bootstrap_identity_key);
}

export function session_already_on_chain(
  snapshot: SerializedState,
  dh_public: string,
): boolean {
  return (
    same_point_x(snapshot.state.dh_remote_public, dh_public) ||
    seen_chains(snapshot.state).some((chain) =>
      same_point_x(chain.dh_public, dh_public),
    )
  );
}

async function decrypt_ratchet_for_recipient(
  our_email: string,
  account_email: string,
  sender_email: string,
  data: RatchetRecipientData,
  sender_identity_key: string,
  vault: EncryptedVault,
  message_key = "",
  sent_at?: number,
  captured_owner?: string | null,
): Promise<RatchetSessionPlaintext | null> {
  const owner =
    captured_owner !== undefined
      ? captured_owner
      : await capture_session_owner();
  const first_contact_key = { value: null as string | null };
  const opened = await open_as_one_item(
    sender_email,
    data,
    message_key,
    (repeated) =>
      open_ratchet_for_recipient(
        our_email,
        account_email,
        sender_email,
        data,
        sender_identity_key,
        vault,
        message_key,
        sent_at,
        first_contact_key,
        repeated,
        owner,
      ),
  );

  if (opened?.unconfirmed_start) return without_proof(opened, message_key);

  if (
    first_contact_key.value &&
    opened?.sender_identity_key === first_contact_key.value &&
    (await note_first_contact_identity(
      sender_email.trim().toLowerCase(),
      first_contact_key.value,
    ))
  ) {
    await authenticate_sender_identity(
      sender_email,
      first_contact_key.value,
      sent_at,
    ).catch(() => "unverified" as const);
  }

  return opened;
}

async function open_ratchet_for_recipient(
  our_email: string,
  account_email: string,
  sender_email: string,
  data: RatchetRecipientData,
  sender_identity_key: string,
  vault: EncryptedVault,
  message_key: string,
  sent_at: number | undefined,
  first_contact_key: { value: string | null },
  repeated: boolean,
  owner: string | null,
): Promise<RatchetSessionPlaintext | null> {
  const key_sets = receiver_key_sets(vault, our_email);

  if (key_sets.length === 0) {
    const refreshed = await fetch_refreshed_vault();

    if (!refreshed || receiver_key_sets(refreshed.vault).length === 0) {
      return null;
    }

    await adopt_refreshed_vault(refreshed);

    return decrypt_ratchet_for_recipient(
      our_email,
      account_email,
      sender_email,
      data,
      sender_identity_key,
      refreshed.vault,
      message_key,
      sent_at,
      owner,
    );
  }

  const conversation_id = await derive_conversation_id(our_email, sender_email);

  const may_bootstrap_again = !!data.ephemeral_key && !repeated;

  const message: EncryptedMessage = {
    header: data.header,
    ciphertext: data.ciphertext,
    nonce: data.nonce,
    kc: data.kc,
    uncommitted_allowed: lacks_commitment(data),
  };

  const loaded_ratchet = await load_ratchet_state(conversation_id).catch(
    (error: unknown) => {
      if (error instanceof InvalidRatchetStateError) return null;
      throw error;
    },
  );
  const loaded_snapshot = loaded_ratchet
    ? await snapshot_ratchet_state(loaded_ratchet)
    : null;
  const established_identity_key =
    loaded_ratchet?.get_remote_identity_key() ?? null;

  let ratchet = loaded_ratchet;
  let ratchet_origin: "loaded" | "archived" | "replacement" | "bootstrap" =
    "loaded";
  let identity_status: SenderIdentityStatus = "unverified";
  let first_contact = false;
  let below_floor = false;

  let plaintext: string | null = null;
  let bootstrap_primary = false;
  let bootstrap_retired = false;
  let bootstrap_from_history = false;
  let bootstrap_prekey: string | undefined;
  const open_bootstrap = (
    candidate: DoubleRatchet,
    source: EncryptedVault,
    keys: RatchetKeySet,
  ): void => {
    bootstrap_prekey = keys.ratchet_signed_prekey_public;
    bootstrap_retired = !is_current_key_set(source, our_email, keys);
    if (bootstrap_retired) candidate.mark_unconfirmed_start();
    bootstrap_primary = is_own_identity_key(
      source,
      keys.ratchet_identity_public,
    );
    candidate.set_account_unbound(
      bootstrap_primary && is_unbound_handshake(data.x3dh_v),
    );
  };
  const bootstrap_seen: { claim: BootstrapClaim | null } = { claim: null };
  const repeat_opening: [string, DoubleRatchet][] = [];

  const claim_opened_bootstrap = async (): Promise<boolean> => {
    if (ratchet_origin !== "bootstrap" || plaintext === null) return true;

    bootstrap_seen.claim ??= await claim_bootstrap(
      sender_email,
      sender_identity_key,
      data,
      message_key,
      identity_status === "verified",
      bootstrap_prekey,
      !repeated,
    );
    if (!repeated) {
      void note_opening_claim(
        message_key,
        bootstrap_seen.claim,
        `${sender_email}:${data.ephemeral_key ?? ""}`,
      );
    }

    const replayed = bootstrap_seen.claim === "replayed";

    if (!replayed && !repeated) return true;
    if (!replayed) repeat_opening.push([plaintext, ratchet!]);

    plaintext = null;
    ratchet = null;
    ratchet_origin = "loaded";

    return !replayed;
  };

  if (ratchet && !repeated) {
    try {
      plaintext = await ratchet.decrypt(message);
    } catch (caught) {
      note_session_decrypt_failure(message_key, caught);
      plaintext = null;
    }

    if (plaintext !== null && loaded_snapshot) {
      below_floor = opened_below_receive_floor(
        loaded_snapshot,
        await snapshot_ratchet_state(ratchet),
        message.header,
      );
    }
  }

  if (plaintext === null) {
    first_contact = await is_first_contact(
      our_email,
      sender_email,
      sender_identity_key,
      vault,
    );
    const prior_continuity = data.recovery
      ? await check_sender_identity_continuity(
          sender_email,
          sender_identity_key,
        )
      : "unreadable";

    const first_contact_noted =
      !first_contact ||
      (await note_first_contact_identity(
        sender_email.trim().toLowerCase(),
        sender_identity_key,
        false,
      ));

    if (first_contact && first_contact_noted) {
      first_contact_key.value = sender_identity_key;
    }

    identity_status = first_contact_noted
      ? await authenticate_sender_identity(
          sender_email,
          sender_identity_key,
          sent_at,
          !first_contact,
        )
      : "unverified";
    const sender_unchecked =
      first_contact_noted &&
      identity_status === "unverified" &&
      (await is_sender_check_unfinished(sender_email, sender_identity_key));

    const identity_unverified =
      is_authenticated_ratchet_enforced() && identity_status === "mismatch";

    let archived_before: SerializedState | null = null;

    for (const archived of repeated
      ? []
      : await load_archived_ratchet_states(conversation_id).catch(() => [])) {
      try {
        archived_before = await snapshot_ratchet_state(archived);
        const opened = await open_and_settle_floor(
          archived,
          archived_before,
          message,
          loaded_snapshot,
          false,
        );

        below_floor = opened.below_floor;
        plaintext = opened.text;
        ratchet = archived;
        ratchet_origin = "archived";
        break;
      } catch (caught) {
        if (caught instanceof FloorUnsettledError) throw caught;
        note_session_decrypt_failure(message_key, caught);
        ignore_error(
          "services/crypto/ratchet_decrypt:archived_state_fallback",
          caught,
        );
      }
    }

    let last_error: unknown = null;
    let account_binding_refused = false;
    let owner_claim_refused = false;
    const note_bootstrap_refusal = (err: unknown): void => {
      if (err instanceof SenderIdentityUnverifiedError) {
        account_binding_refused = true;
      }

      if (err instanceof AccountBindingRefusedError) {
        owner_claim_refused = true;
      }
    };
    const open_single_bootstrap = async (
      sets: RatchetKeySet[],
      source: EncryptedVault,
      on_failure: (err: unknown) => void,
    ): Promise<boolean> => {
      let opened: {
        candidate: DoubleRatchet;
        text: string;
        keys: RatchetKeySet;
      } | null = null;

      for (const keys of sets) {
        let candidate: DoubleRatchet | null = null;

        try {
          candidate = await init_receiver_from_bootstrap(
            data,
            sender_identity_key,
            keys,
            source,
            conversation_id,
            sender_email,
          );
        } catch (err) {
          if (opened === null) {
            note_bootstrap_refusal(err);
            on_failure(err);
          }
          continue;
        }

        if (!candidate) continue;

        let text: string;

        try {
          text = await candidate.decrypt(message);
        } catch (err) {
          if (opened === null) {
            note_session_decrypt_failure(message_key, err);
            on_failure(err);
          }
          continue;
        }

        if (opened === null) {
          opened = { candidate, text, keys };
        } else if (opened.text !== text) {
          throw new AmbiguousRatchetMessageError();
        }
      }

      if (opened === null) return false;
      if (stripped_ratchets.has(opened.candidate)) pq_stripped.add(data);

      plaintext = opened.text;
      ratchet = opened.candidate;
      open_bootstrap(opened.candidate, source, opened.keys);

      return true;
    };

    if (plaintext !== null && ratchet_origin === "archived") {
      let archived_snapshot = await snapshot_ratchet_state(ratchet!);
      const turned_ratchet =
        archived_before!.state.dh_remote_public !==
          archived_snapshot.state.dh_remote_public &&
        is_newer_or_crossed_start(archived_before!, loaded_snapshot) &&
        (await may_promote_archived(
          archived_snapshot,
          our_email,
          sender_email,
          sender_identity_key,
          identity_status,
          vault,
        ));

      if (
        archived_session_supersedes(
          archived_snapshot,
          loaded_snapshot,
          turned_ratchet,
        )
      ) {
        const promotion = fresh_write_token();

        if (opened_by_skipped_key(archived_before!, archived_snapshot)) {
          ratchet!.clear_reply_binding();
          archived_snapshot = await snapshot_ratchet_state(ratchet!);
        }

        await archive_ratchet_state(archived_before!, {
          replaces: loaded_snapshot,
          promoted: archived_snapshot,
          promotion,
          owner,
        });
        await save_ratchet_state(ratchet!, promotion, owner);
      } else {
        await archive_ratchet_state(archived_snapshot, { owner });
      }

      await settle_answered_floor(sender_email, ratchet!);

      return {
        ...session_opening(ratchet!, plaintext),
        archived: true,
        first_contact,
        below_floor,
      };
    }

    if (identity_unverified) {
      record_message_sender_identity(message_key, "unverified");
      throw new SenderIdentityUnverifiedError(sender_email, identity_status);
    }

    const primary_open = await open_single_bootstrap(
      await order_key_sets_for_signed_prekey(key_sets, data),
      vault,
      (err) => {
        if (!is_transient_decrypt_error(last_error)) last_error = err;
      },
    );

    if (primary_open) ratchet_origin = "bootstrap";

    if (owner_claim_refused) {
      record_message_sender_identity(message_key, "unverified");
      throw new AccountBindingRefusedError(sender_email);
    }

    if (!(await claim_opened_bootstrap())) {
      throw new Error("Opening message was already used");
    }

    if (!repeated && (bootstrap_retired || plaintext === null || !ratchet)) {
      const server_session = await load_usable_server_session(
        conversation_id,
        loaded_snapshot,
      );

      if (server_session) {
        try {
          const opened = await open_and_settle_floor(
            server_session.ratchet,
            server_session.snapshot,
            message,
            loaded_snapshot,
            true,
          );

          below_floor = opened.below_floor;
          plaintext = opened.text;
          ratchet = server_session.ratchet;
          ratchet_origin = server_session.origin;
        } catch (caught) {
          if (caught instanceof FloorUnsettledError) throw caught;
          note_session_decrypt_failure(message_key, caught);
        }
      }
    }

    if (plaintext !== null && ratchet && ratchet_origin === "archived") {
      await archive_ratchet_state(await snapshot_ratchet_state(ratchet), {
        owner,
      });
      await settle_answered_floor(sender_email, ratchet);

      return {
        ...session_opening(ratchet, plaintext),
        archived: true,
        first_contact,
        below_floor,
      };
    }

    if ((plaintext === null || !ratchet) && may_bootstrap_again) {
      const refreshed = await fetch_refreshed_vault();

      if (refreshed) {
        const tried = new Set(key_sets.map(key_set_fingerprint));
        const refreshed_open = await open_single_bootstrap(
          receiver_key_sets(refreshed.vault, our_email).filter(
            (keys) => !tried.has(key_set_fingerprint(keys)),
          ),
          refreshed.vault,
          (caught) =>
            ignore_error(
              "services/crypto/ratchet_decrypt:open_ratchet_for_recipient",
              caught,
            ),
        );

        if (refreshed_open) {
          ratchet_origin = "bootstrap";
          await adopt_refreshed_vault(refreshed);
        }
      }
    }

    if ((plaintext === null || !ratchet) && may_bootstrap_again) {
      const recovered_vault = await recover_ratchet_keys_from_history();

      if (recovered_vault) {
        const recovered_open = await open_single_bootstrap(
          receiver_key_sets(recovered_vault, our_email),
          recovered_vault,
          (caught) =>
            ignore_error(
              "services/crypto/ratchet_decrypt:recovered_key_bootstrap",
              caught,
            ),
        );

        if (recovered_open) {
          ratchet_origin = "bootstrap";
          bootstrap_from_history = true;
        }
      }
    }

    if (owner_claim_refused) {
      record_message_sender_identity(message_key, "unverified");
      throw new AccountBindingRefusedError(sender_email);
    }

    if (!(await claim_opened_bootstrap())) {
      throw new Error("Opening message was already used");
    }

    if (
      !repeated &&
      (plaintext === null || !ratchet) &&
      (identity_status === "verified" ||
        (sender_unchecked && !account_binding_refused))
    ) {
      const peer_session = await decrypt_with_peer_session(
        conversation_id,
        sender_identity_key,
        message,
      ).catch(() => null);

      if (peer_session) {
        if (sender_unchecked) first_contact_key.value = null;

        const peer_sync_key = await get_sync_encryption_key();
        const peer_opening = {
          ...session_opening(peer_session.ratchet, peer_session.plaintext),
          below_floor: was_opened_below_floor(peer_session.ratchet),
        };

        if (peer_sync_key) {
          await sync_ratchet_to_server(
            peer_session.ratchet,
            peer_sync_key,
          ).catch((caught) =>
            ignore_error(
              "services/crypto/ratchet_decrypt:peer_session_sync",
              caught,
            ),
          );
        }

        return {
          ...peer_opening,
          sender_identity_key: peer_session.peer_identity_key,
          first_contact,
          ...(sender_unchecked
            ? { key_standing: "unavailable" as const, sender_unchecked }
            : {}),
        };
      }
    }

    if ((plaintext === null || !ratchet) && account_binding_refused) {
      record_message_sender_identity(message_key, "unverified");
      throw new SenderIdentityUnverifiedError(sender_email, "mismatch");
    }

    if (plaintext === null || !ratchet) {
      const reopened =
        repeat_opening[0] ??
        (repeated
          ? await open_held_session(conversation_id, loaded_ratchet, message)
          : null);

      if (reopened) return unproven_opening(...reopened, message_key);

      const lane_opening = (
        opened: RecoveredLanePlaintext,
        opened_vault: EncryptedVault,
      ) =>
        trusted_lane_plaintext(
          opened,
          prior_continuity,
          sender_email,
          sender_identity_key,
          message_key,
          lane_account_unbound(data, opened_vault, opened, loaded_ratchet),
          sent_at,
          is_own_session_sender(
            our_email,
            sender_email,
            sender_identity_key,
            opened_vault,
          ),
          loaded_ratchet,
          repeated,
          !is_current_identity(opened_vault, our_email, opened.opened_with),
        );
      const lane_conversation_ids =
        data.recovery && identity_status === "verified"
          ? [
              conversation_id,
              ...(await peer_conversation_ids(
                conversation_id,
                sender_identity_key,
              ).catch(() => [] as string[])),
            ]
          : [conversation_id];
      const recovered = await try_recovery_lanes(
        data,
        lane_conversation_ids,
        sender_identity_key,
        vault,
        our_email,
      );

      if (recovered !== null) {
        return lane_opening(recovered, vault);
      }

      if (data.recovery) {
        const refreshed = await fetch_refreshed_vault();

        if (refreshed) {
          const recovered_refreshed = await try_recovery_lanes(
            data,
            lane_conversation_ids,
            sender_identity_key,
            refreshed.vault,
            our_email,
          );

          if (recovered_refreshed !== null) {
            await adopt_refreshed_vault(refreshed);

            return lane_opening(recovered_refreshed, refreshed.vault);
          }
        }
      }

      if (last_error) throw last_error;

      return null;
    }
  }

  if (!ratchet) {
    return null;
  }

  const retired_opening = ratchet_origin === "bootstrap" && bootstrap_retired;

  if (
    retired_opening &&
    (loaded_snapshot ||
      (await load_usable_server_session(conversation_id, null)))
  ) {
    return unproven_opening(plaintext, ratchet, message_key);
  }

  const key_standing =
    ratchet_origin === "bootstrap" &&
    !is_own_session_sender(
      our_email,
      sender_email,
      ratchet.get_remote_identity_key() ?? "",
      vault,
    )
      ? await opening_key_standing(
          sender_email,
          ratchet.get_remote_identity_key(),
          sent_at,
        )
      : undefined;
  const retired_key = standing_is_retired(key_standing ?? null);
  const disputed = bootstrap_seen.claim === "disputed";

  if (
    ratchet_origin === "bootstrap" &&
    (disputed ||
      bootstrap_seen.claim === "unknown" ||
      (loaded_snapshot &&
        (bootstrap_seen.claim !== "first" ||
          session_already_on_chain(loaded_snapshot, data.header.dh_public))))
  ) {
    if (!retired_opening && !retired_key) {
      await discard_opening_one_time_prekey(data, bootstrap_seen.claim);
    }

    if (bootstrap_seen.claim === "unknown" || disputed) {
      return unproven_opening(plaintext, ratchet, message_key);
    }

    return {
      ...session_opening(ratchet, plaintext),
      first_contact,
      key_standing,
      below_floor:
        bootstrap_seen.claim === "first" &&
        is_below_receive_floor(loaded_snapshot, message.header),
    };
  }

  if (
    ratchet_origin === "bootstrap" &&
    (loaded_snapshot
      ? retired_key ||
        !(await bootstrap_may_replace_session(
          our_email,
          sender_email,
          vault,
          established_identity_key,
          ratchet.get_remote_identity_key(),
          identity_status,
        ))
      : !is_own_session_sender(
          our_email,
          sender_email,
          ratchet.get_remote_identity_key() ?? "",
          vault,
        ) &&
        !(await is_owner_pin_satisfied(
          sender_email,
          ratchet.get_remote_identity_key(),
        )))
  ) {
    if (!retired_opening && !retired_key) {
      await discard_opening_one_time_prekey(data, bootstrap_seen.claim);
    }

    return unproven_opening(plaintext, ratchet, message_key);
  }

  if (
    (ratchet_origin === "replacement" || ratchet_origin === "bootstrap") &&
    loaded_snapshot
  ) {
    await carry_forward_skipped_keys(ratchet, loaded_snapshot);
    await archive_ratchet_state(loaded_snapshot, { owner });
  }

  const opening = session_opening(ratchet, plaintext);

  if (ratchet_origin === "bootstrap" && retired_key) {
    ratchet.mark_unconfirmed_start();
  }

  const reply_candidate = reply_candidates.get(ratchet);

  if (
    reply_candidate &&
    ratchet_origin === "bootstrap" &&
    !retired_opening &&
    !retired_key &&
    !bootstrap_from_history &&
    bootstrap_seen.claim === "first" &&
    identity_status === "verified" &&
    standing_confirms(key_standing ?? null) &&
    !is_below_receive_floor(loaded_snapshot, message.header) &&
    (await is_owner_pin_satisfied(
      sender_email,
      reply_candidate.peer_identity_key,
    ))
  ) {
    ratchet.set_reply_binding(reply_candidate);
  }

  bind_session_owner(ratchet, owner);
  await save_ratchet_state(ratchet, null, owner);

  if (ratchet_origin === "bootstrap" && !retired_opening) {
    if (!retired_key) {
      await discard_opening_one_time_prekey(data, bootstrap_seen.claim);
    }

    const remote_identity_key = opening.sender_identity_key;

    if (
      opening_sets_floor(identity_status, key_standing) &&
      remote_identity_key &&
      bootstrap_primary &&
      !is_unbound_handshake(data.x3dh_v) &&
      !is_own_identity_key(vault, remote_identity_key) &&
      !is_own_address_identity_key(vault, [sender_email], remote_identity_key)
    ) {
      await record_bound_opening(
        opening.weak_bootstrap,
        sender_email.trim().toLowerCase(),
        account_bound_floor_key(account_email),
        remote_identity_key,
        Date.now(),
      );
    }
  }

  if (!retired_opening) await settle_answered_floor(sender_email, ratchet);

  const sync_key_recv = await get_sync_encryption_key();

  if (sync_key_recv) {
    try {
      await sync_ratchet_to_server(ratchet, sync_key_recv);
    } catch (caught) {
      ignore_error(
        "services/crypto/ratchet_decrypt:open_ratchet_for_recipient",
        caught,
      );
    }
  }

  return {
    ...opening,
    first_contact,
    key_standing,
    current_session: ratchet_origin === "loaded",
    starts_session:
      bootstrap_seen.claim === "first" &&
      !is_below_receive_floor(loaded_snapshot, message.header),
    below_floor,
  };
}

function lane_account_unbound(
  data: RatchetRecipientData,
  vault: EncryptedVault,
  recovered: RecoveredLanePlaintext,
  session: DoubleRatchet | null,
): boolean {
  if (!is_own_identity_key(vault, recovered.opened_with)) return false;

  if (data.ephemeral_key) return is_unbound_handshake(data.x3dh_v);

  return session?.is_account_unbound() === true;
}

async function trusted_lane_plaintext(
  recovered: RecoveredLanePlaintext,
  continuity: SenderIdentityContinuity,
  sender_email: string,
  sender_identity_key: string,
  message_key: string,
  account_unbound: boolean,
  sent_at: number | undefined,
  own_sender: boolean,
  session: DoubleRatchet | null,
  repeated: boolean,
  retired: boolean,
): Promise<RatchetSessionPlaintext> {
  const pin_id = sender_email.trim().toLowerCase();
  const verdict = recovery_lane_verdict({
    binding: recovered.binding,
    freshness:
      recovered.binding === "none"
        ? "unknown"
        : repeated
          ? "replayed"
          : await claim_lane_nonce(
              pin_id,
              recovered.conversation_id,
              recovered.snonce,
              message_key,
              recovered.sent_at,
            ),
    continuity,
    user_confirmed: await is_identity_confirmed_by_user(
      pin_id,
      sender_identity_key,
    ),
    sender_pin: await lookup_lane_sender_pin(pin_id),
    commitment: await lane_commitment(
      pin_id,
      recovered,
      session?.is_key_committed() === true,
    ),
  });

  if (verdict === "refused") {
    record_message_sender_identity(message_key, "unverified");
    throw new SenderIdentityUnverifiedError(sender_email, "mismatch");
  }

  const confirmed = verdict === "confirmed" && !retired;
  const key_standing =
    confirmed && !own_sender
      ? await opening_key_standing(sender_email, sender_identity_key, sent_at)
      : undefined;
  const unconfirmed_key =
    key_standing !== undefined && !standing_confirms(key_standing);

  if (confirmed) {
    await settle_lane_pin(pin_id, recovered);
  } else {
    mark_unauthenticated_plaintext(recovered.plaintext, message_key);
  }

  return {
    plaintext: recovered.plaintext,
    unauthenticated: !confirmed,
    sender_identity_key: confirmed ? sender_identity_key : null,
    archived: false,
    weak_bootstrap: session?.is_weak_bootstrap() === true,
    account_unbound,
    first_contact: false,
    lane: true,
    ...(confirmed && recovered.binding === "transcript"
      ? { lane_sender: sender_identity_key }
      : {}),
    ...(unconfirmed_key ? { key_standing } : {}),
  };
}
