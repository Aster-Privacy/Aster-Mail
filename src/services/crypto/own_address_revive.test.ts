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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";

interface ListedAlias {
  id: string;
  local: string;
  domain: string;
  hash: string;
  is_random?: boolean;
  encrypted_local_part?: string;
  local_part_nonce?: string;
}

const h = vi.hoisted(() => {
  type Listener = (event: { data: unknown }) => void;

  const open = new Set<FakeChannel>();
  const state = {
    store: new Map<string, unknown>(),
    memory: null as Record<string, unknown> | null,
    aliases: [] as ListedAlias[],
    account: 0,
    vault_writes: 0,
    post_fails: false,
    post_body: null as Record<string, unknown> | null,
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
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  has_vault_in_memory_for: () => h.memory !== null,
}));

vi.mock("@/services/crypto/vault_cas_write", async (original) => ({
  ...(await original<object>()),
  write_vault_merged: async ({ next }: { next: Record<string, unknown> }) => {
    h.memory = next;
    h.vault_writes += 1;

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

vi.mock("@/services/api/aliases", async (original) => ({
  ...(await original<object>()),
  list_all_aliases: async () => ({
    aliases: [...h.aliases],
    max_aliases: 10,
    total: h.aliases.length,
  }),
  decrypt_aliases: async (listed: ListedAlias[]) =>
    listed.map((alias) => ({
      id: alias.id,
      full_address: `${alias.local}@${alias.domain}`,
      local_part: alias.local,
      domain: alias.domain,
      alias_address_hash: alias.hash,
      is_random: alias.is_random,
    })),
}));

vi.mock("@/services/api/client", async (original) => ({
  ...(await original<object>()),
  api_client: {
    post: async () =>
      h.post_fails
        ? { error: "unavailable" }
        : {
            data: h.post_body ?? {
              id: "revived",
              success: true,
              created: 1,
              failed: 0,
            },
          },
    get: async () => ({ data: null }),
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

vi.mock("@/services/api/domains", async (original) => ({
  ...(await original<object>()),
  list_domains: async () => ({ data: { domains: [] } }),
}));

const ALIAS_ADDRESS = "side.name@astermail.org";
const KEPT_ADDRESS = "kept.one@astermail.org";
const ALIAS = "sidename@astermail.org";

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

async function listed_alias(address: string): Promise<ListedAlias> {
  const [local, domain] = address.split("@");
  const key = new Uint8Array(32).fill(9);
  const label = new TextEncoder().encode("astermail-alias-hmac-v1");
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
  const tag = await crypto.subtle.sign(
    "HMAC",
    hmac_key,
    new TextEncoder().encode(
      `${local.toLowerCase().replace(/\./g, "")}@${domain}`,
    ),
  );

  return {
    id: address,
    local,
    domain,
    ...(await sealed_local(key, local)),
    hash: btoa(String.fromCharCode(...new Uint8Array(tag))),
  };
}

async function open_tab() {
  vi.resetModules();

  return {
    lookup: await import("@/services/crypto/own_address_lookup"),
    release: await import("@/services/crypto/own_address_release"),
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

function alias_row(entry: ListedAlias) {
  return {
    id: entry.id,
    local_part: entry.local,
    domain: entry.domain,
    full_address: `${entry.local}@${entry.domain}`,
    alias_address_hash: entry.hash,
  };
}

beforeEach(async () => {
  for (const channel of [...h.open]) channel.close();
  h.store.clear();
  h.memory = {
    confirmed_own_addresses: [ALIAS, "keptone@astermail.org"],
    data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(9))),
  };
  h.aliases = [
    await listed_alias(ALIAS_ADDRESS),
    await listed_alias(KEPT_ADDRESS),
  ];
  h.post_fails = false;
  h.post_body = null;
  h.vault_writes = 0;
  h.account += 1;
});

afterEach(() => {
  vi.useRealTimers();
});

function account_id(): string {
  return `acct-${h.account}`;
}

async function remembered_now(): Promise<string[]> {
  const reader = await open_tab();

  return [
    ...((await reader.memory.remembered_own_addresses(account_id())) ?? []),
  ];
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 50));
}

async function deleted_alias_tab() {
  const tab = await open_tab();
  const entry = h.aliases[0];

  await tab.lookup.record_proven_own_addresses();
  expect(held_forms()).toContain(ALIAS);

  vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });

  h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
  await tab.release.release_deleted_alias(
    tab.release.begin_address_release(),
    alias_row(entry),
    [alias_row(entry)],
  );
  expect(held_forms()).not.toContain(ALIAS);

  return { tab, entry };
}

async function reopened_tab() {
  await settle();
  for (const channel of [...h.open]) channel.close();

  return open_tab();
}

async function listed_again(
  tab: Awaited<ReturnType<typeof open_tab>>,
  entry: ListedAlias,
): Promise<void> {
  h.aliases = [{ ...entry, id: "revived-row" }, ...h.aliases];
  vi.setSystemTime(Date.now() + 20_000);
  await tab.lookup.record_proven_own_addresses();
  await settle();
}

async function expect_own_again(
  tab: Awaited<ReturnType<typeof open_tab>>,
): Promise<void> {
  expect(await tab.lookup.own_address_standing(ALIAS_ADDRESS)).toBe("own");
  expect(held_forms()).toContain(ALIAS);
  expect(await remembered_now()).toContain(ALIAS);
}

describe("addresses brought back after a delete", () => {
  it("treats an alias restored from recently deleted as own", async () => {
    const { tab, entry } = await deleted_alias_tab();
    const { restore_alias } = await import("@/services/api/aliases/deleted");

    const restored = await restore_alias({
      id: "deleted-row",
      local_part: entry.local,
      domain: entry.domain,
      alias_address_hash: entry.hash,
    });

    expect(restored.data?.success).toBe(true);
    await listed_again(tab, entry);
    await expect_own_again(tab);
  });

  it("does not remember a restored alias this device never held", async () => {
    const { tab } = await deleted_alias_tab();
    const { restore_alias } = await import("@/services/api/aliases/deleted");
    const other = await listed_alias("someone.else@astermail.org");
    const other_form = "someoneelse@astermail.org";

    const restored = await restore_alias({
      id: "deleted-row",
      local_part: other.local,
      domain: other.domain,
      alias_address_hash: other.hash,
    });

    expect(restored.data?.success).toBe(true);
    h.aliases = [{ ...other, is_random: true }, ...h.aliases];
    vi.setSystemTime(Date.now() + 20_000);
    await tab.lookup.record_proven_own_addresses();
    await settle();

    expect(held_forms()).not.toContain(other_form);
    expect(await remembered_now()).not.toContain(other_form);
    expect(
      await tab.lookup.own_address_standing("someone.else@astermail.org"),
    ).not.toBe("own");
  });

  it("does not remember anything when the restore request fails", async () => {
    const { entry } = await deleted_alias_tab();
    const { restore_alias } = await import("@/services/api/aliases/deleted");

    h.post_fails = true;
    await restore_alias({
      id: "deleted-row",
      local_part: entry.local,
      domain: entry.domain,
      alias_address_hash: entry.hash,
    });
    await settle();

    expect(held_forms()).not.toContain(ALIAS);
    expect(await remembered_now()).not.toContain(ALIAS);
  });

  it("treats an orphaned alias restored with its local part as own", async () => {
    const { tab, entry } = await deleted_alias_tab();
    const { restore_orphaned_alias } =
      await import("@/services/api/aliases/restore");
    const { compute_routing_hash } =
      await import("@/services/api/aliases/crypto");

    const outcome = await restore_orphaned_alias(
      {
        id: "orphan-row",
        domain: entry.domain,
        routing_address_hash: await compute_routing_hash(
          entry.local.toLowerCase(),
          entry.domain,
        ),
      } as never,
      entry.local,
    );

    expect(outcome.status).toBe("restored");
    await listed_again(tab, entry);
    await expect_own_again(tab);
  });

  it("treats an alias created again by an import as own", async () => {
    const { tab, entry } = await deleted_alias_tab();
    const { bulk_create_aliases } = await import("@/services/api/aliases");

    await bulk_create_aliases([{} as never], undefined, [ALIAS_ADDRESS]);
    await listed_again(tab, entry);
    await expect_own_again(tab);
  });

  it("does not remember imported aliases when the import fails", async () => {
    await deleted_alias_tab();
    const { bulk_create_aliases } = await import("@/services/api/aliases");

    h.post_fails = true;
    await bulk_create_aliases([{} as never], undefined, [ALIAS_ADDRESS]);
    await settle();

    expect(await remembered_now()).not.toContain(ALIAS);
  });

  it("treats a claimed matching address as own", async () => {
    const { tab, entry } = await deleted_alias_tab();
    const { claim_matching_address } =
      await import("@/services/api/aliases/matching_claim");

    await claim_matching_address(
      entry.local,
      entry.domain,
      `${entry.local}@aster.cx`,
    );
    await listed_again(tab, entry);
    await expect_own_again(tab);
  });

  it("does not take a deleted alias back after a reload when only the list shows it", async () => {
    const { entry } = await deleted_alias_tab();
    const reloaded = await reopened_tab();

    await listed_again(reloaded, entry);

    expect(await reloaded.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
      "unknown",
    );
    expect(held_forms()).not.toContain(ALIAS);
    expect(await remembered_now()).not.toContain(ALIAS);
  });

  it("treats a deleted alias created again after a reload as own", async () => {
    const { entry } = await deleted_alias_tab();
    const reloaded = await reopened_tab();

    await reloaded.memory.remember_created_own_address(ALIAS_ADDRESS);
    await listed_again(reloaded, entry);
    await expect_own_again(reloaded);
  });

  it("treats a deleted alias created again on another device as own", async () => {
    const { entry } = await deleted_alias_tab();

    h.memory = {
      ...h.memory,
      confirmed_own_addresses: [...held_forms(), ALIAS],
    };

    const reloaded = await reopened_tab();

    await listed_again(reloaded, entry);
    await expect_own_again(reloaded);
  });

  it("still takes a listed alias this device never deleted as own", async () => {
    h.memory = { ...h.memory, confirmed_own_addresses: [] };

    const tab = await open_tab();

    await tab.lookup.record_proven_own_addresses();
    await settle();
    await expect_own_again(tab);
  });

  it("remembers domain addresses added by an import", async () => {
    const { bulk_add_domain_addresses } =
      await import("@/services/api/domains");

    await bulk_add_domain_addresses("domain-1", "example.com", [
      { local_part: "Billing" },
    ]);
    await settle();

    expect(await remembered_now()).toContain("billing@example.com");
  });

  it("records a full batch of domain addresses with one vault write", async () => {
    const { bulk_add_domain_addresses } =
      await import("@/services/api/domains");
    const items = Array.from({ length: 100 }, (_, i) => ({
      local_part: `team${i}`,
    }));

    h.post_body = { created: 100, failed: 0 };
    await bulk_add_domain_addresses("domain-1", "example.com", items);
    await settle();

    const expected = items.map((item) => `${item.local_part}@example.com`);

    expect(held_forms()).toEqual(expect.arrayContaining(expected));
    expect(await remembered_now()).toEqual(expect.arrayContaining(expected));
    expect(h.vault_writes).toBe(1);
  });

  it("records a full batch of aliases with one vault write", async () => {
    const { bulk_create_aliases } = await import("@/services/api/aliases/crud");
    const addresses = Array.from(
      { length: 100 },
      (_, i) => `team${i}@astermail.org`,
    );

    h.post_body = { created: 100, failed: 0 };
    await bulk_create_aliases(
      addresses.map(() => ({})) as never,
      "token",
      addresses,
    );
    await settle();

    expect(held_forms()).toEqual(expect.arrayContaining(addresses));
    expect(h.vault_writes).toBe(1);
  });
});

describe("a delete request held by the server", () => {
  it("keeps an alias created in another tab while the request was pending", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    expect(held_forms()).toContain(ALIAS);

    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });

    const start = first.release.begin_address_release();

    vi.setSystemTime(Date.now() + 5);
    await second.memory.remember_created_own_address(ALIAS_ADDRESS);
    await settle();

    h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
    vi.setSystemTime(Date.now() + 5);
    await first.release.release_deleted_alias(start, alias_row(entry), [
      alias_row(entry),
    ]);
    await settle();

    expect(held_forms()).toContain(ALIAS);
    expect(await remembered_now()).toContain(ALIAS);
    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe("own");
  });

  it("still releases the alias when nothing brought it back", async () => {
    const first = await open_tab();
    const entry = h.aliases[0];

    await first.lookup.record_proven_own_addresses();
    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });

    const start = first.release.begin_address_release();

    h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
    vi.setSystemTime(Date.now() + 5);
    await first.release.release_deleted_alias(start, alias_row(entry), [
      alias_row(entry),
    ]);
    await settle();

    expect(held_forms()).not.toContain(ALIAS);
  });
});

describe("addresses remembered only from values the client knows", () => {
  const GHOST_ADDRESS = "quietfoxab12@realiased.me";

  async function remembers(address: string): Promise<boolean> {
    await settle();
    const { own_address_form } =
      await import("@/services/crypto/own_address_form");

    return (await remembered_now()).includes(own_address_form(address));
  }

  it("remembers an extended ghost alias the vault held", async () => {
    const ghost = await listed_alias(GHOST_ADDRESS);
    const { extend_ghost_alias } = await import("@/services/api/ghost_aliases");

    h.memory = { ...h.memory, confirmed_own_addresses: [GHOST_ADDRESS] };

    await extend_ghost_alias(
      {
        id: "ghost-row",
        local_part: ghost.local,
        domain: ghost.domain,
        alias_address_hash: ghost.hash,
      },
      30,
    );

    expect(await remembers(GHOST_ADDRESS)).toBe(true);
  });

  it("does not remember an extended ghost alias this device never held", async () => {
    const ghost = await listed_alias(GHOST_ADDRESS);
    const { extend_ghost_alias } = await import("@/services/api/ghost_aliases");

    await extend_ghost_alias(
      {
        id: "ghost-row",
        local_part: ghost.local,
        domain: ghost.domain,
        alias_address_hash: ghost.hash,
      },
      30,
    );

    expect(await remembers(GHOST_ADDRESS)).toBe(false);
  });

  it("does not remember an extended alias outside the ghost domains", async () => {
    const other = await listed_alias("ceo@victim.example");
    const { extend_ghost_alias } = await import("@/services/api/ghost_aliases");

    await extend_ghost_alias(
      {
        id: "ghost-row",
        local_part: other.local,
        domain: other.domain,
        alias_address_hash: other.hash,
      },
      30,
    );

    expect(await remembers("ceo@victim.example")).toBe(false);
  });

  it("does not remember an extended ghost alias without a served hash", async () => {
    const { extend_ghost_alias } = await import("@/services/api/ghost_aliases");

    await extend_ghost_alias(
      { id: "ghost-row", local_part: "quietfoxab12", domain: "realiased.me" },
      30,
    );

    expect(await remembers(GHOST_ADDRESS)).toBe(false);
  });

  it("does not remember a matching address that is not the username", async () => {
    const { claim_matching_address } =
      await import("@/services/api/aliases/matching_claim");

    await claim_matching_address("ceo", "aster.cx", "me@astermail.org");

    expect(await remembers("ceo@aster.cx")).toBe(false);
  });

  it("does not remember a matching address on a domain outside the system list", async () => {
    const { claim_matching_address } =
      await import("@/services/api/aliases/matching_claim");

    await claim_matching_address("me", "victim.example", "me@astermail.org");

    expect(await remembers("me@victim.example")).toBe(false);
  });

  it("remembers a matching address that is the username on a system domain", async () => {
    const { claim_matching_address } =
      await import("@/services/api/aliases/matching_claim");

    await claim_matching_address("Me", "aster.cx", "me@astermail.org");

    expect(await remembers("me@aster.cx")).toBe(true);
  });

  it("does not remember imported aliases when any row fails", async () => {
    const { bulk_create_aliases } = await import("@/services/api/aliases");

    h.post_body = { created: 1, failed: 1 };
    await bulk_create_aliases([{} as never, {} as never], undefined, [
      "first.one@astermail.org",
      "taken.by.other@astermail.org",
    ]);

    expect(await remembers("taken.by.other@astermail.org")).toBe(false);
    expect(await remembers("first.one@astermail.org")).toBe(false);
  });

  it("does not remember imported addresses that were not sent", async () => {
    const { bulk_create_aliases } = await import("@/services/api/aliases");

    await bulk_create_aliases([], undefined, ["taken.by.other@astermail.org"]);

    expect(await remembers("taken.by.other@astermail.org")).toBe(false);
  });

  it("remembers every imported alias when all rows are created", async () => {
    const { bulk_create_aliases } = await import("@/services/api/aliases");

    h.post_body = { created: 2, failed: 0 };
    await bulk_create_aliases([{} as never, {} as never], undefined, [
      "first.one@astermail.org",
      "second.one@astermail.org",
    ]);

    expect(await remembers("first.one@astermail.org")).toBe(true);
    expect(await remembers("second.one@astermail.org")).toBe(true);
  });

  it("does not remember a restored orphan outside the system domains", async () => {
    const { restore_orphaned_alias } =
      await import("@/services/api/aliases/restore");
    const { compute_routing_hash } =
      await import("@/services/api/aliases/crypto");

    const outcome = await restore_orphaned_alias(
      {
        id: "orphan-row",
        domain: "victim.example",
        routing_address_hash: await compute_routing_hash(
          "ceo",
          "victim.example",
        ),
      } as never,
      "ceo",
    );

    expect(outcome.status).toBe("restored");
    expect(await remembers("ceo@victim.example")).toBe(false);
  });

  it("does not remember domain addresses when any row fails", async () => {
    const { bulk_add_domain_addresses } =
      await import("@/services/api/domains");

    h.post_body = { created: 1, failed: 1 };
    await bulk_add_domain_addresses("domain-1", "example.com", [
      { local_part: "billing" },
      { local_part: "sales" },
    ]);

    expect(await remembers("billing@example.com")).toBe(false);
    expect(await remembers("sales@example.com")).toBe(false);
  });
});
