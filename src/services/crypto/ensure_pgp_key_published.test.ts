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
import { describe, it, expect, vi, beforeEach } from "vitest";
import * as openpgp from "openpgp";

import {
  ensure_pgp_key_published,
  held_public_key_armored,
  reset_pgp_publish_attempt,
} from "./ensure_pgp_key_published";

import { api_client } from "@/services/api/client";
import {
  get_identity_key_status,
  republish_pgp_key,
} from "@/services/api/key_rotation";
import { rekey_pgp_if_needed } from "@/services/pgp_rekey_service";
import { install_missing_identity_key } from "@/services/crypto/install_missing_identity_key";
import { recover_published_identity_key } from "@/services/crypto/recover_published_identity_key";
import { republish_renewed_identity_key } from "@/services/pgp_uid_service";
import {
  get_vault_from_memory,
  get_passphrase_from_memory,
  get_raw_passphrase_from_memory,
  is_vault_owned_by,
} from "@/services/crypto/memory_key_store";
import {
  adopt_refreshed_vault,
  fetch_refreshed_vault,
} from "@/services/crypto/vault_refresh";

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "test-account-id",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/crypto/vault_refresh", () => ({
  fetch_refreshed_vault: vi.fn(async () => null),
  adopt_refreshed_vault: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => ({ status: "current" }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(),
  },
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_identity_key_status: vi.fn(),
  republish_pgp_key: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: vi.fn(),
  get_passphrase_from_memory: vi.fn(),
  get_raw_passphrase_from_memory: vi.fn(),
  is_vault_owned_by: vi.fn(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: vi.fn(async () => ({
    user: {
      id: "test-account-id",
      email: "test_user@aster.cx",
      display_name: "test_user",
    },
  })),
}));

vi.mock("@/services/pgp_rekey_service", () => ({
  rekey_pgp_if_needed: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/install_missing_identity_key", () => ({
  install_missing_identity_key: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/recover_published_identity_key", () => ({
  recover_published_identity_key: vi.fn(async () => "unavailable"),
}));

vi.mock("@/services/pgp_uid_service", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  republish_renewed_identity_key: vi.fn(async () => true),
}));

const PASSPHRASE = "correct horse battery staple";

async function generate_armored_private_key(): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "test_user", email: "test_user@aster.cx" }],
    passphrase: PASSPHRASE,
    format: "armored",
  });

  return privateKey;
}

async function generate_armored_expired_key(): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "test_user", email: "test_user@aster.cx" }],
    passphrase: PASSPHRASE,
    date: new Date(Date.now() - 400 * 24 * 60 * 60 * 1000),
    keyExpirationTime: 30 * 24 * 60 * 60,
    format: "armored",
  });

  return privateKey;
}

async function public_armored_of(armored: string): Promise<string> {
  return (await openpgp.readPrivateKey({ armoredKey: armored }))
    .toPublic()
    .armor();
}

async function generate_armored_unpublishable_key(): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "curve25519",
    userIDs: [{ name: "test_user", email: "test_user@aster.cx" }],
    passphrase: PASSPHRASE,
    format: "armored",
    config: { v6Keys: false },
  });

  return privateKey;
}

describe("ensure_pgp_key_published", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    reset_pgp_publish_attempt();
    vi.mocked(get_passphrase_from_memory).mockReturnValue(PASSPHRASE);
    vi.mocked(get_raw_passphrase_from_memory).mockReturnValue(PASSPHRASE);
    vi.mocked(is_vault_owned_by).mockReturnValue(true);
    vi.mocked(rekey_pgp_if_needed).mockResolvedValue(true);
    vi.mocked(republish_renewed_identity_key).mockResolvedValue(true);
    vi.mocked(get_identity_key_status).mockResolvedValue({
      data: {
        key_created_at: null,
        key_age_hours: null,
        key_fingerprint: null,
        current_public_key: null,
      },
    });
    vi.mocked(fetch_refreshed_vault).mockResolvedValue(null);
    vi.mocked(adopt_refreshed_vault).mockResolvedValue(true);
  });

  async function dropped_published_key(): Promise<string> {
    const dropped = await generate_armored_private_key();

    return (await openpgp.readPrivateKey({ armoredKey: dropped }))
      .toPublic()
      .armor();
  }

  function refreshed_with(vault: Record<string, unknown>) {
    return {
      vault,
      encrypted_vault: "enc",
      vault_nonce: "nonce",
      user_id: "test-account-id",
    } as never;
  }

  it("adopts a newer vault instead of republishing an older key", async () => {
    const stale = await generate_armored_private_key();
    const rotated = await generate_armored_private_key();
    const rotated_public = (
      await openpgp.readPrivateKey({ armoredKey: rotated })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: stale,
      previous_keys: [],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "NEW", public_key_armored: rotated_public },
    });
    const refreshed = refreshed_with({
      identity_key: rotated,
      previous_keys: [stale],
    });

    vi.mocked(fetch_refreshed_vault).mockResolvedValue(refreshed);

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(adopt_refreshed_vault).toHaveBeenCalledWith(refreshed);
  });

  it("does not republish when the vault cannot be refreshed", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
      previous_keys: [],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "OLD",
        public_key_armored: await dropped_published_key(),
      },
    });
    vi.mocked(fetch_refreshed_vault).mockRejectedValue(new Error("offline"));

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("does not republish when the refreshed vault holds a different identity", async () => {
    const armored = await generate_armored_private_key();
    const other = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
      previous_keys: [],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "OLD",
        public_key_armored: await dropped_published_key(),
      },
    });
    vi.mocked(fetch_refreshed_vault).mockResolvedValue(
      refreshed_with({ identity_key: other, previous_keys: [] }),
    );

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(adopt_refreshed_vault).not.toHaveBeenCalled();
  });

  it("republishes the vault PGP key when the server has none", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "ABC", success: true },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_pgp_key).toHaveBeenCalledTimes(1);
    expect(republish_renewed_identity_key).not.toHaveBeenCalled();
    expect(rekey_pgp_if_needed).not.toHaveBeenCalled();

    const payload = vi.mocked(republish_pgp_key).mock.calls[0][0] as Record<
      string,
      string
    >;

    expect(payload.public_key_armored).toContain(
      "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    );
    expect(payload.encrypted_private_key.length).toBeGreaterThan(0);
    expect(payload.private_key_nonce.length).toBeGreaterThan(0);
  });

  it("does nothing when the server already has a key", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "ABC" },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("does not publish a second key when the server can seal to the current one", async () => {
    const armored = await generate_armored_private_key();
    const published_public = (
      await openpgp.readPrivateKey({ armoredKey: armored })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "ABC",
        public_key_armored: published_public,
        sealable_at_rest: true,
      },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(install_missing_identity_key).not.toHaveBeenCalled();
    expect(republish_renewed_identity_key).not.toHaveBeenCalled();
    expect(rekey_pgp_if_needed).not.toHaveBeenCalled();
  });

  it("renews an expired identity key in place instead of generating a new one", async () => {
    const armored = await generate_armored_expired_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "ABC",
        public_key_armored: await public_armored_of(armored),
        sealable_at_rest: false,
      },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_renewed_identity_key).toHaveBeenCalledTimes(1);
    expect(rekey_pgp_if_needed).not.toHaveBeenCalled();
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("renews an expired identity key even when the server still reports it sealable", async () => {
    const armored = await generate_armored_expired_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "ABC",
        public_key_armored: await public_armored_of(armored),
        sealable_at_rest: true,
      },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_renewed_identity_key).toHaveBeenCalledTimes(1);
    expect(rekey_pgp_if_needed).not.toHaveBeenCalled();
  });

  it("generates a new key when an expired identity key cannot be renewed", async () => {
    const armored = await generate_armored_expired_key();

    vi.mocked(republish_renewed_identity_key).mockResolvedValue(false);
    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "ABC",
        public_key_armored: await public_armored_of(armored),
        sealable_at_rest: false,
      },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_renewed_identity_key).toHaveBeenCalledTimes(1);
    expect(rekey_pgp_if_needed).toHaveBeenCalledTimes(1);
  });

  it("renews an expired identity key the server has no copy of", async () => {
    const armored = await generate_armored_expired_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_renewed_identity_key).toHaveBeenCalledTimes(1);
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("republishes the held key when the server cannot seal to its stored copy", async () => {
    const armored = await generate_armored_private_key();
    const published_public = (
      await openpgp.readPrivateKey({ armoredKey: armored })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: {
        fingerprint: "ABC",
        public_key_armored: published_public,
        sealable_at_rest: false,
      },
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "ABC", success: true },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_pgp_key).toHaveBeenCalledTimes(1);

    const payload = vi.mocked(republish_pgp_key).mock.calls[0][0] as Record<
      string,
      string
    >;

    expect(payload.encrypted_private_key.length).toBeGreaterThan(0);
    expect(
      (await openpgp.readKey({ armoredKey: payload.public_key_armored }))
        .getFingerprint(),
    ).toBe((await openpgp.readPrivateKey({ armoredKey: armored })).getFingerprint());
  });

  it("republishes the vault key when the published key is no longer held", async () => {
    const armored = await generate_armored_private_key();
    const dropped = await generate_armored_private_key();
    const dropped_public = (
      await openpgp.readPrivateKey({ armoredKey: dropped })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
      previous_keys: [],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "OLD", public_key_armored: dropped_public },
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "NEW", success: true },
    });
    vi.mocked(fetch_refreshed_vault).mockResolvedValue(
      refreshed_with({ identity_key: armored, previous_keys: [] }),
    );

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_pgp_key).toHaveBeenCalledTimes(1);

    const payload = vi.mocked(republish_pgp_key).mock.calls[0][0] as Record<
      string,
      string
    >;
    const republished = await openpgp.readKey({
      armoredKey: payload.public_key_armored,
    });
    const identity = await openpgp.readPrivateKey({ armoredKey: armored });

    expect(republished.getFingerprint()).toBe(identity.getFingerprint());
  });

  it("keeps a published key that an older vault key still holds", async () => {
    const armored = await generate_armored_private_key();
    const previous = await generate_armored_private_key();
    const previous_public = (
      await openpgp.readPrivateKey({ armoredKey: previous })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
      previous_keys: [previous],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "PREV", public_key_armored: previous_public },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("republishes the rotated identity key when the server still lists the key it replaced", async () => {
    const rotated = await generate_armored_private_key();
    const previous = await generate_armored_private_key();
    const rotated_key = await openpgp.readPrivateKey({ armoredKey: rotated });
    const previous_public = (
      await openpgp.readPrivateKey({ armoredKey: previous })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: rotated,
      previous_keys: [previous],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "PREV", public_key_armored: previous_public },
    });
    vi.mocked(get_identity_key_status).mockResolvedValue({
      data: {
        key_created_at: null,
        key_age_hours: 0,
        key_fingerprint: null,
        current_public_key: btoa(rotated_key.toPublic().armor()),
      },
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "NEW", success: true },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_pgp_key).toHaveBeenCalledTimes(1);

    const payload = vi.mocked(republish_pgp_key).mock.calls[0][0] as Record<
      string,
      string
    >;
    const published = await openpgp.readKey({
      armoredKey: payload.public_key_armored,
    });

    expect(published.getFingerprint()).toBe(rotated_key.getFingerprint());
  });

  it("keeps the published key when the server identity key is not the vault's", async () => {
    const stale = await generate_armored_private_key();
    const previous = await generate_armored_private_key();
    const other = await generate_armored_private_key();
    const previous_public = (
      await openpgp.readPrivateKey({ armoredKey: previous })
    )
      .toPublic()
      .armor();
    const other_public = (await openpgp.readPrivateKey({ armoredKey: other }))
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: stale,
      previous_keys: [previous],
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "PREV", public_key_armored: previous_public },
    });
    vi.mocked(get_identity_key_status).mockResolvedValue({
      data: {
        key_created_at: null,
        key_age_hours: 0,
        key_fingerprint: null,
        current_public_key: btoa(other_public),
      },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("never replaces a published key with a known-bad identity key", async () => {
    const armored = await generate_armored_unpublishable_key();
    const dropped = await generate_armored_private_key();
    const dropped_public = (
      await openpgp.readPrivateKey({ armoredKey: dropped })
    )
      .toPublic()
      .armor();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "OLD", public_key_armored: dropped_public },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("already_published");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("does not treat a server error as a missing key", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "Internal server error",
      code: "SERVER_ERROR",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("skipped");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("skips vaults whose identity key is not an armored PGP key", async () => {
    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: "bm90LWEtcGdwLWtleQ==",
    } as never);

    const result = await ensure_pgp_key_published();

    expect(result).toBe("no_local_key");
    expect(api_client.get).not.toHaveBeenCalled();
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("only attempts the heal once per session", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "ABC", success: true },
    });

    await ensure_pgp_key_published();

    const second = await ensure_pgp_key_published();

    expect(second).toBe("skipped");
    expect(republish_pgp_key).toHaveBeenCalledTimes(1);
  });

  it("retries when forced after a prior attempt", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });
    vi.mocked(republish_pgp_key).mockResolvedValue({
      data: { fingerprint: "ABC", success: true },
    });

    await ensure_pgp_key_published();

    const forced = await ensure_pgp_key_published({ force: true });

    expect(forced).toBe("healed");
    expect(republish_pgp_key).toHaveBeenCalledTimes(2);
  });
  it("re-keys instead of republishing a key the server rejects", async () => {
    const armored = await generate_armored_unpublishable_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(rekey_pgp_if_needed).toHaveBeenCalledWith(
      "test_user@aster.cx",
      "test_user",
      "test-account-id",
    );
  });

  it("neither publishes nor re-keys an identity key that cannot be read", async () => {
    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: "-----BEGIN PGP PRIVATE KEY BLOCK-----\n\nnot-a-key\n",
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("failed");
    expect(republish_pgp_key).not.toHaveBeenCalled();
    expect(rekey_pgp_if_needed).not.toHaveBeenCalled();
  });

  it("reports failure when the re-key of a rejected key does not run", async () => {
    const armored = await generate_armored_unpublishable_key();

    vi.mocked(rekey_pgp_if_needed).mockResolvedValue(false);
    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("failed");
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("installs an identity key when the vault has none and the server has none", async () => {
    vi.mocked(install_missing_identity_key).mockResolvedValue(true);
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(install_missing_identity_key).toHaveBeenCalledWith(
      "test_user@aster.cx",
      "test_user",
      "test-account-id",
    );
  });

  it("recovers the published key into a vault that has none", async () => {
    vi.mocked(recover_published_identity_key).mockResolvedValue("recovered");
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "ABC", public_key_armored: "published" },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("healed");
    expect(recover_published_identity_key).toHaveBeenCalledWith(
      "test-account-id",
      "published",
    );
    expect(install_missing_identity_key).not.toHaveBeenCalled();
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("leaves the published key in place when it cannot be recovered", async () => {
    vi.mocked(recover_published_identity_key).mockResolvedValue(
      "second_factor_required",
    );
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "ABC", public_key_armored: "published" },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("no_local_key");
    expect(install_missing_identity_key).not.toHaveBeenCalled();
    expect(republish_pgp_key).not.toHaveBeenCalled();
  });

  it("never replaces a missing identity key when the server holds a published one", async () => {
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      data: { fingerprint: "ABC" },
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("no_local_key");
    expect(install_missing_identity_key).not.toHaveBeenCalled();
  });

  it("does not install an identity key on a server error", async () => {
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "Internal server error",
      code: "SERVER_ERROR",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("skipped");
    expect(install_missing_identity_key).not.toHaveBeenCalled();
  });

  it("never installs an identity key into a vault owned by another account", async () => {
    vi.mocked(is_vault_owned_by).mockReturnValue(false);
    vi.mocked(get_vault_from_memory).mockReturnValue({} as never);
    vi.mocked(api_client.get).mockResolvedValue({
      error: "PGP key not found",
      code: "NOT_FOUND",
    });

    const result = await ensure_pgp_key_published();

    expect(result).toBe("skipped");
    expect(install_missing_identity_key).not.toHaveBeenCalled();
  });
});

describe("held_public_key_armored", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  async function fingerprint_of(armored: string): Promise<string> {
    return (await openpgp.readPrivateKey({ armoredKey: armored }))
      .getFingerprint()
      .toUpperCase();
  }

  it("exports the public half of the key this device holds", async () => {
    const armored = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);

    const exported = await openpgp.readKey({
      armoredKey: (await held_public_key_armored(
        await fingerprint_of(armored),
      ))!,
    });

    expect(exported.isPrivate()).toBe(false);
    expect(exported.getFingerprint().toUpperCase()).toBe(
      await fingerprint_of(armored),
    );
  });

  it("finds an older key the vault still holds", async () => {
    const current = await generate_armored_private_key();
    const previous = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: current,
      previous_keys: [previous],
    } as never);

    expect(
      await held_public_key_armored(await fingerprint_of(previous)),
    ).not.toBeNull();
  });

  it("refuses a fingerprint the server chose for a key this device lacks", async () => {
    const armored = await generate_armored_private_key();
    const server_key = await generate_armored_private_key();

    vi.mocked(get_vault_from_memory).mockReturnValue({
      identity_key: armored,
    } as never);

    expect(
      await held_public_key_armored(await fingerprint_of(server_key)),
    ).toBeNull();
    expect(await held_public_key_armored("")).toBeNull();
  });

  it("refuses when no vault is unlocked", async () => {
    vi.mocked(get_vault_from_memory).mockReturnValue(null as never);

    expect(await held_public_key_armored("ABCD")).toBeNull();
  });
});
