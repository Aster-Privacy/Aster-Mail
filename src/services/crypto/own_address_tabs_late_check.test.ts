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
    stall: false,
    stalled: [] as (() => void)[],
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
  list_all_aliases: async () => {
    const served = [...h.aliases];
    const answer = () => ({
      ...(h.list_fails ? { error: "unavailable" } : {}),
      aliases: h.list_fails ? [] : served,
      max_aliases: 10,
      total: served.length,
    });

    if (!h.stall) return answer();

    return new Promise((resolve) => h.stalled.push(() => resolve(answer())));
  },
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
  h.stall = false;
  h.stalled = [];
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

function ping_other_tabs(): void {
  window.dispatchEvent(
    new StorageEvent("storage", {
      key: "aster_own_address_release_signal",
      newValue: String(Date.now()),
    }),
  );
}

describe("a delete whose list check finishes after the alias is created again", () => {
  it("keeps the alias created in another tab while the first tab was still checking", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();
    expect(held_forms()).toContain(ALIAS);

    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });

    h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
    h.stall = true;
    const pending = first.release.release_deleted_alias(
      first.release.begin_address_release(),
      alias_row(entry),
      [alias_row(entry)],
    );

    await vi.waitFor(() => expect(h.stalled.length).toBe(1), {
      timeout: 5000,
    });
    h.stall = false;

    h.aliases = [entry, ...h.aliases];
    await second.memory.remember_created_own_address(ALIAS_ADDRESS);
    expect(held_forms()).toContain(ALIAS);
    await settle();

    for (const run of h.stalled.splice(0)) run();
    await pending;
    await settle();

    expect.soft(held_forms()).toContain(ALIAS);
    expect.soft(await remembered_now()).toContain(ALIAS);
    expect
      .soft(await second.lookup.own_address_standing(ALIAS_ADDRESS))
      .toBe("own");
    expect
      .soft(await first.lookup.own_address_standing(ALIAS_ADDRESS))
      .toBe("own");
  });

  it("loads the alias list again for a delete instead of using the list it already has", async () => {
    const first = await open_tab();
    const entry = h.aliases[0];

    await first.lookup.record_proven_own_addresses();

    h.stall = true;
    h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
    const pending = first.release.release_deleted_alias(
      first.release.begin_address_release(),
      alias_row(entry),
      [alias_row(entry)],
    );

    await vi.waitFor(() => expect(h.stalled.length).toBe(1), {
      timeout: 5000,
    });
    h.stall = false;
    for (const run of h.stalled.splice(0)) run();
    await pending;

    expect(held_forms()).not.toContain(ALIAS);
    expect(held_forms()).toContain(KEPT);
  });

  it("keeps the alias when only a bare signal arrives while the delete is checking", async () => {
    const first = await open_tab();
    const second = await open_tab();
    const entry = h.aliases[0];

    await second.lookup.record_proven_own_addresses();
    await first.lookup.record_proven_own_addresses();

    vi.useFakeTimers({ toFake: ["Date"], now: Date.now() + 20_000 });

    h.aliases = h.aliases.filter((alias) => alias.id !== entry.id);
    h.stall = true;
    const pending = first.release.release_deleted_alias(
      first.release.begin_address_release(),
      alias_row(entry),
      [alias_row(entry)],
    );

    await vi.waitFor(() => expect(h.stalled.length).toBe(1), {
      timeout: 5000,
    });
    h.stall = false;

    h.channels_broken = true;
    h.aliases = [entry, ...h.aliases];
    await second.memory.remember_created_own_address(ALIAS_ADDRESS);
    ping_other_tabs();
    await settle();

    for (const run of h.stalled.splice(0)) run();
    await pending;
    await settle();

    expect(held_forms()).toContain(ALIAS);
    expect(await remembered_now()).toContain(ALIAS);
    expect(await first.lookup.own_address_standing(ALIAS_ADDRESS)).toBe("own");
  });

  it("keeps an address in the vault when nothing in this tab released it", async () => {
    const first = await open_tab();

    await first.lookup.record_proven_own_addresses();
    await first.memory.forget_own_forms([ALIAS]);

    expect(held_forms()).toContain(ALIAS);
    expect(await remembered_now()).toContain(ALIAS);
  });
});
