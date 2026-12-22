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
import { beforeEach, describe, expect, it, vi } from "vitest";

const decrypt_vault = vi.fn();
const encrypt_vault = vi.fn();
const get_vault_history = vi.fn();
const update_vault = vi.fn();
const get_vault_from_memory = vi.fn();
const get_passphrase_from_memory = vi.fn();
const get_current_account = vi.fn();
const keys_ready_callbacks: (() => void)[] = [];

const KEY_HEADER = "-----BEGIN PGP PRIVATE KEY BLOCK-----\n";

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  decrypt_vault: (...args: unknown[]) => decrypt_vault(...args),
  derive_public_keys_from_private: () => Promise.resolve([]),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_vault: (...args: unknown[]) => encrypt_vault(...args),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => get_vault_from_memory(),
  get_passphrase_from_memory: () => get_passphrase_from_memory(),
  MASTER_KEY_VAULT_FORMAT: 2,
  on_keys_ready: (callback: () => void) => {
    keys_ready_callbacks.push(callback);

    return () => undefined;
  },
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_vault_history: () => get_vault_history(),
  update_vault: (...args: unknown[]) => update_vault(...args),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: () => get_current_account(),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => null,
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => {
    const read = async ({ armoredKey }: { armoredKey: string }) => {
      if (!armoredKey.startsWith(KEY_HEADER)) throw new Error("not a key");

      const fingerprint = armoredKey.slice(KEY_HEADER.length).split("|")[0];

      return { getFingerprint: () => fingerprint.toUpperCase() };
    };

    return { readKey: read, readPrivateKey: read };
  },
}));

import {
  start_identity_text_recovery,
  recover_identity_texts_from_history,
  reset_identity_text_recovery_state,
} from "./vault_key_recovery";

function pgp_key(fingerprint: string, variant = "a"): string {
  return `${KEY_HEADER}${fingerprint}|${variant}`;
}

interface TestVault {
  identity_key: string;
  previous_keys?: string[];
  legacy_identity_keys?: string[];
  signed_prekey: string;
  signed_prekey_private: string;
  recovery_codes: string[];
  vault_format: number;
  data_kek: string;
}

function vault_with(
  identity: string,
  previous: string[] = [],
  legacy: string[] = [],
): TestVault {
  return {
    identity_key: identity,
    previous_keys: previous,
    legacy_identity_keys: legacy,
    signed_prekey: "spk",
    signed_prekey_private: "spk-priv",
    recovery_codes: [],
    vault_format: 2,
    data_kek: "a2Vr",
  };
}

let memory_vault: TestVault;
let archived: Record<string, TestVault>;

function saved_vault(): TestVault {
  return update_vault.mock.calls[0][5] as TestVault;
}

describe("recover_identity_texts_from_history", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    reset_identity_text_recovery_state();

    memory_vault = vault_with(pgp_key("main", "relocked"), [pgp_key("older", "b")]);
    archived = {
      h1: vault_with(pgp_key("main", "imported"), [pgp_key("older", "a")]),
      h2: vault_with(pgp_key("pruned"), [], [pgp_key("main", "first")]),
    };

    get_vault_from_memory.mockImplementation(() => memory_vault);
    get_passphrase_from_memory.mockReturnValue("passphrase");
    get_current_account.mockResolvedValue({ user: { id: "user-1" } });
    get_vault_history.mockResolvedValue({
      data: {
        entries: [
          { encrypted_vault: "h1", vault_nonce: "n" },
          { encrypted_vault: "h2", vault_nonce: "n" },
          { encrypted_vault: "unreadable", vault_nonce: "n" },
        ],
      },
    });
    decrypt_vault.mockImplementation((blob: string) =>
      archived[blob]
        ? Promise.resolve(archived[blob])
        : Promise.reject(new Error("wrong password")),
    );
    encrypt_vault.mockResolvedValue({ encrypted_vault: "e", vault_nonce: "nn" });
    update_vault.mockResolvedValue({ success: true });
  });

  it("restores earlier texts of keys the vault still holds", async () => {
    const added = await recover_identity_texts_from_history();

    expect(added).toEqual([
      pgp_key("main", "imported"),
      pgp_key("older", "a"),
      pgp_key("main", "first"),
    ]);
    expect(saved_vault().identity_key).toBe(pgp_key("main", "relocked"));
    expect(saved_vault().legacy_identity_keys).toEqual(added);
    expect(update_vault.mock.calls[0][6]).toBe(memory_vault);
  });

  it("never brings back a key the vault no longer holds", async () => {
    const added = await recover_identity_texts_from_history();

    expect(added).not.toContain(pgp_key("pruned"));
    expect(saved_vault().previous_keys).toEqual([pgp_key("older", "b")]);
  });

  it("writes nothing when every text is already present", async () => {
    memory_vault = vault_with(pgp_key("main", "relocked"), [pgp_key("older", "b")], [
      pgp_key("main", "imported"),
      pgp_key("older", "a"),
      pgp_key("main", "first"),
    ]);

    expect(await recover_identity_texts_from_history()).toEqual([]);
    expect(update_vault).not.toHaveBeenCalled();
  });

  it("reports nothing when the vault write fails", async () => {
    update_vault.mockResolvedValue({ success: false, error: "conflict" });

    expect(await recover_identity_texts_from_history()).toEqual([]);
  });

  it("runs once per account per session", async () => {
    await recover_identity_texts_from_history();
    await recover_identity_texts_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("tries again after an error", async () => {
    get_vault_history.mockRejectedValueOnce(new Error("offline"));

    expect(await recover_identity_texts_from_history()).toEqual([]);
    expect((await recover_identity_texts_from_history()).length).toBe(3);
  });

  it("scans each account once per device after sign-in", async () => {
    localStorage.clear();
    start_identity_text_recovery();
    start_identity_text_recovery();

    expect(keys_ready_callbacks).toHaveLength(1);

    keys_ready_callbacks[0]();
    await vi.waitFor(() => expect(update_vault).toHaveBeenCalledTimes(1));
    await vi.waitFor(() =>
      expect(localStorage.getItem("aster_identity_text_scan_v1:user-1")).toBe(
        "1",
      ),
    );

    reset_identity_text_recovery_state();
    keys_ready_callbacks[0]();
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("scans again at the next sign-in when the history is unavailable", async () => {
    localStorage.clear();
    start_identity_text_recovery();
    get_vault_history.mockResolvedValueOnce({ error: "offline" });

    keys_ready_callbacks[0]();
    await vi.waitFor(() => expect(get_vault_history).toHaveBeenCalledTimes(1));
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(localStorage.getItem("aster_identity_text_scan_v1:user-1")).toBeNull();

    keys_ready_callbacks[0]();
    await vi.waitFor(() => expect(update_vault).toHaveBeenCalledTimes(1));
  });
});
