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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const store = new Map<string, unknown>();

vi.mock("@tauri-apps/api/core", () => ({
  invoke: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  device_retrieve_strict: vi.fn(async (key: string) =>
    store.has(key) ? JSON.parse(JSON.stringify(store.get(key))) : null,
  ),
}));

vi.mock("@/services/plan_limits", () => ({
  resolve_known_max_accounts: () => Promise.resolve(-1),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    can_persist_session: () => true,
  },
}));

vi.mock("@/contexts/auth/session_passphrase", () => ({
  clear_session_passphrase: vi.fn(async () => undefined),
  clear_stored_encrypted_vault: vi.fn(() => undefined),
}));

vi.mock("@/services/crypto/storage_key_names", () => ({
  delete_account_storage: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/guard_key_store", () => ({
  delete_guard_record: vi.fn(async () => undefined),
  delete_guard_hints_for: vi.fn(async () => undefined),
}));

vi.mock("@/services/offline_email_cache", () => ({
  clear_email_cache: vi.fn(async () => undefined),
}));

vi.mock("@/services/calendar/sync_engine", () => ({
  clear_calendar_sync_state: vi.fn(async () => undefined),
}));

vi.mock("@/services/search_index_store", () => ({
  clear_search_snapshots: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/preferences", () => ({
  clear_preferences_cache: vi.fn(() => undefined),
}));

vi.mock("@/services/contact_email_index", () => ({
  invalidate_contact_email_index: vi.fn(() => undefined),
}));

const ACCOUNTS_KEY = "astermail_accounts_v6";
const FIRST = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SECOND = "1c2eabd0-ebdf-4f68-90d9-305cab7bc69a";
const SHARED = "8f0e6a52-4b3e-4d0f-9a41-6c2f1b7d3e55";

type SeedRow = {
  id: string;
  added_at: number;
  kind?: "personal" | "shared";
  refresh_token?: string;
};

function seed(accounts: SeedRow[], current_account_id: string) {
  store.set(ACCOUNTS_KEY, {
    accounts: accounts.map((a) => ({
      ...a,
      user: { id: a.id, email: `${a.id.slice(0, 4)}@example.test` },
    })),
    current_account_id,
  });
}

function stored_current(): string | null {
  return (store.get(ACCOUNTS_KEY) as { current_account_id: string | null })
    .current_account_id;
}

async function launch() {
  vi.resetModules();

  return import("./account_manager");
}

function set_tauri(on: boolean) {
  const target = window as unknown as Record<string, unknown>;

  if (on) target.__TAURI_INTERNALS__ = {};
  else delete target.__TAURI_INTERNALS__;
}

const signed_in_pair: SeedRow[] = [
  { id: FIRST, added_at: 100, refresh_token: "r_first" },
  { id: SECOND, added_at: 200, refresh_token: "r_second" },
];

describe("desktop launch opens the default account", () => {
  beforeEach(() => {
    store.clear();
    sessionStorage.clear();
    set_tauri(true);
  });

  afterEach(() => {
    set_tauri(false);
    vi.unstubAllGlobals();
  });

  it("opens the first signed-in account instead of the last used one", async () => {
    seed(signed_in_pair, SECOND);
    const manager = await launch();

    const data = await manager.initialize_accounts();

    expect(data.current_account_id).toBe(FIRST);
    expect(await manager.get_current_account_id()).toBe(FIRST);
    expect(stored_current()).toBe(FIRST);
  });

  it("keeps the account the window was on when the page reloads", async () => {
    seed(signed_in_pair, SECOND);
    let manager = await launch();

    await manager.initialize_accounts();
    await manager.switch_account(SECOND);

    manager = await launch();
    const data = await manager.initialize_accounts();

    expect(data.current_account_id).toBe(SECOND);
  });

  it("skips shared mailboxes when picking the default", async () => {
    seed(
      [
        { id: SHARED, added_at: 50, kind: "shared", refresh_token: "r_s" },
        ...signed_in_pair,
      ],
      SECOND,
    );
    const manager = await launch();

    expect((await manager.initialize_accounts()).current_account_id).toBe(
      FIRST,
    );
  });

  it("stays on the last used account when the default needs a sign-in", async () => {
    seed(
      [
        { id: FIRST, added_at: 100 },
        { id: SECOND, added_at: 200, refresh_token: "r_second" },
      ],
      SECOND,
    );
    const manager = await launch();

    expect((await manager.initialize_accounts()).current_account_id).toBe(
      SECOND,
    );
  });

  it("leaves a window opened by the app on the current account", async () => {
    vi.stubGlobal("opener", {});
    seed(signed_in_pair, SECOND);
    const manager = await launch();

    expect((await manager.initialize_accounts()).current_account_id).toBe(
      SECOND,
    );
  });
});

describe("browser launch", () => {
  beforeEach(() => {
    store.clear();
    sessionStorage.clear();
    set_tauri(false);
  });

  it("leaves the stored account to the address index", async () => {
    seed(signed_in_pair, SECOND);
    const manager = await launch();

    expect((await manager.initialize_accounts()).current_account_id).toBe(
      SECOND,
    );
    expect(stored_current()).toBe(SECOND);
  });
});
