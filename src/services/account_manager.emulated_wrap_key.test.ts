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

const idb_rows = new Map<string, unknown>();
const sealed_box = new Map<string, string>();
const refresh_store = new Map<string, string>();

const invoke = vi.fn(
  async (command: string, args?: Record<string, unknown>) => {
    switch (command) {
      case "device_seal_local_secret": {
        const handle = `h${sealed_box.size}x`;

        sealed_box.set(handle, args?.valueB64 as string);

        return handle;
      }
      case "device_open_local_secret":
        return sealed_box.get(args?.sealedB64 as string) ?? null;
      case "device_refresh_token_set":
        refresh_store.set(args?.accountId as string, args?.value as string);

        return undefined;
      case "device_refresh_token_get":
        return refresh_store.get(args?.accountId as string) ?? null;
      case "device_refresh_token_remove":
      case "device_refresh_token_clear":
      case "reset_webkit_crypto_keychain":
        return undefined;
      default:
        throw new Error(command);
    }
  },
);

vi.mock("@tauri-apps/api/core", () => ({ invoke }));

vi.mock("@/services/plan_limits", () => ({
  resolve_known_max_accounts: () => Promise.resolve(-1),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

vi.mock("@/services/offline_email_cache", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  clear_email_cache: vi.fn(async () => undefined),
}));

vi.mock("@/services/search_index_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  clear_search_snapshots: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/preferences", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  clear_preferences_cache: vi.fn(() => undefined),
  forget_account_preferences_cache: vi.fn(() => undefined),
}));

vi.mock("@/services/contact_email_index", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  invalidate_contact_email_index: vi.fn(() => undefined),
}));

vi.mock("@/services/crypto/guard_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  delete_guard_record: vi.fn(async () => undefined),
  delete_guard_hints_for: vi.fn(async () => undefined),
}));

type Listener = (() => void) | null;

function settle(fn: () => void): void {
  setTimeout(fn, 0);
}

function fake_transaction() {
  const tx = {
    error: null as Error | null,
    oncomplete: null as Listener,
    onabort: null as Listener,
    onerror: null as Listener,
    objectStore() {
      return {
        get(id: string) {
          const request = {
            result: undefined as unknown,
            onsuccess: null as Listener,
            onerror: null as Listener,
          };

          settle(() => {
            request.result = idb_rows.get(id);
            request.onsuccess?.();
            tx.oncomplete?.();
          });

          return request;
        },
        add(value: unknown, id: string) {
          const request = {
            error: null as Error | null,
            onsuccess: null as Listener,
            onerror: null as
              | ((event: { preventDefault: () => void }) => void)
              | null,
          };

          settle(() => {
            if (idb_rows.has(id)) {
              request.error = Object.assign(new Error("exists"), {
                name: "ConstraintError",
              });
              request.onerror?.({ preventDefault: () => undefined });
            } else {
              idb_rows.set(id, value);
              request.onsuccess?.();
            }
            tx.oncomplete?.();
          });

          return request;
        },
        delete(id: string) {
          idb_rows.delete(id);
          settle(() => tx.oncomplete?.());
        },
      };
    },
  };

  return tx;
}

function install_fake_indexed_db(): void {
  const db = {
    objectStoreNames: { contains: () => true },
    transaction: () => fake_transaction(),
    close: () => undefined,
  };

  (globalThis as unknown as Record<string, unknown>).indexedDB = {
    open() {
      const request = {
        result: undefined as unknown,
        onsuccess: null as Listener,
        onerror: null as Listener,
      };

      settle(() => {
        request.result = db;
        request.onsuccess?.();
      });

      return request;
    },
    deleteDatabase() {
      const request = { onsuccess: null as Listener };

      settle(() => {
        idb_rows.clear();
        request.onsuccess?.();
      });

      return request;
    },
  };
}

function emulated_key(): object {
  return Object.freeze({
    type: "secret",
    algorithm: Object.freeze({ name: "AES-GCM", length: 256 }),
    extractable: false,
    usages: Object.freeze(["encrypt", "decrypt"]),
  });
}

function emulate_subtle_keys(): void {
  const original = crypto.subtle.generateKey.bind(crypto.subtle);

  vi.spyOn(crypto.subtle, "generateKey").mockImplementation(((
    ...args: Parameters<SubtleCrypto["generateKey"]>
  ) =>
    (args[0] as { name?: string }).name === "AES-GCM"
      ? Promise.resolve(emulated_key())
      : original(...args)) as SubtleCrypto["generateKey"]);
}

const ACCOUNTS_KEY = "astermail_accounts_v6";
const HELD_KEY = "astermail_accounts_held";
const PRIMARY_SLOT = "device_wrap_key_v2";
const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";

function user(id: string, email: string) {
  return { id, email, username: email.split("@")[0] };
}

function roster_version(): number | null {
  const raw = localStorage.getItem(ACCOUNTS_KEY);

  return raw === null ? null : (JSON.parse(raw) as { v: number }).v;
}

async function launch() {
  vi.resetModules();

  return import("./account_manager");
}

async function account_ids(
  manager: Awaited<ReturnType<typeof launch>>,
): Promise<string[]> {
  return (await manager.initialize_accounts()).accounts
    .map((a) => a.id)
    .sort();
}

function leave_key_record_without_material(): void {
  idb_rows.set(PRIMARY_SLOT, emulated_key());
  sealed_box.clear();
  localStorage.setItem(
    "astermail_wrap_key_failure",
    JSON.stringify({ first: Date.now(), count: 1, last: Date.now() }),
  );
}

beforeEach(() => {
  localStorage.clear();
  idb_rows.clear();
  sealed_box.clear();
  refresh_store.clear();
  invoke.mockClear();
  install_fake_indexed_db();
  (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
  emulate_subtle_keys();
});

afterEach(() => {
  vi.restoreAllMocks();
  delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
});

describe("desktop accounts when web crypto keys are emulated", () => {
  it("keeps a new sign-in after a relaunch", async () => {
    const first_launch = await launch();

    await first_launch.initialize_accounts();
    await first_launch.add_account(user(FIRST, "first@example.test"));
    expect(roster_version()).toBe(2);

    const second_launch = await launch();

    await expect(account_ids(second_launch)).resolves.toEqual([FIRST]);
    expect(second_launch.accounts_storage_failure()).toBe("none");
  });

  it("keeps two accounts after a relaunch", async () => {
    const first_launch = await launch();

    await first_launch.initialize_accounts();
    await first_launch.add_account(user(FIRST, "first@example.test"));
    await first_launch.add_account(user(SECOND, "second@example.test"));

    const second_launch = await launch();

    await expect(account_ids(second_launch)).resolves.toEqual(
      [FIRST, SECOND].sort(),
    );
    expect((await second_launch.get_current_account())?.id).toBe(SECOND);
  });

  it("starts fresh instead of waiting on a key that was never saved", async () => {
    const old_build = await launch();

    await old_build.initialize_accounts();
    await old_build.add_account(user(FIRST, "first@example.test"));
    const unreadable_roster = localStorage.getItem(ACCOUNTS_KEY);

    leave_key_record_without_material();

    const upgraded = await launch();

    await expect(account_ids(upgraded)).resolves.toEqual([]);
    expect(upgraded.accounts_storage_failure()).not.toBe("unavailable");
    expect(localStorage.getItem(HELD_KEY)).toContain(
      JSON.stringify(unreadable_roster).slice(1, -1),
    );
    expect(idb_rows.get(PRIMARY_SLOT)).toMatch(/^n1:/);

    await upgraded.add_account(user(FIRST, "first@example.test"));

    const next_launch = await launch();

    await expect(account_ids(next_launch)).resolves.toEqual([FIRST]);
    expect(next_launch.accounts_storage_failure()).toBe("none");
    expect(invoke).not.toHaveBeenCalledWith("reset_webkit_crypto_keychain");
  });
});
