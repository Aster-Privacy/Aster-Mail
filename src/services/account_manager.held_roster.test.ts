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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  old_key_works: false,
  transient_reads: 0,
  transient_wrong_key: 0,
  writes_fail: false,
}));

function open_blob(raw: string): string {
  if (raw.startsWith("old:")) {
    if (!h.old_key_works) {
      throw Object.assign(new Error("wrong_password"), {
        code: "wrong_password",
      });
    }

    return raw.slice(4);
  }

  return raw.slice(4);
}

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    if (h.writes_fail) throw new Error("write failed");
    localStorage.setItem(key, `new:${JSON.stringify(value)}`);
  }),
  device_decrypt: vi.fn(async (raw: string) => open_blob(raw)),
  device_retrieve_strict: vi.fn(async (key: string) => {
    if (h.transient_reads > 0) {
      h.transient_reads -= 1;
      throw Object.assign(new Error("missing_key"), { code: "missing_key" });
    }
    if (h.transient_wrong_key > 0) {
      h.transient_wrong_key -= 1;
      throw Object.assign(new Error("wrong_password"), {
        code: "wrong_password",
      });
    }
    const raw = localStorage.getItem(key);

    return raw === null ? null : JSON.parse(open_blob(raw));
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(new Map<string, unknown>()),
  encrypted_get: vi.fn(async () => null),
  encrypted_set: vi.fn(async () => undefined),
  encrypted_delete: vi.fn(async () => undefined),
}));

vi.mock("@/services/offline_email_cache", () => ({
  clear_email_cache: vi.fn(async () => undefined),
}));

vi.mock("@/services/search_index_store", () => ({
  clear_search_snapshots: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/preferences", () => ({
  clear_preferences_cache: vi.fn(() => undefined),
  forget_account_preferences_cache: vi.fn(() => undefined),
}));

vi.mock("@/services/contact_email_index", () => ({
  invalidate_contact_email_index: vi.fn(() => undefined),
}));

vi.mock("@/services/crypto/guard_key_store", () => ({
  delete_guard_record: vi.fn(async () => undefined),
  delete_guard_hints_for: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

const ACCOUNTS_KEY = "astermail_accounts_v6";
const LEGACY_KEY = "astermail_accounts_v5";
const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";

function roster(ids: string[]) {
  return JSON.stringify({
    accounts: ids.map((id) => ({ id, user: { id }, added_at: 1 })),
    current_account_id: ids[0],
  });
}

function all_stored_values(): string[] {
  return Object.keys(localStorage).map(
    (key) => localStorage.getItem(key) ?? "",
  );
}

async function load_module() {
  vi.resetModules();

  return import("./account_manager");
}

async function account_ids(
  module: Awaited<ReturnType<typeof load_module>>,
): Promise<string[]> {
  return (await module.get_all_accounts()).map((a) => a.id).sort();
}

beforeEach(() => {
  localStorage.clear();
  h.old_key_works = false;
  h.transient_reads = 0;
  h.transient_wrong_key = 0;
  h.writes_fail = false;
});

describe("saved account list that cannot be decrypted", () => {
  it("is kept aside when a new sign-in writes a fresh list", async () => {
    const original = `old:${roster([FIRST, SECOND])}`;

    localStorage.setItem(ACCOUNTS_KEY, original);
    const module = await load_module();

    await module.add_account({ id: FIRST, email: "a@x.test" } as never);

    expect(localStorage.getItem("astermail_accounts_held")).toContain(
      JSON.stringify(original),
    );
  });

  it("brings its accounts back once it can be read again", async () => {
    localStorage.setItem(ACCOUNTS_KEY, `old:${roster([FIRST, SECOND])}`);
    let module = await load_module();

    await module.add_account({ id: FIRST, email: "a@x.test" } as never);
    expect(await account_ids(module)).toEqual([FIRST]);

    h.old_key_works = true;
    module = await load_module();

    expect(await account_ids(module)).toEqual([FIRST, SECOND].sort());
    expect((await module.get_current_account())?.id).toBe(FIRST);
    expect(localStorage.getItem("astermail_accounts_held")).toBeNull();
  });

  it("does not bring back an account that was removed", async () => {
    localStorage.setItem(
      "astermail_accounts_held",
      JSON.stringify([`old:${roster([FIRST, SECOND])}`]),
    );
    localStorage.setItem(ACCOUNTS_KEY, `new:${roster([FIRST, SECOND])}`);
    let module = await load_module();

    await module.remove_account(SECOND);
    h.old_key_works = true;
    module = await load_module();

    expect(await account_ids(module)).toEqual([FIRST]);
  });

  it("is erased by signing out of every account", async () => {
    localStorage.setItem(ACCOUNTS_KEY, `old:${roster([FIRST, SECOND])}`);
    const module = await load_module();

    await module.add_account({ id: FIRST, email: "a@x.test" } as never);
    await module.logout_all();

    expect(all_stored_values().join()).not.toContain(SECOND);
  });
});

describe("saved account list during startup", () => {
  it("waits for the key store before reporting the accounts", async () => {
    localStorage.setItem(ACCOUNTS_KEY, `new:${roster([FIRST, SECOND])}`);
    h.transient_reads = 2;
    const module = await load_module();
    const data = await module.initialize_accounts();

    expect(data.accounts.map((a) => a.id)).toEqual([FIRST, SECOND]);
    expect(module.accounts_storage_unreadable()).toBe(false);
  });

  it("keeps every account when the first read after a switch fails to decrypt", async () => {
    localStorage.setItem(ACCOUNTS_KEY, `new:${roster([FIRST, SECOND])}`);
    h.transient_wrong_key = 1;
    const module = await load_module();
    const data = await module.initialize_accounts();

    expect(data.accounts.map((a) => a.id)).toEqual([FIRST, SECOND]);
    expect(data.current_account_id).toBe(FIRST);
    expect(module.accounts_storage_unreadable()).toBe(false);
    expect(localStorage.getItem("astermail_accounts_held")).toBeNull();
  });

  it("keeps an older list when the new copy cannot be written", async () => {
    localStorage.setItem(LEGACY_KEY, roster([FIRST, SECOND]));
    h.writes_fail = true;
    const module = await load_module();

    expect(await account_ids(module)).toEqual([FIRST, SECOND].sort());
    expect(localStorage.getItem(LEGACY_KEY)).not.toBeNull();
  });

  it("does not let an older list replace the stored one", async () => {
    localStorage.setItem(LEGACY_KEY, roster([FIRST]));
    localStorage.setItem(ACCOUNTS_KEY, `new:${roster([FIRST, SECOND])}`);
    const module = await load_module();

    expect(await account_ids(module)).toEqual([FIRST, SECOND].sort());
    expect(localStorage.getItem(LEGACY_KEY)).toBeNull();
  });
});
