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
}

const h = vi.hoisted(() => {
  type Listener = (event: { data: unknown }) => void;

  const open = new Set<FakeChannel>();
  const state = {
    store: new Map<string, unknown>(),
    memory: null as Record<string, unknown> | null,
    aliases: [] as ListedAlias[],
    account: 0,
    channels_broken: false,
    hold: false,
    held: [] as (() => void)[],
    list_fails: false,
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
      if (state.channels_broken) throw new Error("channel closed");

      const copy = structuredClone(data);

      for (const other of open) {
        if (other === this || other.name !== this.name) continue;
        for (const listener of other.listeners) {
          if (state.hold) state.held.push(() => listener({ data: copy }));
          else setTimeout(() => listener({ data: copy }), 0);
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
  get_vault_owner_id: () => `acct-${h.account}`,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  get_vault_from_memory: () => h.memory,
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  has_vault_in_memory_for: () => h.memory !== null,
}));

vi.mock("@/services/crypto/vault_cas_write", async (original) => ({
  ...(await original<object>()),
  write_vault_merged: async ({ next }: { next: Record<string, unknown> }) => {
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

vi.mock("@/services/api/aliases", async (original) => ({
  ...(await original<object>()),
  list_all_aliases: async () => ({
    ...(h.list_fails ? { error: "unavailable" } : {}),
    aliases: h.list_fails ? [] : h.aliases,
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
    })),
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
const KEPT = "keptone@astermail.org";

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

async function delete_in(
  tab: Awaited<ReturnType<typeof open_tab>>,
  entry: ListedAlias,
): Promise<void> {
  h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
  await tab.release.release_deleted_alias(
    tab.release.begin_address_release(),
    alias_row(entry),
    [alias_row(entry)],
  );
}

beforeEach(async () => {
  for (const channel of [...h.open]) channel.close();
  h.store.clear();
  h.memory = { confirmed_own_addresses: [ALIAS, KEPT] };
  h.aliases = [
    await listed_alias(ALIAS_ADDRESS),
    await listed_alias(KEPT_ADDRESS),
  ];
  h.channels_broken = false;
  h.hold = false;
  h.held = [];
  h.list_fails = false;
  h.account += 1;
});

afterEach(() => {
  vi.useRealTimers();
});

describe("an address deleted while another tab is open", () => {
  it("leaves the other tab's vault saves without the deleted alias", async () => {
    const first = await open_tab();
    const second = await open_tab();

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    expect(held_forms()).toEqual(expect.arrayContaining([ALIAS, KEPT]));

    await delete_in(first, h.aliases[0]);
    expect(held_forms()).not.toContain(ALIAS);

    await vi.waitFor(async () =>
      expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
        "other",
      ),
    );
    await second.lookup.record_proven_own_addresses();

    expect(held_forms()).not.toContain(ALIAS);
    expect(held_forms()).toContain(KEPT);
    expect(await first.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
      "other",
    );
    expect(await second.lookup.own_address_standing(KEPT_ADDRESS)).toBe("own");
  });

  it("does not write the deleted alias back from an older list when the tabs cannot signal", async () => {
    const first = await open_tab();
    const second = await open_tab();

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    h.channels_broken = true;

    await delete_in(first, h.aliases[0]);
    expect(held_forms()).not.toContain(ALIAS);

    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });
    await second.lookup.record_proven_own_addresses();

    expect(held_forms()).not.toContain(ALIAS);
    expect(held_forms()).toContain(KEPT);
  });
});

const NEW_ADDRESS = "fresh.name@astermail.org";
const NEW = "freshname@astermail.org";

function account_id(): string {
  return `acct-${h.account}`;
}

async function remembered_now(): Promise<string[]> {
  const reader = await open_tab();

  return [
    ...((await reader.memory.remembered_own_addresses(account_id())) ?? []),
  ];
}

function deliver_held(order: "sent" | "reversed" = "sent"): void {
  const held = h.held.splice(0);

  h.hold = false;
  for (const run of order === "sent" ? held : held.reverse()) run();
}

function ping_other_tabs(): void {
  window.dispatchEvent(
    new StorageEvent("storage", {
      key: "aster_own_address_release_signal",
      newValue: String(Date.now()),
    }),
  );
}

async function settle(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 50));
}

describe("an address deleted and created again across open tabs", () => {
  it("keeps a re-created alias own after a late release reaches the other tab", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    expect(held_forms()).toContain(ALIAS);

    h.hold = true;
    await delete_in(first, entry);
    expect(held_forms()).not.toContain(ALIAS);

    h.aliases = [entry, ...h.aliases];
    await first.memory.remember_created_own_address(ALIAS_ADDRESS);
    expect(held_forms()).toContain(ALIAS);

    deliver_held();
    await settle();

    expect(held_forms()).toContain(ALIAS);
    expect(await remembered_now()).toContain(ALIAS);
  });

  it("treats an alias re-created in the first tab as own in the second tab", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();

    await delete_in(first, entry);
    await vi.waitFor(async () =>
      expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
        "other",
      ),
    );
    const second_vault = { ...(h.memory as Record<string, unknown>) };

    h.aliases = [entry, ...h.aliases];
    await first.memory.remember_created_own_address(ALIAS_ADDRESS);
    expect(held_forms()).toContain(ALIAS);

    h.memory = second_vault;
    await vi.waitFor(async () =>
      expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
        "own",
      ),
    );
  });

  it("ignores a release that arrives after a newer create for the same alias", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();

    h.hold = true;
    await delete_in(first, entry);
    h.aliases = [entry, ...h.aliases];
    await first.memory.remember_created_own_address(ALIAS_ADDRESS);

    deliver_held("reversed");
    await settle();

    h.memory = { confirmed_own_addresses: [ALIAS, KEPT] };
    h.store.clear();
    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe("own");
  });

  it("never writes a removal to the vault or the device list from a receiving tab", async () => {
    const first = await open_tab();
    const second = await open_tab();

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    await second.memory.remembered_own_addresses(account_id());

    h.hold = true;
    await delete_in(first, h.aliases[0]);

    h.memory = { proven_own_addresses: [ALIAS, KEPT] };
    await first.memory.remember_own_addresses(account_id(), [ALIAS]);
    expect(await remembered_now()).toContain(ALIAS);

    deliver_held();
    await settle();

    expect(held_forms()).toEqual(expect.arrayContaining([ALIAS, KEPT]));
    expect(await remembered_now()).toContain(ALIAS);
    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
      "other",
    );
  });

  it("adds to the device list without dropping what another tab saved", async () => {
    const first = await open_tab();
    const second = await open_tab();

    h.channels_broken = true;
    await second.memory.remember_own_addresses(account_id(), [KEPT]);
    await second.memory.remembered_own_addresses(account_id());

    h.aliases = [...h.aliases, await listed_alias(NEW_ADDRESS)];
    await first.memory.remember_created_own_address(NEW_ADDRESS);
    await second.memory.remember_own_addresses(account_id(), [ALIAS]);

    expect((await remembered_now()).sort()).toEqual([ALIAS, NEW, KEPT].sort());
  });

  it("treats a buried alias as unknown after a bare signal until a fresh list settles it", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();

    await delete_in(first, entry);
    await vi.waitFor(async () =>
      expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
        "other",
      ),
    );

    h.channels_broken = true;
    h.aliases = [entry, ...h.aliases];
    await first.memory.remember_created_own_address(ALIAS_ADDRESS);
    h.memory = { confirmed_own_addresses: [ALIAS, KEPT] };
    h.store.clear();
    h.list_fails = true;
    ping_other_tabs();

    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
      "unknown",
    );

    h.list_fails = false;
    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });
    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe("own");
  });

  it("keeps an alias deleted after a bare signal when the fresh list leaves it out", async () => {
    const first = await open_tab();
    const second = await open_tab();

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();

    await delete_in(first, h.aliases[0]);
    await vi.waitFor(async () =>
      expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
        "other",
      ),
    );

    ping_other_tabs();

    expect(await second.lookup.own_address_standing(ALIAS_ADDRESS)).toBe(
      "other",
    );
    await second.lookup.record_proven_own_addresses();
    expect(held_forms()).not.toContain(ALIAS);
  });
});
