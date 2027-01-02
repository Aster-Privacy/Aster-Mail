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
  dedupe_ratchet_keys,
  fits_ratchet_history,
  ratchet_key_set_id,
  type EncryptedVault,
  type RatchetKeySet,
} from "@/services/crypto/key_manager_core";

import {
  decrypt_vault,
  derive_public_keys_from_private,
} from "@/services/crypto/key_manager_pgp";
import { encrypt_vault } from "@/services/crypto/key_manager";
import {
  get_vault_from_memory,
  get_passphrase_from_memory,
  MASTER_KEY_VAULT_FORMAT,
  on_keys_ready,
  on_vault_cleared,
} from "@/services/crypto/memory_key_store";
import { ignore_error } from "@/lib/ignore_error";
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import {
  get_vault_history,
  update_vault,
  type VaultHistoryEntry,
} from "@/services/api/key_rotation";
import { get_current_account } from "@/services/account_manager";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "@/services/crypto/publish_owner";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { pq_copy_check } from "@/services/crypto/pq_secret_copies";
import {
  history_scan_is_current,
  note_history_scan,
} from "@/services/crypto/vault_history_scan";
import {
  missing_same_key_texts,
  private_key_unlocks,
  with_legacy_identity_texts,
} from "@/services/crypto/identity_key_materials";
import { get_cached_preferences } from "@/services/api/preferences";
import { carry_missing_storage_keys } from "@/services/crypto/storage_key_union";
import { merge_unswept_server_known_keks } from "@/services/crypto/server_known_keys";
import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import { parse_vault_kdf_iterations } from "@/services/crypto/vault_level2";

const PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY";

async function current_vault_owner(
  owner: string | null,
): Promise<string | null> {
  const account = await get_current_account();

  if (!owner || account?.user?.id !== owner) return null;

  return (await publish_owner_is_current(owner)) ? owner : null;
}

async function derive_public_or_null(
  armored_secret_key: string,
): Promise<string | null> {
  try {
    const derived = await derive_public_keys_from_private([armored_secret_key]);

    return derived[0] ?? null;
  } catch {
    return null;
  }
}

async function collect_public_key_set(
  armored_secret_keys: string[],
): Promise<Set<string>> {
  const publics = new Set<string>();

  for (const key of armored_secret_keys) {
    const pub = await derive_public_or_null(key);

    if (pub) publics.add(pub);
  }

  return publics;
}

export async function recover_private_keys_from_history(): Promise<string[]> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();

  if (!vault || !passphrase) return [];

  await load_openpgp();

  const response = await get_vault_history();

  if (!response.data?.entries?.length) return [];

  const known_publics = await collect_public_key_set([
    vault.identity_key,
    ...(vault.previous_keys ?? []),
  ]);
  const recovered: string[] = [];

  for (const entry of response.data.entries) {
    let archived: EncryptedVault;

    try {
      archived = await decrypt_vault(
        entry.encrypted_vault,
        entry.vault_nonce,
        passphrase,
      );
    } catch {
      continue;
    }

    for (const key of [
      archived.identity_key,
      ...(archived.previous_keys ?? []),
    ]) {
      if (!key) continue;

      const pub = await derive_public_or_null(key);

      if (!pub || known_publics.has(pub)) continue;

      known_publics.add(pub);
      recovered.push(key);
    }
  }

  return recovered;
}

function is_key_history_limited(): boolean {
  return (get_cached_preferences()?.key_history_limit ?? 0) > 0;
}

export async function merge_recovered_keys_into_vault(
  recovered_keys: string[],
): Promise<boolean> {
  if (!recovered_keys.length || is_key_history_limited()) return false;

  return with_vault_write_lock(async () => {
    const vault = get_vault_from_memory();
    const passphrase = get_passphrase_from_memory();
    const owner = capture_publish_owner();

    if (!vault || !passphrase) return false;

    const known_publics = await collect_public_key_set([
      vault.identity_key,
      ...(vault.previous_keys ?? []),
    ]);
    const additions: string[] = [];

    for (const key of recovered_keys) {
      const pub = await derive_public_or_null(key);

      if (!pub || known_publics.has(pub)) continue;

      known_publics.add(pub);
      additions.push(key);
    }

    if (!additions.length) return false;

    const new_vault: EncryptedVault = {
      ...vault,
      previous_keys: [...(vault.previous_keys ?? []), ...additions],
    };
    const { encrypted_vault, vault_nonce } = await encrypt_vault(
      new_vault,
      passphrase,
    );
    const user_id = await current_vault_owner(owner);

    if (!user_id) return false;

    const saved = await update_vault(
      encrypted_vault,
      vault_nonce,
      new_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : new_vault.vault_format,
      user_id,
      undefined,
      new_vault,
      vault,
    );

    return saved.success;
  });
}

const HELD_SETS_LABEL = "key_sets_v2";
const HISTORY_FULL_CONTEXT = "services/crypto/vault_key_recovery:history_full";

let ratchet_recovery_attempted_for: string | null = null;

export function reset_ratchet_key_recovery_state(): void {
  ratchet_recovery_attempted_for = null;
}

function held_set_labels(vault: EncryptedVault): string[] {
  return [
    HELD_SETS_LABEL,
    ...[vault, ...(vault.ratchet_previous_keys ?? [])].map((set) =>
      [
        set.ratchet_identity_public ?? "",
        set.ratchet_identity_key ? "1" : "",
        set.ratchet_signed_prekey_public ?? "",
        set.ratchet_signed_prekey ? "1" : "",
        set.ratchet_pq_identity_public ?? "",
        set.ratchet_pq_identity_key ? "1" : "",
        set.ratchet_pq_identity_seed ? "1" : "",
      ].join("|"),
    ),
  ];
}

function private_scalar(private_jwk: string): string {
  try {
    const { d } = JSON.parse(private_jwk) as { d?: unknown };

    return typeof d === "string" && d ? d.replace(/=+$/, "") : private_jwk;
  } catch {
    return private_jwk;
  }
}

function private_key_ids(set: Partial<RatchetKeySet>): string[] {
  return (["ratchet_identity_key", "ratchet_signed_prekey"] as const).flatMap(
    (field) => {
      const text = set[field];

      return text ? [`${field}|${private_scalar(text)}`] : [];
    },
  );
}

function archived_key_sets(source: EncryptedVault): RatchetKeySet[] {
  return [
    {
      ratchet_identity_key: source.ratchet_identity_key ?? "",
      ratchet_identity_public: source.ratchet_identity_public ?? "",
      ratchet_signed_prekey: source.ratchet_signed_prekey ?? "",
      ratchet_signed_prekey_public: source.ratchet_signed_prekey_public ?? "",
      ratchet_pq_identity_key: source.ratchet_pq_identity_key,
      ratchet_pq_identity_public: source.ratchet_pq_identity_public,
      ratchet_pq_identity_seed: source.ratchet_pq_identity_seed,
    },
    ...(source.ratchet_previous_keys ?? []),
  ];
}

function key_sets_not_held(
  vault: EncryptedVault,
  sources: readonly EncryptedVault[],
): RatchetKeySet[] {
  const holders: Partial<RatchetKeySet>[] = [
    vault,
    ...(vault.ratchet_previous_keys ?? []),
  ];
  const held_ids = new Set(holders.flatMap(private_key_ids));
  const is_held = pq_copy_check();
  const missing: RatchetKeySet[] = [];

  for (const source of sources) {
    for (const key_set of archived_key_sets(source)) {
      const ids = private_key_ids(key_set);

      if (ids.every((id) => held_ids.has(id)) && is_held(key_set, holders)) {
        continue;
      }

      ids.forEach((id) => held_ids.add(id));
      holders.push(key_set);
      missing.push(key_set);
    }
  }

  return missing;
}

function loses_keys(kept: RatchetKeySet[], sources: RatchetKeySet[]): boolean {
  const as_vault = (sets: RatchetKeySet[]) =>
    ({ ratchet_previous_keys: sets }) as EncryptedVault;

  return key_sets_not_held(as_vault(kept), [as_vault(sources)]).length > 0;
}

function with_recovered_key_set(
  kept: RatchetKeySet[],
  recovered: RatchetKeySet,
): RatchetKeySet[] {
  const id = ratchet_key_set_id(recovered);

  for (const [index, held] of kept.entries()) {
    if (id === null || ratchet_key_set_id(held) !== id) continue;

    const filled = dedupe_ratchet_keys([held], [recovered]);

    if (filled.length === 1 && !loses_keys(filled, [held, recovered])) {
      return kept.map((set, at) => (at === index ? filled[0] : set));
    }
  }

  return [...kept, recovered];
}

function with_recovered_key_sets(
  vault: EncryptedVault,
  recovered: RatchetKeySet[],
): EncryptedVault | null {
  const held = vault.ratchet_previous_keys ?? [];
  let kept = held;

  for (const key_set of recovered) {
    const next = with_recovered_key_set(kept, key_set);

    if (fits_ratchet_history(next)) kept = next;
  }

  return kept === held ? null : { ...vault, ratchet_previous_keys: kept };
}

interface HistoryVaults {
  vaults: EncryptedVault[];
  is_complete: boolean;
}

export async function fetch_history_vaults(
  passphrase: string,
): Promise<EncryptedVault[] | null> {
  return (await read_history_vaults(passphrase))?.vaults ?? null;
}

async function read_history_vaults(
  passphrase: string,
): Promise<HistoryVaults | null> {
  const response = await get_vault_history();

  if (response.error || !response.data) return null;

  const archived: EncryptedVault[] = [];
  let is_complete = true;

  for (const entry of response.data.entries ?? []) {
    try {
      archived.push(
        await decrypt_vault(
          entry.encrypted_vault,
          entry.vault_nonce,
          passphrase,
        ),
      );
    } catch {
      is_complete = false;
    }
  }

  return { vaults: archived, is_complete };
}

export async function recover_ratchet_keys_from_history_locked(
  archived?: readonly EncryptedVault[],
  ignore_last_scan = false,
  unopened_sent_at?: number,
): Promise<EncryptedVault | null> {
  const recovered = await run_ratchet_key_recovery(
    archived,
    ignore_last_scan,
    unopened_sent_at,
  );
  const attempted = ratchet_recovery_attempted_for;

  if (!recovered && attempted && !(await publish_owner_is_current(attempted))) {
    ratchet_recovery_attempted_for = null;
  }

  return recovered;
}

async function run_ratchet_key_recovery(
  archived: readonly EncryptedVault[] | undefined,
  ignore_last_scan: boolean,
  unopened_sent_at: number | undefined,
): Promise<EncryptedVault | null> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const user_id = await current_vault_owner(capture_publish_owner());

  if (!vault || !passphrase || !user_id) return null;

  if (ratchet_recovery_attempted_for === user_id) return null;

  const held = held_set_labels(vault);

  if (
    !archived &&
    !ignore_last_scan &&
    (await history_scan_is_current("ratchet", user_id, held, unopened_sent_at))
  ) {
    return null;
  }
  ratchet_recovery_attempted_for = user_id;

  const history = archived ? null : await read_history_vaults(passphrase);
  const sources = archived ?? history?.vaults;

  if (!sources) return null;

  const recovered = key_sets_not_held(vault, sources);
  const next_vault = with_recovered_key_sets(vault, recovered);

  if (key_sets_not_held(next_vault ?? vault, sources).length > 0) {
    ignore_error(HISTORY_FULL_CONTEXT, new Error("key history is full"));
  }
  if (!next_vault) {
    if (history?.is_complete) {
      await note_history_scan("ratchet", user_id, held);
    }

    return null;
  }

  const kept_count = next_vault.ratchet_previous_keys?.length ?? 0;

  const { encrypted_vault, vault_nonce } = await encrypt_vault(
    next_vault,
    passphrase,
  );

  try {
    const roundtrip = await decrypt_vault(
      encrypted_vault,
      vault_nonce,
      passphrase,
    );

    if (
      roundtrip.identity_key !== next_vault.identity_key ||
      (roundtrip.ratchet_previous_keys?.length ?? 0) !== kept_count
    ) {
      return null;
    }
  } catch {
    return null;
  }

  const saved = await update_vault(
    encrypted_vault,
    vault_nonce,
    next_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : next_vault.vault_format,
    user_id,
    true,
    next_vault,
    vault,
  );

  if (!saved.success) return null;

  const written = saved.vault ?? next_vault;

  if (history?.is_complete) {
    await note_history_scan("ratchet", user_id, held_set_labels(written));
  }

  return written;
}

export function recover_ratchet_keys_from_history(
  unopened_sent_at?: number,
): Promise<EncryptedVault | null> {
  return with_vault_write_lock(() =>
    recover_ratchet_keys_from_history_locked(
      undefined,
      false,
      unopened_sent_at,
    ),
  );
}

let pgp_recovery_attempted_for: string | null = null;
let unsaved_pgp_recovery: { user_id: string; vault: EncryptedVault } | null =
  null;
let stop_keeping_unsaved: (() => void) | null = null;

export function reset_pgp_key_recovery_state(): void {
  pgp_recovery_attempted_for = null;
  unsaved_pgp_recovery = null;
}

async function keep_unsaved_pgp_recovery(
  vault: EncryptedVault,
  user_id: string,
): Promise<EncryptedVault | null> {
  if (!(await publish_owner_is_current(user_id))) return null;

  unsaved_pgp_recovery = { user_id, vault };
  stop_keeping_unsaved ??= on_vault_cleared(({ same_owner }) => {
    if (!same_owner) reset_pgp_key_recovery_state();
  });

  return vault;
}

async function private_key_fingerprint(
  armored: string | undefined | null,
): Promise<string | null> {
  if (typeof armored !== "string") return null;
  if (!armored.trimStart().startsWith(PGP_PRIVATE_KEY_HEADER)) return null;

  try {
    const openpgp = await load_openpgp();
    const key = await openpgp.readPrivateKey({ armoredKey: armored });

    return key.getFingerprint().toLowerCase();
  } catch {
    return null;
  }
}

function archived_pgp_keys(vault: EncryptedVault): string[] {
  return [
    vault.identity_key,
    ...(vault.previous_keys ?? []),
    ...(vault.legacy_identity_keys ?? []),
  ].filter((key): key is string => typeof key === "string" && key.length > 0);
}

export async function recover_pgp_keys_from_history_locked(
  archived?: readonly EncryptedVault[],
): Promise<EncryptedVault | null> {
  const recovered = await run_pgp_key_recovery(archived);
  const attempted = pgp_recovery_attempted_for;

  if (!recovered && attempted && !(await publish_owner_is_current(attempted))) {
    pgp_recovery_attempted_for = null;
  }

  return recovered;
}

async function run_pgp_key_recovery(
  archived?: readonly EncryptedVault[],
): Promise<EncryptedVault | null> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const user_id = await current_vault_owner(capture_publish_owner());

  if (!vault?.identity_key || !passphrase || !user_id) return null;

  if (is_key_history_limited()) return null;

  if (pgp_recovery_attempted_for === user_id) {
    return unsaved_pgp_recovery?.user_id === user_id
      ? unsaved_pgp_recovery.vault
      : null;
  }

  pgp_recovery_attempted_for = user_id;
  unsaved_pgp_recovery = null;

  const known = new Set<string>();

  for (const key of [vault.identity_key, ...(vault.previous_keys ?? [])]) {
    const fingerprint = await private_key_fingerprint(key);

    if (fingerprint) known.add(fingerprint);
  }

  const held = [...known];
  const is_scanned =
    !archived && (await history_scan_is_current("pgp", user_id, held));
  const history =
    archived || is_scanned ? null : await read_history_vaults(passphrase);
  const sources = archived ?? history?.vaults ?? [];

  const candidates: string[] = [...(vault.legacy_identity_keys ?? [])];

  for (const source of sources) {
    candidates.push(...archived_pgp_keys(source));
  }

  const recovered: string[] = [];

  for (const key of candidates) {
    const fingerprint = await private_key_fingerprint(key);

    if (!fingerprint || known.has(fingerprint)) continue;
    if (!(await private_key_unlocks(key, passphrase))) continue;

    known.add(fingerprint);
    recovered.push(key);
  }

  if (!recovered.length) {
    if (history?.is_complete) await note_history_scan("pgp", user_id, held);

    return null;
  }

  const next_vault: EncryptedVault = {
    ...vault,
    previous_keys: [...(vault.previous_keys ?? []), ...recovered],
  };
  const saved = await save_recovered_pgp_keys(
    next_vault,
    vault,
    passphrase,
    user_id,
  ).catch(() => null);

  return saved ?? keep_unsaved_pgp_recovery(next_vault, user_id);
}

async function save_recovered_pgp_keys(
  next_vault: EncryptedVault,
  vault: EncryptedVault,
  passphrase: string,
  user_id: string,
): Promise<EncryptedVault | null> {
  const { encrypted_vault, vault_nonce } = await encrypt_vault(
    next_vault,
    passphrase,
  );
  const roundtrip = await decrypt_vault(
    encrypted_vault,
    vault_nonce,
    passphrase,
  );

  if (
    roundtrip.identity_key !== next_vault.identity_key ||
    (roundtrip.previous_keys?.length ?? 0) !==
      (next_vault.previous_keys?.length ?? 0)
  ) {
    return null;
  }

  const saved = await update_vault(
    encrypted_vault,
    vault_nonce,
    next_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : next_vault.vault_format,
    user_id,
    true,
    next_vault,
    vault,
  );

  return saved.success ? (saved.vault ?? next_vault) : null;
}

export function recover_pgp_keys_from_history(): Promise<EncryptedVault | null> {
  return with_vault_write_lock(() => recover_pgp_keys_from_history_locked());
}

export function keys_added_by_recovery(
  recovered: EncryptedVault | null,
  tried: string[],
): string[] {
  if (!recovered?.identity_key) return [];

  const seen = new Set(tried);

  return [recovered.identity_key, ...(recovered.previous_keys ?? [])].filter(
    (key) => !seen.has(key),
  );
}

interface IdentityTextRecoveryResult {
  texts: string[];
  complete: boolean;
}

const IDENTITY_TEXT_SCAN_PREFIX = "aster_identity_text_scan_v1:";

let identity_text_recovery: {
  user_id: string;
  result: Promise<IdentityTextRecoveryResult>;
} | null = null;
let identity_text_scan_armed = false;

export function reset_identity_text_recovery_state(): void {
  identity_text_recovery = null;
}

export async function recover_identity_texts_from_history_locked(
  history?: readonly EncryptedVault[],
): Promise<IdentityTextRecoveryResult> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const user_id = await current_vault_owner(capture_publish_owner());

  if (!vault?.identity_key || !passphrase || !user_id) {
    return { texts: [], complete: false };
  }

  const held = archived_pgp_keys(vault);

  if (
    !history &&
    (await history_scan_is_current("identity_text", user_id, held))
  ) {
    return { texts: [], complete: true };
  }

  const opened = history ? null : await read_history_vaults(passphrase);
  const archived = history ?? opened?.vaults;

  if (!archived) return { texts: [], complete: false };

  const texts = await missing_same_key_texts(vault, [...archived]);

  if (!texts.length) {
    if (opened?.is_complete) {
      await note_history_scan("identity_text", user_id, held);
    }

    return { texts: [], complete: true };
  }

  const next_vault = with_legacy_identity_texts(vault, texts);
  const { encrypted_vault, vault_nonce } = await encrypt_vault(
    next_vault,
    passphrase,
  );
  const saved = await update_vault(
    encrypted_vault,
    vault_nonce,
    next_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : next_vault.vault_format,
    user_id,
    true,
    next_vault,
    vault,
  );

  return saved.success
    ? { texts, complete: true }
    : { texts: [], complete: false };
}

async function run_identity_text_recovery(): Promise<IdentityTextRecoveryResult | null> {
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!user_id) return null;

  if (identity_text_recovery?.user_id !== user_id) {
    const result = with_vault_write_lock(() =>
      recover_identity_texts_from_history_locked(),
    )
      .then((outcome) => {
        if (!outcome.complete) identity_text_recovery = null;

        return outcome;
      })
      .catch(() => {
        identity_text_recovery = null;

        return { texts: [], complete: false };
      });

    identity_text_recovery = { user_id, result };
  }

  return identity_text_recovery.result;
}

export async function recover_identity_texts_from_history(): Promise<string[]> {
  return (await run_identity_text_recovery())?.texts ?? [];
}

async function scan_identity_texts_once(): Promise<void> {
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!user_id) return;

  const marker = IDENTITY_TEXT_SCAN_PREFIX + user_id;

  if (safe_local_get(marker)) return;

  const outcome = await run_identity_text_recovery();

  if (outcome?.complete) safe_local_set(marker, "1");
}

export function start_identity_text_recovery(): void {
  if (identity_text_scan_armed) return;
  identity_text_scan_armed = true;

  on_keys_ready(() => {
    void scan_identity_texts_once().catch(() => undefined);
  });
}

const STORAGE_KEY_SCAN_PREFIX = "aster_storage_key_scan_v1:";

let storage_key_scan_armed = false;

async function decrypt_history_entries(
  passphrases: readonly string[],
): Promise<EncryptedVault[] | null> {
  const response = await get_vault_history();

  if (response.error || !response.data) return null;

  const archived: EncryptedVault[] = [];

  for (const entry of response.data.entries ?? []) {
    for (const passphrase of passphrases) {
      try {
        archived.push(
          await decrypt_vault(
            entry.encrypted_vault,
            entry.vault_nonce,
            passphrase,
          ),
        );
        break;
      } catch {
        continue;
      }
    }
  }

  return archived;
}

function carry_missing_unswept_keks(
  vault: EncryptedVault,
  archived: readonly EncryptedVault[],
): EncryptedVault {
  const merged = merge_unswept_server_known_keks(
    [
      ...archived.map((source) => source.unswept_server_known_keks),
      vault.unswept_server_known_keks,
    ],
    vault.server_known_swept_ids,
  );
  const held = new Set(vault.unswept_server_known_keks);

  if (merged.every((encoded) => held.has(encoded))) return vault;

  return { ...vault, unswept_server_known_keks: merged };
}

export async function recover_storage_keys_from_history_locked(
  previous_password?: string,
  history?: readonly EncryptedVault[],
): Promise<{ recovered: number; complete: boolean }> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const user_id = await current_vault_owner(capture_publish_owner());

  if (!vault?.data_kek || !passphrase || !user_id) {
    return { recovered: 0, complete: false };
  }

  const passphrases = [passphrase];

  if (previous_password && previous_password !== passphrase) {
    passphrases.push(previous_password);
  }

  const archived = history ?? (await decrypt_history_entries(passphrases));

  if (!archived) return { recovered: 0, complete: false };

  const next_vault = carry_missing_unswept_keks(
    carry_missing_storage_keys(vault, [...archived]),
    archived,
  );

  if (next_vault === vault) return { recovered: 0, complete: true };

  const recovered =
    (next_vault.legacy_keks?.length ?? 0) - (vault.legacy_keks?.length ?? 0);
  const { encrypted_vault, vault_nonce } = await encrypt_vault(
    next_vault,
    passphrase,
  );
  const saved = await update_vault(
    encrypted_vault,
    vault_nonce,
    MASTER_KEY_VAULT_FORMAT,
    user_id,
    true,
    next_vault,
    vault,
  );

  return saved.success
    ? { recovered, complete: true }
    : { recovered: 0, complete: false };
}

export function recover_storage_keys_from_history(
  previous_password?: string,
): Promise<{ recovered: number; complete: boolean }> {
  return with_vault_write_lock(() =>
    recover_storage_keys_from_history_locked(previous_password),
  );
}

async function scan_storage_keys_once(): Promise<void> {
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!user_id) return;

  const marker = STORAGE_KEY_SCAN_PREFIX + user_id;

  if (safe_local_get(marker)) return;

  const outcome = await recover_storage_keys_from_history();

  if (outcome.complete) safe_local_set(marker, "1");
}

export function start_storage_key_recovery(): void {
  if (storage_key_scan_armed) return;
  storage_key_scan_armed = true;

  on_keys_ready(() => {
    void scan_storage_keys_once().catch(() => undefined);
  });
}

export function vault_history_absorb_enabled(): boolean {
  const raw = import.meta.env.VITE_ABSORB_VAULT_HISTORY;

  return raw === "1" || raw === "true";
}

export const VAULT_HISTORY_DIGEST_LIMIT = 100;

export interface OpenedVaultHistory {
  vaults: EncryptedVault[];
  digests: string[];
}

async function history_entry_digest(entry: VaultHistoryEntry): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    base64_to_array(entry.encrypted_vault),
  );

  return array_to_base64(new Uint8Array(digest));
}

function history_entry_iterations(entry: VaultHistoryEntry) {
  return entry.vault_kdf_iterations === undefined ||
    entry.vault_kdf_iterations === null
    ? undefined
    : parse_vault_kdf_iterations(entry.vault_kdf_iterations);
}

export async function open_all_history_entries(
  passphrase: string,
): Promise<OpenedVaultHistory | null> {
  const response = await get_vault_history();

  if (response.error || !response.data) return null;

  const vaults: EncryptedVault[] = [];
  const digests: string[] = [];

  for (const entry of response.data.entries ?? []) {
    try {
      vaults.push(
        await decrypt_vault(
          entry.encrypted_vault,
          entry.vault_nonce,
          passphrase,
          history_entry_iterations(entry),
          false,
        ),
      );
      digests.push(await history_entry_digest(entry));
    } catch {
      return null;
    }
  }

  return { vaults, digests };
}

export async function history_covered_by(
  vault: EncryptedVault,
  archived: readonly EncryptedVault[],
): Promise<boolean> {
  if (!archived.length) return true;

  if (key_sets_not_held(vault, archived).length) return false;

  if (carry_missing_storage_keys(vault, [...archived]) !== vault) return false;

  if (carry_missing_unswept_keks(vault, archived) !== vault) return false;

  if ((await missing_same_key_texts(vault, [...archived])).length) return false;

  const known_texts = new Set(archived_pgp_keys(vault));
  const known_pgp = new Set<string>();

  for (const key of known_texts) {
    const fingerprint = await private_key_fingerprint(key);

    if (fingerprint) known_pgp.add(fingerprint);
  }

  for (const source of archived) {
    for (const key of archived_pgp_keys(source)) {
      if (known_texts.has(key)) continue;

      const fingerprint = await private_key_fingerprint(key);

      if (!fingerprint || !known_pgp.has(fingerprint)) return false;
    }
  }

  return true;
}

export async function absorb_vault_history_locked(
  passphrase: string,
): Promise<OpenedVaultHistory | null> {
  if (!vault_history_absorb_enabled()) return null;

  const history = await open_all_history_entries(passphrase);

  if (!history) return null;
  if (!history.vaults.length) return history;

  reset_ratchet_key_recovery_state();
  reset_pgp_key_recovery_state();
  await recover_ratchet_keys_from_history_locked(history.vaults);
  await recover_pgp_keys_from_history_locked(history.vaults);

  const texts = await recover_identity_texts_from_history_locked(
    history.vaults,
  );
  const storage = await recover_storage_keys_from_history_locked(
    undefined,
    history.vaults,
  );

  if (!texts.complete || !storage.complete) return null;

  return history;
}

export async function vault_history_absorbed_field(
  vault: EncryptedVault,
  history: OpenedVaultHistory | null,
): Promise<{
  vault_history_absorbed?: true;
  vault_history_absorbed_sha256?: string[];
}> {
  if (!vault_history_absorb_enabled() || !history) return {};
  if (!history.digests.length) return {};
  if (history.digests.length > VAULT_HISTORY_DIGEST_LIMIT) return {};
  if (history.digests.length !== history.vaults.length) return {};

  const covered = await history_covered_by(vault, history.vaults).catch(
    () => false,
  );

  return covered
    ? {
        vault_history_absorbed: true,
        vault_history_absorbed_sha256: [...history.digests],
      }
    : {};
}
