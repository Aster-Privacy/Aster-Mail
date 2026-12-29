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

const h = vi.hoisted(() => ({
  account: "account-a",
  store: new Map<string, unknown>(),
  read: null as null | ((key: string) => Promise<unknown>),
  write: null as null | (() => Promise<void>),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: vi.fn(async () => h.account),
}));

vi.mock("./memory_key_store", () => ({ has_vault_in_memory: () => true }));

vi.mock("./storage_write_key", () => ({
  load_storage_write_key_bytes: vi.fn(async () => new Uint8Array(32).fill(7)),
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_has: vi.fn(async (key: string) => h.store.has(key)),
  encrypted_get: vi.fn(async (key: string) =>
    h.read ? h.read(key) : h.store.get(key),
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    await h.write?.();
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
}));

const STORE_A = "one_time_prekey_peers_account-a";
const STORE_B = "one_time_prekey_peers_account-b";
const FIRST = new Uint8Array([1]);
const SECOND = new Uint8Array([2]);

function tags(key: string): string[] {
  return ((h.store.get(key) ?? []) as [string, number][]).map(([tag]) => tag);
}

async function load_watch() {
  vi.resetModules();

  return import("./one_time_prekey_watch");
}

beforeEach(() => {
  h.account = "account-a";
  h.store.clear();
  h.read = null;
  h.write = null;
});

describe("one time prekey peer list", () => {
  it("keeps each account's peers apart when the account changes mid read", async () => {
    const { judge_one_time_prekey_offer } = await load_watch();

    await judge_one_time_prekey_offer(FIRST, true);
    const [tag_a] = tags(STORE_A);
    const watch = await load_watch();
    let release = () => {};

    h.read = (key) =>
      key === STORE_A
        ? new Promise((resolve) => {
            release = () => resolve(h.store.get(STORE_A));
          })
        : Promise.resolve(h.store.get(key));

    const slow = watch.judge_one_time_prekey_offer(SECOND, true);

    await vi.waitFor(() => expect(release.toString()).toContain("resolve"));
    h.account = "account-b";
    await watch.judge_one_time_prekey_offer(SECOND, true);
    release();
    await slow;
    await watch.judge_one_time_prekey_offer(new Uint8Array([3]), true);

    expect(tags(STORE_B)).toHaveLength(2);
    expect(tags(STORE_B)).not.toContain(tag_a);
  });

  it("keeps the stored list when a read fails and reads it again", async () => {
    const { judge_one_time_prekey_offer } = await load_watch();

    await judge_one_time_prekey_offer(FIRST, true);
    const [tag_a] = tags(STORE_A);
    const watch = await load_watch();

    h.read = () => Promise.reject(new Error("storage"));
    await watch.judge_one_time_prekey_offer(SECOND, true);

    expect(tags(STORE_A)).toEqual([tag_a]);

    h.read = null;
    const now = 1_800_000_000_000;

    expect(await watch.judge_one_time_prekey_offer(FIRST, false, now)).toBe(
      "grace",
    );
    expect(await watch.judge_one_time_prekey_offer(FIRST, false, now + 1)).toBe(
      "withheld",
    );
    expect(tags(STORE_A)).toHaveLength(2);
    expect(tags(STORE_A)).toContain(tag_a);
  });

  it("leaves a list it cannot open untouched and adds to it later", async () => {
    const { judge_one_time_prekey_offer } = await load_watch();

    await judge_one_time_prekey_offer(FIRST, true);
    const [tag_a] = tags(STORE_A);
    const sealed = JSON.stringify(h.store.get(STORE_A));
    const watch = await load_watch();
    const now = 1_800_000_000_000;

    h.read = () => Promise.resolve(null);
    await watch.judge_one_time_prekey_offer(SECOND, true);

    expect(await watch.judge_one_time_prekey_offer(SECOND, false, now)).toBe(
      "grace",
    );
    expect(JSON.stringify(h.store.get(STORE_A))).toBe(sealed);

    h.read = null;

    expect(await watch.judge_one_time_prekey_offer(FIRST, false, now)).toBe(
      "grace",
    );
    expect(
      await watch.judge_one_time_prekey_offer(SECOND, false, now + 1),
    ).toBe("withheld");
    expect(tags(STORE_A)).toHaveLength(2);
    expect(tags(STORE_A)).toContain(tag_a);
  });

  it("saves a sighting made while storage was unreadable", async () => {
    const { judge_one_time_prekey_offer } = await load_watch();

    h.read = () => Promise.reject(new Error("storage"));
    await judge_one_time_prekey_offer(FIRST, true);
    h.read = null;
    await judge_one_time_prekey_offer(FIRST, true);

    const reloaded = await load_watch();
    const now = 1_800_000_000_000;

    expect(await reloaded.judge_one_time_prekey_offer(FIRST, false, now)).toBe(
      "grace",
    );
    expect(
      await reloaded.judge_one_time_prekey_offer(FIRST, false, now + 1),
    ).toBe("withheld");
  });

  it("answers when the watch is reset while the list is being saved", async () => {
    const watch = await load_watch();
    let release = () => {};
    let saving = false;

    h.read = () => Promise.reject(new Error("storage"));
    await watch.judge_one_time_prekey_offer(FIRST, true);
    h.read = null;
    h.write = () =>
      new Promise((resolve) => {
        saving = true;
        release = resolve;
      });

    const pending = watch.judge_one_time_prekey_offer(
      FIRST,
      false,
      1_800_000_000_000,
    );

    await vi.waitFor(() => expect(saving).toBe(true));
    watch.reset_one_time_prekey_watch();
    h.write = null;
    release();

    await expect(pending).resolves.toBe("grace");
  });
});
