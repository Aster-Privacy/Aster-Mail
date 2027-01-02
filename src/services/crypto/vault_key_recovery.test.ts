//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { beforeEach, describe, expect, it, vi } from "vitest";

const decrypt_vault = vi.fn();
const encrypt_vault = vi.fn();
const get_vault_history = vi.fn();
const update_vault = vi.fn();
const store_vault_in_memory = vi.fn();
const get_vault_from_memory = vi.fn();
const get_passphrase_from_memory = vi.fn();
const get_current_account = vi.fn();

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
  store_vault_in_memory: (...args: unknown[]) => store_vault_in_memory(...args),
  MASTER_KEY_VAULT_FORMAT: 2,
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

import {
  recover_ratchet_keys_from_history,
  recover_ratchet_keys_from_history_locked,
  reset_ratchet_key_recovery_state,
} from "./vault_key_recovery";

function key_set(public_key: string) {
  return {
    ratchet_identity_key: `private-${public_key}`,
    ratchet_identity_public: public_key,
    ratchet_signed_prekey: "spk",
    ratchet_signed_prekey_public: "spk-pub",
  };
}

function vault_with(current: string, previous: string[]) {
  return {
    identity_key: "identity",
    signed_prekey: "spk",
    signed_prekey_private: "spk-priv",
    recovery_codes: [],
    vault_format: 2,
    data_kek: "a2Vr",
    ...key_set(current),
    ratchet_previous_keys: previous.map(key_set),
  };
}

type SavedVault = ReturnType<typeof vault_with>;

let memory_vault: SavedVault;
let archived_vault: SavedVault;

describe("recover_ratchet_keys_from_history", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    reset_ratchet_key_recovery_state();

    memory_vault = vault_with("current", ["older"]);
    archived_vault = vault_with("lost-published", ["older"]);

    get_vault_from_memory.mockImplementation(() => memory_vault);
    get_passphrase_from_memory.mockReturnValue("passphrase");
    get_current_account.mockResolvedValue({ user: { id: "user-1" } });
    get_vault_history.mockResolvedValue({
      data: { entries: [{ encrypted_vault: "old", vault_nonce: "n" }] },
    });
    encrypt_vault.mockImplementation((vault: SavedVault) =>
      Promise.resolve({
        encrypted_vault: JSON.stringify(vault),
        vault_nonce: "nn",
      }),
    );
    decrypt_vault.mockImplementation((blob: string) =>
      Promise.resolve(blob === "old" ? archived_vault : JSON.parse(blob)),
    );
    update_vault.mockResolvedValue({ success: true });
  });

  it("restores a ratchet identity that only an archived vault holds", async () => {
    const recovered = await recover_ratchet_keys_from_history();
    const publics = recovered?.ratchet_previous_keys?.map(
      (set) => set.ratchet_identity_public,
    );

    expect(publics).toContain("lost-published");
    expect(publics).toContain("older");
    expect(recovered?.ratchet_identity_public).toBe("current");
    expect(update_vault).toHaveBeenCalledTimes(1);
    expect(update_vault.mock.calls[0][4]).toBe(true);
    expect(update_vault.mock.calls[0][5]).toBe(recovered);
    expect(update_vault.mock.calls[0][6]).toBe(memory_vault);
    expect(store_vault_in_memory).not.toHaveBeenCalled();
  });

  it("keeps every prior key when history is unlimited", async () => {
    memory_vault = vault_with(
      "current",
      Array.from({ length: 32 }, (_, i) => `full-${i}`),
    );

    const recovered = await recover_ratchet_keys_from_history();
    const publics = recovered?.ratchet_previous_keys?.map(
      (set) => set.ratchet_identity_public,
    );

    expect(publics?.[0]).toBe("lost-published");
    expect(publics).toEqual(
      expect.arrayContaining(Array.from({ length: 32 }, (_, i) => `full-${i}`)),
    );
    expect(publics?.length).toBeGreaterThan(32);
  });

  it("keeps the replaced post-quantum secret of the current identity", async () => {
    const only_copy = {
      ...key_set("current"),
      ratchet_signed_prekey_public: "earlier-spk-pub",
      ratchet_pq_identity_key: "replaced-pq-secret",
    };

    memory_vault = vault_with("current", []);
    memory_vault.ratchet_previous_keys = [
      ...Array.from({ length: 40 }, (_, i) => ({
        ...key_set(`large-${i}`),
        ratchet_identity_key: "x".repeat(20 * 1024),
      })),
      only_copy,
    ];

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered?.ratchet_previous_keys).toHaveLength(32);
    expect(recovered?.ratchet_previous_keys).toContainEqual(only_copy);
  });

  it("restores an identity without a signed prekey", async () => {
    archived_vault = {
      ...vault_with("lost", []),
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
    };

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered?.ratchet_previous_keys).toContainEqual(
      expect.objectContaining({
        ratchet_identity_key: "private-lost",
        ratchet_identity_public: "lost",
      }),
    );
  });

  it("restores another signed prekey of a known identity", async () => {
    archived_vault = {
      ...vault_with("current", []),
      ratchet_signed_prekey: "earlier-spk",
      ratchet_signed_prekey_public: "earlier-spk-pub",
    };

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered?.ratchet_signed_prekey).toBe("spk");
    expect(recovered?.ratchet_previous_keys).toContainEqual(
      expect.objectContaining({ ratchet_signed_prekey: "earlier-spk" }),
    );
  });

  it("keeps both copies when an archived set differs from the held one", async () => {
    archived_vault = vault_with("older", []);
    archived_vault.ratchet_identity_key = "other-private-older";

    const recovered = await recover_ratchet_keys_from_history();

    expect(
      recovered?.ratchet_previous_keys
        ?.map((set) => set.ratchet_identity_key)
        .sort(),
    ).toEqual(["other-private-older", "private-older"]);
  });

  it("reads the history once more after an update and then waits", async () => {
    const earlier_scan = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(JSON.stringify(["current", "older"])),
    );

    localStorage.setItem(
      "aster_vault_history_scan_v1:ratchet:user-1",
      `${Date.now()}|${btoa(String.fromCharCode(...new Uint8Array(earlier_scan)))}`,
    );

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered).not.toBeNull();
    memory_vault = recovered as unknown as SavedVault;
    reset_ratchet_key_recovery_state();
    expect(await recover_ratchet_keys_from_history()).toBeNull();
    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("keeps the replaced post-quantum secret of the current identity", async () => {
    const only_copy = {
      ...key_set("current"),
      ratchet_signed_prekey_public: "earlier-spk-pub",
      ratchet_pq_identity_key: "replaced-pq-secret",
    };

    memory_vault = vault_with("current", []);
    memory_vault.ratchet_previous_keys = [
      ...Array.from({ length: 40 }, (_, i) => ({
        ...key_set(`large-${i}`),
        ratchet_identity_key: "x".repeat(20 * 1024),
      })),
      only_copy,
    ];

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered?.ratchet_previous_keys).toHaveLength(32);
    expect(recovered?.ratchet_previous_keys).toContainEqual(only_copy);
  });

  it("restores a post-quantum secret that only an archived vault holds", async () => {
    const pq = (name: string) => ({
      ratchet_pq_identity_key: `${name}-secret`,
      ratchet_pq_identity_public: `${name}-public`,
    });
    const archives = [
      { ...vault_with("current", []), ...pq("replaced") },
      {
        ...vault_with("current", []),
        ratchet_previous_keys: [pq("unnamed")],
      },
      {
        ...vault_with("current", []),
        ratchet_identity_key: "",
        ...pq("partial"),
      },
    ];

    for (const [index, name] of ["replaced", "unnamed", "partial"].entries()) {
      reset_ratchet_key_recovery_state();
      memory_vault = { ...vault_with("current", []), ...pq("held") };
      archived_vault = archives[index] as unknown as SavedVault;

      const recovered = await recover_ratchet_keys_from_history();

      expect(recovered?.ratchet_previous_keys).toEqual([
        expect.objectContaining(pq(name)),
      ]);
    }
  });

  it("restores the identity with a post-quantum secret from an incomplete set", async () => {
    archived_vault = {
      ...vault_with("lost", []),
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
      ratchet_pq_identity_key: "lost-secret",
      ratchet_pq_identity_public: "lost-public",
    } as SavedVault;

    const recovered = await recover_ratchet_keys_from_history();

    expect(recovered?.ratchet_previous_keys).toContainEqual(
      expect.objectContaining({
        ratchet_identity_key: "private-lost",
        ratchet_identity_public: "lost",
        ratchet_pq_identity_key: "lost-secret",
      }),
    );
  });

  it("writes nothing when an archived post-quantum secret is already held", async () => {
    const pq = {
      ratchet_pq_identity_key: "held-secret",
      ratchet_pq_identity_public: "held-public",
    };

    memory_vault = { ...vault_with("current", []), ...pq };
    archived_vault = {
      ...vault_with("current", []),
      ratchet_previous_keys: [pq],
    } as unknown as SavedVault;

    expect(await recover_ratchet_keys_from_history()).toBeNull();
    expect(update_vault).not.toHaveBeenCalled();
  });

  it("writes nothing when history holds no unknown identity", async () => {
    archived_vault = vault_with("older", []);

    expect(await recover_ratchet_keys_from_history()).toBeNull();
    expect(update_vault).not.toHaveBeenCalled();
  });

  it("does not keep the recovered vault when the server rejects it", async () => {
    update_vault.mockResolvedValue({ success: false });

    expect(await recover_ratchet_keys_from_history()).toBeNull();
    expect(store_vault_in_memory).not.toHaveBeenCalled();
  });

  it("runs at most once per account per session", async () => {
    await recover_ratchet_keys_from_history();
    await recover_ratchet_keys_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("does not download the history again after a scan found nothing", async () => {
    archived_vault = vault_with("older", []);

    await recover_ratchet_keys_from_history();
    reset_ratchet_key_recovery_state();
    await recover_ratchet_keys_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("downloads the history again when the vault lost a key", async () => {
    archived_vault = vault_with("older", []);
    await recover_ratchet_keys_from_history();

    memory_vault = vault_with("current", []);
    reset_ratchet_key_recovery_state();
    const recovered = await recover_ratchet_keys_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(2);
    expect(
      recovered?.ratchet_previous_keys?.map(
        (set) => set.ratchet_identity_public,
      ),
    ).toContain("older");
  });

  it("downloads the history again a day after the last scan", async () => {
    archived_vault = vault_with("older", []);
    await recover_ratchet_keys_from_history();
    reset_ratchet_key_recovery_state();

    const now = vi
      .spyOn(Date, "now")
      .mockReturnValue(Date.now() + 25 * 60 * 60 * 1000);

    await recover_ratchet_keys_from_history();
    now.mockRestore();

    expect(get_vault_history).toHaveBeenCalledTimes(2);
  });

  it("scans again when some of the history could not be opened", async () => {
    archived_vault = vault_with("older", []);
    decrypt_vault.mockRejectedValueOnce(new Error("wrong key"));

    await recover_ratchet_keys_from_history();
    reset_ratchet_key_recovery_state();
    await recover_ratchet_keys_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(2);
  });

  it("scans again when the caller asks for a fresh look", async () => {
    archived_vault = vault_with("older", []);

    await recover_ratchet_keys_from_history();
    reset_ratchet_key_recovery_state();
    await recover_ratchet_keys_from_history_locked(undefined, true);

    expect(get_vault_history).toHaveBeenCalledTimes(2);
  });

  it("scans again when the last download failed", async () => {
    get_vault_history.mockResolvedValueOnce({ error: "offline" });
    await recover_ratchet_keys_from_history();
    reset_ratchet_key_recovery_state();

    expect(await recover_ratchet_keys_from_history()).not.toBeNull();
    expect(get_vault_history).toHaveBeenCalledTimes(2);
  });
});
