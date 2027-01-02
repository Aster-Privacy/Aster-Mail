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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const decrypt_vault = vi.fn();
const encrypt_vault = vi.fn();
const get_vault_history = vi.fn();
const update_vault = vi.fn();
const get_vault_from_memory = vi.fn();
const get_passphrase_from_memory = vi.fn();
const get_current_account = vi.fn();
const local_store = new Map<string, string>();
const keys_ready_callbacks: (() => void)[] = [];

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

vi.mock("@/lib/safe_storage", () => ({
  safe_local_get: (key: string) => local_store.get(key) ?? null,
  safe_local_set: (key: string, value: string) => {
    local_store.set(key, value);
  },
}));

import {
  absorb_vault_history_locked,
  history_covered_by,
  open_all_history_entries,
  recover_ratchet_keys_from_history,
  reset_ratchet_key_recovery_state,
  vault_history_absorbed_field,
} from "./vault_key_recovery";
import { array_to_base64 } from "./base64";

const PASSWORD = "current-password";
const PREVIOUS = "previous-password";

function random_key(): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(32)));
}

function vault_with(data_kek: string, legacy: string[] = []) {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    vault_format: 2,
    data_kek,
    legacy_keks: legacy.map((k) => ({ k, added_at: "2026-12-01T00:00:00Z" })),
  };
}

function history_of(
  ...entries: { vault: object; password: string; iterations?: number }[]
) {
  get_vault_history.mockResolvedValue({
    data: {
      entries: entries.map((entry, index) => ({
        encrypted_vault: btoa(`history-${index}`),
        vault_nonce: `nonce-${index}`,
        ...(entry.iterations ? { vault_kdf_iterations: entry.iterations } : {}),
      })),
    },
  });
  decrypt_vault.mockImplementation(
    async (encrypted: string, _nonce: string, password: string) => {
      const entry = entries[Number(atob(encrypted).split("-")[1])];

      if (!entry || entry.password !== password) throw new Error("locked");

      return entry.vault;
    },
  );
}

async function sha256_base64(text: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );

  return array_to_base64(new Uint8Array(digest));
}

let pgp_key_a = "";
let pgp_key_b = "";
let pgp_key_locked = "";

beforeAll(async () => {
  const make = async (name: string) =>
    (
      await openpgp.generateKey({
        type: "ecc",
        curve: "curve25519Legacy",
        userIDs: [{ name, email: `${name}@example.com` }],
        format: "armored",
      })
    ).privateKey;

  pgp_key_a = await make("a");
  pgp_key_b = await make("b");
  pgp_key_locked = (
    await openpgp.generateKey({
      type: "ecc",
      curve: "curve25519Legacy",
      userIDs: [{ name: "locked", email: "locked@example.com" }],
      passphrase: PREVIOUS,
      format: "armored",
    })
  ).privateKey;
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.unstubAllEnvs();
  vi.stubEnv("VITE_ABSORB_VAULT_HISTORY", "1");
  local_store.clear();
  keys_ready_callbacks.length = 0;
  get_passphrase_from_memory.mockReturnValue(PASSWORD);
  get_current_account.mockResolvedValue({ user: { id: "user-1" } });
  encrypt_vault.mockResolvedValue({
    encrypted_vault: "sealed",
    vault_nonce: "nonce",
  });
  update_vault.mockResolvedValue({ success: true });
});

describe("open_all_history_entries", () => {
  it("refuses when an entry is sealed with another password", async () => {
    history_of(
      { vault: vault_with(random_key()), password: PASSWORD },
      { vault: vault_with(random_key()), password: PREVIOUS },
    );

    expect(await open_all_history_entries(PASSWORD)).toBeNull();
  });

  it("refuses when the history cannot be fetched", async () => {
    get_vault_history.mockResolvedValue({ error: "offline" });

    expect(await open_all_history_entries(PASSWORD)).toBeNull();
  });

  it("returns every entry with the digest of each stored row", async () => {
    history_of(
      { vault: vault_with(random_key()), password: PASSWORD },
      { vault: vault_with(random_key()), password: PASSWORD },
    );

    const opened = await open_all_history_entries(PASSWORD);

    expect(opened?.vaults).toHaveLength(2);
    expect(opened?.digests).toEqual([
      await sha256_base64("history-0"),
      await sha256_base64("history-1"),
    ]);
  });

  it("opens each entry with the iterations the server stored for it", async () => {
    history_of(
      { vault: vault_with(random_key()), password: PASSWORD, iterations: 600000 },
      { vault: vault_with(random_key()), password: PASSWORD },
    );

    await open_all_history_entries(PASSWORD);

    expect(decrypt_vault.mock.calls[0]?.[3]).toBe(600000);
    expect(decrypt_vault.mock.calls[0]?.[4]).toBe(false);
    expect(decrypt_vault.mock.calls[1]?.[3]).toBeUndefined();
  });
});

describe("history_covered_by", () => {
  it("is not covered while a storage key exists only in history", async () => {
    const lost = random_key();

    expect(
      await history_covered_by(vault_with(random_key()) as never, [
        vault_with(lost) as never,
      ]),
    ).toBe(false);
  });

  it("is not covered while a key with items to move exists only in history", async () => {
    const current = random_key();

    expect(
      await history_covered_by(vault_with(current) as never, [
        {
          ...vault_with(current),
          unswept_server_known_keks: [random_key()],
        } as never,
      ]),
    ).toBe(false);
  });

  it("is covered once the vault holds every storage key", async () => {
    const old_key = random_key();
    const current = random_key();

    expect(
      await history_covered_by(vault_with(current, [old_key]) as never, [
        vault_with(old_key) as never,
      ]),
    ).toBe(true);
  });

  it("is not covered while a ratchet identity exists only in history", async () => {
    const key = random_key();

    expect(
      await history_covered_by(
        { ...vault_with(key), ratchet_identity_public: "new-ratchet" } as never,
        [
          {
            ...vault_with(key),
            ratchet_identity_public: "old-ratchet",
            ratchet_identity_key: "old-ratchet-private",
            ratchet_signed_prekey: "old-ratchet-prekey",
            ratchet_signed_prekey_public: "old-ratchet-prekey-public",
          } as never,
        ],
      ),
    ).toBe(false);
  });

  it("is not covered when the vault holds a ratchet identity without its private half", async () => {
    const key = random_key();
    const old_set = {
      ratchet_identity_public: "old-ratchet",
      ratchet_identity_key: "old-ratchet-private",
      ratchet_signed_prekey: "old-ratchet-prekey",
      ratchet_signed_prekey_public: "old-ratchet-prekey-public",
    };

    expect(
      await history_covered_by(
        {
          ...vault_with(key),
          ratchet_previous_keys: [
            { ...old_set, ratchet_identity_key: "", ratchet_signed_prekey: "" },
          ],
        } as never,
        [{ ...vault_with(key), ...old_set } as never],
      ),
    ).toBe(false);
  });

  it("is covered when the vault holds the ratchet identity with its private half", async () => {
    const key = random_key();
    const old_set = {
      ratchet_identity_public: "old-ratchet",
      ratchet_identity_key: "old-ratchet-private",
      ratchet_signed_prekey: "old-ratchet-prekey",
      ratchet_signed_prekey_public: "old-ratchet-prekey-public",
    };

    expect(
      await history_covered_by(
        { ...vault_with(key), ratchet_previous_keys: [old_set] } as never,
        [{ ...vault_with(key), ...old_set } as never],
      ),
    ).toBe(true);
  });

  it("is not covered while an identity without a signed prekey exists only in history", async () => {
    const key = random_key();
    const current = {
      ...vault_with(key),
      ratchet_identity_public: "new-ratchet",
      ratchet_identity_key: "new-ratchet-private",
      ratchet_pq_identity_key: "held-secret",
      ratchet_pq_identity_public: "held-public",
    };
    const incomplete = {
      ratchet_identity_public: "old-ratchet",
      ratchet_identity_key: "old-ratchet-private",
    };

    for (const pq of [
      {},
      {
        ratchet_pq_identity_key: "held-secret",
        ratchet_pq_identity_public: "held-public",
      },
    ]) {
      const archived = [{ ...vault_with(key), ...incomplete, ...pq } as never];

      expect(await history_covered_by(current as never, archived)).toBe(false);
      expect(
        await history_covered_by(
          { ...current, ratchet_previous_keys: [incomplete] } as never,
          archived,
        ),
      ).toBe(true);
    }
  });

  it("is not covered while another signed prekey of a known identity exists only in history", async () => {
    const key = random_key();
    const current = {
      ...vault_with(key),
      ratchet_identity_public: "same-ratchet",
      ratchet_identity_key: '{"kty":"EC","d":"same"}',
      ratchet_signed_prekey: "new-prekey",
      ratchet_signed_prekey_public: "new-prekey-public",
    };
    const earlier = {
      ratchet_identity_public: "same-ratchet",
      ratchet_identity_key: '{"d":"same","kty":"EC","x":"x"}',
      ratchet_signed_prekey: "old-prekey",
      ratchet_signed_prekey_public: "old-prekey-public",
    };
    const archived = [{ ...vault_with(key), ...earlier } as never];

    expect(await history_covered_by(current as never, archived)).toBe(false);
    expect(
      await history_covered_by(
        { ...current, ratchet_previous_keys: [earlier] } as never,
        archived,
      ),
    ).toBe(true);
  });

  it("is not covered while a post-quantum secret exists only in history", async () => {
    const key = random_key();
    const archived = [
      {
        ...vault_with(key),
        ratchet_previous_keys: [{ ratchet_pq_identity_key: "older-secret" }],
      } as never,
    ];

    expect(await history_covered_by(vault_with(key) as never, archived)).toBe(
      false,
    );
    expect(
      await history_covered_by(
        {
          ...vault_with(key),
          ratchet_pq_identity_key: "older-secret",
        } as never,
        archived,
      ),
    ).toBe(true);
  });

  it("is not covered when a history key has no readable fingerprint", async () => {
    const key = random_key();

    expect(
      await history_covered_by(vault_with(key) as never, [
        { ...vault_with(key), identity_key: "unreadable-key" } as never,
      ]),
    ).toBe(false);
  });

  it("is not covered while a key exists only in history", async () => {
    const key = random_key();

    expect(
      await history_covered_by(
        { ...vault_with(key), identity_key: pgp_key_a } as never,
        [{ ...vault_with(key), identity_key: pgp_key_b } as never],
      ),
    ).toBe(false);
  });

  it("is not covered while a key exists only in history even with a full history limit", async () => {
    const key = random_key();

    const covered_with_limit = history_covered_by as (
      ...args: unknown[]
    ) => Promise<boolean>;

    expect(
      await covered_with_limit(
        { ...vault_with(key), identity_key: pgp_key_a },
        [
          { ...vault_with(key), identity_key: pgp_key_b },
          { ...vault_with(key), identity_key: pgp_key_a },
        ],
        PASSWORD,
        1,
      ),
    ).toBe(false);
  });

  it("is not covered while a locked key exists only in history", async () => {
    const key = random_key();

    expect(
      await history_covered_by(
        { ...vault_with(key), identity_key: pgp_key_a } as never,
        [{ ...vault_with(key), identity_key: pgp_key_locked } as never],
      ),
    ).toBe(false);
  }, 30_000);

  it("is covered when the vault holds every history key", async () => {
    const key = random_key();

    expect(
      await history_covered_by(
        {
          ...vault_with(key),
          identity_key: pgp_key_a,
          previous_keys: [pgp_key_b],
        } as never,
        [
          { ...vault_with(key), identity_key: pgp_key_b } as never,
          { ...vault_with(key), identity_key: pgp_key_a } as never,
        ],
      ),
    ).toBe(true);
  });

  it("is covered when there is no history", async () => {
    expect(
      await history_covered_by(vault_with(random_key()) as never, []),
    ).toBe(true);
  });
});

describe("vault_history_absorbed_field", () => {
  it("asks for no purge when the history could not be read", async () => {
    expect(
      await vault_history_absorbed_field(
        vault_with(random_key()) as never,
        null,
      ),
    ).toEqual({});
  });

  it("asks for no purge while a key exists only in history", async () => {
    expect(
      await vault_history_absorbed_field(vault_with(random_key()) as never, {
        vaults: [vault_with(random_key()) as never],
        digests: ["d0"],
      }),
    ).toEqual({});
  });

  it("asks for a purge of the listed rows once the vault holds every key", async () => {
    const old_key = random_key();

    expect(
      await vault_history_absorbed_field(
        vault_with(random_key(), [old_key]) as never,
        { vaults: [vault_with(old_key) as never], digests: ["d0"] },
      ),
    ).toEqual({
      vault_history_absorbed: true,
      vault_history_absorbed_sha256: ["d0"],
    });
  });

  it("asks for no purge with the switch off", async () => {
    const old_key = random_key();

    vi.stubEnv("VITE_ABSORB_VAULT_HISTORY", "");

    expect(
      await vault_history_absorbed_field(
        vault_with(random_key(), [old_key]) as never,
        { vaults: [vault_with(old_key) as never], digests: ["d0"] },
      ),
    ).toEqual({});
  });
});

describe("absorb_vault_history_locked", () => {
  it("makes no request and writes nothing with the switch off", async () => {
    vi.stubEnv("VITE_ABSORB_VAULT_HISTORY", "");
    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(random_key()), password: PASSWORD });

    expect(await absorb_vault_history_locked(PASSWORD)).toBeNull();
    expect(get_vault_history).not.toHaveBeenCalled();
    expect(update_vault).not.toHaveBeenCalled();
  });

  it("reads the history once for every recovery step", async () => {
    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(random_key()), password: PASSWORD });

    await absorb_vault_history_locked(PASSWORD);

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });

  it("does not offer a purge when an entry needs an older password", async () => {
    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(random_key()), password: PREVIOUS });

    expect(await absorb_vault_history_locked(PASSWORD)).toBeNull();
  });

  it("does not offer a purge when saving the recovered keys fails", async () => {
    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(random_key()), password: PASSWORD });
    update_vault.mockResolvedValue({ success: false });

    expect(await absorb_vault_history_locked(PASSWORD)).toBeNull();
  });

  it("merges history keys into the vault before offering a purge", async () => {
    const old_key = random_key();

    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(old_key), password: PASSWORD });

    const archived = await absorb_vault_history_locked(PASSWORD);

    expect(archived?.vaults).toHaveLength(1);
    expect(archived?.digests).toEqual([await sha256_base64("history-0")]);
    const saved_vault = encrypt_vault.mock.calls.at(-1)?.[0] as {
      legacy_keks: { k: string }[];
    };

    expect(saved_vault.legacy_keks.map((entry) => entry.k)).toContain(old_key);
  });
});

describe("recover_ratchet_keys_from_history", () => {
  it("still reads the history on its own when called outside a password change", async () => {
    vi.stubEnv("VITE_ABSORB_VAULT_HISTORY", "");
    get_vault_from_memory.mockReturnValue(vault_with(random_key()));
    history_of({ vault: vault_with(random_key()), password: PASSWORD });

    reset_ratchet_key_recovery_state();
    await recover_ratchet_keys_from_history();

    expect(get_vault_history).toHaveBeenCalledTimes(1);
  });
});
