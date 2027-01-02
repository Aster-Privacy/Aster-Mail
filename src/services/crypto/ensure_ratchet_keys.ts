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
import { get_current_account } from "../account_manager";
import { api_client } from "../api/client";

import { array_to_base64, base64_to_array } from "./base64";
import {
  encrypt_vault,
  decrypt_vault,
  type EncryptedVault,
} from "./key_manager";
import {
  list_ratchet_key_sets,
  type RatchetKeySet,
} from "./key_manager_core";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  is_vault_owned_by,
  store_vault_in_memory,
  get_passphrase_from_memory,
} from "./memory_key_store";
import {
  generate_ratchet_keys,
  generate_pq_identity_keys,
  derive_pq_identity_from_seed,
} from "./ratchet_manager";
import { upload_prekey_bundle_result } from "./ratchet_prekey_bundle";
import { capture_publish_owner } from "./publish_owner";
import { ensure_lane_key_current } from "./ratchet_lane_key_store";
import {
  carry_displaced_ratchet_keys,
  current_ratchet_key_set,
  merge_ratchet_key_history,
  retain_replaced_pq_secret,
  retain_replaced_ratchet_keys,
  vault_holds_ratchet_keys,
} from "./ratchet_key_continuity";
import {
  clear_all_ratchet_states,
  prune_ratchet_archives,
} from "./ratchet_state_store";
import {
  ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS,
  report_again_after,
  report_envelope_capability_if_due,
} from "./envelope_capability";
import { with_vault_write_lock } from "./vault_write_lock";
import { complete_p256_private_jwk } from "./p256_jwk";
import {
  fetch_history_vaults,
  recover_ratchet_keys_from_history_locked,
} from "./vault_key_recovery";
import {
  KEY_HISTORY_FULL,
  open_vault_for_write,
  write_vault_merged,
} from "./vault_cas_write";
import { published_bundle_needs_resigning } from "./published_signing_key";
import { is_account_bound_bundle_current } from "./handshake_keys/account_bound_publication";
import { track_own_report } from "./handshake_keys/own_version_report";
import { hold_vault_open_floor } from "./vault_open_floor_check";
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";
import {
  accept_recovered_vault,
  server_reports_new_recovery,
  is_rolled_back_vault,
} from "./vault_generation";

import { ignore_error } from "@/lib/ignore_error";

function get_stored_account_vault(
  user_id: string,
): { encrypted_vault: string; vault_nonce: string } | null {
  try {
    const encrypted_vault = localStorage.getItem(
      `astermail_encrypted_vault_${user_id}`,
    );
    const vault_nonce = localStorage.getItem(
      `astermail_vault_nonce_${user_id}`,
    );

    return encrypted_vault && vault_nonce
      ? { encrypted_vault, vault_nonce }
      : null;
  } catch {
    return null;
  }
}

async function passphrase_matches_account(
  user_id: string,
  passphrase: string,
  expected_identity_key: string,
): Promise<boolean> {
  const stored = get_stored_account_vault(user_id);

  if (!stored) return false;

  try {
    const decrypted = await decrypt_vault(
      stored.encrypted_vault,
      stored.vault_nonce,
      passphrase,
    );

    return decrypted.identity_key === expected_identity_key;
  } catch {
    return false;
  }
}

export async function verify_vault_roundtrip(
  encrypted_vault: string,
  vault_nonce: string,
  passphrase: string,
  expected_identity_key: string,
): Promise<boolean> {
  try {
    const decrypted = await decrypt_vault(
      encrypted_vault,
      vault_nonce,
      passphrase,
    );

    return decrypted.identity_key === expected_identity_key;
  } catch {
    return false;
  }
}

export async function push_vault_to_server(
  encrypted_vault: string,
  vault_nonce: string,
  expected_user_id: string,
  vault_format?: number,
  vault?: EncryptedVault | null,
  base?: EncryptedVault | null,
  required_rotation: boolean = false,
  key_repair: boolean = required_rotation,
): Promise<EncryptedVault | null> {
  const current_account = await get_current_account();

  if (current_account?.user?.id !== expected_user_id) return null;

  const opened = await open_vault_for_write(
    encrypted_vault,
    vault_nonce,
    vault,
  );

  if (!opened) return null;

  const result = await write_vault_merged({
    next: opened.next,
    base,
    passphrase: opened.passphrase,
    user_id: expected_user_id,
    vault_format,
    preserve_pq_prekeys: true,
    required_rotation,
    key_repair,
  });

  if (result.status === "written") return result.vault;

  const reason = result.status === "failed" ? result.error : undefined;
  const refused = reason === KEY_HISTORY_FULL || reason === "roundtrip_failed";

  if (!refused) start_repair_wait(expected_user_id, UNREACHABLE_RETRY_MS);

  ignore_error(
    `services/crypto/ensure_ratchet_keys:push_vault:${refused ? reason : result.status}`,
  );

  return null;
}

interface KeyRun {
  owner: string | null;
  done: Promise<boolean>;
}

let in_flight: KeyRun | null = null;
let archives_pruned_at = 0;

const ARCHIVE_PRUNE_INTERVAL_MS = 6 * 60 * 60 * 1000;

const REPAIR_RETRY_MS = 10 * 60 * 1000;

const UNREACHABLE_RETRY_MS = 60 * 1000;

interface RepairWait {
  until: number;
  account_epoch: number;
  vault_nonce?: string;
}

const repair_waits = new Map<string, RepairWait>();

function start_repair_wait(user_id: string, wait_ms: number): void {
  repair_waits.set(user_id, {
    until: Date.now() + wait_ms,
    account_epoch: get_vault_account_epoch(),
    vault_nonce: get_stored_account_vault(user_id)?.vault_nonce,
  });
}

function repair_is_waiting(user_id: string): boolean {
  const wait = repair_waits.get(user_id);

  return (
    !!wait &&
    Date.now() < wait.until &&
    wait.account_epoch === get_vault_account_epoch() &&
    wait.vault_nonce === get_stored_account_vault(user_id)?.vault_nonce
  );
}

async function report_capability(): Promise<void> {
  try {
    const account = await get_current_account();
    const user_id = account?.user?.id;

    if (!user_id) return;

    const lane_vault = get_vault_from_memory();

    if (
      lane_vault?.ratchet_identity_key &&
      lane_vault.ratchet_identity_public
    ) {
      await ensure_lane_key_current(
        lane_vault.ratchet_identity_key,
        lane_vault.ratchet_identity_public,
      ).catch(() => false);
    }

    if (Date.now() - archives_pruned_at >= ARCHIVE_PRUNE_INTERVAL_MS) {
      archives_pruned_at = Date.now();
      await prune_ratchet_archives().catch(() => undefined);
    }

    const result = await report_envelope_capability_if_due(user_id);

    if (!result || result.identity_verified) return;

    report_again_after(user_id, REPAIR_RETRY_MS);

    const is_repaired = await with_vault_write_lock(async () => {
      const freshness = await sync_vault_with_server();

      if (freshness.status === "unverified") return false;

      const vault =
        freshness.status === "adopted"
          ? freshness.vault
          : get_vault_from_memory();

      return vault ? upload_prekey_bundle_with_retry(vault) : false;
    });

    if (is_repaired) {
      report_again_after(user_id, ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS);
    }
  } catch {
    return;
  }
}

function current_owner(): string | null {
  try {
    return capture_publish_owner();
  } catch {
    return null;
  }
}

function share_run(
  owner: string | null,
  work: Promise<boolean>,
): Promise<boolean> {
  const entry: KeyRun = {
    owner,
    done: work.finally(() => {
      if (in_flight === entry) in_flight = null;
    }),
  };

  in_flight = entry;

  return entry.done;
}

export async function ensure_ratchet_keys(): Promise<boolean> {
  const owner = current_owner();

  if (in_flight?.owner === owner) return in_flight.done;

  const done = share_run(owner, run());

  track_own_report(done.catch(() => false).then(report_capability));

  return done;
}

export async function rotate_shared_ratchet_identity(): Promise<boolean> {
  const owner = current_owner();

  if (in_flight) await in_flight.done.catch(() => false);

  return share_run(
    owner,
    with_vault_write_lock(async () =>
      current_owner() === owner
        ? run_locked_with_vault(get_vault_from_memory(), true, true)
        : false,
    ),
  );
}

function base64url_to_bytes(b64url: string): Uint8Array {
  const b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = b64.padEnd(b64.length + ((4 - (b64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

async function keypairs_consistent(
  jwk_string: string,
  public_b64: string,
): Promise<boolean> {
  try {
    const jwk = complete_p256_private_jwk(JSON.parse(jwk_string));

    if (!jwk.x || !jwk.y || !jwk.d) return false;

    const x = base64url_to_bytes(jwk.x);
    const y = base64url_to_bytes(jwk.y);

    if (x.length !== 32 || y.length !== 32) return false;

    const derived = new Uint8Array(65);

    derived[0] = 0x04;
    derived.set(x, 1);
    derived.set(y, 33);

    const stored = base64_to_array(public_b64);

    if (stored.length !== 65) return false;

    for (let i = 0; i < 65; i++) {
      if (derived[i] !== stored[i]) return false;
    }

    const stored_public = await crypto.subtle.importKey(
      "raw",
      stored,
      { name: "ECDH", namedCurve: "P-256" },
      false,
      [],
    );

    const jwk_private = await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "ECDH", namedCurve: "P-256" },
      false,
      ["deriveBits"],
    );

    const temp = await crypto.subtle.generateKey(
      { name: "ECDH", namedCurve: "P-256" },
      false,
      ["deriveBits"],
    );

    const [dh_a, dh_b] = await Promise.all([
      crypto.subtle.deriveBits(
        { name: "ECDH", public: stored_public },
        temp.privateKey,
        256,
      ),
      crypto.subtle.deriveBits(
        { name: "ECDH", public: temp.publicKey },
        jwk_private,
        256,
      ),
    ]);

    const a = new Uint8Array(dh_a);
    const b = new Uint8Array(dh_b);

    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }

    return true;
  } catch {
    return false;
  }
}

const FORCED_REGEN_KEY = "astermail_ratchet_regen_v4";

function retain_replaced_pq_identity(
  vault: EncryptedVault,
  next_vault: EncryptedVault,
): EncryptedVault["ratchet_previous_keys"] {
  if (!vault.ratchet_pq_identity_key) {
    return vault.ratchet_previous_keys;
  }

  return retain_replaced_ratchet_keys(vault, next_vault);
}

function derive_public_b64_from_jwk(jwk_string: string): string | null {
  try {
    const jwk = complete_p256_private_jwk(JSON.parse(jwk_string));

    if (!jwk.x || !jwk.y || !jwk.d) return null;

    const x = base64url_to_bytes(jwk.x);
    const y = base64url_to_bytes(jwk.y);

    if (x.length !== 32 || y.length !== 32) return null;

    const derived = new Uint8Array(65);

    derived[0] = 0x04;
    derived.set(x, 1);
    derived.set(y, 33);

    return array_to_base64(derived);
  } catch {
    return null;
  }
}

async function usable_private_key(
  jwk_string: string | undefined,
): Promise<{ jwk: string; public_b64: string } | null> {
  if (!jwk_string) return null;

  const public_b64 = derive_public_b64_from_jwk(jwk_string);

  if (!public_b64) return null;

  return (await keypairs_consistent(jwk_string, public_b64))
    ? { jwk: jwk_string, public_b64 }
    : null;
}

type PublishedKeySearch =
  | { status: "unavailable" }
  | { status: "found"; key_set: RatchetKeySet }
  | { status: "none" };

async function search_published_key_set(
  vault: EncryptedVault,
  passphrase: string,
): Promise<PublishedKeySearch> {
  const account = await get_current_account();
  const email = account?.user?.email;

  if (!email) return { status: "unavailable" };

  const response = await api_client.get<PublishedBundleView>(
    `/crypto/v1/ratchet/identity/${encodeURIComponent(email.split("@")[0])}?email=${encodeURIComponent(email)}`,
  );

  if (response.code === "NOT_FOUND") return { status: "none" };

  const published = response.data?.kem_identity_key;

  if (response.error || !published) return { status: "unavailable" };

  const find_in = async (
    key_sets: RatchetKeySet[],
  ): Promise<RatchetKeySet | null> => {
    let without_prekey: RatchetKeySet | null = null;

    for (const key_set of key_sets) {
      const identity = await usable_private_key(key_set.ratchet_identity_key);

      if (identity?.public_b64 !== published) continue;
      if (await usable_private_key(key_set.ratchet_signed_prekey)) {
        return key_set;
      }

      without_prekey ??= key_set;
    }

    return without_prekey;
  };

  const held = await find_in(vault.ratchet_previous_keys ?? []);

  if (held) return { status: "found", key_set: held };

  const archived = await fetch_history_vaults(passphrase);

  if (!archived) return { status: "unavailable" };

  const key_set = await find_in(
    archived.flatMap((source) => list_ratchet_key_sets(source)),
  );

  return key_set ? { status: "found", key_set } : { status: "none" };
}

interface PublishedBundleView {
  kem_identity_key?: string;
  signed_prekey?: string;
  signed_prekey_signature?: string;
  pq_kem_public_key?: string | null;
}

async function published_signature_is_current(
  vault: EncryptedVault,
  signature_field: string | undefined,
): Promise<boolean> {
  if (!vault.ratchet_pq_identity_public) return true;

  if (!vault.identity_key || !get_passphrase_from_memory()) return true;

  if (!signature_field) return false;

  const { read_ratchet_prekey_signature_format } =
    await import("./key_manager_pgp");

  return (await read_ratchet_prekey_signature_format(signature_field)) === "v2";
}

async function published_bundle_matches_vault(
  vault: EncryptedVault,
): Promise<boolean | null> {
  try {
    const account = await get_current_account();
    const email = account?.user?.email;

    if (!email) return null;

    const username = email.split("@")[0];
    const response = await api_client.get<PublishedBundleView>(
      `/crypto/v1/ratchet/identity/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}`,
    );

    if (response.code === "NOT_FOUND") return false;

    if (response.error || !response.data) return null;

    if (!response.data.pq_kem_public_key) return false;

    const keys_match =
      response.data.kem_identity_key === vault.ratchet_identity_public &&
      response.data.signed_prekey === vault.ratchet_signed_prekey_public &&
      (response.data.pq_kem_public_key ?? null) ===
        (vault.ratchet_pq_identity_public ?? null);

    if (!keys_match) return false;

    const signature_field = response.data.signed_prekey_signature;

    if (!(await published_signature_is_current(vault, signature_field))) {
      return false;
    }

    if (!signature_field) return true;

    const needs_resigning = await published_bundle_needs_resigning(vault, {
      kem_identity_key: vault.ratchet_identity_public ?? "",
      signed_prekey: vault.ratchet_signed_prekey_public ?? "",
      signed_prekey_signature: signature_field,
      pq_kem_public_key: vault.ratchet_pq_identity_public ?? null,
    });

    return (
      !needs_resigning &&
      (await is_account_bound_bundle_current(vault, signature_field))
    );
  } catch {
    return null;
  }
}

const IDENTITY_CONTINUITY_MARKER = "identity_continuity_required";

interface ServerVaultView {
  encrypted_vault?: string;
  vault_nonce?: string;
  vault_format?: number;
  vault_recovered_write_count?: number;
  vault_sha256?: string;
}

export type VaultFreshness =
  | { status: "current"; vault_sha256?: string }
  | { status: "adopted"; vault: EncryptedVault; vault_sha256?: string }
  | { status: "unverified"; unreachable?: boolean };

type ServerVaultFetch =
  | {
      kind: "ok";
      encrypted_vault: string;
      vault_nonce: string;
      vault_recovered_write_count?: number;
      vault_sha256?: string;
    }
  | { kind: "missing" }
  | { kind: "error" };

async function fetch_server_vault(): Promise<ServerVaultFetch> {
  try {
    const response = await api_client.get<ServerVaultView>(
      "/crypto/v1/keys/vault",
      { skip_cache: true, skip_dedup: true },
    );

    if (response.code === "NOT_FOUND") {
      return { kind: "missing" };
    }

    if (
      response.error ||
      !response.data?.encrypted_vault ||
      !response.data.vault_nonce
    ) {
      return { kind: "error" };
    }

    return {
      kind: "ok",
      encrypted_vault: response.data.encrypted_vault,
      vault_nonce: response.data.vault_nonce,
      vault_recovered_write_count: response.data.vault_recovered_write_count,
      vault_sha256: response.data.vault_sha256,
    };
  } catch {
    return { kind: "error" };
  }
}

export async function read_server_vault(
  passphrase: string,
): Promise<EncryptedVault | null> {
  const server_vault = await fetch_server_vault();

  if (server_vault.kind !== "ok") return null;

  try {
    return await decrypt_vault(
      server_vault.encrypted_vault,
      server_vault.vault_nonce,
      passphrase,
    );
  } catch {
    return null;
  }
}

export async function server_vault_matches_stored(
  user_id: string,
): Promise<boolean> {
  const stored = get_stored_account_vault(user_id);

  if (!stored) return false;

  const server_vault = await fetch_server_vault();

  return (
    server_vault.kind === "ok" &&
    server_vault.encrypted_vault === stored.encrypted_vault &&
    server_vault.vault_nonce === stored.vault_nonce
  );
}

export async function sync_vault_with_server(): Promise<VaultFreshness> {
  const since = account_write_epoch();
  const epoch = get_vault_account_epoch();
  const account = await get_current_account();
  const user_id = account?.user?.id;

  if (!user_id) return { status: "unverified" };
  if (account_write_refused(user_id, since)) return { status: "unverified" };

  const server_vault = await fetch_server_vault();

  if (server_vault.kind === "missing") return { status: "current" };

  if (server_vault.kind === "error") {
    return { status: "unverified", unreachable: true };
  }

  const stored = get_stored_account_vault(user_id);

  if (
    stored &&
    stored.encrypted_vault === server_vault.encrypted_vault &&
    stored.vault_nonce === server_vault.vault_nonce
  ) {
    return { status: "current", vault_sha256: server_vault.vault_sha256 };
  }

  const passphrase = get_passphrase_from_memory();

  if (
    !passphrase ||
    !is_vault_owned_by(user_id) ||
    get_vault_account_epoch() !== epoch
  ) {
    return { status: "unverified" };
  }

  const session_changed = (): boolean =>
    get_vault_account_epoch() !== epoch ||
    !is_vault_owned_by(user_id) ||
    get_passphrase_from_memory() !== passphrase;

  let server_copy: EncryptedVault;
  const new_recovery = server_reports_new_recovery(
    user_id,
    server_vault.vault_recovered_write_count,
  );

  try {
    server_copy = await decrypt_vault(
      server_vault.encrypted_vault,
      server_vault.vault_nonce,
      passphrase,
      undefined,
      true,
      new_recovery,
    );
  } catch {
    return { status: "unverified" };
  }

  if (session_changed()) return { status: "unverified" };

  const recovered = accept_recovered_vault(
    user_id,
    server_copy,
    server_vault.vault_recovered_write_count,
  );

  if (!recovered && is_rolled_back_vault(user_id, server_copy)) {
    return { status: "unverified" };
  }

  try {
    hold_vault_open_floor(user_id, { recovered: recovered || new_recovery });
  } catch {
    return { status: "unverified" };
  }

  const adopted = carry_displaced_ratchet_keys(
    server_copy,
    get_vault_from_memory(),
  );

  if (account_write_refused(user_id, since)) return { status: "unverified" };

  await store_vault_in_memory(adopted, passphrase, user_id);

  if (account_write_refused(user_id, since) || !is_vault_owned_by(user_id)) {
    return { status: "unverified" };
  }

  try {
    localStorage.setItem(
      `astermail_encrypted_vault_${user_id}`,
      server_vault.encrypted_vault,
    );
    localStorage.setItem(
      `astermail_vault_nonce_${user_id}`,
      server_vault.vault_nonce,
    );
  } catch (caught) {
    ignore_error(
      "services/crypto/ensure_ratchet_keys:sync_vault_with_server",
      caught,
    );
  }

  return {
    status: "adopted",
    vault: adopted,
    vault_sha256: server_vault.vault_sha256,
  };
}

async function refresh_vault_write_stamp(): Promise<boolean> {
  const account = await get_current_account();
  const user_id = account?.user?.id;

  if (!user_id) return false;

  const stored = get_stored_account_vault(user_id);

  if (!stored) return false;

  const server_vault = await fetch_server_vault();

  if (
    server_vault.kind !== "ok" ||
    server_vault.encrypted_vault !== stored.encrypted_vault ||
    server_vault.vault_nonce !== stored.vault_nonce
  ) {
    return false;
  }

  const vault = get_vault_from_memory();
  const pushed = await push_vault_to_server(
    stored.encrypted_vault,
    stored.vault_nonce,
    user_id,
    vault?.vault_format,
    vault,
    vault,
  );

  return pushed !== null;
}

export async function server_vault_holds_publish_keys(
  vault: EncryptedVault,
): Promise<boolean> {
  const passphrase = get_passphrase_from_memory();

  if (!passphrase) return false;

  const server_vault = await fetch_server_vault();

  if (server_vault.kind !== "ok") return false;

  try {
    const decrypted = await decrypt_vault(
      server_vault.encrypted_vault,
      server_vault.vault_nonce,
      passphrase,
    );

    return vault_holds_ratchet_keys(decrypted, vault);
  } catch {
    return false;
  }
}

export function publish_vaulted_prekey_bundle(
  vault: EncryptedVault,
): Promise<boolean> {
  return with_vault_write_lock(() => upload_prekey_bundle_with_retry(vault));
}

async function upload_prekey_bundle_with_retry(
  vault: EncryptedVault,
): Promise<boolean> {
  const owner_user_id = capture_publish_owner();

  try {
    if (!(await server_vault_holds_publish_keys(vault))) return false;

    const first = await upload_prekey_bundle_result(vault, owner_user_id);

    if (first.ok) return true;

    if (first.error_message?.includes(IDENTITY_CONTINUITY_MARKER)) {
      if (!(await refresh_vault_write_stamp())) return false;

      const second = await upload_prekey_bundle_result(vault, owner_user_id);

      if (second.ok) return true;

      if (!second.error_message?.includes(IDENTITY_CONTINUITY_MARKER)) {
        return false;
      }

      const recovered = await recover_ratchet_keys_from_history_locked(
        undefined,
        true,
      );

      if (!recovered) return false;

      if (!(await server_vault_holds_publish_keys(recovered))) return false;

      return (await upload_prekey_bundle_result(recovered, owner_user_id)).ok;
    }

    return (await upload_prekey_bundle_result(vault, owner_user_id)).ok;
  } catch {
    return false;
  }
}

function run(): Promise<boolean> {
  return with_vault_write_lock(run_locked);
}

async function run_locked(): Promise<boolean> {
  return run_locked_with_vault(get_vault_from_memory(), true);
}

async function run_locked_with_vault(
  initial_vault: EncryptedVault | null,
  allow_adoption: boolean,
  must_rotate: boolean = false,
): Promise<boolean> {
  try {
    const vault = initial_vault;

    if (!vault) return false;

    const has_ecdh =
      !!vault.ratchet_identity_key &&
      !!vault.ratchet_identity_public &&
      !!vault.ratchet_signed_prekey &&
      !!vault.ratchet_signed_prekey_public;

    const pq_from_seed =
      (!vault.ratchet_pq_identity_key || !vault.ratchet_pq_identity_public) &&
      vault.ratchet_pq_identity_seed
        ? derive_pq_identity_from_seed(vault.ratchet_pq_identity_seed)
        : null;

    const has_pq =
      !!vault.ratchet_pq_identity_key &&
      !!vault.ratchet_pq_identity_public &&
      !!vault.ratchet_pq_identity_seed;

    if (
      vault.ratchet_regen_v4_done &&
      !localStorage.getItem(FORCED_REGEN_KEY)
    ) {
      localStorage.setItem(FORCED_REGEN_KEY, "1");
    }

    const ecdh_consistent =
      !must_rotate &&
      has_ecdh &&
      (await keypairs_consistent(
        vault.ratchet_identity_key!,
        vault.ratchet_identity_public!,
      )) &&
      (await keypairs_consistent(
        vault.ratchet_signed_prekey!,
        vault.ratchet_signed_prekey_public!,
      ));

    if (has_ecdh && has_pq && ecdh_consistent) {
      const bundle_matches = await published_bundle_matches_vault(vault);

      if (bundle_matches !== true) {
        const freshness = await sync_vault_with_server();

        if (freshness.status === "unverified") return true;

        if (freshness.status === "adopted") {
          return allow_adoption
            ? run_locked_with_vault(freshness.vault, false, must_rotate)
            : true;
        }

        await upload_prekey_bundle_with_retry(vault);
      }

      return true;
    }

    const passphrase = get_passphrase_from_memory();

    if (!passphrase) return false;

    const account = await get_current_account();
    const user_id = account?.user?.id;

    if (!user_id) return false;

    if (!must_rotate && repair_is_waiting(user_id)) {
      return false;
    }

    start_repair_wait(user_id, REPAIR_RETRY_MS);

    const passphrase_ok = await passphrase_matches_account(
      user_id,
      passphrase,
      vault.identity_key,
    );

    if (!passphrase_ok) return false;

    const freshness = await sync_vault_with_server();

    if (freshness.status === "unverified") {
      if (freshness.unreachable) repair_waits.delete(user_id);

      return false;
    }

    if (freshness.status === "adopted") {
      repair_waits.delete(user_id);

      return allow_adoption
        ? run_locked_with_vault(freshness.vault, false, must_rotate)
        : false;
    }

    const next_vault: EncryptedVault = {
      ...vault,
      ratchet_previous_keys: vault.ratchet_previous_keys
        ? [...vault.ratchet_previous_keys]
        : undefined,
    };

    let clear_states = false;

    if (pq_from_seed) {
      next_vault.ratchet_pq_identity_key = pq_from_seed.pq_identity_secret;
      next_vault.ratchet_pq_identity_public = pq_from_seed.pq_identity_public;
    }

    let kept_set: Partial<RatchetKeySet> = vault;
    let kept_identity = must_rotate
      ? null
      : await usable_private_key(vault.ratchet_identity_key);

    if (!must_rotate && !kept_identity) {
      const search = await search_published_key_set(vault, passphrase);

      if (search.status === "unavailable") {
        start_repair_wait(user_id, UNREACHABLE_RETRY_MS);

        return false;
      }

      if (search.status === "found") {
        kept_set = search.key_set;
        kept_identity = await usable_private_key(
          search.key_set.ratchet_identity_key,
        );
      }
    }

    if (has_ecdh && ecdh_consistent && !has_pq) {
      if (!pq_from_seed) {
        const pq_keys = await generate_pq_identity_keys();

        next_vault.ratchet_pq_identity_key = pq_keys.pq_identity_secret;
        next_vault.ratchet_pq_identity_public = pq_keys.pq_identity_public;
        next_vault.ratchet_pq_identity_seed = pq_keys.pq_identity_seed;
      }

      next_vault.ratchet_previous_keys = retain_replaced_pq_identity(
        vault,
        next_vault,
      );
    } else if (kept_identity) {
      const kept_prekey = await usable_private_key(
        kept_set.ratchet_signed_prekey,
      );
      const generated = kept_prekey ? null : await generate_ratchet_keys();

      if (!kept_prekey && !generated) return false;

      next_vault.ratchet_identity_key = kept_identity.jwk;
      next_vault.ratchet_identity_public = kept_identity.public_b64;
      next_vault.ratchet_signed_prekey =
        kept_prekey?.jwk ?? generated!.signed_prekey_jwk;
      next_vault.ratchet_signed_prekey_public =
        kept_prekey?.public_b64 ?? generated!.signed_prekey_public;

      const restored_pq =
        kept_set !== vault && kept_set.ratchet_pq_identity_seed
          ? derive_pq_identity_from_seed(kept_set.ratchet_pq_identity_seed)
          : null;

      if (restored_pq) {
        next_vault.ratchet_pq_identity_key = restored_pq.pq_identity_secret;
        next_vault.ratchet_pq_identity_public = restored_pq.pq_identity_public;
        next_vault.ratchet_pq_identity_seed = kept_set.ratchet_pq_identity_seed;
      } else if (!has_pq && !pq_from_seed) {
        const pq_keys = await generate_pq_identity_keys();

        next_vault.ratchet_pq_identity_key = pq_keys.pq_identity_secret;
        next_vault.ratchet_pq_identity_public = pq_keys.pq_identity_public;
        next_vault.ratchet_pq_identity_seed = pq_keys.pq_identity_seed;
      }

      next_vault.ratchet_previous_keys = retain_replaced_pq_identity(
        vault,
        next_vault,
      );
    } else {
      const ratchet_keys = await generate_ratchet_keys();

      if (!ratchet_keys) return false;

      next_vault.ratchet_identity_key = ratchet_keys.identity_jwk;
      next_vault.ratchet_identity_public = ratchet_keys.identity_public;
      next_vault.ratchet_signed_prekey = ratchet_keys.signed_prekey_jwk;
      next_vault.ratchet_signed_prekey_public =
        ratchet_keys.signed_prekey_public;
      next_vault.ratchet_pq_identity_key = ratchet_keys.pq_identity_secret;
      next_vault.ratchet_pq_identity_public = ratchet_keys.pq_identity_public;
      next_vault.ratchet_pq_identity_seed = ratchet_keys.pq_identity_seed;

      if (has_ecdh) {
        next_vault.ratchet_previous_keys = retain_replaced_ratchet_keys(
          vault,
          next_vault,
        );
      } else {
        const replaced = await usable_private_key(vault.ratchet_identity_key);

        if (replaced) {
          next_vault.ratchet_previous_keys = merge_ratchet_key_history(
            current_ratchet_key_set(next_vault),
            [
              {
                ratchet_identity_key: replaced.jwk,
                ratchet_identity_public: replaced.public_b64,
                ratchet_signed_prekey: "",
                ratchet_signed_prekey_public: "",
              },
            ],
            next_vault.ratchet_previous_keys,
          );
        }
      }

      clear_states = true;
    }

    const replaced_identity =
      (await usable_private_key(vault.ratchet_identity_key)) ??
      (kept_identity?.public_b64 === vault.ratchet_identity_public
        ? kept_identity
        : null);

    next_vault.ratchet_previous_keys = retain_replaced_pq_secret(
      {
        ...vault,
        ratchet_identity_key: replaced_identity?.jwk,
        ratchet_identity_public: replaced_identity?.public_b64,
      },
      next_vault,
    );
    next_vault.ratchet_regen_v4_done = true;

    const { encrypted_vault, vault_nonce } = await encrypt_vault(
      next_vault,
      passphrase,
    );

    const roundtrip_ok = await verify_vault_roundtrip(
      encrypted_vault,
      vault_nonce,
      passphrase,
      next_vault.identity_key,
    );

    if (!roundtrip_ok) return false;

    const pushed = await push_vault_to_server(
      encrypted_vault,
      vault_nonce,
      user_id,
      next_vault.vault_format,
      next_vault,
      { ...vault, ratchet_previous_keys: undefined },
      must_rotate,
      true,
    );

    if (!pushed) return false;

    repair_waits.delete(user_id);

    if (clear_states) {
      const still_current = (await get_current_account())?.user?.id === user_id;

      await clear_all_ratchet_states(still_current ? undefined : user_id);
    }

    await upload_prekey_bundle_with_retry(pushed);

    try {
      localStorage.setItem(FORCED_REGEN_KEY, "1");
    } catch (caught) {
      ignore_error("services/crypto/ensure_ratchet_keys:run_locked", caught);
    }

    return true;
  } catch {
    return false;
  }
}
