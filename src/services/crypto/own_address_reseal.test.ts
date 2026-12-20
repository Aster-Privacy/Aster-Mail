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
import { describe, it, expect, beforeEach, vi } from "vitest";

type Row = Record<string, unknown>;

const h = vi.hoisted(() => {
  type Listener = (event: { data: unknown }) => void;

  const open = new Set<FakeChannel>();
  const state = {
    store: new Map<string, unknown>(),
    memory: null as Record<string, unknown> | null,
    aliases: [] as Row[],
    account: 0,
    rekeys: [] as Record<string, unknown>[],
    patches: [] as { url: string; body: Record<string, unknown> }[],
    get_body: {} as Record<string, unknown>,
    verifying: null as Uint8Array | null,
    open,
  };

  class FakeChannel {
    name: string;
    listeners = new Set<Listener>();

    constructor(name: string) {
      this.name = name;
      open.add(this);
    }

    addEventListener(type: string, listener: Listener): void {
      if (type === "message") this.listeners.add(listener);
    }

    removeEventListener(type: string, listener: Listener): void {
      if (type === "message") this.listeners.delete(listener);
    }

    postMessage(data: unknown): void {
      const copy = structuredClone(data);

      for (const other of open) {
        if (other === this || other.name !== this.name) continue;
        for (const listener of other.listeners) {
          setTimeout(() => listener({ data: copy }), 0);
        }
      }
    }

    close(): void {
      open.delete(this);
    }
  }

  (globalThis as { BroadcastChannel?: unknown }).BroadcastChannel = FakeChannel;

  return state;
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.memory,
  get_vault_owner_id: () => `acct-${h.account}`,
  on_vault_cleared: () => () => undefined,
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  has_vault_in_memory_for: () => h.memory !== null,
}));

vi.mock("@/services/crypto/vault_cas_write", async (original) => ({
  ...(await original<object>()),
  write_vault_merged: async ({
    next,
    user_id,
  }: {
    next: Record<string, unknown>;
    user_id: string;
  }) => {
    if (user_id !== `acct-${h.account}`) return { status: "conflict" };
    h.memory = next;

    return { status: "written" };
  },
}));

vi.mock("@/services/crypto/storage_write_key", async (original) => ({
  ...(await original<object>()),
  load_verifying_storage_key_bytes: async () =>
    h.verifying ?? new Uint8Array(32).fill(9),
  load_storage_write_key_bytes: async () =>
    h.verifying ?? new Uint8Array(32).fill(9),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  encrypted_set: async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_delete: async (key: string) => {
    h.store.delete(key);
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => `acct-${h.account}`,
  get_current_account: async () => ({
    user: { id: `acct-${h.account}`, email: "me@astermail.org" },
  }),
}));

vi.mock("@/services/api/aliases", async (original) => {
  const real = await original<typeof import("@/services/api/aliases")>();

  return {
    ...real,
    list_aliases: async (params?: { offset?: number }) => ({
      data: {
        aliases: (params?.offset ?? 0) === 0 ? [...h.aliases] : [],
        max_aliases: 10,
        total: h.aliases.length,
      },
    }),
    list_all_aliases: async () => ({
      aliases: [...h.aliases],
      max_aliases: 10,
      total: h.aliases.length,
    }),
    decrypt_aliases: async (rows: Parameters<typeof real.decrypt_aliases>[0]) =>
      (await import("@/services/api/aliases/crypto")).decrypt_aliases(rows),
  };
});

vi.mock("@/services/api/contacts", async (original) => ({
  ...(await original<object>()),
  list_contacts: async () => ({ data: { items: [], contacts: [], total: 0 } }),
}));

vi.mock("@/services/api/client", async (original) => ({
  ...(await original<object>()),
  api_client: {
    post: async () => ({ data: { success: true } }),
    patch: async (url: string, body: Record<string, unknown>) => {
      h.patches.push({ url, body: structuredClone(body) });

      return { data: { success: true } };
    },
    get: async (url: string) => ({ data: h.get_body[url] ?? null }),
    delete: async () => ({ data: { status: "ok" } }),
  },
}));

vi.mock("@/services/api/auth", async (original) => ({
  ...(await original<object>()),
  rekey_user_data: async (request: Record<string, unknown>) => {
    h.rekeys.push(structuredClone(request));

    return { data: { success: true } };
  },
}));

vi.mock("@/services/api/ghost_aliases", async (original) => ({
  ...(await original<object>()),
  list_ghost_aliases: async () => ({ data: { aliases: [], total: 0 } }),
  decrypt_ghost_aliases: async () => [],
}));

const CURRENT = new Uint8Array(32).fill(9);
const OLDER = new Uint8Array(32).fill(3);
const DOMAIN = "own-domain.example";
const STRANGER = "ceo@astermail.org";
const MINE = "kim@astermail.org";
const DOMAIN_STRANGER = `ceo@${DOMAIN}`;
const DOMAIN_MINE = `kim@${DOMAIN}`;
const ALIAS_INFO = "astermail-alias-hmac-v1";
const DOMAIN_INFO = "astermail-domain-address-hmac-v1";

function b64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

async function open_tab() {
  vi.resetModules();

  return {
    lookup: await import("@/services/crypto/own_address_lookup"),
  };
}

function held_forms(): string[] {
  return (h.memory?.confirmed_own_addresses as string[] | undefined) ?? [];
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 50));
}

async function sealed(key: Uint8Array, value: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes_key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(key),
    "AES-GCM",
    false,
    ["encrypt"],
  );
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aes_key,
    new TextEncoder().encode(value),
  );

  return { ciphertext: b64(new Uint8Array(ciphertext)), nonce: b64(iv) };
}

async function signed(key: Uint8Array, info: string, value: string) {
  const label = new TextEncoder().encode(info);
  const combined = new Uint8Array(key.length + label.length);

  combined.set(key, 0);
  combined.set(label, key.length);

  const hmac_key = await crypto.subtle.importKey(
    "raw",
    await crypto.subtle.digest("SHA-256", combined),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    hmac_key,
    new TextEncoder().encode(value),
  );

  return b64(new Uint8Array(signature));
}

async function resealed(key: Uint8Array, value: string) {
  const { reseal_params, encrypt_resealed_field } = await import("@/services/crypto/reseal_mark");
  const plaintext = new TextEncoder().encode(value);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes_key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(key),
    "AES-GCM",
    false,
    ["encrypt"],
  );
  const ciphertext = await encrypt_resealed_field(
    reseal_params(iv),
    aes_key,
    plaintext,
  );

  return { ciphertext: b64(new Uint8Array(ciphertext)), nonce: b64(iv) };
}

function alias_row(id: string, fields: Row): Row {
  return {
    id,
    is_enabled: true,
    is_random: false,
    is_pinned: false,
    created_at: "2026-12-12T00:00:00Z",
    updated_at: "2026-12-12T00:00:00Z",
    domain: "astermail.org",
    ...fields,
  };
}

async function older_alias(id: string, local: string, proven: boolean) {
  const local_part = await sealed(OLDER, local);

  return alias_row(id, {
    encrypted_local_part: local_part.ciphertext,
    local_part_nonce: local_part.nonce,
    alias_address_hash: proven
      ? await signed(OLDER, ALIAS_INFO, `${local}@astermail.org`)
      : b64(new Uint8Array(32)),
  });
}

function domain_row(id: string, fields: Row): Row {
  return {
    id,
    domain_id: "d1",
    is_enabled: true,
    is_primary: false,
    created_at: "2026-12-12T00:00:00Z",
    ...fields,
  };
}

async function older_domain_address(
  id: string,
  local: string,
  proven: boolean,
) {
  const local_part = await sealed(OLDER, local);

  return domain_row(id, {
    encrypted_local_part: local_part.ciphertext,
    local_part_nonce: local_part.nonce,
    local_part_hash: proven
      ? await signed(OLDER, DOMAIN_INFO, `${local}@${DOMAIN}`)
      : b64(new Uint8Array(32)),
  });
}

function list_domain_addresses(addresses: Row[]): void {
  h.get_body = {
    "/addresses/v1/domains": {
      domains: [{ id: "d1", domain_name: DOMAIN, status: "active" }],
    },
    "/addresses/v1/domains/d1/addresses": {
      addresses,
      total: addresses.length,
    },
  };
}

function uploaded(field: string): Row[] {
  return h.rekeys.flatMap((request) => (request[field] as Row[]) ?? []);
}

function served_back(rows: Row[]): Row[] {
  return rows.map((row) => alias_row(String(row.id), row));
}

async function standing_after_record(addresses: string[]) {
  const tab = await open_tab();
  const standing: Record<string, string> = {};

  for (const address of addresses) {
    standing[address] = await tab.lookup.own_address_standing(address);
  }
  await tab.lookup.record_proven_own_addresses();
  await settle();

  return standing;
}

async function listing_after_record(address: string) {
  const tab = await open_tab();
  const standing = await tab.lookup.own_address_standing(address);
  const repairable = await tab.lookup.own_address_repairable(address);

  await tab.lookup.record_proven_own_addresses();
  await settle();

  return { standing, repairable };
}

async function read_back_local_part(rows: Row[]): Promise<string[]> {
  vi.resetModules();
  const fields = await import("@/services/api/aliases/crypto");
  const read = await fields.decrypt_aliases(rows as never);

  return read.map((row) => (row as { local_part: string }).local_part);
}

function hold(address: string): void {
  h.memory = { ...h.memory, confirmed_own_addresses: [address] };
}

async function run_auto_rekey(): Promise<Row[]> {
  vi.resetModules();
  const { auto_rekey_if_needed } = await import("@/services/crypto/auto_rekey");

  expect(await auto_rekey_if_needed()).toBe(true);

  return uploaded("re_encrypted_aliases");
}

async function recover_aliases(): Promise<Row[]> {
  vi.resetModules();
  const { re_encrypt_aliases_contacts } =
    await import("@/services/crypto/recovery_reencrypt/aliases");

  await re_encrypt_aliases_contacts(
    new Uint8Array(OLDER),
    new Uint8Array(CURRENT),
  );

  return uploaded("re_encrypted_aliases");
}

async function recover_domain_addresses(): Promise<Row[]> {
  vi.resetModules();
  const { re_encrypt_alias_sub_items_recovery } =
    await import("@/services/crypto/recovery_reencrypt/aliases");

  await re_encrypt_alias_sub_items_recovery(
    new Uint8Array(OLDER),
    new Uint8Array(CURRENT),
  );

  return uploaded("re_encrypted_domain_addresses");
}

async function rotate_aliases(rows: Row[]): Promise<Row[]> {
  vi.resetModules();
  const { build_reseal_keys } =
    await import("@/services/crypto/storage_rotation/reseal_keys");
  const { aliases_step } =
    await import("@/services/crypto/storage_rotation/steps_addresses");
  const { empty_counts } =
    await import("@/services/crypto/storage_rotation/reseal_io");
  const { USER_REKEY_PATH } =
    await import("@/services/crypto/storage_rotation/step_helpers");
  const keys = await build_reseal_keys(h.memory as never);
  const written: Row[] = [];

  expect(keys).not.toBeNull();
  await aliases_step.run({
    keys: keys!,
    api: {
      get: async <T>(path: string) =>
        (path.startsWith("/addresses/v1/aliases")
          ? { data: { aliases: rows, has_more: false } }
          : { data: null }) as never as T,
      post: async <T>(path: string, body: unknown) => {
        if (path === USER_REKEY_PATH) {
          written.push(
            ...((body as { re_encrypted_aliases?: Row[] })
              .re_encrypted_aliases ?? []),
          );
        }

        return { data: { success: true, done: true } } as never as T;
      },
      put: async <T>() => ({ data: { success: true } }) as never as T,
    },
    progress: { key_id: keys!.key_id, steps: {}, hash_moves: [] },
    persist: () => {},
    sleep: async () => {},
    is_cancelled: () => false,
    counts: empty_counts(),
  });

  return written;
}

beforeEach(() => {
  for (const channel of [...h.open]) channel.close();
  h.store.clear();
  h.memory = {
    confirmed_own_addresses: [],
    data_kek: b64(CURRENT),
    data_kek_random: true,
    legacy_keks: [{ k: b64(OLDER) }],
  };
  h.aliases = [];
  h.rekeys = [];
  h.patches = [];
  h.get_body = {};
  h.verifying = null;
  h.account += 1;
});

describe("rows moved from an older key on unlock", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_BOUND_ACCOUNT_REKEY", "true");
    return () => { vi.unstubAllEnvs(); };
  });

  it("stops before fetching contacts after an account switch", async () => {
    vi.resetModules();
    const aliases = await import("@/services/api/aliases");
    const contacts = await import("@/services/api/contacts");
    const { auto_rekey_if_needed } = await import("./auto_rekey");
    const list = vi.spyOn(contacts, "list_contacts");
    const first = vi
      .spyOn(aliases, "list_aliases")
      .mockImplementationOnce(async () => {
        h.account += 1;

        return { data: { aliases: [], total: 0 } } as never;
      });

    try {
      expect(await auto_rekey_if_needed()).toBe(false);
      expect(first).toHaveBeenCalledOnce();
      expect(list).not.toHaveBeenCalled();
    } finally {
      first.mockRestore();
      list.mockRestore();
    }
  });

  it("ignores a save completion after leaving the account", async () => {
    h.aliases = [await older_alias("mine", "kim", true)];
    vi.resetModules();
    const auth = await import("@/services/api/auth");
    const { auto_rekey_if_needed } = await import("./auto_rekey");
    const save = vi
      .spyOn(auth, "rekey_user_data")
      .mockImplementationOnce(async () => {
        h.account += 1;

        return { data: { success: true } } as never;
      });

    try {
      expect(await auto_rekey_if_needed()).toBe(false);
      expect(save).toHaveBeenCalledOnce();
    } finally {
      save.mockRestore();
    }
  });

  it("does not count a moved row this device never held as own", async () => {
    h.aliases = [await older_alias("planted", "ceo", false)];

    vi.resetModules();
    const { auto_rekey_if_needed } =
      await import("@/services/crypto/auto_rekey");

    expect(await auto_rekey_if_needed()).toBe(true);
    h.aliases = served_back(uploaded("re_encrypted_aliases"));

    const standing = await standing_after_record([STRANGER]);

    expect(standing[STRANGER]).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("keeps every moved row and keeps a held row own", async () => {
    hold(MINE);
    h.aliases = [
      await older_alias("planted", "ceo", false),
      await older_alias("mine", "kim", true),
    ];

    const moved = await run_auto_rekey();

    expect(moved.map((row) => row.id).sort()).toEqual(["mine", "planted"]);
    h.aliases = served_back(moved);

    const standing = await standing_after_record([STRANGER, MINE]);

    expect(standing[MINE]).toBe("own");
    expect(standing[STRANGER]).not.toBe("own");
    expect(held_forms()).toContain(MINE);
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("keeps a row listed while its key was current own after the move", async () => {
    h.verifying = new Uint8Array(OLDER);
    h.memory = { ...h.memory, data_kek: b64(OLDER), legacy_keks: [] };
    h.aliases = [await older_alias("mine", "kim", true)];

    expect((await listing_after_record(MINE)).standing).toBe("own");
    expect(held_forms()).toContain(MINE);

    h.verifying = null;
    h.memory = {
      ...h.memory,
      data_kek: b64(CURRENT),
      legacy_keks: [{ k: b64(OLDER) }],
    };
    h.aliases = served_back(await run_auto_rekey());

    const listing = await listing_after_record(MINE);

    expect(listing.standing).toBe("own");
    expect(await read_back_local_part(h.aliases)).toEqual(["kim"]);
  });

  it("does not count a moved row with an older-key hash as own", async () => {
    h.aliases = [await older_alias("planted", "ceo", true)];
    h.aliases = served_back(await run_auto_rekey());

    const listing = await listing_after_record(STRANGER);

    expect(listing.standing).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("keeps an earlier row this device never held listed and repairable", async () => {
    const display = await sealed(OLDER, "Kim Work");

    h.aliases = [
      {
        ...(await older_alias("mine", "kim", true)),
        encrypted_display_name: display.ciphertext,
        display_name_nonce: display.nonce,
      },
    ];
    const moved = await run_auto_rekey();

    expect(moved.map((row) => row.id)).toEqual(["mine"]);
    expect(moved[0].encrypted_display_name).toBeTruthy();
    h.aliases = served_back(moved);

    const listing = await listing_after_record(MINE);

    expect(listing).toEqual({ standing: "unknown", repairable: true });
    expect(held_forms()).not.toContain(MINE);
    expect(await read_back_local_part(h.aliases)).toEqual(["kim"]);
  });

  it("does not count a moved display name placed in the name field as own", async () => {
    const display = await sealed(OLDER, "ceo");

    h.aliases = [
      {
        ...(await older_alias("mine", "kim", true)),
        encrypted_display_name: display.ciphertext,
        display_name_nonce: display.nonce,
      },
    ];

    vi.resetModules();
    const { auto_rekey_if_needed } =
      await import("@/services/crypto/auto_rekey");

    expect(await auto_rekey_if_needed()).toBe(true);
    const [moved] = uploaded("re_encrypted_aliases");
    const fields = await import("@/services/api/aliases/crypto");

    h.aliases = [
      alias_row("swapped", {
        encrypted_local_part: moved.encrypted_display_name,
        local_part_nonce: moved.display_name_nonce,
        alias_address_hash: await fields.compute_alias_hash(
          "ceo",
          "astermail.org",
        ),
      }),
    ];

    const standing = await standing_after_record([STRANGER]);

    expect(standing[STRANGER]).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });
});

describe("rows moved from an older key during recovery", () => {
  it("does not count a recovered row this device never held as own", async () => {
    h.aliases = [
      await older_alias("planted", "ceo", false),
      await older_alias("mine", "kim", true),
    ];

    vi.resetModules();
    const { re_encrypt_aliases_contacts } =
      await import("@/services/crypto/recovery_reencrypt/aliases");

    await re_encrypt_aliases_contacts(
      new Uint8Array(OLDER),
      new Uint8Array(CURRENT),
    );
    const moved = uploaded("re_encrypted_aliases");

    expect(moved.map((row) => row.id).sort()).toEqual(["mine", "planted"]);
    h.aliases = served_back(moved);

    const standing = await standing_after_record([STRANGER, MINE]);

    expect(standing[STRANGER]).not.toBe("own");
    expect(standing[MINE]).toBe("unknown");
    expect(held_forms()).not.toContain(STRANGER);
    expect(held_forms()).not.toContain(MINE);
  });

  it("does not count a recovered row with an older-key hash as own", async () => {
    h.aliases = [await older_alias("planted", "ceo", true)];
    h.aliases = served_back(await recover_aliases());

    const listing = await listing_after_record(STRANGER);

    expect(listing.standing).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("keeps a held recovered row own", async () => {
    hold(MINE);
    h.aliases = [await older_alias("mine", "kim", true)];
    h.aliases = served_back(await recover_aliases());

    const listing = await listing_after_record(MINE);

    expect(listing.standing).toBe("own");
    expect(held_forms()).toContain(MINE);
    expect(await read_back_local_part(h.aliases)).toEqual(["kim"]);
  });

  it("does not count a recovered domain address with an older-key hash as own", async () => {
    list_domain_addresses([await older_domain_address("a1", "ceo", true)]);
    const moved = await recover_domain_addresses();

    list_domain_addresses(moved.map((row) => domain_row(String(row.id), row)));

    const listing = await listing_after_record(DOMAIN_STRANGER);

    expect(listing.standing).not.toBe("own");
    expect(held_forms()).not.toContain(DOMAIN_STRANGER);
  });

  it("does not count a recovered domain address this device never held as own", async () => {
    list_domain_addresses([
      await older_domain_address("a1", "ceo", false),
      await older_domain_address("a2", "kim", true),
    ]);

    vi.resetModules();
    const { re_encrypt_alias_sub_items_recovery } =
      await import("@/services/crypto/recovery_reencrypt/aliases");

    await re_encrypt_alias_sub_items_recovery(
      new Uint8Array(OLDER),
      new Uint8Array(CURRENT),
    );
    const moved = uploaded("re_encrypted_domain_addresses");

    expect(moved.map((row) => row.id).sort()).toEqual(["a1", "a2"]);
    list_domain_addresses(moved.map((row) => domain_row(String(row.id), row)));

    const standing = await standing_after_record([
      DOMAIN_STRANGER,
      DOMAIN_MINE,
    ]);

    expect(standing[DOMAIN_STRANGER]).not.toBe("own");
    expect(standing[DOMAIN_MINE]).toBe("unknown");
    expect(held_forms()).not.toContain(DOMAIN_STRANGER);
    expect(held_forms()).not.toContain(DOMAIN_MINE);
  });
});

describe("rows moved from an older key during key rotation", () => {
  it("does not count a rotated row this device never held as own", async () => {
    const moved = await rotate_aliases([
      await older_alias("planted", "ceo", false),
      await older_alias("mine", "kim", true),
    ]);

    expect(moved.map((row) => row.id).sort()).toEqual(["mine", "planted"]);
    h.aliases = served_back(moved);

    const standing = await standing_after_record([STRANGER, MINE]);

    expect(standing[STRANGER]).not.toBe("own");
    expect(standing[MINE]).toBe("unknown");
    expect(held_forms()).not.toContain(STRANGER);
    expect(held_forms()).not.toContain(MINE);
  });

  it("does not count a rotated row with an older-key hash as own", async () => {
    h.aliases = served_back(
      await rotate_aliases([await older_alias("planted", "ceo", true)]),
    );

    const listing = await listing_after_record(STRANGER);

    expect(listing.standing).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("keeps a held rotated row own", async () => {
    hold(MINE);
    h.aliases = served_back(
      await rotate_aliases([await older_alias("mine", "kim", true)]),
    );

    const listing = await listing_after_record(MINE);

    expect(listing.standing).toBe("own");
    expect(held_forms()).toContain(MINE);
    expect(await read_back_local_part(h.aliases)).toEqual(["kim"]);
  });
});

describe("rows written under the current key", () => {
  it("counts a fresh alias with a current hash as own", async () => {
    const local_part = await sealed(CURRENT, "kim");

    h.aliases = [
      alias_row("mine", {
        encrypted_local_part: local_part.ciphertext,
        local_part_nonce: local_part.nonce,
        alias_address_hash: await signed(CURRENT, ALIAS_INFO, MINE),
      }),
    ];

    const listing = await listing_after_record(MINE);

    expect(listing.standing).toBe("own");
    expect(held_forms()).toContain(MINE);
  });

  it("counts a fresh domain address with a current hash as own", async () => {
    const local_part = await sealed(CURRENT, "kim");

    list_domain_addresses([
      domain_row("a1", {
        encrypted_local_part: local_part.ciphertext,
        local_part_nonce: local_part.nonce,
        local_part_hash: await signed(CURRENT, DOMAIN_INFO, DOMAIN_MINE),
      }),
    ]);

    const listing = await listing_after_record(DOMAIN_MINE);

    expect(listing.standing).toBe("own");
    expect(held_forms()).toContain(DOMAIN_MINE);
  });

  it("does not count a re-sealed alias with a current hash as own", async () => {
    const local_part = await resealed(CURRENT, "ceo");

    h.aliases = [
      alias_row("planted", {
        encrypted_local_part: local_part.ciphertext,
        local_part_nonce: local_part.nonce,
        alias_address_hash: await signed(CURRENT, ALIAS_INFO, STRANGER),
      }),
    ];

    const listing = await listing_after_record(STRANGER);

    expect(listing).toEqual({ standing: "unknown", repairable: true });
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("does not count a re-sealed domain address with a current hash as own", async () => {
    const local_part = await resealed(CURRENT, "ceo");

    list_domain_addresses([
      domain_row("a1", {
        encrypted_local_part: local_part.ciphertext,
        local_part_nonce: local_part.nonce,
        local_part_hash: await signed(CURRENT, DOMAIN_INFO, DOMAIN_STRANGER),
      }),
    ]);

    const listing = await listing_after_record(DOMAIN_STRANGER);

    expect(listing.standing).not.toBe("own");
    expect(held_forms()).not.toContain(DOMAIN_STRANGER);
  });

  it("keeps a held re-sealed alias own", async () => {
    hold(MINE);
    const local_part = await resealed(CURRENT, "kim");

    h.aliases = [
      alias_row("mine", {
        encrypted_local_part: local_part.ciphertext,
        local_part_nonce: local_part.nonce,
        alias_address_hash: await signed(CURRENT, ALIAS_INFO, MINE),
      }),
    ];

    const listing = await listing_after_record(MINE);

    expect(listing.standing).toBe("own");
    expect(held_forms()).toContain(MINE);
  });
});

describe("names written back by repair", () => {
  it("does not count a repaired name this device never held as own", async () => {
    vi.resetModules();
    const { reencrypt_alias_local_part } =
      await import("@/services/api/aliases/crud");
    const fields = await import("@/services/api/aliases/crypto");

    await reencrypt_alias_local_part("planted", "ceo");
    const [patch] = h.patches;

    h.aliases = [
      alias_row("planted", {
        ...patch.body,
        alias_address_hash: await fields.compute_alias_hash(
          "ceo",
          "astermail.org",
        ),
      }),
    ];

    const standing = await standing_after_record([STRANGER]);

    expect(standing[STRANGER]).not.toBe("own");
    expect(held_forms()).not.toContain(STRANGER);
  });
});
