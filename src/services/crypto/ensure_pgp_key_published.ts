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
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { api_client } from "@/services/api/client";
import {
  get_identity_key_status,
  republish_pgp_key,
} from "@/services/api/key_rotation";
import { prepare_pgp_key_data } from "@/services/crypto/key_manager";
import { is_known_bad_key } from "@/services/crypto/pgp_key_policy";
import { get_current_account } from "@/services/account_manager";
import {
  get_vault_from_memory,
  get_raw_passphrase_from_memory,
  is_vault_owned_by,
} from "@/services/crypto/memory_key_store";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "@/services/crypto/publish_owner";
import {
  allow_key_publish_request,
  publish_key_with_request,
} from "@/services/crypto/key_publish_request";
import {
  adopt_refreshed_vault,
  fetch_refreshed_vault,
} from "@/services/crypto/vault_refresh";
import {
  session_password_needed,
  with_session_password,
} from "@/services/crypto/session_password_access";

const PGP_PRIVATE_KEY_HEADER = "-----BEGIN PGP PRIVATE KEY";

const attempted_account_ids = new Set<string>();

function normalize_fingerprint(value: string): string {
  return value.replace(/[^0-9a-f]/gi, "").toLowerCase();
}

export async function held_public_key_armored(
  fingerprint: string,
): Promise<string | null> {
  const vault = get_vault_from_memory();
  const wanted = normalize_fingerprint(fingerprint);

  if (!vault || !wanted) return null;

  const openpgp = await load_openpgp();
  const candidates = [vault.identity_key, ...(vault.previous_keys ?? [])];

  for (const candidate of candidates) {
    if (typeof candidate !== "string" || !candidate) continue;
    try {
      const private_key = await openpgp.readPrivateKey({
        armoredKey: candidate,
      });

      if (normalize_fingerprint(private_key.getFingerprint()) === wanted) {
        return private_key.toPublic().armor();
      }
    } catch {
      continue;
    }
  }

  return null;
}

export function reset_pgp_publish_attempt(): void {
  attempted_account_ids.clear();
}

export type PgpPublishHealResult =
  "already_published" | "healed" | "no_local_key" | "skipped" | "failed";

export async function ensure_pgp_key_published(options?: {
  force?: boolean;
}): Promise<PgpPublishHealResult> {
  const account = await get_current_account().catch(() => null);
  const account_id = account?.user?.id;

  if (!account_id) return "skipped";
  if (options?.force) allow_key_publish_request(account_id);
  if (!options?.force && attempted_account_ids.has(account_id)) {
    return "skipped";
  }

  if (!get_raw_passphrase_from_memory() && session_password_needed()) {
    const deferred = await with_session_password(
      () => ensure_pgp_key_published(options),
      { interactive: false, defer_key: `pgp_key_publish:${account_id}` },
    );

    return deferred ?? "skipped";
  }

  const vault = get_vault_from_memory();
  const passphrase = get_raw_passphrase_from_memory();

  if (capture_publish_owner() !== account_id) return "skipped";

  if (
    vault &&
    !vault.identity_key &&
    passphrase &&
    is_vault_owned_by(account_id)
  ) {
    return install_identity_key_when_unpublished(
      account_id,
      account?.user?.email ?? null,
      account?.user?.display_name ?? null,
    );
  }

  if (!vault?.identity_key || !passphrase) return "skipped";
  if (!vault.identity_key.trimStart().startsWith(PGP_PRIVATE_KEY_HEADER)) {
    return "no_local_key";
  }

  const existing = await api_client
    .get("/crypto/v1/encryption/pgp-key")
    .catch(() => null);

  if (!existing) return "skipped";
  if (!(await publish_owner_is_current(account_id))) return "skipped";
  if (existing.data) {
    const held_as = await published_key_holder(existing.data, vault);
    const state = await identity_key_state(vault.identity_key);
    const should_republish =
      held_as === "not_held" ||
      (held_as === "identity_key" &&
        (!sealable_at_rest(existing.data) || state === "expired")) ||
      (held_as === "previous_key" &&
        (await server_identity_matches_vault(vault.identity_key)));
    const curable =
      state === "publishable" ||
      state === "expired" ||
      (state === "known_bad" && held_as === "identity_key");

    if (
      should_republish &&
      curable &&
      (held_as !== "not_held" ||
        (await local_vault_is_current(existing.data, vault))) &&
      (await heal_identity_key(
        state,
        vault.identity_key,
        passphrase,
        account?.user?.email ?? null,
        account?.user?.display_name ?? null,
        account_id,
      ))
    ) {
      attempted_account_ids.add(account_id);

      return "healed";
    }

    await heal_published_key_addresses(
      existing.data,
      account?.user?.email ?? null,
      account?.user?.display_name ?? null,
      account_id,
    );

    return "already_published";
  }
  if (existing.code !== "NOT_FOUND") return "skipped";

  const state = await identity_key_state(vault.identity_key);

  if (state === "unreadable") return "failed";

  const healed = await heal_identity_key(
    state,
    vault.identity_key,
    passphrase,
    account?.user?.email ?? null,
    account?.user?.display_name ?? null,
    account_id,
  );

  if (healed) {
    attempted_account_ids.add(account_id);

    return "healed";
  }

  return "failed";
}

function sealable_at_rest(published: unknown): boolean {
  return (
    (published as { sealable_at_rest?: unknown }).sealable_at_rest !== false
  );
}

type PublishedKeyHolder = "identity_key" | "previous_key" | "not_held";

async function published_key_holder(
  published: unknown,
  vault: { identity_key: string; previous_keys?: string[] },
): Promise<PublishedKeyHolder> {
  const armored = (published as { public_key_armored?: unknown })
    .public_key_armored;

  if (typeof armored !== "string" || !armored) return "identity_key";

  const openpgp = await load_openpgp();
  let published_fingerprint: string;

  try {
    const public_key = await openpgp.readKey({ armoredKey: armored });

    published_fingerprint = public_key.getFingerprint();
  } catch {
    return "identity_key";
  }

  const identity_fingerprint = await private_key_fingerprint(
    vault.identity_key,
  );

  if (identity_fingerprint === published_fingerprint) return "identity_key";

  for (const candidate of vault.previous_keys ?? []) {
    if ((await private_key_fingerprint(candidate)) === published_fingerprint) {
      return "previous_key";
    }
  }

  return identity_fingerprint === null ? "identity_key" : "not_held";
}

async function private_key_fingerprint(
  armored: unknown,
): Promise<string | null> {
  if (typeof armored !== "string" || !armored) return null;

  const openpgp = await load_openpgp();

  try {
    const private_key = await openpgp.readPrivateKey({ armoredKey: armored });

    return private_key.getFingerprint();
  } catch {
    return null;
  }
}

function decode_server_identity_key(encoded: string): string | null {
  try {
    const binary = atob(encoded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return null;
  }
}

async function server_identity_matches_vault(
  armored_identity_key: string,
): Promise<boolean> {
  let encoded: string | null | undefined;

  try {
    encoded = (await get_identity_key_status()).data?.current_public_key;
  } catch {
    return false;
  }

  if (!encoded) return false;

  const server_armored = decode_server_identity_key(encoded);

  if (!server_armored) return false;

  const vault_fingerprint = await private_key_fingerprint(armored_identity_key);

  if (!vault_fingerprint) return false;

  const openpgp = await load_openpgp();

  try {
    const server_key = await openpgp.readKey({ armoredKey: server_armored });

    return server_key.getFingerprint() === vault_fingerprint;
  } catch {
    return false;
  }
}

async function local_vault_is_current(
  published: unknown,
  vault: { identity_key: string },
): Promise<boolean> {
  const refreshed = await fetch_refreshed_vault().catch(() => null);

  if (!refreshed) return false;

  if (
    (await published_key_holder(published, refreshed.vault)) !== "not_held"
  ) {
    await adopt_refreshed_vault(refreshed).catch(() => false);

    return false;
  }

  return refreshed.vault.identity_key === vault.identity_key;
}

async function heal_published_key_addresses(
  published: unknown,
  user_email: string | null,
  user_name: string | null,
  owner_user_id: string,
): Promise<void> {
  const armored = (published as { public_key_armored?: unknown })
    .public_key_armored;

  if (!user_email || typeof armored !== "string" || !armored) return;

  if (!(await publish_owner_is_current(owner_user_id))) return;

  try {
    const { ensure_published_key_has_account_addresses } =
      await import("@/services/pgp_uid_service");

    await ensure_published_key_has_account_addresses(
      armored,
      user_email,
      user_name ?? "",
      owner_user_id,
    );
  } catch {
    return;
  }
}

async function install_identity_key_when_unpublished(
  account_id: string,
  user_email: string | null,
  user_name: string | null,
): Promise<PgpPublishHealResult> {
  const existing = await api_client
    .get("/crypto/v1/encryption/pgp-key")
    .catch(() => null);

  if (!existing) return "skipped";
  if (!(await publish_owner_is_current(account_id))) return "skipped";
  if (existing.data) {
    return recover_identity_key_when_published(account_id, existing.data);
  }
  if (existing.code !== "NOT_FOUND") return "skipped";

  const { install_missing_identity_key } =
    await import("@/services/crypto/install_missing_identity_key");

  if (await install_missing_identity_key(user_email, user_name, account_id)) {
    attempted_account_ids.add(account_id);

    return "healed";
  }

  return "failed";
}

async function recover_identity_key_when_published(
  account_id: string,
  published: unknown,
): Promise<PgpPublishHealResult> {
  const armored = (published as { public_key_armored?: unknown })
    .public_key_armored;

  if (typeof armored !== "string" || !armored) return "no_local_key";

  const { recover_published_identity_key } =
    await import("@/services/crypto/recover_published_identity_key");

  if (
    (await recover_published_identity_key(account_id, armored)) !== "recovered"
  ) {
    return "no_local_key";
  }

  attempted_account_ids.add(account_id);

  return "healed";
}

async function rekey_unpublishable_identity_key(
  user_email: string | null,
  user_name: string | null,
  owner_user_id: string,
): Promise<boolean> {
  const { rekey_pgp_if_needed } = await import("@/services/pgp_rekey_service");

  return rekey_pgp_if_needed(user_email, user_name, owner_user_id);
}

async function heal_identity_key(
  state: IdentityKeyState,
  armored_identity_key: string,
  passphrase: string,
  user_email: string | null,
  user_name: string | null,
  owner_user_id: string,
): Promise<boolean> {
  if (state === "unreadable") return false;
  if (state === "publishable") {
    return republish_identity_key(
      armored_identity_key,
      passphrase,
      owner_user_id,
      (pgp_key_data) =>
        publish_key_with_request({
          pgp_key_data,
          identity_key: armored_identity_key,
          owner_user_id,
        }),
    );
  }
  if (state === "expired") {
    const { republish_renewed_identity_key } =
      await import("@/services/pgp_uid_service");

    if (await republish_renewed_identity_key(owner_user_id)) return true;
  }

  return rekey_unpublishable_identity_key(user_email, user_name, owner_user_id);
}

type IdentityKeyState = "publishable" | "expired" | "known_bad" | "unreadable";

async function identity_key_state(
  armored_identity_key: string,
): Promise<IdentityKeyState> {
  const openpgp = await load_openpgp();
  let private_key: Awaited<ReturnType<typeof openpgp.readPrivateKey>>;

  try {
    private_key = await openpgp.readPrivateKey({
      armoredKey: armored_identity_key,
    });
  } catch {
    return "unreadable";
  }

  if (is_known_bad_key(private_key)) return "known_bad";

  const { identity_key_needs_renewal } =
    await import("@/services/pgp_uid_service");

  return (await identity_key_needs_renewal(private_key))
    ? "expired"
    : "publishable";
}

type KeyPublisher = (pgp_key_data: Record<string, unknown>) => Promise<boolean>;

async function publish_key_once(
  pgp_key_data: Record<string, unknown>,
): Promise<boolean> {
  const result = await republish_pgp_key(pgp_key_data);

  return result.data?.success === true;
}

export async function republish_identity_key(
  armored_identity_key: string,
  passphrase: string,
  owner_user_id: string | null,
  publish: KeyPublisher = publish_key_once,
): Promise<boolean> {
  const openpgp = await load_openpgp();

  try {
    const private_key = await openpgp.readPrivateKey({
      armoredKey: armored_identity_key,
    });

    if (is_known_bad_key(private_key)) return false;

    const public_key_armored = private_key.toPublic().armor();

    const pgp_key_data = await prepare_pgp_key_data(
      {
        public_key: public_key_armored,
        secret_key: armored_identity_key,
        fingerprint: private_key.getFingerprint().toUpperCase(),
      },
      passphrase,
    );

    if (!(await publish_owner_is_current(owner_user_id))) return false;

    return await publish(pgp_key_data as unknown as Record<string, unknown>);
  } catch {
    return false;
  }
}
