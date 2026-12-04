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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  unreadable: false,
  rejected: false,
  tokens: new Map<string, string>(),
  calls: [] as string[],
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
  }),
  device_decrypt: vi.fn(async (raw: string) => raw),
  device_retrieve_strict: vi.fn(async (key: string) => {
    if (h.unreadable) {
      throw Object.assign(new Error("missing_key"), { code: "missing_key" });
    }
    const raw = localStorage.getItem(key);

    return raw === null ? null : JSON.parse(raw);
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

vi.mock("@tauri-apps/api/core", () => ({
  invoke: async (
    command: string,
    args?: { accountId: string; value?: string },
  ) => {
    if (command === "device_refresh_token_ids") return [...h.tokens.keys()];
    if (command === "device_refresh_token_get") {
      return h.tokens.get(args!.accountId) ?? null;
    }
    if (command === "device_refresh_token_set") {
      h.calls.push(`save:${args!.accountId}:${args!.value}`);
      h.tokens.set(args!.accountId, args!.value!);
    }
    if (command === "device_refresh_token_remove") {
      h.tokens.delete(args!.accountId);
    }

    return null;
  },
}));

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: async (url: string, options: RequestInit) => {
    if (url.endsWith("/auth/refresh")) {
      const body = JSON.parse(String(options.body)) as {
        expected_user_id: string;
      };

      h.calls.push(`refresh:${body.expected_user_id}`);
      if (h.rejected) return new Response("{}", { status: 401 });

      return new Response(
        JSON.stringify({
          access_token: `access:${body.expected_user_id}`,
          refresh_token: "rotated",
        }),
      );
    }

    const bearer = new Headers(options.headers).get("Authorization") ?? "";
    const id = bearer.replace("Bearer access:", "");

    h.calls.push(`me:${id}`);

    return new Response(
      JSON.stringify({ user_id: id, username: "b", email: "b@x.test" }),
    );
  },
}));

const ACCOUNTS_KEY = "astermail_accounts_v6";
const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";

async function load_modules() {
  vi.resetModules();

  return {
    accounts: await import("./account_manager"),
    recovery: await import("./account_recovery"),
  };
}

beforeEach(() => {
  localStorage.clear();
  h.unreadable = false;
  h.rejected = false;
  h.calls = [];
  h.tokens = new Map([
    [FIRST, "token-a"],
    [SECOND, "token-b"],
  ]);
  localStorage.setItem(
    ACCOUNTS_KEY,
    JSON.stringify({
      accounts: [{ id: FIRST, user: { id: FIRST }, added_at: 1 }],
      current_account_id: FIRST,
    }),
  );
  (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
});

afterEach(() => {
  delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
});

describe("accounts with a stored desktop session", () => {
  it("returns to the list without changing the current account", async () => {
    const { accounts, recovery } = await load_modules();

    await expect(recovery.restore_signed_in_accounts()).resolves.toEqual([
      SECOND,
    ]);

    const all = await accounts.get_all_accounts();

    expect(all.map((a) => a.id)).toEqual([FIRST, SECOND]);
    expect(all[1].user.email).toBe("b@x.test");
    expect(await accounts.get_current_account_id()).toBe(FIRST);
    expect(h.calls).toEqual([
      `refresh:${SECOND}`,
      `save:${SECOND}:rotated`,
      `me:${SECOND}`,
      `save:${SECOND}:rotated`,
    ]);
  });

  it("stays off the list after you remove it", async () => {
    const { accounts, recovery } = await load_modules();

    await recovery.restore_signed_in_accounts();
    await accounts.remove_account(SECOND);
    h.tokens.set(SECOND, "token-b");

    await expect(recovery.restore_signed_in_accounts()).resolves.toEqual([]);
  });

  it("is left alone when the session is no longer accepted", async () => {
    h.rejected = true;
    const { accounts, recovery } = await load_modules();

    await expect(recovery.restore_signed_in_accounts()).resolves.toEqual([]);
    expect((await accounts.get_all_accounts()).map((a) => a.id)).toEqual([
      FIRST,
    ]);
    expect(h.tokens.get(SECOND)).toBe("token-b");
  });

  it("waits until the saved list can be read", async () => {
    h.unreadable = true;
    const { recovery } = await load_modules();

    await expect(recovery.restore_signed_in_accounts()).resolves.toEqual([]);
    expect(h.calls).toEqual([]);
  });
});
