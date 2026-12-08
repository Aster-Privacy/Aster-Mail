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
  merge_previous_ratchet_keys,
  retain_previous_ratchet_keys,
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
} from "@/services/crypto/memory_key_store";
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import { get_vault_history, update_vault } from "@/services/api/key_rotation";
import { get_current_account } from "@/services/account_manager";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import {
  missing_same_key_texts,
  private_key_unlocks,
  with_legacy_identity_texts,
} from "@/services/crypto/identity_key_materials";
import { get_cached_preferences } from "@/services/api/preferences";
import { carry_missing_storage_keys } from "@/services/crypto/storage_key_union";

const PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY";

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

export async function merge_recovered_keys_into_vault(
  recovered_keys: string[],
): Promise<boolean> {
  if (!recovered_keys.length) return false;

  return with_vault_write_lock(async () => {
    const vault = get_vault_from_memory();
    const passphrase = get_passphrase_from_memory();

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
    const current_account = await get_current_account();
    const saved = await update_vault(
      encrypted_vault,
      vault_nonce,
      new_vault.data_kek ? MASTER_KEY_VAULT_FORMAT : new_vault.vault_format,
      current_account?.user?.id,
      undefined,
      new_vault,
      vault,
    );

    return saved.success;
  });
}

let ratchet_recovery_attempted_for: string | null = null;

export function reset_ratchet_key_recovery_state(): void {
  ratchet_recovery_attempted_for = null;
}

function known_ratchet_identities(vault: EncryptedVault): Set<string> {
  const known = new Set<string>();

  if (vault.ratchet_identity_public) known.add(vault.ratchet_identity_public);

  for (const previous of vault.ratchet_previous_keys ?? []) {
    if (previous.ratchet_identity_public) {
      known.add(previous.ratchet_identity_public);
    }
  }

  return known;
}

export async function recover_ratchet_keys_from_history_locked(): Promise<EncryptedVault | null> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!vault || !passphrase || !user_id) return null;

  if (ratchet_recovery_attempted_for === user_id) return null;

  ratchet_recovery_attempted_for = user_id;

  const response = await get_vault_history();
  const entries = response.data?.entries ?? [];

  if (!entries.length) return null;

  const known = known_ratchet_identities(vault);
  const recovered: RatchetKeySet[] = [];

  for (const entry of entries) {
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

    for (const key_set of retain_previous_ratchet_keys(archived)) {
      if (known.has(key_set.ratchet_identity_public)) continue;

      known.add(key_set.ratchet_identity_public);
      recovered.push(key_set);
    }
  }

  if (!recovered.length) return null;

  const merged = merge_previous_ratchet_keys(
    recovered,
    vault.ratchet_previous_keys,
  );
  const recovered_publics = new Set(
    recovered.map((key_set) => key_set.ratchet_identity_public),
  );

  if (
    !merged.some((key_set) =>
      recovered_publics.has(key_set.ratchet_identity_public),
    )
  ) {
    return null;
  }

  const next_vault: EncryptedVault = {
    ...vault,
    ratchet_previous_keys: merged,
  };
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
      (roundtrip.ratchet_previous_keys?.length ?? 0) !== merged.length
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

  return saved.vault ?? next_vault;
}

export function recover_ratchet_keys_from_history(): Promise<EncryptedVault | null> {
  return with_vault_write_lock(recover_ratchet_keys_from_history_locked);
}

let pgp_recovery_attempted_for: string | null = null;

export function reset_pgp_key_recovery_state(): void {
  pgp_recovery_attempted_for = null;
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

export async function recover_pgp_keys_from_history_locked(): Promise<EncryptedVault | null> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!vault?.identity_key || !passphrase || !user_id) return null;

  if ((get_cached_preferences()?.key_history_limit ?? 0) > 0) return null;

  if (pgp_recovery_attempted_for === user_id) return null;

  pgp_recovery_attempted_for = user_id;

  const response = await get_vault_history();
  const entries = response.data?.entries ?? [];

  const known = new Set<string>();

  for (const key of [vault.identity_key, ...(vault.previous_keys ?? [])]) {
    const fingerprint = await private_key_fingerprint(key);

    if (fingerprint) known.add(fingerprint);
  }

  const candidates: string[] = [...(vault.legacy_identity_keys ?? [])];

  for (const entry of entries) {
    try {
      candidates.push(
        ...archived_pgp_keys(
          await decrypt_vault(entry.encrypted_vault, entry.vault_nonce, passphrase),
        ),
      );
    } catch {
      continue;
    }
  }

  const recovered: string[] = [];

  for (const key of candidates) {
    const fingerprint = await private_key_fingerprint(key);

    if (!fingerprint || known.has(fingerprint)) continue;
    if (!(await private_key_unlocks(key, passphrase))) continue;

    known.add(fingerprint);
    recovered.push(key);
  }

  if (!recovered.length) return null;

  const next_vault: EncryptedVault = {
    ...vault,
    previous_keys: [...(vault.previous_keys ?? []), ...recovered],
  };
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
      (roundtrip.previous_keys?.length ?? 0) !==
        (next_vault.previous_keys?.length ?? 0)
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

  return saved.vault ?? next_vault;
}

export function recover_pgp_keys_from_history(): Promise<EncryptedVault | null> {
  return with_vault_write_lock(recover_pgp_keys_from_history_locked);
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

export async function recover_identity_texts_from_history_locked(): Promise<IdentityTextRecoveryResult> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!vault?.identity_key || !passphrase || !user_id) {
    return { texts: [], complete: false };
  }

  const response = await get_vault_history();

  if (response.error || !response.data) return { texts: [], complete: false };

  const archived: EncryptedVault[] = [];

  for (const entry of response.data.entries ?? []) {
    try {
      archived.push(
        await decrypt_vault(entry.encrypted_vault, entry.vault_nonce, passphrase),
      );
    } catch {
      continue;
    }
  }

  const texts = await missing_same_key_texts(vault, archived);

  if (!texts.length) return { texts: [], complete: true };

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
    const result = with_vault_write_lock(
      recover_identity_texts_from_history_locked,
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

export async function recover_storage_keys_from_history_locked(
  previous_password?: string,
): Promise<{ recovered: number; complete: boolean }> {
  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();
  const current_account = await get_current_account();
  const user_id = current_account?.user?.id;

  if (!vault?.data_kek || !passphrase || !user_id) {
    return { recovered: 0, complete: false };
  }

  const passphrases = [passphrase];

  if (previous_password && previous_password !== passphrase) {
    passphrases.push(previous_password);
  }

  const archived = await decrypt_history_entries(passphrases);

  if (!archived) return { recovered: 0, complete: false };

  const next_vault = carry_missing_storage_keys(vault, archived);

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
