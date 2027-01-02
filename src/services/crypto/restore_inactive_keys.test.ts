import { beforeEach, describe, expect, it, vi } from "vitest";

const list_inactive_key_sets = vi.fn();
const fetch_inactive_key_set = vi.fn();
const consume_inactive_key_set = vi.fn();
const decrypt_vault = vi.fn();
const encrypt_vault = vi.fn();
const push_vault_to_server = vi.fn();
const server_vault_matches_stored = vi.fn();
const read_server_vault = vi.fn();
const verify_vault_roundtrip = vi.fn();
const store_vault_in_memory = vi.fn();
const get_vault_from_memory = vi.fn();
const get_passphrase_from_memory = vi.fn();
const get_current_account = vi.fn();

const refresh_recovery_backup = vi.fn(
  async (_vault: unknown, _passphrase: string) => true,
);

vi.mock("./recovery_backup_refresh", () => ({
  refresh_recovery_backup: (vault: unknown, passphrase: string) =>
    refresh_recovery_backup(vault, passphrase),
}));

vi.mock("../api/recovery", () => ({
  list_inactive_key_sets: () => list_inactive_key_sets(),
  fetch_inactive_key_set: (id: string) => fetch_inactive_key_set(id),
  consume_inactive_key_set: (id: string) => consume_inactive_key_set(id),
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: (...args: unknown[]) => decrypt_vault(...args),
  encrypt_vault: (...args: unknown[]) => encrypt_vault(...args),
}));

vi.mock("./ensure_ratchet_keys", () => ({
  push_vault_to_server: (...args: unknown[]) => push_vault_to_server(...args),
  verify_vault_roundtrip: (...args: unknown[]) =>
    verify_vault_roundtrip(...args),
  server_vault_matches_stored: () => server_vault_matches_stored(),
  read_server_vault: () => read_server_vault(),
  sync_vault_with_server: async () => ({ status: "current" }),
}));

vi.mock("./memory_key_store", () => ({
  store_vault_in_memory: (...args: unknown[]) => store_vault_in_memory(...args),
  get_vault_from_memory: () => get_vault_from_memory(),
  get_passphrase_from_memory: () => get_passphrase_from_memory(),
  get_raw_passphrase_from_memory: () => get_passphrase_from_memory(),
  get_storage_kdf_version: (vault: { kdf_version?: number }) =>
    vault?.kdf_version === 2 ? 2 : 1,
  derive_encryption_key_from_passphrase: (
    passphrase_bytes: Uint8Array,
    kdf_version = 1,
  ) => {
    const out = new Uint8Array(32);

    out.set(passphrase_bytes.slice(0, 31), 0);
    out[31] = kdf_version;

    return Promise.resolve(out);
  },
  STORAGE_KDF_VERSION_LEGACY: 1,
  STORAGE_KDF_VERSION_STRETCHED: 2,
}));

vi.mock("../account_manager", () => ({
  get_current_account: () => get_current_account(),
}));

const merge_recovered_identity_keys = vi.fn();
const repair_vault_pgp_keys = vi.fn();
const clear_unlocked_key_cache = vi.fn();

vi.mock("./identity_key_materials", () => ({
  merge_recovered_identity_keys: (...args: unknown[]) =>
    merge_recovered_identity_keys(...args),
  repair_vault_pgp_keys: (...args: unknown[]) => repair_vault_pgp_keys(...args),
  private_key_unlocks: async () => true,
}));

vi.mock("./key_manager_pgp_unlocked_cache", () => ({
  clear_unlocked_key_cache: () => clear_unlocked_key_cache(),
}));

function no_repair(vault: {
  identity_key: string;
  signed_prekey_private: string;
  previous_keys?: string[];
  legacy_identity_keys?: string[];
}) {
  return {
    identity_key: vault.identity_key,
    signed_prekey_private: vault.signed_prekey_private,
    previous_keys: vault.previous_keys ?? [],
    legacy_identity_keys: vault.legacy_identity_keys ?? [],
    repaired: 0,
    locked: 0,
  };
}

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: (fn: () => Promise<unknown>) => fn(),
}));

import {
  harvest_vault_storage_keys,
  holds_recovered_keys,
  restore_inactive_key_sets,
} from "./restore_inactive_keys";

function key_set(public_key: string) {
  return {
    ratchet_identity_key: `private-${public_key}`,
    ratchet_identity_public: public_key,
    ratchet_signed_prekey: "spk",
    ratchet_signed_prekey_public: "spk-pub",
  };
}

function current_vault() {
  return {
    identity_key: "identity",
    signed_prekey: "spk",
    signed_prekey_private: "spk-priv",
    recovery_codes: [],
    vault_format: 2,
    data_kek: "Y3VycmVudC1kYXRhLWtlaw==",
    legacy_keks: [
      { k: "b2xkZXItYWxyZWFkeS1oZWxk", added_at: "2026-01-01T00:00:00.000Z" },
    ],
    ...key_set("current-public"),
    ratchet_previous_keys: [key_set("recent-public")],
  };
}

const ARCHIVED_DATA_KEK = "YXJjaGl2ZWQtZGF0YS1rZWs=";

describe("restore_inactive_key_sets", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "archived-1" }] },
    });
    fetch_inactive_key_set.mockResolvedValue({
      data: { encrypted_vault: "blob", vault_nonce: "nonce", vault_version: 2 },
    });
    consume_inactive_key_set.mockResolvedValue({ data: { success: true } });
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      ratchet_previous_keys: [key_set("archived-previous")],
    });
    encrypt_vault.mockResolvedValue({
      encrypted_vault: "new-blob",
      vault_nonce: "new-nonce",
    });
    verify_vault_roundtrip.mockResolvedValue(true);
    push_vault_to_server.mockImplementation(async (...args) => args[4]);
    server_vault_matches_stored.mockResolvedValue(true);
    read_server_vault.mockImplementation(
      async () => push_vault_to_server.mock.results.at(-1)?.value,
    );
    repair_vault_pgp_keys.mockImplementation(async (vault) => no_repair(vault));
    get_vault_from_memory.mockReturnValue(current_vault());
    get_passphrase_from_memory.mockReturnValue("passphrase");
    get_current_account.mockResolvedValue({ user: { id: "user-1" } });
    merge_recovered_identity_keys.mockImplementation(
      async (
        vault: { previous_keys?: string[]; legacy_identity_keys?: string[] },
        old_vaults: unknown[],
      ) => ({
        previous_keys: vault.previous_keys ?? [],
        legacy_identity_keys: vault.legacy_identity_keys ?? [],
        absorbed: old_vaults.map(() => true),
      }),
    );
  });

  it("recovers the archived identity keys under the current password", async () => {
    merge_recovered_identity_keys.mockResolvedValue({
      previous_keys: ["identity", "archived-identity-relocked"],
      legacy_identity_keys: ["archived-identity"],
      absorbed: [true],
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const [vault, old_vaults, old_password, current] =
      merge_recovered_identity_keys.mock.calls[0];

    expect((vault as { identity_key: string }).identity_key).toBe("identity");
    expect(old_vaults).toHaveLength(1);
    expect(old_password).toBe("old-password");
    expect(current).toBe("passphrase");

    const saved = encrypt_vault.mock.calls[0][0] as {
      identity_key: string;
      previous_keys: string[];
      legacy_identity_keys: string[];
    };

    expect(saved.identity_key).toBe("identity");
    expect(saved.previous_keys).toEqual([
      "identity",
      "archived-identity-relocked",
    ]);
    expect(saved.legacy_identity_keys).toEqual(["archived-identity"]);
  });

  it("keeps an archive on the server when its identity key could not be recovered", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "archived-1" }, { id: "archived-2" }] },
    });
    merge_recovered_identity_keys.mockResolvedValue({
      previous_keys: [],
      legacy_identity_keys: [],
      absorbed: [true, false],
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 2,
    });
    expect(push_vault_to_server).toHaveBeenCalled();
    expect(consume_inactive_key_set).toHaveBeenCalledWith("archived-1");
    expect(consume_inactive_key_set).not.toHaveBeenCalledWith("archived-2");
  });

  it("merges the archived identity keys into the prior key list", async () => {
    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const saved = encrypt_vault.mock.calls[0][0] as ReturnType<
      typeof current_vault
    >;
    const publics = saved.ratchet_previous_keys.map(
      (set) => set.ratchet_identity_public,
    );

    expect(publics).toContain("archived-public");
    expect(publics).toContain("archived-previous");
    expect(publics).toContain("recent-public");
  });

  it("keeps the active identity key untouched", async () => {
    await restore_inactive_key_sets("old-password");

    const saved = encrypt_vault.mock.calls[0][0] as ReturnType<
      typeof current_vault
    >;

    expect(saved.ratchet_identity_public).toBe("current-public");
  });

  it("consumes the archived set only after the vault is stored", async () => {
    await restore_inactive_key_sets("old-password");

    expect(push_vault_to_server).toHaveBeenCalled();
    expect(consume_inactive_key_set).toHaveBeenCalledWith("archived-1");
  });

  it("does nothing when the old password does not unlock the archive", async () => {
    decrypt_vault.mockRejectedValue(new Error("bad password"));

    expect(await restore_inactive_key_sets("wrong")).toEqual({
      restored: 0,
      incomplete: 0,
      wrong_password: true,
    });
    expect(encrypt_vault).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("does not overwrite a vault another device changed meanwhile", async () => {
    server_vault_matches_stored.mockResolvedValue(false);

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 0,
    });
    expect(push_vault_to_server).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("keeps every recovered ratchet key when the list is already full", async () => {
    get_vault_from_memory.mockReturnValue({
      ...current_vault(),
      ratchet_previous_keys: Array.from({ length: 32 }, (_, i) =>
        key_set(`full-${i}`),
      ),
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const saved = encrypt_vault.mock.calls[0][0] as ReturnType<
      typeof current_vault
    > & { ratchet_previous_keys: Array<{ ratchet_identity_public: string }> };

    expect(saved.ratchet_previous_keys.length).toBeGreaterThan(32);
    expect(
      saved.ratchet_previous_keys.map((k) => k.ratchet_identity_public),
    ).toContain("archived-public");
    expect(consume_inactive_key_set).toHaveBeenCalled();
  });

  it.each(["ratchet_identity_key", "ratchet_signed_prekey"] as const)(
    "saves the archived copy before it removes the archive when the held %s differs",
    async (field) => {
      const archived = key_set("shared-public");
      const held = { ...archived, [field]: "other" };

      get_vault_from_memory.mockReturnValue({
        ...current_vault(),
        ratchet_previous_keys: [held],
      });
      decrypt_vault.mockResolvedValue({ ...archived });
      merge_recovered_identity_keys.mockResolvedValue({
        previous_keys: ["identity", "archived-identity-relocked"],
        legacy_identity_keys: [],
        absorbed: [true],
      });

      const result = await restore_inactive_key_sets("old-password");
      const saved = encrypt_vault.mock.calls.at(-1)![0] as ReturnType<
        typeof current_vault
      >;

      expect(saved.ratchet_previous_keys).toEqual([
        held,
        expect.objectContaining(archived),
      ]);
      expect(result.incomplete).toBe(0);
      expect(consume_inactive_key_set).toHaveBeenCalledTimes(1);
    },
  );

  it.each(["current", "previous"])(
    "clears the archive when the public key of its %s set can be worked out",
    async (place) => {
      const unnamed = {
        ...key_set("unnamed"),
        ratchet_identity_key: JSON.stringify({
          kty: "EC",
          crv: "P-256",
          d: `${"A".repeat(42)}E`,
        }),
        ratchet_identity_public: "",
      };

      get_vault_from_memory.mockReturnValue(current_vault());
      decrypt_vault.mockResolvedValue(
        place === "current"
          ? unnamed
          : {
              ...key_set("archived-public"),
              ratchet_previous_keys: [unnamed],
            },
      );
      merge_recovered_identity_keys.mockResolvedValue({
        previous_keys: ["identity", "archived-identity-relocked"],
        legacy_identity_keys: [],
        absorbed: [true],
      });

      const result = await restore_inactive_key_sets("old-password");

      expect(result.incomplete).toBe(0);
      expect(consume_inactive_key_set).toHaveBeenCalledTimes(1);
    },
  );

  it("keeps the archive when a set in it has a private key and no public key", async () => {
    get_vault_from_memory.mockReturnValue(current_vault());
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      ratchet_previous_keys: [
        { ...key_set("unnamed"), ratchet_identity_public: "" },
      ],
    });
    merge_recovered_identity_keys.mockResolvedValue({
      previous_keys: ["identity", "archived-identity-relocked"],
      legacy_identity_keys: [],
      absorbed: [true],
    });

    const result = await restore_inactive_key_sets("old-password");

    expect(result.incomplete).toBe(1);
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it.each([
    ["an identity without its public key", { ratchet_identity_public: "" }, 1],
    ["only a signed prekey", { ratchet_identity_key: "", ratchet_identity_public: "" }, 1],
    ["an identity without a signed prekey", { ratchet_signed_prekey: "", ratchet_signed_prekey_public: "" }, 0],
  ])(
    "accounts for an archive whose current set has %s",
    async (_name, missing, incomplete) => {
      get_vault_from_memory.mockReturnValue(current_vault());
      decrypt_vault.mockResolvedValue({
        ...key_set("archived-public"),
        ...missing,
      });
      merge_recovered_identity_keys.mockResolvedValue({
        previous_keys: ["identity", "archived-identity-relocked"],
        legacy_identity_keys: [],
        absorbed: [true],
      });

      const result = await restore_inactive_key_sets("old-password");

      expect(result.incomplete).toBe(incomplete);
      expect(consume_inactive_key_set).toHaveBeenCalledTimes(1 - incomplete);
    },
  );

  describe("with a long key history", () => {
    const HISTORY_LIMIT = 480 * 1024;
    const large_sets = (name: string, count: number) =>
      Array.from({ length: count }, (_, i) => ({
        ...key_set(`${name}-${i}`),
        ratchet_identity_key: `${name}-${i}-key`.padEnd(5500, "."),
      }));
    const large_archive = (name: string, count: number) => {
      const [current, ...previous] = large_sets(name, count);

      return { ...current, ratchet_previous_keys: previous };
    };
    const hold = (sets: ReturnType<typeof large_sets>) =>
      get_vault_from_memory.mockReturnValue({
        ...current_vault(),
        ratchet_previous_keys: sets,
      });
    const saved_vault = () =>
      encrypt_vault.mock.calls.at(-1)![0] as ReturnType<typeof current_vault>;
    const saved_publics = () =>
      saved_vault().ratchet_previous_keys.map(
        (set) => set.ratchet_identity_public,
      );
    const names = (name: string, count: number) =>
      Array.from({ length: count }, (_, i) => `${name}-${i}`);

    it("adds the newest restored sets that fit next to every held set", async () => {
      hold(large_sets("held", 84));
      decrypt_vault.mockResolvedValue(large_archive("archived", 10));
      merge_recovered_identity_keys.mockResolvedValue({
        previous_keys: ["identity", "archived-identity-relocked"],
        legacy_identity_keys: [],
        absorbed: [true],
      });

      expect(await restore_inactive_key_sets("old-password")).toEqual({
        restored: 1,
        incomplete: 1,
        wrong_password: false,
        no_room: true,
      });

      const saved = saved_publics();
      const added = saved.filter((name) => name.startsWith("archived"));

      expect(saved.slice(0, 84)).toEqual(names("held", 84));
      expect(added.length).toBeGreaterThan(0);
      expect(added).toEqual(names("archived", added.length));
      expect(
        JSON.stringify(saved_vault().ratchet_previous_keys).length,
      ).toBeLessThan(HISTORY_LIMIT + 10_000);
      expect(saved_vault()).toMatchObject({
        previous_keys: ["identity", "archived-identity-relocked"],
      });
      expect(saved_vault().legacy_keks.length).toBeGreaterThan(1);
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    });

    it("keeps an archive listed when its own history is too long to restore", async () => {
      hold([]);
      decrypt_vault.mockResolvedValue(large_archive("archived", 95));

      expect(await restore_inactive_key_sets("old-password")).toMatchObject({
        restored: 1,
        incomplete: 1,
        no_room: true,
      });
      expect(saved_publics()[0]).toBe("archived-0");
      expect(saved_publics()).not.toContain("archived-94");
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    });

    it("shares the room between two archives that are too large together", async () => {
      hold(large_sets("held", 1));
      list_inactive_key_sets.mockResolvedValue({
        data: {
          inactive_key_sets: [{ id: "archived-1" }, { id: "archived-2" }],
        },
      });
      decrypt_vault
        .mockResolvedValueOnce(large_archive("first", 50))
        .mockResolvedValueOnce(large_archive("second", 50));

      expect(await restore_inactive_key_sets("old-password")).toMatchObject({
        restored: 2,
        incomplete: 2,
        no_room: true,
      });

      const saved = saved_publics();

      for (const name of ["first", "second"]) {
        const added = saved.filter((entry) => entry.startsWith(name));

        expect(added.length).toBeGreaterThan(40);
        expect(added).toEqual(names(name, added.length));
      }
      expect(saved).toContain("held-0");
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    });

    it("saves nothing when the same restore runs again", async () => {
      hold(large_sets("held", 84));
      decrypt_vault.mockResolvedValue(large_archive("archived", 10));
      await restore_inactive_key_sets("old-password");

      const first = saved_vault();

      get_vault_from_memory.mockReturnValue(first);

      expect(await restore_inactive_key_sets("old-password")).toMatchObject({
        incomplete: 1,
        no_room: true,
      });
      expect(push_vault_to_server).toHaveBeenCalledTimes(1);
      expect(new Set(saved_publics()).size).toBe(saved_publics().length);
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    });

    it("restores everything when the history stays under the limit", async () => {
      hold(large_sets("held", 40));
      decrypt_vault.mockResolvedValue(large_archive("archived", 40));

      expect(await restore_inactive_key_sets("old-password")).toEqual({
        restored: 1,
        incomplete: 0,
        wrong_password: false,
      });
      expect(saved_publics()).toEqual([
        ...names("held", 40),
        ...names("archived", 40),
      ]);
      expect(consume_inactive_key_set).toHaveBeenCalledWith("archived-1");
    });
  });

  it("keeps post-quantum key entries that carry no identity key", async () => {
    get_vault_from_memory.mockReturnValue({
      ...current_vault(),
      ratchet_previous_keys: [
        {
          ratchet_pq_identity_key: "pq-secret",
          ratchet_pq_identity_public: "pq-public",
        },
      ],
    });

    await restore_inactive_key_sets("old-password");

    const saved = encrypt_vault.mock.calls[0][0] as {
      ratchet_previous_keys: Array<{ ratchet_pq_identity_public?: string }>;
    };

    expect(
      saved.ratchet_previous_keys.map((k) => k.ratchet_pq_identity_public),
    ).toContain("pq-public");
  });

  it("never consumes an archive it could not store", async () => {
    push_vault_to_server.mockResolvedValue(false);

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 0,
    });
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it.each([
    ["cannot be read back", null],
    ["lacks the recovered keys", current_vault()],
  ])(
    "never consumes an archive when the stored vault %s",
    async (_, stored) => {
      push_vault_to_server.mockImplementation(
        async (...args: unknown[]) => args[4],
      );
      read_server_vault.mockResolvedValue(stored);

      expect(await restore_inactive_key_sets("old-password")).toMatchObject({
        restored: 1,
        incomplete: 1,
      });
      expect(push_vault_to_server).toHaveBeenCalled();
      expect(consume_inactive_key_set).not.toHaveBeenCalled();
    },
  );

  it("keeps the archive when the saved vault was trimmed on write", async () => {
    push_vault_to_server.mockImplementation(async (...args: unknown[]) => ({
      ...(args[4] as Record<string, unknown>),
      ratchet_previous_keys: [],
    }));

    await restore_inactive_key_sets("old-password");

    expect(push_vault_to_server).toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it.each([
    "previous_keys",
    "legacy_identity_keys",
    "ratchet_previous_keys",
    "legacy_keks",
    "set_aside_storage_keks",
  ] as const)("treats one missing entry in %s as not stored", (field) => {
    const kek = (k: string) => ({ k, added_at: "2026-01-01T00:00:00.000Z" });
    const written = {
      ...current_vault(),
      previous_keys: ["a", "b"],
      legacy_identity_keys: ["c", "d"],
      ratchet_previous_keys: [key_set("r1"), key_set("r2")],
      legacy_keks: [kek("e"), kek("f")],
      set_aside_storage_keks: [kek("g"), kek("h")],
    };
    const stored = { ...written, [field]: written[field].slice(0, 1) };

    expect(holds_recovered_keys(written, written)).toBe(true);
    expect(holds_recovered_keys(stored, written)).toBe(false);
  });

  it("finds every stored copy of a key set that differs only in its secret", () => {
    const copy = (secret: string) => ({
      ...key_set("r1"),
      ratchet_pq_identity_public: "pq-public",
      ratchet_pq_identity_key: secret,
    });
    const written = {
      ...current_vault(),
      ratchet_previous_keys: [copy("first"), copy("second")],
    };
    const stored = {
      ...written,
      ratchet_previous_keys: [copy("second")],
    };

    expect(holds_recovered_keys(written, written)).toBe(true);
    expect(holds_recovered_keys(stored, written)).toBe(false);
  });

  it("carries set aside storage keys over before using up an archive", async () => {
    const set_aside = {
      k: "c2V0LWFzaWRlLWtleQ==",
      added_at: "2026-01-01T00:00:00.000Z",
    };

    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      set_aside_storage_keks: [set_aside],
    });

    await restore_inactive_key_sets("old-password");

    expect(encrypt_vault.mock.calls[0][0]).toMatchObject({
      set_aside_storage_keks: [set_aside],
    });
    expect(consume_inactive_key_set).toHaveBeenCalledWith("archived-1");
  });

  it("carries storage keys that still have items to move", async () => {
    const unswept = "dW5zd2VwdC1rZXktdW5zd2VwdC1rZXktdW5zd2VwdCE=";

    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      unswept_server_known_keks: [unswept],
    });

    await restore_inactive_key_sets("old-password");

    expect(encrypt_vault.mock.calls[0][0]).toMatchObject({
      unswept_server_known_keks: [unswept],
    });
  });

  it("treats a missing key with items to move as not stored", () => {
    const written = {
      ...current_vault(),
      unswept_server_known_keks: [
        "dW5zd2VwdC1rZXktdW5zd2VwdC1rZXktdW5zd2VwdCE=",
      ],
    };

    expect(holds_recovered_keys(written, written)).toBe(true);
    expect(holds_recovered_keys(current_vault(), written)).toBe(false);
  });

  it("completes a partial key set from the archive", async () => {
    const complete = {
      ...key_set("recent-public"),
      ratchet_pq_identity_key: "pq-private",
      ratchet_pq_identity_public: "pq-public",
    };
    const { ratchet_pq_identity_key: _omitted, ...partial } = complete;

    get_vault_from_memory.mockReturnValue({
      ...current_vault(),
      ratchet_previous_keys: [partial],
    });
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      ratchet_previous_keys: [complete],
    });

    await restore_inactive_key_sets("old-password");

    expect(encrypt_vault.mock.calls[0][0]).toMatchObject({
      ratchet_previous_keys: expect.arrayContaining([complete]),
    });
  });

  it("keeps the archive when the saved key set lost a private field", async () => {
    const complete = {
      ...key_set("archived-previous"),
      ratchet_pq_identity_key: "pq-private",
      ratchet_pq_identity_public: "pq-public",
    };

    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      ratchet_previous_keys: [complete],
    });
    push_vault_to_server.mockImplementation(async (...args: unknown[]) => {
      const written = args[4] as {
        ratchet_previous_keys: Array<Record<string, string>>;
      };

      return {
        ...written,
        ratchet_previous_keys: written.ratchet_previous_keys.map(
          ({ ratchet_pq_identity_key: _omitted, ...rest }) => rest,
        ),
      };
    });

    await restore_inactive_key_sets("old-password");

    expect(push_vault_to_server).toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("never consumes an archive that fails the roundtrip check", async () => {
    verify_vault_roundtrip.mockResolvedValue(false);

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 0,
    });
    expect(push_vault_to_server).not.toHaveBeenCalled();
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("unlocks only the archives the password opens", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [{ id: "archived-1" }, { id: "archived-2" }] },
    });
    decrypt_vault
      .mockResolvedValueOnce({ ...key_set("archived-public") })
      .mockRejectedValueOnce(new Error("different password"));

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });
    expect(consume_inactive_key_set).toHaveBeenCalledWith("archived-1");
    expect(consume_inactive_key_set).not.toHaveBeenCalledWith("archived-2");
  });

  it("does not duplicate a key the vault already holds", async () => {
    decrypt_vault.mockResolvedValue({ ...key_set("recent-public") });

    await restore_inactive_key_sets("old-password");

    const saved = encrypt_vault.mock.calls[0][0] as ReturnType<
      typeof current_vault
    >;

    expect(
      saved.ratchet_previous_keys.filter(
        (set) => set.ratchet_identity_public === "recent-public",
      ),
    ).toHaveLength(1);
  });

  it("stops before touching the vault when nothing is archived", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [] },
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 0,
    });
    expect(fetch_inactive_key_set).not.toHaveBeenCalled();
    expect(encrypt_vault).not.toHaveBeenCalled();
  });

  it("repairs current vault keys locked with the previous password when nothing is archived", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [] },
    });
    repair_vault_pgp_keys.mockResolvedValue({
      identity_key: "identity-relocked",
      signed_prekey_private: "spk-priv-relocked",
      previous_keys: ["identity-relocked"],
      legacy_identity_keys: ["identity"],
      repaired: 2,
      locked: 2,
    });

    expect(await restore_inactive_key_sets("old-password")).toEqual({
      restored: 2,
      incomplete: 0,
      wrong_password: false,
    });

    const [, old_password, current] = repair_vault_pgp_keys.mock.calls[0];

    expect(old_password).toBe("old-password");
    expect(current).toBe("passphrase");

    const saved = encrypt_vault.mock.calls[0][0] as {
      identity_key: string;
      signed_prekey_private: string;
      previous_keys: string[];
      legacy_identity_keys: string[];
    };

    expect(saved.identity_key).toBe("identity-relocked");
    expect(saved.signed_prekey_private).toBe("spk-priv-relocked");
    expect(saved.previous_keys).toEqual(["identity-relocked"]);
    expect(saved.legacy_identity_keys).toEqual(["identity"]);
    expect(verify_vault_roundtrip.mock.calls[0][3]).toBe("identity-relocked");
    expect(push_vault_to_server).toHaveBeenCalledTimes(1);
    expect(clear_unlocked_key_cache).toHaveBeenCalledTimes(1);
  });

  it("reports a wrong password when locked vault keys reject it", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [] },
    });
    repair_vault_pgp_keys.mockImplementation(async (vault) => ({
      ...no_repair(vault),
      locked: 2,
    }));

    expect(await restore_inactive_key_sets("wrong-password")).toEqual({
      restored: 0,
      incomplete: 0,
      wrong_password: true,
    });
    expect(encrypt_vault).not.toHaveBeenCalled();
    expect(push_vault_to_server).not.toHaveBeenCalled();
  });

  it("reports repaired keys as incomplete when the vault write fails", async () => {
    list_inactive_key_sets.mockResolvedValue({
      data: { inactive_key_sets: [] },
    });
    push_vault_to_server.mockResolvedValue(null);
    repair_vault_pgp_keys.mockImplementation(async (vault) => ({
      ...no_repair(vault),
      identity_key: "identity-relocked",
      repaired: 1,
      locked: 1,
    }));

    expect(await restore_inactive_key_sets("old-password")).toEqual({
      restored: 0,
      incomplete: 1,
      wrong_password: false,
    });
    expect(clear_unlocked_key_cache).not.toHaveBeenCalled();
  });

  it("stops when the vault is locked", async () => {
    get_passphrase_from_memory.mockReturnValue(null);

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 0,
    });
    expect(encrypt_vault).not.toHaveBeenCalled();
  });

  it("carries the archived storage key into the vault legacy key list", async () => {
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 2,
      data_kek: ARCHIVED_DATA_KEK,
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };

    expect(saved.legacy_keks?.map((entry) => entry.k)).toContain(
      ARCHIVED_DATA_KEK,
    );
  });

  it("keeps the legacy keys the vault already held", async () => {
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 2,
      data_kek: ARCHIVED_DATA_KEK,
    });

    await restore_inactive_key_sets("old-password");

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };

    expect(saved.legacy_keks?.map((entry) => entry.k)).toContain(
      "b2xkZXItYWxyZWFkeS1oZWxk",
    );
  });

  it("chains the legacy keys the archived vault itself carried", async () => {
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 2,
      data_kek: ARCHIVED_DATA_KEK,
      legacy_keks: [
        { k: "ZXZlbi1vbGRlci1rZXk=", added_at: "2025-06-01T00:00:00.000Z" },
      ],
    });

    await restore_inactive_key_sets("old-password");

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };

    expect(saved.legacy_keks?.map((entry) => entry.k)).toContain(
      "ZXZlbi1vbGRlci1rZXk=",
    );
  });

  it("derives a storage key from the old password for a legacy archived vault", async () => {
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 1,
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };

    expect(saved.legacy_keks?.length ?? 0).toBeGreaterThan(1);
  });

  it("adds no legacy key when the old password opens nothing", async () => {
    decrypt_vault.mockRejectedValue(new Error("bad password"));

    await restore_inactive_key_sets("wrong");

    expect(encrypt_vault).not.toHaveBeenCalled();
  });

  it("keeps the archives when harvested keys do not fit past the cap", async () => {
    const held = Array.from({ length: 64 }, (_, index) => ({
      k: btoa(`held-key-${index}`),
      added_at: "2026-01-01T00:00:00.000Z",
    }));

    get_vault_from_memory.mockReturnValue({
      ...current_vault(),
      legacy_keks: held,
    });
    list_inactive_key_sets.mockResolvedValue({
      data: {
        inactive_key_sets: [
          { id: "archived-1" },
          { id: "archived-2" },
          { id: "archived-3" },
        ],
      },
    });
    decrypt_vault
      .mockResolvedValueOnce({
        ...key_set("archived-1"),
        vault_format: 2,
        data_kek: btoa("archived-kek-1"),
      })
      .mockResolvedValueOnce({
        ...key_set("archived-2"),
        vault_format: 2,
        data_kek: btoa("archived-kek-2"),
      })
      .mockResolvedValueOnce({
        ...key_set("archived-3"),
        vault_format: 2,
        data_kek: btoa("archived-kek-3"),
      });

    expect(await restore_inactive_key_sets("old-password")).toEqual({
      restored: 3,
      incomplete: 3,
      wrong_password: false,
    });
    expect(consume_inactive_key_set).not.toHaveBeenCalled();

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };
    const saved_keys = saved.legacy_keks?.map((entry) => entry.k) ?? [];

    for (const entry of held) {
      expect(saved_keys).toContain(entry.k);
    }
    expect(saved_keys.length).toBe(64);
  });

  it("adds nothing and keeps the archives on a second run past the cap", async () => {
    const held = Array.from({ length: 64 }, (_, index) => ({
      k: btoa(`held-key-${index}`),
      added_at: "2026-01-01T00:00:00.000Z",
    }));

    get_vault_from_memory.mockReturnValue({
      ...current_vault(),
      legacy_keks: held,
    });
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 2,
      data_kek: ARCHIVED_DATA_KEK,
    });

    const first = await restore_inactive_key_sets("old-password");
    const first_saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks: Array<{ k: string }>;
    };

    get_vault_from_memory.mockReturnValue(first_saved);

    const second = await restore_inactive_key_sets("old-password");
    const second_saved = encrypt_vault.mock.calls[1][0] as {
      legacy_keks: Array<{ k: string }>;
    };

    expect(first).toEqual({
      restored: 1,
      incomplete: 1,
      wrong_password: false,
    });
    expect(second).toEqual(first);
    expect(first_saved.legacy_keks).toEqual(held);
    expect(second_saved.legacy_keks).toEqual(first_saved.legacy_keks);
    expect(encrypt_vault).toHaveBeenCalledTimes(2);
    expect(consume_inactive_key_set).not.toHaveBeenCalled();
  });

  it("appends harvested keys after the keys the vault already held", async () => {
    decrypt_vault.mockResolvedValue({
      ...key_set("archived-public"),
      vault_format: 2,
      data_kek: ARCHIVED_DATA_KEK,
    });

    expect(await restore_inactive_key_sets("old-password")).toMatchObject({
      restored: 1,
    });

    const saved = encrypt_vault.mock.calls[0][0] as {
      legacy_keks?: Array<{ k: string }>;
    };
    const saved_keys = saved.legacy_keks?.map((entry) => entry.k) ?? [];

    expect(saved_keys[0]).toBe("b2xkZXItYWxyZWFkeS1oZWxk");
    expect(saved_keys.indexOf(ARCHIVED_DATA_KEK)).toBeGreaterThan(0);
  });
});

describe("harvest_vault_storage_keys", () => {
  it("leaves keys anyone can derive out of the harvested set", async () => {
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode("undefinedastermail-envelope-v1"),
    );
    const public_kek = Buffer.from(new Uint8Array(digest)).toString("base64");
    const real_kek = Buffer.from(new Uint8Array(32).fill(7)).toString("base64");

    const harvested = harvest_vault_storage_keys({
      legacy_keks: [
        { k: public_kek, added_at: "2026-01-01T00:00:00.000Z" },
        { k: real_kek, added_at: "2026-01-01T00:00:00.000Z" },
      ],
    } as never).map((raw) => Buffer.from(raw).toString("base64"));

    expect(harvested).toEqual([real_kek]);
  });
});
