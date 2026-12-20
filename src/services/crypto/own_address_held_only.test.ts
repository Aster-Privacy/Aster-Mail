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

type ListedAlias = Record<string, unknown>;

const h = vi.hoisted(() => {
  type Listener = (event: { data: unknown }) => void;

  const open = new Set<FakeChannel>();
  const state = {
    store: new Map<string, unknown>(),
    memory: null as Record<string, unknown> | null,
    aliases: [] as ListedAlias[],
    account: 0,
    post_fails: false,
    post_body: null as unknown,
    posts: [] as { url: string; body: Record<string, unknown> }[],
    get_body: {} as Record<string, unknown>,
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
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => `acct-${h.account}`,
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
  load_verifying_storage_key_bytes: async () => new Uint8Array(32).fill(9),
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
    list_all_aliases: async () => ({
      aliases: [...h.aliases],
      max_aliases: 10,
      total: h.aliases.length,
    }),
    decrypt_aliases: async (rows: Parameters<typeof real.decrypt_aliases>[0]) =>
      (await import("@/services/api/aliases/crypto")).decrypt_aliases(rows),
  };
});

vi.mock("@/services/api/client", async (original) => ({
  ...(await original<object>()),
  api_client: {
    post: async (url: string, body: Record<string, unknown>) => {
      h.posts.push({ url, body: structuredClone(body) });

      return h.post_fails
        ? { error: "unavailable" }
        : {
            data: h.post_body ?? {
              id: "revived",
              success: true,
              created: 1,
              failed: 0,
            },
          };
    },
    get: async (url: string) => ({ data: h.get_body[url] ?? null }),
    delete: async () => ({ data: { status: "ok" } }),
  },
}));

vi.mock("@/services/api/auth", async (original) => ({
  ...(await original<object>()),
  rekey_user_data: async () =>
    h.post_fails ? { error: "unavailable" } : { data: { success: true } },
}));

vi.mock("@/services/api/ghost_aliases", async (original) => ({
  ...(await original<object>()),
  list_ghost_aliases: async () => ({ data: { aliases: [], total: 0 } }),
  decrypt_ghost_aliases: async () => [],
}));

async function open_tab() {
  vi.resetModules();

  return {
    lookup: await import("@/services/crypto/own_address_lookup"),
    memory: await import("@/services/crypto/own_address_memory"),
  };
}

function held_forms(): string[] {
  return (
    (h.memory?.confirmed_own_addresses as string[] | undefined) ??
    (h.memory?.proven_own_addresses as string[] | undefined) ??
    []
  );
}

async function remembered_now(): Promise<string[]> {
  const reader = await open_tab();

  return [
    ...((await reader.memory.remembered_own_addresses(`acct-${h.account}`)) ??
      []),
  ];
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 50));
}

beforeEach(() => {
  for (const channel of [...h.open]) channel.close();
  h.store.clear();
  h.memory = {
    confirmed_own_addresses: [],
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(9))),
  };
  h.aliases = [];
  h.post_fails = false;
  h.post_body = null;
  h.get_body = {};
  h.posts = [];
  h.account += 1;
});

const STRANGER = "ceo@astermail.org";
const TYPED = "bob@astermail.org";

function twin_offering(local_part: string, domain: string) {
  return {
    "/addresses/v1/aliases/twin": {
      address: "me@astermail.org",
      domain: "astermail.org",
      local_part: "me",
      state: "taken",
      siblings: [
        {
          address: `${local_part}@${domain}`,
          domain,
          local_part,
          state: "reserved",
        },
      ],
    },
    "/addresses/v1/aliases/limit": {
      current_count: 0,
      max_aliases: 10,
      can_create: true,
    },
  };
}

function listed_row(id: string, fields: Record<string, unknown>) {
  return {
    id,
    is_enabled: true,
    is_random: false,
    is_pinned: false,
    created_at: "2026-12-12T00:00:00Z",
    updated_at: "2026-12-12T00:00:00Z",
    ...fields,
  };
}

async function sealed_local(
  key: Uint8Array,
  local: string,
): Promise<{ encrypted_local_part: string; local_part_nonce: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const aes_key = await crypto.subtle.importKey(
    "raw",
    new Uint8Array(key),
    "AES-GCM",
    false,
    ["encrypt"],
  );
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aes_key,
    new TextEncoder().encode(local),
  );

  return {
    encrypted_local_part: btoa(String.fromCharCode(...new Uint8Array(sealed))),
    local_part_nonce: btoa(String.fromCharCode(...iv)),
  };
}

async function hashed_row(id: string, local_part: string, random: boolean) {
  const crypto_fields = await import("@/services/api/aliases/crypto");
  const hash = await crypto_fields.compute_alias_hash(
    local_part,
    "astermail.org",
  );

  if (random) {
    return listed_row(id, {
      is_random: true,
      encrypted_local_part: btoa(local_part),
      local_part_nonce: "",
      alias_address_hash: hash,
      domain: "astermail.org",
    });
  }
  const sealed = await crypto_fields.encrypt_alias_field(local_part);

  return listed_row(id, {
    encrypted_local_part: sealed.encrypted,
    local_part_nonce: sealed.nonce,
    alias_address_hash: hash,
    domain: "astermail.org",
  });
}

const DOMAIN = "own-domain.example";
const DOMAIN_STRANGER = `ceo@${DOMAIN}`;

function domain_listing(addresses: Record<string, unknown>[]) {
  return {
    "/addresses/v1/domains": {
      domains: [{ id: "d1", domain_name: DOMAIN, status: "active" }],
    },
    "/addresses/v1/domains/d1/addresses": {
      addresses,
      total: addresses.length,
    },
  };
}

function domain_row(id: string, fields: Record<string, unknown>) {
  return {
    id,
    domain_id: "d1",
    is_enabled: true,
    is_primary: false,
    created_at: "2026-12-12T00:00:00Z",
    ...fields,
  };
}

async function sealed_address(id: string, local_part: string) {
  const domains = await import("@/services/api/domains");
  const sealed = await domains.encrypt_address_field(local_part);

  return domain_row(id, {
    encrypted_local_part: sealed.encrypted,
    local_part_nonce: sealed.nonce,
    local_part_hash: await domains.compute_address_hash(local_part, DOMAIN),
  });
}

async function directory_address(id: string, local_part: string) {
  const bytes = new TextEncoder().encode(local_part);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));

  return domain_row(id, {
    encrypted_local_part: btoa(local_part),
    local_part_hash: btoa(String.fromCharCode(...digest)),
  });
}

async function checked_hash(local_part: string): Promise<string> {
  const { check_alias_availability } = await import("@/services/api/aliases");

  h.post_body = { available: false };
  await check_alias_availability(local_part, "astermail.org");
  h.post_body = null;

  const check = h.posts.find((post) => post.url.endsWith("/aliases/check"));

  return check!.body.alias_address_hash as string;
}

describe("addresses this device never held", () => {
  it("claims nothing for an offered address under another name", async () => {
    h.get_body = twin_offering("ceo", "astermail.org");
    h.post_body = { id: "claimed", created: true, success: true };

    await open_tab();
    const { auto_claim_matching_addresses } =
      await import("@/services/api/aliases/matching_claim");

    await auto_claim_matching_addresses("me@astermail.org");
    await settle();

    expect(h.posts.some((post) => post.url.endsWith("/twin/claim"))).toBe(
      false,
    );
    expect(held_forms()).not.toContain(STRANGER);
    expect(await remembered_now()).not.toContain(STRANGER);
  });

  it("does not count a sealed row whose hash names another address", async () => {
    await open_tab();
    const { compute_alias_hash } =
      await import("@/services/api/aliases/crypto");
    const row = await hashed_row("listed", "ceo", false);

    h.aliases = [
      {
        ...row,
        alias_address_hash: await compute_alias_hash("bob", "astermail.org"),
      },
    ];

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(STRANGER);
    expect(await next.lookup.own_address_standing(STRANGER)).not.toBe("own");
    expect(await next.lookup.own_address_repairable(STRANGER)).toBe(false);
  });

  it("does not count a row sealed under a key outside the vault", async () => {
    await open_tab();
    const row = await hashed_row("listed", "ceo", false);

    h.aliases = [
      {
        ...row,
        ...(await sealed_local(new Uint8Array(32).fill(3), "ceo")),
      },
    ];

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(STRANGER);
    expect(await next.lookup.own_address_standing(STRANGER)).not.toBe("own");
  });

  it("does not count a row that only an older stored key opens", async () => {
    await open_tab();
    const row = await hashed_row("listed", "ceo", false);
    const older = new Uint8Array(32).fill(3);

    h.aliases = [{ ...row, ...(await sealed_local(older, "ceo")) }];

    const next = await open_tab();
    const legacy = await import("@/services/crypto/legacy_keks");

    await legacy.load_legacy_keks_into_memory([
      { k: btoa(String.fromCharCode(...older)) },
    ] as never);

    const fields = await import("@/services/api/aliases/crypto");
    const [opened] = await fields.decrypt_aliases(h.aliases as never);

    expect(opened.local_part).toBe("ceo");
    expect(opened.decryption_failed ?? false).toBe(false);

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(STRANGER);
    expect(await next.lookup.own_address_standing(STRANGER)).not.toBe("own");
    expect(await next.lookup.own_address_repairable(STRANGER)).toBe(true);
  });

  it("does not count a sealed row listed twice under one id", async () => {
    await open_tab();
    const row = await hashed_row("listed", "ceo", false);

    h.aliases = [row, row];

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(STRANGER);
    expect(await next.lookup.own_address_standing(STRANGER)).not.toBe("own");
  });

  it("offers repair for a random row but never counts it as own", async () => {
    await open_tab();
    h.aliases = [await hashed_row("random", "ceo", true)];

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(STRANGER)).toBe("unknown");
    expect(await next.lookup.own_address_repairable(STRANGER)).toBe(true);
    await next.lookup.record_proven_own_addresses();
    await settle();
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("offers no repair for an address that is not listed", async () => {
    await open_tab();
    h.aliases = [await hashed_row("listed", "bob", false)];

    const next = await open_tab();

    expect(await next.lookup.own_address_repairable(STRANGER)).toBe(false);
  });

  it("does not count a directory coded domain address as own", async () => {
    await open_tab();
    h.get_body = domain_listing([await directory_address("a1", "ceo")]);

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(DOMAIN_STRANGER)).toBe(
      "unknown",
    );
    expect(await next.lookup.own_address_repairable(DOMAIN_STRANGER)).toBe(
      true,
    );
    await next.lookup.record_proven_own_addresses();
    await settle();
    expect(held_forms()).not.toContain(DOMAIN_STRANGER);
  });

  it("does not count a domain address listed twice under one id", async () => {
    await open_tab();
    const sealed = await sealed_address("a1", "ceo");

    h.get_body = domain_listing([sealed, { ...sealed }]);

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(DOMAIN_STRANGER)).not.toBe(
      "own",
    );
    await next.lookup.record_proven_own_addresses();
    await settle();
    expect(held_forms()).not.toContain(DOMAIN_STRANGER);
  });

  it("does not count a random row as own", async () => {
    await open_tab();
    h.aliases = [await hashed_row("random", "ceo", true)];

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(STRANGER)).not.toBe("own");
    await next.lookup.record_proven_own_addresses();
    await settle();
    expect(held_forms()).not.toContain(STRANGER);
  });

  it("does not count a checked name sent back as a listed row as own", async () => {
    await open_tab();
    const hash = await checked_hash("bob");

    h.aliases = [
      listed_row("random-bob", {
        is_random: true,
        encrypted_local_part: btoa("bob"),
        local_part_nonce: "",
        alias_address_hash: hash,
        domain: "astermail.org",
      }),
    ];

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(TYPED);
    expect(await next.lookup.own_address_standing(TYPED)).not.toBe("own");
  });

  it("does not remember a restored alias this device never held", async () => {
    await open_tab();
    const hash = await checked_hash("bob");
    const { restore_alias } = await import("@/services/api/aliases/deleted");

    h.post_body = { id: "x", success: true };
    await restore_alias({
      id: "deleted-1",
      local_part: "bob",
      domain: "astermail.org",
      alias_address_hash: hash,
    });
    await settle();

    expect(held_forms()).not.toContain(TYPED);
    expect(await remembered_now()).not.toContain(TYPED);
  });
});

describe("addresses this device holds", () => {
  it("counts a random row the vault holds as own", async () => {
    h.memory = { ...h.memory, confirmed_own_addresses: [STRANGER] };
    await open_tab();
    h.aliases = [await hashed_row("random", "ceo", true)];

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(STRANGER)).toBe("own");
  });

  it("remembers a restored alias the vault held", async () => {
    h.memory = { ...h.memory, confirmed_own_addresses: [TYPED] };
    await open_tab();
    const { compute_alias_hash } =
      await import("@/services/api/aliases/crypto");
    const { restore_alias } = await import("@/services/api/aliases/deleted");

    h.post_body = { id: "x", success: true };
    await restore_alias({
      id: "deleted-1",
      local_part: "bob",
      domain: "astermail.org",
      alias_address_hash: await compute_alias_hash("bob", "astermail.org"),
    });
    await settle();

    expect(held_forms()).toContain(TYPED);
    expect(await remembered_now()).toContain(TYPED);
  });

  it("counts a sealed row with a valid hash as own and records it", async () => {
    await open_tab();
    h.aliases = [await hashed_row("listed", "ceo", false)];

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(STRANGER)).toBe("own");
    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).toContain(STRANGER);
  });

  it("counts a sealed domain address with a valid hash as own", async () => {
    await open_tab();
    h.get_body = domain_listing([await sealed_address("a1", "ceo")]);

    const next = await open_tab();

    expect(await next.lookup.own_address_standing(DOMAIN_STRANGER)).toBe("own");
    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).toContain(DOMAIN_STRANGER);
  });

  it("keeps remembered addresses when the vault comes back without its list", async () => {
    const first = await open_tab();

    await first.memory.remember_own_addresses(`acct-${h.account}`, [TYPED]);
    h.memory = {
      data_kek: h.memory?.data_kek,
      proven_own_addresses: [STRANGER],
    };

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).toEqual(expect.arrayContaining([TYPED, STRANGER]));
  });

  it("never drops listed entries when the record is seeded again", async () => {
    h.memory = { ...h.memory, confirmed_own_addresses: [TYPED] };

    const next = await open_tab();

    await next.lookup.record_proven_own_addresses();
    await next.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).toEqual([TYPED]);
  });
});
