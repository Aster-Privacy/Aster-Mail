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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { describe, it, expect, vi, beforeEach } from "vitest";
import * as openpgp from "openpgp";

import {
  identity_key_needs_renewal,
  renew_identity_key_expiry,
  republish_renewed_identity_key,
} from "./pgp_uid_service";

const PASSPHRASE = "correct horse battery staple";
const DAY_MS = 24 * 60 * 60 * 1000;

const state = vi.hoisted(() => ({
  vault: null as EncryptedVault | null,
  republished: [] as Record<string, unknown>[],
  saved_vaults: [] as EncryptedVault[],
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => state.vault,
  get_passphrase_from_memory: () => PASSPHRASE,
  get_raw_passphrase_from_memory: () => PASSPHRASE,
  store_vault_in_memory: async (vault: EncryptedVault) => {
    state.vault = vault;
  },
  MASTER_KEY_VAULT_FORMAT: 3,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "user-1", email: "test_user@aster.cx" },
  }),
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: <T>(fn: () => Promise<T>) => fn(),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => ({ status: "current" }),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: async () => ({ encrypted_vault: "sealed", vault_nonce: "n" }),
  prepare_pgp_key_data: async (keys: { public_key: string }) => ({
    public_key_armored: keys.public_key,
  }),
}));

vi.mock("@/services/api/key_rotation", () => ({
  update_vault: async (
    _encrypted: string,
    _nonce: string,
    _format: number,
    _user_id: string,
    _preserve: boolean,
    vault: EncryptedVault,
  ) => {
    state.saved_vaults.push(vault);
    state.vault = vault;

    return { success: true, vault };
  },
  republish_pgp_key: async (data: Record<string, unknown>) => {
    state.republished.push(data);

    return { data: { success: true } };
  },
}));

async function make_key(options: {
  created?: Date;
  lifetime_days?: number;
  user_ids?: { name: string; email: string }[];
}): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: options.user_ids ?? [
      { name: "test_user", email: "test_user@aster.cx" },
    ],
    passphrase: PASSPHRASE,
    date: options.created,
    keyExpirationTime: (options.lifetime_days ?? 0) * 24 * 60 * 60,
    format: "armored",
  });

  return privateKey;
}

function expired_key(): Promise<string> {
  return make_key({
    created: new Date(Date.now() - 400 * DAY_MS),
    lifetime_days: 30,
  });
}

function vault_for(identity_key: string): EncryptedVault {
  return {
    identity_key,
    legacy_identity_keys: ["older-armor"],
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
  };
}

describe("renew_identity_key_expiry", () => {
  it("extends an expired key without changing its fingerprint", async () => {
    const armored = await expired_key();
    const before = await openpgp.readPrivateKey({ armoredKey: armored });

    expect(await identity_key_needs_renewal(before)).toBe(true);

    const next = await renew_identity_key_expiry(vault_for(armored), PASSPHRASE);

    expect(next).not.toBeNull();

    const after = await openpgp.readPrivateKey({
      armoredKey: next!.identity_key,
    });

    expect(after.getFingerprint()).toBe(before.getFingerprint());
    expect(await after.getExpirationTime()).toBe(Infinity);
    expect(await identity_key_needs_renewal(after)).toBe(false);
    expect(after.isDecrypted()).toBe(false);
    expect(next!.legacy_identity_keys).toEqual([armored, "older-armor"]);

    const long_legacy = Array.from({ length: 40 }, (_, i) => `older-${i}`);
    const renewed_long = await renew_identity_key_expiry(
      { ...vault_for(armored), legacy_identity_keys: long_legacy },
      PASSPHRASE,
    );

    expect(renewed_long!.legacy_identity_keys).toEqual([armored, ...long_legacy]);

    const sealed = await openpgp.encrypt({
      message: await openpgp.createMessage({ text: "after renewal" }),
      encryptionKeys: after.toPublic(),
    });
    const unlocked = await openpgp.decryptKey({
      privateKey: before,
      passphrase: PASSPHRASE,
    });
    const { data } = await openpgp.decrypt({
      message: await openpgp.readMessage({ armoredMessage: sealed as string }),
      decryptionKeys: unlocked,
    });

    expect(data).toBe("after renewal");
  });

  it("renews a key that expires within a week", async () => {
    const armored = await make_key({
      created: new Date(Date.now() - 27 * DAY_MS),
      lifetime_days: 30,
    });

    const next = await renew_identity_key_expiry(vault_for(armored), PASSPHRASE);

    expect(next).not.toBeNull();
  });

  it("leaves a key with no expiry unchanged", async () => {
    const armored = await make_key({});

    expect(
      await renew_identity_key_expiry(vault_for(armored), PASSPHRASE),
    ).toBeNull();
  });

  it("returns null when the passphrase cannot unlock the key", async () => {
    const armored = await expired_key();

    expect(
      await renew_identity_key_expiry(vault_for(armored), "wrong passphrase"),
    ).toBeNull();
  });
});

describe("republish_renewed_identity_key", () => {
  beforeEach(() => {
    state.vault = null;
    state.republished = [];
    state.saved_vaults = [];
  });

  it("saves the renewed key and publishes it under the same fingerprint", async () => {
    const armored = await expired_key();
    const fingerprint = (
      await openpgp.readKey({ armoredKey: armored })
    ).getFingerprint();

    state.vault = vault_for(armored);

    expect(await republish_renewed_identity_key()).toBe(true);
    expect(state.saved_vaults).toHaveLength(1);
    expect(state.saved_vaults[0].legacy_identity_keys?.[0]).toBe(armored);
    expect(state.republished).toHaveLength(1);

    const published = await openpgp.readKey({
      armoredKey: state.republished[0].public_key_armored as string,
    });

    expect(published.getFingerprint()).toBe(fingerprint);
    expect(await published.getExpirationTime()).toBe(Infinity);
  });

  it("reports failure when the key cannot be renewed", async () => {
    const armored = await expired_key();
    const broken = await openpgp.readPrivateKey({ armoredKey: armored });

    broken.users = [];
    state.vault = vault_for(broken.armor());

    expect(await republish_renewed_identity_key()).toBe(false);
    expect(state.saved_vaults).toHaveLength(0);
  });
});
