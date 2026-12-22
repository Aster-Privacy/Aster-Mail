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
import type {
  EncryptedVault,
  KeyPair,
  PgpKeyData,
} from "@/services/crypto/key_manager_core";
import type { ReauthProof } from "@/services/api/step_up";
import type { Key } from "openpgp";

import { user_facing_error } from "@/utils/user_facing_error";
import {
  generate_identity_keypair,
  prepare_pgp_key_data,
  encrypt_vault,
} from "@/services/crypto/key_manager";
import { api_client } from "@/services/api/client";
import { update_vault, republish_pgp_key } from "@/services/api/key_rotation";
import {
  get_vault_from_memory,
  get_raw_passphrase_from_memory,
  get_vault_owner_id,
  MASTER_KEY_VAULT_FORMAT,
} from "@/services/crypto/memory_key_store";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";
import {
  begin_gated_vault_write,
  type GatedVaultWrite,
} from "@/services/crypto/gated_vault_write";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";
import { publish_owner_is_current } from "@/services/crypto/publish_owner";
import {
  is_step_up_refusal,
  with_key_publish_proof,
  type KeyPublishAttempt,
} from "@/services/crypto/key_publish_step_up";
import { ignore_error } from "@/lib/ignore_error";
import {
  MAX_PREVIOUS_KEYS,
  PreviousKeysFullError,
  ensure_previous_keys_fit,
} from "@/services/crypto/identity_key_materials";
import { unlock_private_key } from "@/services/crypto/key_manager_pgp_unlocked_cache";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { is_known_bad_key } from "@/services/crypto/pgp_key_policy";
import {
  identity_addresses_missing_from_key,
  identity_key_needs_renewal,
} from "@/services/pgp_uid_service";

let rekey_in_progress = false;

export interface RekeyBuild {
  new_vault: EncryptedVault;
  pgp_key_data: PgpKeyData;
  secret_key: string;
}

type PendingRekeyState = "none" | "open" | "published" | "stale";

const PREPARED_KEY_MAX_AHEAD_MS = 60_000;

function is_key_refusal(status: number | undefined): boolean {
  return status === 400 || status === 422;
}

function subkey_fingerprints(key: Key): string {
  return key
    .getKeys()
    .map((part) => part.getFingerprint().toUpperCase())
    .sort()
    .join(",");
}

async function read_published_key(): Promise<Key | null> {
  try {
    const published = await api_client.get<{ public_key_armored?: string }>(
      "/crypto/v1/encryption/pgp-key",
    );

    if (!published.data?.public_key_armored) return null;

    const openpgp = await load_openpgp();

    return await openpgp.readKey({
      armoredKey: published.data.public_key_armored,
    });
  } catch {
    return null;
  }
}

async function own_keys_by_fingerprint(
  vault: EncryptedVault,
): Promise<Map<string, { age: number; parts: string }>> {
  const openpgp = await load_openpgp();
  const own = new Map<string, { age: number; parts: string }>();
  const newest_first = [...(vault.previous_keys ?? []), vault.identity_key];

  for (const [age, armored] of newest_first.entries()) {
    if (typeof armored !== "string" || !armored.includes("PGP PRIVATE KEY"))
      continue;
    try {
      const key = await openpgp.readPrivateKey({ armoredKey: armored });
      const fingerprint = key.getFingerprint().toUpperCase();

      if (own.has(fingerprint)) continue;
      own.set(fingerprint, { age, parts: subkey_fingerprints(key) });
    } catch {
      continue;
    }
  }

  return own;
}

async function pending_rekey_state(
  vault: EncryptedVault,
): Promise<PendingRekeyState> {
  const pending = vault.pending_rekey_fingerprint;

  if (!pending) return "none";

  const published = await read_published_key();

  if (!published) return "open";

  const own = await own_keys_by_fingerprint(vault);
  const published_fingerprint = published.getFingerprint().toUpperCase();
  const pending_key = own.get(pending);

  if (published_fingerprint === pending) {
    return pending_key && pending_key.parts === subkey_fingerprints(published)
      ? "published"
      : "open";
  }

  const published_own = own.get(published_fingerprint);

  if (!pending_key || !published_own) return "stale";
  if (published_own.parts !== subkey_fingerprints(published)) return "stale";

  return published_own.age < pending_key.age ? "stale" : "open";
}

async function find_prepared_key(
  vault: EncryptedVault,
  password: string,
  user_email: string,
): Promise<KeyPair | null> {
  const fingerprint = vault.pending_rekey_fingerprint;

  if (!fingerprint) return null;
  if ((await pending_rekey_state(vault)) === "stale") return null;

  const openpgp = await load_openpgp();

  for (const secret_key of vault.previous_keys ?? []) {
    try {
      const key = await openpgp.readPrivateKey({ armoredKey: secret_key });

      if (key.getFingerprint().toUpperCase() !== fingerprint) continue;
      if (
        key.isDecrypted() ||
        key.getCreationTime().getTime() >
          Date.now() + PREPARED_KEY_MAX_AHEAD_MS ||
        is_known_bad_key(key) ||
        identity_addresses_missing_from_key(key, user_email, "").length > 0 ||
        (await identity_key_needs_renewal(
          key,
          new Date(Math.max(Date.now(), key.getCreationTime().getTime())),
        ))
      ) {
        continue;
      }

      await unlock_private_key(secret_key, password);

      return { public_key: key.toPublic().armor(), secret_key, fingerprint };
    } catch {
      continue;
    }
  }

  return null;
}

export async function build_pgp_rekey(
  current_vault: EncryptedVault,
  password: string,
  user_email: string,
  user_name: string,
): Promise<RekeyBuild> {
  const prepared = await find_prepared_key(current_vault, password, user_email);

  if (prepared) {
    return {
      new_vault: current_vault,
      pgp_key_data: await prepare_pgp_key_data(prepared, password),
      secret_key: prepared.secret_key,
    };
  }

  const existing_previous = current_vault.previous_keys ?? [];

  if (existing_previous.length >= MAX_PREVIOUS_KEYS) {
    throw new PreviousKeysFullError();
  }

  const new_keypair = await generate_identity_keypair(
    user_name,
    user_email,
    password,
  );

  const deduped = ensure_previous_keys_fit([
    new_keypair.secret_key,
    ...existing_previous.filter((k) => k !== new_keypair.secret_key),
  ]);

  const pgp_key_data = await prepare_pgp_key_data(new_keypair, password);

  const new_vault: EncryptedVault = {
    ...current_vault,
    previous_keys: deduped,
    pending_rekey_fingerprint: pgp_key_data.fingerprint,
  };

  return { new_vault, pgp_key_data, secret_key: new_keypair.secret_key };
}

async function save_vault(
  next: EncryptedVault,
  base: EncryptedVault,
  password: string,
  owner_user_id: string | null,
): ReturnType<typeof update_vault> {
  const { encrypted_vault, vault_nonce } = await encrypt_vault(next, password);

  if (!owner_user_id || !(await publish_owner_is_current(owner_user_id))) {
    return { success: false };
  }

  return update_vault(
    encrypted_vault,
    vault_nonce,
    base.data_kek ? MASTER_KEY_VAULT_FORMAT : next.vault_format,
    owner_user_id,
    true,
    next,
    base,
  );
}

async function clear_pending_rekey(
  vault: EncryptedVault,
  password: string,
  owner_user_id: string | null,
): Promise<EncryptedVault> {
  const cleared = { ...vault };

  delete cleared.pending_rekey_fingerprint;

  try {
    const saved = await save_vault(cleared, vault, password, owner_user_id);

    return saved.success ? (saved.vault ?? cleared) : vault;
  } catch (caught) {
    ignore_error("services/pgp_rekey_service:clear_pending_rekey", caught);

    return vault;
  }
}

export interface RekeyResult {
  success: boolean;
  error?: string;
  new_vault?: EncryptedVault;
  fingerprint?: string;
  step_up_refused?: boolean;
}

export async function perform_pgp_rekey(
  current_vault: EncryptedVault,
  password: string,
  user_email: string,
  user_name: string,
  proof?: ReauthProof,
  owner_user_id: string | null = get_vault_owner_id(),
): Promise<RekeyResult> {
  try {
    const { new_vault, pgp_key_data, secret_key } = await build_pgp_rekey(
      current_vault,
      password,
      user_email,
      user_name,
    );

    const vault_saved = await save_vault(
      new_vault,
      current_vault,
      password,
      owner_user_id,
    );

    if (!vault_saved.success) {
      return {
        success: false,
        error: vault_saved.error ?? "Failed to persist vault",
      };
    }

    const saved_vault = vault_saved.vault ?? new_vault;

    if (
      !saved_vault.previous_keys?.includes(secret_key) ||
      !(await publish_owner_is_current(owner_user_id))
    ) {
      return { success: false, error: "Failed to persist vault" };
    }

    const published = await republish_pgp_key(
      pgp_key_data as unknown as Record<string, unknown>,
      proof,
    );

    if (published.error || !published.data?.success) {
      const step_up_refused = is_step_up_refusal(published);

      return {
        success: false,
        error: published.error ?? "Failed to republish key",
        new_vault:
          !step_up_refused &&
          (is_key_refusal(published.status) ||
            (await pending_rekey_state(saved_vault)) === "stale")
            ? await clear_pending_rekey(saved_vault, password, owner_user_id)
            : saved_vault,
        step_up_refused,
      };
    }

    return {
      success: true,
      new_vault: await clear_pending_rekey(
        saved_vault,
        password,
        owner_user_id,
      ),
      fingerprint: published.data.fingerprint,
    };
  } catch (error) {
    return {
      success: false,
      error: user_facing_error(error, "Unknown re-key error"),
    };
  }
}

async function with_synced_vault(
  owner_user_id: string,
  run: (vault: EncryptedVault, passphrase: string) => Promise<boolean>,
): Promise<boolean> {
  return with_vault_write_lock(async () => {
    const { sync_vault_with_server } =
      await import("@/services/crypto/ensure_ratchet_keys");
    const freshness = await sync_vault_with_server();

    if (freshness.status === "unverified") return false;
    if (!(await publish_owner_is_current(owner_user_id))) return false;

    const vault =
      freshness.status === "adopted"
        ? freshness.vault
        : get_vault_from_memory();
    const passphrase = get_raw_passphrase_from_memory();

    if (!vault || !passphrase) return false;

    return run(vault, passphrase);
  });
}

export async function rekey_pgp_if_needed(
  user_email: string | null,
  user_name: string | null,
  owner_user_id: string | null = get_vault_owner_id(),
): Promise<boolean> {
  if (rekey_in_progress) return false;
  if (!user_email || !owner_user_id) return false;
  if (get_vault_owner_id() !== owner_user_id) return false;

  if (!get_vault_from_memory()) return false;
  if (!get_raw_passphrase_from_memory()) {
    if (!session_password_needed()) return false;

    const deferred = await with_session_password(
      () => rekey_pgp_if_needed(user_email, user_name, owner_user_id),
      { interactive: false, defer_key: "pgp_rekey" },
    );

    return deferred ?? false;
  }

  rekey_in_progress = true;
  const vault_gate = begin_gated_vault_write(owner_user_id);

  try {
    const outcome = await with_key_publish_proof<boolean>(
      "identity_renewal",
      async (proof) => {
        let attempt: KeyPublishAttempt<boolean> = {
          status: "finished",
          value: false,
        };

        await with_synced_vault(owner_user_id, async (vault, passphrase) => {
          if (vault_gate.refused()) return false;
          attempt = await renew_identity_key(
            vault,
            passphrase,
            user_email,
            user_name,
            vault_gate,
            owner_user_id,
            proof,
          );

          return true;
        });

        return attempt;
      },
      {
        key: "pgp_rekey",
        job: () => rekey_pgp_if_needed(user_email, user_name, owner_user_id),
      },
    );

    return outcome.status === "finished" && outcome.value;
  } catch (caught) {
    ignore_error("services/pgp_rekey_service:rekey_pgp_if_needed", caught);

    return false;
  } finally {
    rekey_in_progress = false;
  }
}

async function renew_identity_key(
  vault: EncryptedVault,
  passphrase: string,
  user_email: string,
  user_name: string | null,
  vault_gate: GatedVaultWrite,
  owner_user_id: string,
  proof: ReauthProof | undefined,
): Promise<KeyPublishAttempt<boolean>> {
  const result = await perform_pgp_rekey(
    vault,
    passphrase,
    user_email,
    user_name || user_email,
    proof,
    owner_user_id,
  );
  const adopted =
    !!result.new_vault &&
    (await vault_gate.adopt(result.new_vault, passphrase));

  if (!adopted || !result.new_vault)
    return { status: "finished", value: false };
  if (result.step_up_refused) return { status: "step_up_refused" };
  if (!result.success) return { status: "finished", value: false };

  const { upload_prekey_bundle } =
    await import("@/services/crypto/ratchet_manager");

  await upload_prekey_bundle(result.new_vault, owner_user_id).catch((caught) =>
    ignore_error("services/pgp_rekey_service:rekey_pgp_if_needed", caught),
  );

  return { status: "finished", value: true };
}

export async function settle_pending_rekey(): Promise<void> {
  if (!get_vault_from_memory()?.pending_rekey_fingerprint) return;
  if (!get_raw_passphrase_from_memory()) {
    if (!session_password_needed()) return;

    await with_session_password(settle_pending_rekey, {
      interactive: false,
      defer_key: "pgp_rekey_settle",
    });

    return;
  }

  const owner_user_id = get_vault_owner_id();

  if (!owner_user_id) return;

  try {
    await with_synced_vault(owner_user_id, async (vault, passphrase) => {
      const state = await pending_rekey_state(vault);

      if (state !== "published" && state !== "stale") return false;

      await clear_pending_rekey(vault, passphrase, owner_user_id);

      return true;
    });
  } catch (caught) {
    ignore_error("services/pgp_rekey_service:settle_pending_rekey", caught);
  }
}
