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
import { array_to_base64, base64_to_array } from "./base64";
import {
  archive_session_left_by_merge,
  mark_server_copy,
  RatchetArchiveUnavailableError,
} from "./ratchet_merge_archive";
import { save_ratchet_state, load_ratchet_state } from "./ratchet_state_store";
import {
  assert_session_owner,
  capture_session_owner,
} from "./ratchet_session_owner";
import { DoubleRatchet, type SerializedState } from "./double_ratchet";
import { without_local_marks } from "./ratchet_receive_floor";
import {
  merge_ratchet_states,
  merge_retired_ratchet_state,
  retired_send_target,
  shares_ratchet_epoch,
} from "./ratchet_state_merge";
import {
  decode_ratchet_state_container,
  encode_ratchet_state_container,
  encode_ratchet_state_header,
  header_matches_state,
  next_sync_version,
  ratchet_state_bound_aad,
  ratchet_state_sync_aad,
  split_ratchet_state_payload,
  type RatchetStateHeader,
} from "./ratchet_state_container";
import {
  is_lookup_unsettled,
  RatchetLookupUnavailableError,
} from "./ratchet_lookup_outcome";
import {
  raise_sync_counter,
  read_known_sync_counter,
  read_sync_counter,
} from "./ratchet_sync_counter";
import {
  note_sync_floor_origin,
  raise_sync_floor,
  read_known_sync_floor,
  read_sync_floor,
} from "./ratchet_sync_floor";
import { RATCHET_SYNC_SEALED_PREFIX } from "./storage_key_names";
import { account_write_epoch } from "./account_write_gate";
import {
  get_vault_account_epoch,
  get_vault_owner_id,
} from "./memory_key_store";
import { run_serialized_for_conversation } from "./ratchet_conversation_queue";
import {
  ratchet_sync_writes_bound,
  vault_requires_bound_state,
} from "./ratchet_sync_format";

import { user_facing_error } from "@/utils/user_facing_error";
import { api_client } from "@/services/api/client";
import {
  decrypt_aes_gcm_with_fallback,
  decrypt_with_legacy_derived_keys,
  get_fallback_key_set_epoch,
} from "@/services/crypto/legacy_keks";
import { HASH_ALG } from "@/services/crypto/constants";
import { trim_map_to_size } from "@/lib/bounded_map";

const API_BASE = "/crypto/v1/ratchet";

const NOT_FOUND_TTL_MS = 5 * 60 * 1000;

export class RatchetStateLookupUnavailableError extends RatchetLookupUnavailableError {
  constructor() {
    super();
    this.name = "RatchetStateLookupUnavailableError";
  }
}

export class RatchetStateUnconfirmedError extends RatchetStateLookupUnavailableError {
  constructor() {
    super();
    this.name = "RatchetStateUnconfirmedError";
  }
}

export class RatchetStateMissingError extends RatchetStateUnconfirmedError {
  constructor() {
    super();
    this.name = "RatchetStateMissingError";
  }
}

export interface UnusableServerCopy {
  conversation_id: string;
  encrypted_state: string;
  state_nonce: string;
  version: number;
  opened: boolean;
  older: boolean;
}

export class RatchetStateUnusableCopyError extends RatchetStateUnconfirmedError {
  readonly copy: UnusableServerCopy;

  constructor(copy: UnusableServerCopy) {
    super();
    this.name = "RatchetStateUnusableCopyError";
    this.copy = copy;
  }
}

export class RatchetStateRefusedError extends Error {
  readonly kind: string;
  readonly own_pending_write: boolean;

  constructor(kind: string, own_pending_write: boolean) {
    super(`Synced ratchet state refused: ${kind}`);
    this.name = "RatchetStateRefusedError";
    this.kind = kind;
    this.own_pending_write = own_pending_write;
  }
}

export class RatchetStateUnreadableError extends Error {
  constructor() {
    super("Synced ratchet state is not readable with any available key");
    this.name = "RatchetStateUnreadableError";
  }
}
const MAX_CONVERSATION_CACHE = 5000;
const not_found_cache = new Map<string, number>();
const UNREADABLE_ROW_TTL_MS = 60 * 60 * 1000;
const unreadable_rows = new Map<string, number>();

interface RatchetStateResponse {
  id: string;
  conversation_id: string;
  encrypted_state: string;
  state_nonce: string;
  state_version: number;
  updated_at: string;
}

interface EncryptedStatePayload {
  encrypted_state: string;
  state_nonce: string;
}

export interface RatchetSyncKey {
  state_key: CryptoKey;
  compat_key: CryptoKey;
  user_id: string;
}

export class RatchetStateRetiredKeyError extends Error {
  readonly outdated: boolean;

  constructor(outdated: boolean) {
    super("Synced ratchet state refused: retired key");
    this.name = "RatchetStateRetiredKeyError";
    this.outdated = outdated;
  }
}

export class RatchetStateLegacyCopyError extends Error {
  constructor() {
    super("Synced ratchet state refused: legacy_after_bound");
    this.name = "RatchetStateLegacyCopyError";
  }
}

const bound_server_copies = new Set<string>();

async function encrypt_legacy_state_for_server(
  container: string,
  sync_key: RatchetSyncKey,
): Promise<EncryptedStatePayload> {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      sync_key.compat_key,
      new TextEncoder().encode(container),
    ),
  );

  return {
    encrypted_state: array_to_base64(ciphertext),
    state_nonce: array_to_base64(nonce),
  };
}

async function encrypt_state_for_server(
  container: string,
  header: RatchetStateHeader,
  sync_key: RatchetSyncKey,
  conversation_id: string,
): Promise<EncryptedStatePayload> {
  const header_bytes = encode_ratchet_state_header(header);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: nonce,
        additionalData: ratchet_state_sync_aad(
          sync_key.user_id,
          conversation_id,
          header_bytes,
        ),
      },
      sync_key.state_key,
      new TextEncoder().encode(container),
    ),
  );
  const payload = new Uint8Array(header_bytes.length + ciphertext.length);

  payload.set(header_bytes, 0);
  payload.set(ciphertext, header_bytes.length);

  return {
    encrypted_state: array_to_base64(payload),
    state_nonce: array_to_base64(nonce),
  };
}

interface OpenedState {
  plaintext: string;
  opened_bound: boolean;
  header: RatchetStateHeader | null;
}

async function try_decrypt(
  key: CryptoKey,
  nonce: Uint8Array,
  ciphertext: Uint8Array,
  additional_data?: Uint8Array,
): Promise<ArrayBuffer | null> {
  return crypto.subtle
    .decrypt(
      additional_data
        ? { name: "AES-GCM", iv: nonce, additionalData: additional_data }
        : { name: "AES-GCM", iv: nonce },
      key,
      ciphertext,
    )
    .catch(() => null);
}

async function open_under_retired_key(
  bytes: Uint8Array,
  nonce: Uint8Array,
  sync_key: RatchetSyncKey,
  conversation_id: string,
): Promise<ArrayBuffer | null> {
  const payload = split_ratchet_state_payload(bytes);
  const sealed = payload
    ? await decrypt_with_legacy_derived_keys(
        derive_ratchet_state_key_from_base,
        payload.ciphertext,
        nonce,
        ratchet_state_sync_aad(
          sync_key.user_id,
          conversation_id,
          payload.header_bytes,
        ),
      )
    : null;
  const opened =
    sealed ??
    (await decrypt_with_legacy_derived_keys(
      derive_ratchet_encryption_key_from_base,
      bytes,
      nonce,
    )) ??
    (await decrypt_aes_gcm_with_fallback(
      sync_key.compat_key,
      bytes,
      nonce,
    ).catch(() => null));

  return opened ?? null;
}

async function is_outdated_retired_copy(
  opened: Uint8Array,
  conversation_id: string,
): Promise<boolean> {
  const { kind } = decode_ratchet_state_container(
    new TextDecoder().decode(opened),
    conversation_id,
    await read_sync_floor(conversation_id),
    false,
    true,
    true,
  );

  return kind === "rolled_back" || kind === "wrong_conversation";
}

async function read_retired_state_for_merge(
  lookup: { encrypted_state: string; state_nonce: string },
  sync_key: RatchetSyncKey,
  conversation_id: string,
): Promise<SerializedState | null> {
  const opened = await open_under_retired_key(
    base64_to_array(lookup.encrypted_state),
    base64_to_array(lookup.state_nonce),
    sync_key,
    conversation_id,
  );

  if (!opened) return null;

  const bytes = new Uint8Array(opened);

  if (
    vault_requires_bound_state() &&
    !split_ratchet_state_payload(base64_to_array(lookup.encrypted_state))
  ) {
    bytes.fill(0);

    return null;
  }

  try {
    const parsed = JSON.parse(new TextDecoder().decode(bytes));

    if (parsed?.conversation_id !== conversation_id || !parsed.state) {
      return null;
    }

    return without_local_marks(parsed as SerializedState);
  } catch {
    return null;
  } finally {
    bytes.fill(0);
  }
}

async function absorb_retired_state(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
  lookup: { encrypted_state: string; state_nonce: string },
): Promise<AbsorbOutcome> {
  const local = await ratchet.serialize();
  const remote = await read_retired_state_for_merge(
    lookup,
    encryption_key,
    local.conversation_id,
  );

  if (!remote || !shares_ratchet_epoch(local.state, remote.state)) {
    return "refused";
  }

  ratchet.adopt_state(
    merge_retired_ratchet_state(local, await mark_server_copy(local, remote)),
  );
  await ratchet.advance_send_chain_to(retired_send_target(local, remote));

  return "absorbed";
}

async function open_under_sync_key(
  encrypted_state: string,
  state_nonce: string,
  sync_key: RatchetSyncKey,
  conversation_id: string,
): Promise<OpenedState | null> {
  const bytes = base64_to_array(encrypted_state);
  const nonce = base64_to_array(state_nonce);
  const decoder = new TextDecoder();
  const payload = split_ratchet_state_payload(bytes);

  if (payload) {
    const sealed = await try_decrypt(
      sync_key.state_key,
      nonce,
      payload.ciphertext,
      ratchet_state_sync_aad(
        sync_key.user_id,
        conversation_id,
        payload.header_bytes,
      ),
    );

    if (sealed) {
      return {
        plaintext: decoder.decode(sealed),
        opened_bound: true,
        header: payload.header,
      };
    }
  }

  const bound = await try_decrypt(
    sync_key.compat_key,
    nonce,
    bytes,
    ratchet_state_bound_aad(conversation_id),
  );

  if (bound) {
    return {
      plaintext: decoder.decode(bound),
      opened_bound: true,
      header: null,
    };
  }

  const unbound = await try_decrypt(sync_key.compat_key, nonce, bytes);

  return unbound
    ? {
        plaintext: decoder.decode(unbound),
        opened_bound: false,
        header: null,
      }
    : null;
}

export async function opens_under_sync_key(
  copy: UnusableServerCopy,
  sync_key: RatchetSyncKey,
): Promise<boolean> {
  return (
    (await open_under_sync_key(
      copy.encrypted_state,
      copy.state_nonce,
      sync_key,
      copy.conversation_id,
    )) !== null
  );
}

async function open_state_from_server(
  encrypted_state: string,
  state_nonce: string,
  sync_key: RatchetSyncKey,
  conversation_id: string,
): Promise<OpenedState> {
  const current = await open_under_sync_key(
    encrypted_state,
    state_nonce,
    sync_key,
    conversation_id,
  );

  if (current) return current;

  const retired = await open_under_retired_key(
    base64_to_array(encrypted_state),
    base64_to_array(state_nonce),
    sync_key,
    conversation_id,
  );

  if (retired) {
    const opened = new Uint8Array(retired);

    try {
      throw new RatchetStateRetiredKeyError(
        await is_outdated_retired_copy(opened, conversation_id),
      );
    } finally {
      opened.fill(0);
    }
  }

  throw new RatchetStateUnreadableError();
}

export interface ServerStateRead {
  state: SerializedState;
  versioned: boolean;
}

async function read_server_state(
  encrypted_state: string,
  state_nonce: string,
  encryption_key: RatchetSyncKey,
  conversation_id: string,
  local_state_present: boolean,
): Promise<SerializedState> {
  const read = await read_server_state_record(
    encrypted_state,
    state_nonce,
    encryption_key,
    conversation_id,
    local_state_present,
    false,
  );

  return read.state;
}

async function read_server_state_for_merge(
  encrypted_state: string,
  state_nonce: string,
  encryption_key: RatchetSyncKey,
  conversation_id: string,
): Promise<ServerStateRead> {
  return read_server_state_record(
    encrypted_state,
    state_nonce,
    encryption_key,
    conversation_id,
    true,
    true,
  );
}

async function read_server_state_record(
  encrypted_state: string,
  state_nonce: string,
  sync_key: RatchetSyncKey,
  conversation_id: string,
  local_state_present: boolean,
  merging: boolean,
): Promise<ServerStateRead> {
  const { plaintext, opened_bound, header } = await open_state_from_server(
    encrypted_state,
    state_nonce,
    sync_key,
    conversation_id,
  );
  const confirmed = await read_sync_floor(conversation_id);
  const sealed = local_state_present
    ? await read_sync_counter(RATCHET_SYNC_SEALED_PREFIX, conversation_id)
    : 0;
  const floor = !local_state_present
    ? confirmed
    : merging
      ? sealed > confirmed
        ? confirmed + 1
        : confirmed
      : Math.max(confirmed, sealed);
  const established = floor > 0 || local_state_present;
  const decoded = decode_ratchet_state_container(
    plaintext,
    conversation_id,
    floor,
    opened_bound,
    established,
    merging && !opened_bound,
  );

  if (decoded.kind !== "accepted") {
    const own_pending_write =
      merging &&
      decoded.kind === "rolled_back" &&
      sealed > confirmed &&
      decode_ratchet_state_container(
        plaintext,
        conversation_id,
        confirmed,
        opened_bound,
        established,
        !opened_bound,
      ).kind === "accepted";

    throw new RatchetStateRefusedError(decoded.kind, own_pending_write);
  }

  if (!header && vault_requires_bound_state()) {
    throw new RatchetStateLegacyCopyError();
  }

  if (header) bound_server_copies.add(conversation_id);

  if (
    header &&
    !header_matches_state(header, decoded.state, decoded.sync_version)
  ) {
    throw new Error("Synced ratchet state refused: header_mismatch");
  }

  const versioned = decoded.sync_version !== null;

  if (versioned || !established) {
    await raise_sync_floor(
      conversation_id,
      decoded.sync_version ?? 1,
      sync_key,
    );
  }

  return { state: without_local_marks(decoded.state), versioned };
}

async function has_local_state(conversation_id: string): Promise<boolean> {
  try {
    return Boolean(await load_ratchet_state(conversation_id));
  } catch {
    return true;
  }
}

function sealing_owner(): string | null {
  try {
    return get_vault_owner_id();
  } catch {
    return null;
  }
}

async function seal_state_for_server(
  ratchet: DoubleRatchet,
  sync_key: RatchetSyncKey,
): Promise<EncryptedStatePayload & { sync_version: number }> {
  const since = account_write_epoch();
  const owner = sealing_owner();
  const conversation_id = ratchet.get_conversation_id();
  const sync_version = next_sync_version(
    Math.max(
      await read_sync_floor(conversation_id),
      await read_sync_counter(RATCHET_SYNC_SEALED_PREFIX, conversation_id),
    ),
  );
  const serialized = await ratchet.serialize();
  const container = encode_ratchet_state_container(
    without_local_marks(serialized),
    sync_version,
  );
  const sealed = (await ratchet_sync_writes_bound(
    bound_server_copies.has(conversation_id),
  ))
    ? await encrypt_state_for_server(
        container,
        { epoch: serialized.state.epoch ?? 0, sync_version },
        sync_key,
        conversation_id,
      )
    : await encrypt_legacy_state_for_server(container, sync_key);

  await raise_sync_counter(
    RATCHET_SYNC_SEALED_PREFIX,
    conversation_id,
    sync_version,
    since,
    owner,
  );

  return { ...sealed, sync_version };
}

const handed_off_syncs = new WeakSet<DoubleRatchet>();

export function hand_off_sync(ratchet: DoubleRatchet): void {
  handed_off_syncs.add(ratchet);
}

const sync_locks = new Map<string, Promise<number>>();
const sync_lock_owners = new Map<string, symbol>();
const known_server_versions = new Map<string, number>();

export function reset_ratchet_sync_memory(): void {
  known_server_versions.clear();
  not_found_cache.clear();
  unreadable_rows.clear();
  bound_server_copies.clear();
}

const MAX_SYNC_ATTEMPTS = 4;

async function put_state(
  conversation_id_b64: string,
  encrypted_state: string,
  state_nonce: string,
  expected_version: number,
) {
  return api_client.put<RatchetStateResponse>(`${API_BASE}/state`, {
    conversation_id: conversation_id_b64,
    encrypted_state,
    state_nonce,
    expected_version,
  });
}

async function post_state(
  conversation_id_b64: string,
  encrypted_state: string,
  state_nonce: string,
) {
  return api_client.post<RatchetStateResponse>(`${API_BASE}/state`, {
    conversation_id: conversation_id_b64,
    encrypted_state,
    state_nonce,
  });
}

type LookupResult =
  | {
      kind: "found";
      version: number;
      encrypted_state: string;
      state_nonce: string;
    }
  | { kind: "not_found" }
  | { kind: "error"; message: string };

function request_state(conversation_id_b64: string, fresh: boolean) {
  return api_client.get<RatchetStateResponse>(
    `${API_BASE}/state/${encodeURIComponent(conversation_id_b64)}`,
    fresh ? { cache_ttl: 0, skip_cache: true, skip_dedup: true } : undefined,
  );
}

async function lookup_server_state(
  conversation_id_b64: string,
): Promise<LookupResult> {
  const response = await request_state(conversation_id_b64, true);

  if (response.code === "NOT_FOUND") return { kind: "not_found" };

  if (response.error || !response.data) {
    return { kind: "error", message: response.error || "lookup failed" };
  }

  return {
    kind: "found",
    version: response.data.state_version,
    encrypted_state: response.data.encrypted_state,
    state_nonce: response.data.state_nonce,
  };
}

type AbsorbOutcome = "absorbed" | "refused" | "unreadable";

async function absorb_server_state(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
  lookup: Pick<
    Extract<LookupResult, { kind: "found" }>,
    "encrypted_state" | "state_nonce"
  >,
  still_current: () => boolean,
): Promise<AbsorbOutcome> {
  try {
    const local = await ratchet.serialize();
    const remote = await read_server_state_for_merge(
      lookup.encrypted_state,
      lookup.state_nonce,
      encryption_key,
      local.conversation_id,
    );

    const server_copy = await mark_server_copy(local, remote.state);

    if (!still_current()) return "refused";

    const archived = await archive_session_left_by_merge(
      local,
      server_copy,
      remote.versioned,
      encryption_key.user_id,
    );

    ratchet.adopt_state(
      merge_ratchet_states(local, server_copy, remote.versioned, archived),
    );

    return "absorbed";
  } catch (error) {
    if (error instanceof RatchetArchiveUnavailableError) throw error;

    if (error instanceof RatchetStateRetiredKeyError) {
      return absorb_retired_state(ratchet, encryption_key, lookup).catch(
        () => "refused" as const,
      );
    }

    return error instanceof RatchetStateUnreadableError
      ? "unreadable"
      : "refused";
  }
}

async function absorb_or_refuse_overwrite(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
  lookup: Pick<
    Extract<LookupResult, { kind: "found" }>,
    "encrypted_state" | "state_nonce"
  >,
  still_current: () => boolean,
): Promise<void> {
  const outcome = await absorb_server_state(
    ratchet,
    encryption_key,
    lookup,
    still_current,
  );

  if (outcome === "unreadable") throw new RatchetStateUnreadableError();

  if (outcome === "absorbed" && still_current()) {
    await save_ratchet_state(ratchet, null, encryption_key.user_id).catch(
      () => undefined,
    );
  }
}

async function assert_upload_owner(
  ratchet: DoubleRatchet,
  sync_key: RatchetSyncKey,
): Promise<void> {
  assert_session_owner(
    await capture_session_owner(),
    ratchet,
    sync_key.user_id,
  );
}

async function do_sync(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
  still_current: () => boolean,
  initial_version_hint?: number,
): Promise<number> {
  const conversation_id = ratchet.get_conversation_id();
  const conversation_id_b64 = array_to_base64(
    new TextEncoder().encode(conversation_id),
  );

  let known_version =
    initial_version_hint ?? known_server_versions.get(conversation_id);

  const stop_after_account_change = () => {
    if (!still_current()) throw new RatchetStateLookupUnavailableError();
  };
  const note_server_version = (version: number) => {
    if (still_current()) known_server_versions.set(conversation_id, version);
  };

  let last_error = "Failed to sync ratchet state";

  for (let attempt = 0; attempt < MAX_SYNC_ATTEMPTS; attempt++) {
    if (known_version === undefined) {
      const lookup = await lookup_server_state(conversation_id_b64);

      if (lookup.kind === "error") {
        last_error = lookup.message;
        continue;
      }

      if (lookup.kind === "not_found") {
        stop_after_account_change();

        const sealed = await seal_state_for_server(ratchet, encryption_key);
        await assert_upload_owner(ratchet, encryption_key);

        stop_after_account_change();

        const response = await post_state(
          conversation_id_b64,
          sealed.encrypted_state,
          sealed.state_nonce,
        );

        if (!response.error && response.data) {
          note_server_version(response.data.state_version);
          not_found_cache.delete(conversation_id);
          await raise_sync_floor(
            conversation_id,
            sealed.sync_version,
            encryption_key,
          );

          return response.data.state_version;
        }

        last_error = response.error || "store failed";

        const recheck = await lookup_server_state(conversation_id_b64);

        if (recheck.kind === "found") {
          await absorb_or_refuse_overwrite(
            ratchet,
            encryption_key,
            recheck,
            still_current,
          );
          known_version = recheck.version;
        }

        continue;
      } else {
        await absorb_or_refuse_overwrite(
          ratchet,
          encryption_key,
          lookup,
          still_current,
        );
        known_version = lookup.version;
      }
    }

    stop_after_account_change();

    const sealed = await seal_state_for_server(ratchet, encryption_key);
    await assert_upload_owner(ratchet, encryption_key);

    stop_after_account_change();

    const put_response = await put_state(
      conversation_id_b64,
      sealed.encrypted_state,
      sealed.state_nonce,
      known_version,
    );

    if (!put_response.error && put_response.data) {
      note_server_version(put_response.data.state_version);
      await raise_sync_floor(
        conversation_id,
        sealed.sync_version,
        encryption_key,
      );

      return put_response.data.state_version;
    }

    last_error = put_response.error || "update failed";

    const recheck = await lookup_server_state(conversation_id_b64);

    if (recheck.kind === "not_found") {
      known_version = undefined;
      continue;
    }

    if (recheck.kind === "error") {
      continue;
    }

    if (recheck.version === known_version) {
      await new Promise((r) => setTimeout(r, 50 * (attempt + 1)));
    } else {
      await absorb_or_refuse_overwrite(
        ratchet,
        encryption_key,
        recheck,
        still_current,
      );
    }

    known_version = recheck.version;
  }

  throw new Error(last_error);
}

export async function sync_ratchet_to_server(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
  server_version?: number,
): Promise<number> {
  const conversation_id = ratchet.get_conversation_id();

  if (handed_off_syncs.has(ratchet)) {
    return known_server_versions.get(conversation_id) ?? 0;
  }

  const epoch = sync_epoch();
  const pending = sync_locks.get(conversation_id);

  const run = (async () => {
    if (pending) {
      try {
        await pending;
      } catch {
        /* ignore prior failure and retry with a fresh sync */
      }
    }

    return do_sync(
      ratchet,
      encryption_key,
      () => same_account_open(epoch, encryption_key.user_id),
      server_version,
    );
  })();

  const lock_owner = Symbol();

  sync_locks.set(conversation_id, run);
  sync_lock_owners.set(conversation_id, lock_owner);

  try {
    return await run;
  } finally {
    if (sync_lock_owners.get(conversation_id) === lock_owner) {
      sync_locks.delete(conversation_id);
      sync_lock_owners.delete(conversation_id);
    }
  }
}

async function fetch_server_state_record(
  conversation_id: string,
  fresh = false,
  retry_owner?: string,
): Promise<RatchetStateResponse | null> {
  const now = Date.now();
  const cached_not_found = not_found_cache.get(conversation_id);

  if (cached_not_found !== undefined && now < cached_not_found) {
    return null;
  }

  const conversation_id_b64 = array_to_base64(
    new TextEncoder().encode(conversation_id),
  );

  const epoch = retry_owner ? get_vault_account_epoch() : null;
  let response = await request_state(conversation_id_b64, fresh);

  if (retry_owner && get_vault_account_epoch() !== epoch) {
    throw new RatchetStateLookupUnavailableError();
  }

  if (
    retry_owner &&
    response.error &&
    response.retry_after_secs === undefined &&
    (response.code === "NETWORK_ERROR" ||
      response.status === 502 ||
      response.status === 503 ||
      response.status === 504)
  ) {
    const still_current = () =>
      get_vault_account_epoch() === epoch &&
      get_vault_owner_id() === retry_owner;

    if (!still_current()) throw new RatchetStateLookupUnavailableError();
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (!still_current()) throw new RatchetStateLookupUnavailableError();
    response = await request_state(conversation_id_b64, true);
    if (!still_current()) throw new RatchetStateLookupUnavailableError();
  }

  if (response.code === "NOT_FOUND") {
    not_found_cache.set(conversation_id, now + NOT_FOUND_TTL_MS);
    trim_map_to_size(not_found_cache, MAX_CONVERSATION_CACHE);

    return null;
  }

  if (response.error || !response.data) {
    if (is_lookup_unsettled(response)) {
      throw new RatchetStateLookupUnavailableError();
    }

    throw new Error(response.error || "Failed to load ratchet state");
  }

  return response.data;
}

function deserialize_or_null(
  serialized: SerializedState,
): DoubleRatchet | null {
  try {
    return DoubleRatchet.deserialize(serialized);
  } catch (error) {
    if (error instanceof Error && error.name === "InvalidRatchetStateError") {
      return null;
    }
    throw error;
  }
}

export async function load_ratchet_from_server(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
): Promise<{ ratchet: DoubleRatchet; version: number } | null> {
  const record = await fetch_server_state_record(conversation_id);

  if (!record) return null;

  const serialized = await read_server_state(
    record.encrypted_state,
    record.state_nonce,
    encryption_key,
    conversation_id,
    await has_local_state(conversation_id),
  );
  const ratchet = deserialize_or_null(serialized);

  if (!ratchet) return null;

  return { ratchet, version: record.state_version };
}

interface ListedRatchetState {
  conversation_id: string;
  version: number;
  updated_at: string;
  encrypted_state?: string;
  state_nonce?: string;
}

const MISPLACED_COPY_KINDS = ["rolled_back", "wrong_conversation", "unbound"];

function is_misplaced_copy(error: unknown): boolean {
  return (
    error instanceof RatchetStateRefusedError &&
    !error.own_pending_write &&
    MISPLACED_COPY_KINDS.includes(error.kind)
  );
}

export async function load_ratchet_for_merge(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
  retry_transient = false,
): Promise<ServerStateRead | null> {
  const record = await fetch_server_state_record(
    conversation_id,
    true,
    retry_transient ? encryption_key.user_id : undefined,
  );

  if (!record) return null;

  try {
    return await read_server_state_for_merge(
      record.encrypted_state,
      record.state_nonce,
      encryption_key,
      conversation_id,
    );
  } catch (error) {
    const opened = is_misplaced_copy(error);

    if (!opened && !(error instanceof RatchetStateUnreadableError)) {
      throw error;
    }

    throw new RatchetStateUnusableCopyError({
      conversation_id,
      encrypted_state: record.encrypted_state,
      state_nonce: record.state_nonce,
      version: record.state_version,
      opened,
      older:
        error instanceof RatchetStateRefusedError &&
        error.kind === "rolled_back",
    });
  }
}

async function read_send_evidence(
  conversation_id: string,
): Promise<{ floor: number; sealed: number }> {
  try {
    return {
      floor: await read_known_sync_floor(conversation_id),
      sealed: await read_known_sync_counter(
        RATCHET_SYNC_SEALED_PREFIX,
        conversation_id,
      ),
    };
  } catch {
    throw new RatchetStateUnconfirmedError();
  }
}

export async function read_send_evidence_floor(
  conversation_id: string,
): Promise<number> {
  const { floor, sealed } = await read_send_evidence(conversation_id);

  return Math.max(floor, sealed);
}

const OLDER_COPY_RETRY_DELAYS_MS = [250, 750];

async function load_settled_ratchet_for_merge(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
): Promise<ServerStateRead | null> {
  const epoch = sync_epoch();

  for (const delay of OLDER_COPY_RETRY_DELAYS_MS) {
    try {
      return await load_ratchet_for_merge(
        conversation_id,
        encryption_key,
        true,
      );
    } catch (error) {
      if (!(error instanceof RatchetStateUnusableCopyError)) throw error;
      if (!error.copy.older) throw error;
    }

    await new Promise((resolve) => setTimeout(resolve, delay));

    if (!same_account_open(epoch, encryption_key.user_id)) {
      throw new RatchetStateUnconfirmedError();
    }
  }

  return load_ratchet_for_merge(conversation_id, encryption_key, true);
}

export async function confirm_server_state_for_send(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
  ratchet: DoubleRatchet,
): Promise<ServerStateRead | null> {
  const { floor, sealed } = await read_send_evidence(conversation_id);

  if (floor === 0) {
    return read_unconfirmed_conversation(
      conversation_id,
      encryption_key,
      ratchet,
      sealed === 0,
    );
  }

  not_found_cache.delete(conversation_id);

  let read: ServerStateRead | null;

  try {
    read = await load_settled_ratchet_for_merge(
      conversation_id,
      encryption_key,
    );
  } catch (error) {
    return settle_confirm_error(error, ratchet, encryption_key);
  }

  if (!read) throw new RatchetStateMissingError();

  return read;
}

async function settle_confirm_error(
  error: unknown,
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
): Promise<ServerStateRead | null> {
  if (error instanceof RatchetLookupUnavailableError) throw error;
  if (error instanceof RatchetStateLegacyCopyError) return null;
  if (
    (error instanceof RatchetStateRetiredKeyError && !error.outdated) ||
    (error instanceof RatchetStateRefusedError && error.own_pending_write)
  ) {
    return reupload_before_send(ratchet, encryption_key);
  }

  if (error instanceof RatchetStateRetiredKeyError) {
    start_outdated_copy_repair(ratchet.get_conversation_id(), encryption_key);
  }

  throw new RatchetStateUnconfirmedError();
}

const UNCONFIRMED_LOOKUP_RETRY_DELAYS_MS = [250, 750];

async function read_unconfirmed_conversation(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
  ratchet: DoubleRatchet,
  never_uploaded: boolean,
): Promise<ServerStateRead | null> {
  if (!never_uploaded) not_found_cache.delete(conversation_id);

  for (const delay of [...UNCONFIRMED_LOOKUP_RETRY_DELAYS_MS, null]) {
    try {
      return await load_ratchet_for_merge(conversation_id, encryption_key);
    } catch (error) {
      if (!(error instanceof RatchetLookupUnavailableError)) {
        if (never_uploaded) return null;

        return settle_confirm_error(error, ratchet, encryption_key);
      }
      if (delay === null) {
        if (never_uploaded) return null;
        throw error;
      }

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  return null;
}

export async function confirm_without_sync_key(
  conversation_id: string,
): Promise<null> {
  if ((await read_send_evidence_floor(conversation_id)) > 0) {
    throw new RatchetStateUnconfirmedError();
  }

  return null;
}

async function reupload_before_send(
  ratchet: DoubleRatchet,
  encryption_key: RatchetSyncKey,
): Promise<ServerStateRead> {
  try {
    await sync_ratchet_to_server(ratchet, encryption_key);
  } catch {
    throw new RatchetStateUnconfirmedError();
  }

  return { state: await ratchet.serialize(), versioned: true };
}

async function load_listed_ratchet_state(
  listed: ListedRatchetState,
  encryption_key: RatchetSyncKey,
): Promise<{ ratchet: DoubleRatchet; version: number } | null> {
  if (!listed.encrypted_state || !listed.state_nonce) {
    return load_ratchet_from_server(listed.conversation_id, encryption_key);
  }

  const serialized = await read_server_state(
    listed.encrypted_state,
    listed.state_nonce,
    encryption_key,
    listed.conversation_id,
    await has_local_state(listed.conversation_id),
  );

  const ratchet = deserialize_or_null(serialized);

  if (!ratchet) return null;

  return { ratchet, version: listed.version };
}

async function absorb_listed_into_local(
  local_ratchet: DoubleRatchet,
  listed: ListedRatchetState,
  encryption_key: RatchetSyncKey,
  still_current: () => boolean,
): Promise<DoubleRatchet | null> {
  const record =
    listed.encrypted_state && listed.state_nonce
      ? {
          encrypted_state: listed.encrypted_state,
          state_nonce: listed.state_nonce,
        }
      : await fetch_server_state_record(listed.conversation_id);

  if (!record) return null;

  const local = await local_ratchet.serialize();
  const remote = await read_server_state_for_merge(
    record.encrypted_state,
    record.state_nonce,
    encryption_key,
    listed.conversation_id,
  );

  const server_copy = await mark_server_copy(local, remote.state);

  if (!still_current()) return null;

  const archived = await archive_session_left_by_merge(
    local,
    server_copy,
    remote.versioned,
    encryption_key.user_id,
  );

  local_ratchet.adopt_state(
    merge_ratchet_states(local, server_copy, remote.versioned, archived),
  );

  return local_ratchet;
}

export async function list_server_ratchet_states(
  _encryption_key: RatchetSyncKey,
): Promise<ListedRatchetState[]> {
  const response = await api_client.get<RatchetStateResponse[]>(
    `${API_BASE}/states`,
  );

  if (response.error || !response.data) {
    throw new Error(response.error || "Failed to list ratchet states");
  }

  return response.data.map((r) => ({
    conversation_id: new TextDecoder().decode(
      base64_to_array(r.conversation_id),
    ),
    version: r.state_version,
    updated_at: r.updated_at,
    encrypted_state: r.encrypted_state,
    state_nonce: r.state_nonce,
  }));
}

interface SyncResult {
  synced: string[];
  conflicts: string[];
  errors: Array<{ conversation_id: string; error: string }>;
}

function sync_epoch(): number | null {
  try {
    return get_vault_account_epoch();
  } catch {
    return null;
  }
}

function same_account_open(epoch: number | null, user_id: string): boolean {
  const owner = sealing_owner();

  return sync_epoch() === epoch && (owner === null || owner === user_id);
}

async function lists_outdated_retired_copy(
  listed: ListedRatchetState,
  encryption_key: RatchetSyncKey,
): Promise<boolean> {
  if (!listed.encrypted_state || !listed.state_nonce) return false;

  const row_key = `${encryption_key.user_id}:${get_fallback_key_set_epoch()}:${listed.version}:${listed.conversation_id}`;

  if (Date.now() < (unreadable_rows.get(row_key) ?? 0)) return false;

  try {
    await open_state_from_server(
      listed.encrypted_state,
      listed.state_nonce,
      encryption_key,
      listed.conversation_id,
    );

    return false;
  } catch (error) {
    if (error instanceof RatchetStateUnreadableError) {
      unreadable_rows.set(row_key, Date.now() + UNREADABLE_ROW_TTL_MS);
      trim_map_to_size(unreadable_rows, MAX_CONVERSATION_CACHE);
    }

    return error instanceof RatchetStateRetiredKeyError && error.outdated;
  }
}

async function sync_one_conversation(
  conversation_id: string,
  server_info: ListedRatchetState | undefined,
  encryption_key: RatchetSyncKey,
  result: SyncResult,
  still_current: () => boolean,
): Promise<void> {
  if (!still_current()) return;

  const save = async (ratchet: DoubleRatchet) => {
    if (!still_current()) return;

    ratchet.mark_synced();
    await save_ratchet_state(ratchet, null, encryption_key.user_id);
    result.synced.push(conversation_id);
  };
  const local_ratchet = await load_ratchet_state(conversation_id);

  if (!still_current()) return;

  if (!local_ratchet) {
    if (!server_info) return;

    const loaded = await load_listed_ratchet_state(server_info, encryption_key);

    if (loaded) await save(loaded.ratchet);

    return;
  }

  if (!server_info) {
    await sync_ratchet_to_server(local_ratchet, encryption_key).catch(
      (error) => {
        if (still_current()) throw error;
      },
    );
    await save(local_ratchet);
  } else if (
    local_ratchet.is_dirty_since_sync() ||
    (await lists_outdated_retired_copy(server_info, encryption_key))
  ) {
    try {
      if (server_info.encrypted_state && server_info.state_nonce) {
        await absorb_or_refuse_overwrite(
          local_ratchet,
          encryption_key,
          {
            encrypted_state: server_info.encrypted_state,
            state_nonce: server_info.state_nonce,
          },
          still_current,
        );
      }

      if (!still_current()) return;

      await sync_ratchet_to_server(
        local_ratchet,
        encryption_key,
        server_info.version,
      );
      await save(local_ratchet);
    } catch {
      if (still_current()) result.conflicts.push(conversation_id);
    }
  } else if (server_info.version > local_ratchet.get_state_version()) {
    const absorbed = await absorb_listed_into_local(
      local_ratchet,
      server_info,
      encryption_key,
      still_current,
    );

    if (absorbed) await save(absorbed);
  }
}

const OUTDATED_COPY_REPAIR_PAUSE_MS = 60 * 1000;
const outdated_copy_repairs = new Map<string, number>();

async function repair_outdated_copy(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
  still_current: () => boolean,
): Promise<boolean> {
  if (!still_current()) return false;

  const lookup = await lookup_server_state(
    array_to_base64(new TextEncoder().encode(conversation_id)),
  );

  if (lookup.kind !== "found") return false;

  const result: SyncResult = { synced: [], conflicts: [], errors: [] };

  await sync_one_conversation(
    conversation_id,
    {
      conversation_id,
      version: lookup.version,
      updated_at: "",
      encrypted_state: lookup.encrypted_state,
      state_nonce: lookup.state_nonce,
    },
    encryption_key,
    result,
    still_current,
  );

  return result.conflicts.length === 0;
}

function start_outdated_copy_repair(
  conversation_id: string,
  encryption_key: RatchetSyncKey,
): void {
  const epoch = sync_epoch();
  const repair_key = `${encryption_key.user_id}:${epoch}:${conversation_id}`;

  if (Date.now() < (outdated_copy_repairs.get(repair_key) ?? 0)) return;

  outdated_copy_repairs.set(repair_key, Infinity);
  trim_map_to_size(outdated_copy_repairs, MAX_CONVERSATION_CACHE);

  void run_serialized_for_conversation(conversation_id, () =>
    repair_outdated_copy(conversation_id, encryption_key, () =>
      same_account_open(epoch, encryption_key.user_id),
    ),
  )
    .catch(() => false)
    .then((repaired) => {
      if (repaired) {
        outdated_copy_repairs.delete(repair_key);
      } else {
        outdated_copy_repairs.set(
          repair_key,
          Date.now() + OUTDATED_COPY_REPAIR_PAUSE_MS,
        );
      }
    });
}

export async function sync_all_ratchet_states(
  encryption_key: RatchetSyncKey,
): Promise<SyncResult> {
  const result: SyncResult = { synced: [], conflicts: [], errors: [] };
  const epoch = sync_epoch();
  const still_current = () => same_account_open(epoch, encryption_key.user_id);

  try {
    const server_states = await list_server_ratchet_states(encryption_key);
    const server_map = new Map(
      server_states.map((s) => [s.conversation_id, s]),
    );

    const local_states = await import("./ratchet_state_store").then((m) =>
      m.list_ratchet_conversations(),
    );
    const conversation_ids = [
      ...new Set([...local_states, ...server_map.keys()]),
    ];

    for (const conversation_id of conversation_ids) {
      if (!still_current()) break;

      try {
        await run_serialized_for_conversation(conversation_id, () =>
          sync_one_conversation(
            conversation_id,
            server_map.get(conversation_id),
            encryption_key,
            result,
            still_current,
          ),
        );
      } catch (e) {
        result.errors.push({
          conversation_id,
          error: user_facing_error(e, "Unknown error"),
        });
      }
    }
  } catch (e) {
    result.errors.push({
      conversation_id: "_global",
      error: user_facing_error(e, "Failed to sync ratchet states"),
    });
  }

  return result;
}

export async function derive_ratchet_encryption_key_from_base(
  key_material: CryptoKey,
): Promise<CryptoKey> {
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      salt: new TextEncoder().encode("Aster Mail_Ratchet_State_Encryption"),
      info: new TextEncoder().encode("ratchet_state_key"),
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function derive_ratchet_state_key_from_base(
  key_material: CryptoKey,
): Promise<CryptoKey> {
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      salt: new TextEncoder().encode("Aster Mail_Ratchet_State_Sync"),
      info: new TextEncoder().encode("ratchet_state_sync_key_v3"),
      hash: HASH_ALG,
    },
    key_material,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function import_hkdf_base(master_key: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", master_key, "HKDF", false, [
    "deriveKey",
  ]);
}

export async function derive_ratchet_encryption_key(
  master_key: Uint8Array,
): Promise<CryptoKey> {
  return derive_ratchet_encryption_key_from_base(
    await import_hkdf_base(master_key),
  );
}

export async function derive_ratchet_sync_key(
  master_key: Uint8Array,
  user_id: string,
): Promise<RatchetSyncKey> {
  if (!user_id) throw new Error("Ratchet sync needs an account");

  const base = await import_hkdf_base(master_key);

  return note_sync_floor_origin({
    state_key: await derive_ratchet_state_key_from_base(base),
    compat_key: await derive_ratchet_encryption_key_from_base(base),
    user_id,
  });
}
