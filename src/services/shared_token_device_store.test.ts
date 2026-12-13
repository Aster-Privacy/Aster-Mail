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

const store = new Map<string, unknown>();
const desktop_store = new Map<string, string>();
let during_device_set: (() => void) | null = null;
let during_roster_save: (() => void) | null = null;

const invoke = vi.fn(
  async (command: string, args?: Record<string, unknown>) => {
    const account_id = args?.accountId as string;

    switch (command) {
      case "device_refresh_token_set": {
        const run = during_device_set;

        during_device_set = null;
        run?.();
        desktop_store.set(account_id, args?.value as string);

        return undefined;
      }
      case "device_refresh_token_get":
        return desktop_store.get(account_id) ?? null;
      case "device_refresh_token_remove":
        desktop_store.delete(account_id);

        return undefined;
      case "device_refresh_token_ids":
        return Array.from(desktop_store.keys());
      default:
        return null;
    }
  },
);

vi.mock("@tauri-apps/api/core", () => ({ invoke }));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    store.set(key, JSON.parse(JSON.stringify(value)));
    const run = during_roster_save;

    during_roster_save = null;
    run?.();
  }),
  device_retrieve_strict: vi.fn(async (key: string) =>
    store.has(key) ? JSON.parse(JSON.stringify(store.get(key))) : null,
  ),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

vi.mock("@/services/plan_limits", () => ({
  resolve_known_max_accounts: () => Promise.resolve(null),
}));

const ACCOUNTS_KEY = "astermail_accounts_v6";
const PREFIX = "astermail_shared_session_withdrawn_";
const VIEWER = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SHARED = "8e0d5b8a-4f3e-4f53-9a51-2b6f0c1d7e44";

function seed(shared_row: Record<string, unknown> = {}): void {
  store.set(ACCOUNTS_KEY, {
    accounts: [
      { id: VIEWER, user: { id: VIEWER }, added_at: 1 },
      {
        id: SHARED,
        kind: "shared",
        user: { id: SHARED },
        added_at: 2,
        ...shared_row,
      },
    ],
    current_account_id: VIEWER,
  });
}

function stored_row(id: string): Record<string, unknown> | undefined {
  const data = store.get(ACCOUNTS_KEY) as {
    accounts: Array<Record<string, unknown>>;
  };

  return data.accounts.find((a) => a.id === id);
}

async function load_window() {
  vi.resetModules();
  const manager = await import("@/services/account_manager");
  const withdrawal = await import("@/services/shared_session_withdrawal");

  return { manager, withdrawal };
}

function withdraw(): void {
  localStorage.setItem(PREFIX + SHARED, "gen-2");
}

describe("shared mailbox tokens on the desktop device store", () => {
  beforeEach(() => {
    store.clear();
    desktop_store.clear();
    localStorage.clear();
    invoke.mockClear();
    during_device_set = null;
    during_roster_save = null;
    (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
    seed();
    localStorage.setItem(PREFIX + SHARED, "gen-1");
  });

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
  });

  it("drops the device token when the mailbox is withdrawn during the write", async () => {
    const x = await load_window();
    const mark = x.withdrawal.begin_shared_sign_in(SHARED, "gen-1");

    x.withdrawal.adopt_shared_session(SHARED);
    during_device_set = withdraw;

    const accepted = await x.manager.update_account_tokens(
      SHARED,
      "a-after",
      "r-after",
    );

    x.withdrawal.end_shared_sign_in(SHARED, mark);

    expect(accepted).toBe(false);
    expect(desktop_store.has(SHARED)).toBe(false);
    expect(await x.manager.get_account_tokens(SHARED)).toEqual({
      access_token: null,
      refresh_token: null,
    });

    await x.manager.update_account_user(VIEWER, {
      id: VIEWER,
      username: "viewer",
      email: "viewer@example.test",
    } as never);

    expect(stored_row(SHARED)?.refresh_in_device_store).toBeUndefined();

    const relaunched = await load_window();

    expect(
      (await relaunched.manager.get_account_tokens(SHARED)).refresh_token,
    ).toBeNull();
  });

  it("rolls back when the mailbox is withdrawn while the roster saves", async () => {
    const x = await load_window();
    const mark = x.withdrawal.begin_shared_sign_in(SHARED, "gen-1");

    x.withdrawal.adopt_shared_session(SHARED);
    during_roster_save = withdraw;

    const accepted = await x.manager.update_account_tokens(
      SHARED,
      "a-after",
      "r-after",
    );

    x.withdrawal.end_shared_sign_in(SHARED, mark);

    expect(accepted).toBe(false);
    expect(desktop_store.has(SHARED)).toBe(false);
    expect(stored_row(SHARED)?.refresh_in_device_store).toBeUndefined();
    expect(await x.manager.get_account_tokens(SHARED)).toEqual({
      access_token: null,
      refresh_token: null,
    });
  });

  it("clears the device entry on a null write from a window that never set it", async () => {
    desktop_store.set(SHARED, "r-left");

    const y = await load_window();

    expect(await y.manager.update_account_tokens(SHARED, null, null)).toBe(
      true,
    );
    expect(desktop_store.has(SHARED)).toBe(false);
  });

  it("keeps a withdrawn mailbox's roster token off the device store", async () => {
    seed({ refresh_token: "r-roster" });

    const x = await load_window();

    withdraw();
    await x.manager.get_account_tokens(SHARED);
    await x.manager.serialize_account_write(async () => undefined);

    expect(desktop_store.has(SHARED)).toBe(false);
  });

  it("accepts the write when nothing is withdrawn", async () => {
    const x = await load_window();
    const mark = x.withdrawal.begin_shared_sign_in(SHARED, "gen-1");

    x.withdrawal.adopt_shared_session(SHARED);

    expect(await x.manager.update_account_tokens(SHARED, "a-1", "r-1")).toBe(
      true,
    );
    x.withdrawal.end_shared_sign_in(SHARED, mark);
    expect(desktop_store.get(SHARED)).toBe("r-1");
    expect(stored_row(SHARED)?.refresh_in_device_store).toBe(true);
  });

  it("refuses a write after a withdrawal with no side effects", async () => {
    const x = await load_window();
    const mark = x.withdrawal.begin_shared_sign_in(SHARED, "gen-1");

    x.withdrawal.adopt_shared_session(SHARED);
    withdraw();

    expect(await x.manager.update_account_tokens(SHARED, "a-1", "r-1")).toBe(
      false,
    );
    x.withdrawal.end_shared_sign_in(SHARED, mark);
    expect(desktop_store.has(SHARED)).toBe(false);
    expect(
      (await x.manager.get_account_tokens(SHARED)).access_token,
    ).toBeNull();
  });

  it("ends only the caller's own sign-in mark", async () => {
    const x = await load_window();

    x.withdrawal.begin_shared_sign_in(SHARED, "gen-1");
    withdraw();
    const inner = x.withdrawal.begin_shared_sign_in(SHARED, "gen-2");

    x.withdrawal.end_shared_sign_in(SHARED, inner);

    expect(x.withdrawal.is_signing_in_shared(SHARED)).toBe(true);
    expect(x.withdrawal.shared_sign_in_withdrawn(SHARED)).toBe(true);

    x.withdrawal.end_shared_sign_in(SHARED, "gen-1");

    expect(x.withdrawal.is_signing_in_shared(SHARED)).toBe(false);
  });
});
