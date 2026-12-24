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
import { describe, it, expect, vi, beforeEach } from "vitest";

const store = new Map<string, unknown>();
const h = vi.hoisted(() => ({
  plan_limit: (): Promise<number | null> => Promise.resolve(null),
  plan_calls: 0,
  on_save: null as null | (() => void),
  before_save: null as null | (() => void),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    const before_save = h.before_save;

    h.before_save = null;
    before_save?.();
    store.set(key, JSON.parse(JSON.stringify(value)));
    const on_save = h.on_save;

    h.on_save = null;
    on_save?.();
  }),
  device_retrieve_strict: vi.fn(async (key: string) =>
    store.has(key) ? JSON.parse(JSON.stringify(store.get(key))) : null,
  ),
}));

vi.mock("@/services/api/client", () => ({
  api_client: { can_persist_session: () => true },
}));

vi.mock("@/services/plan_limits", () => ({
  resolve_known_max_accounts: () => {
    h.plan_calls += 1;

    return h.plan_limit();
  },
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
  forget_account_preferences_cache: vi.fn(() => undefined),
}));

vi.mock("@/services/contact_email_index", () => ({
  invalidate_contact_email_index: vi.fn(() => undefined),
}));

const {
  add_account,
  get_all_accounts,
  get_account_kind,
  get_account_tokens,
  reload_accounts_from_storage,
  remove_stale_shared_accounts,
  switch_account,
  update_account_tokens,
} = await import("./account_manager");
const {
  adopt_shared_session,
  is_signing_in_shared,
  note_shared_sign_in,
  read_shared_session_mark,
  withdraw_shared_session,
} = await import("./shared_session_withdrawal");

const ACCOUNTS_KEY = "astermail_accounts_v6";
const REMOVED_KEY = "astermail_accounts_removed";
const VIEWER = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SHARED = "8e0d5b8a-4f3e-4f53-9a51-2b6f0c1d7e44";
const OTHER = "5b1f6c2e-9a7d-4e0b-8c3f-1d2e3f4a5b6c";
const SHARED_USER = {
  id: SHARED,
  username: "team",
  email: "team@example.org",
} as never;

async function seed(with_shared: boolean): Promise<void> {
  store.set(ACCOUNTS_KEY, {
    accounts: [
      { id: VIEWER, user: { id: VIEWER }, added_at: 1 },
      ...(with_shared
        ? [
            {
              id: SHARED,
              kind: "shared",
              shared_by: "alice@example.org",
              user: { id: SHARED },
              added_at: 2,
            },
          ]
        : []),
    ],
    current_account_id: VIEWER,
  });
  await reload_accounts_from_storage();
}

function other_tab_removes_shared(): void {
  store.set(ACCOUNTS_KEY, {
    accounts: [{ id: VIEWER, user: { id: VIEWER }, added_at: 1 }],
    current_account_id: VIEWER,
  });
  localStorage.setItem(REMOVED_KEY, JSON.stringify([SHARED]));
  withdraw_shared_session(SHARED);
}

describe("adding a shared mailbox back after it leaves the listing", () => {
  beforeEach(async () => {
    store.clear();
    localStorage.clear();
    h.plan_limit = () => Promise.resolve(null);
    h.plan_calls = 0;
    h.on_save = null;
    h.before_save = null;
    await seed(true);
  });

  it("keeps a late shared sign-in from adding a removed mailbox at all", async () => {
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));

    const removed = await remove_stale_shared_accounts([]);

    expect(removed).toEqual([SHARED]);

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(false);
    expect(result.withdrawn).toBe(true);
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
    expect(
      await update_account_tokens(SHARED, "access_after", "refresh_after"),
    ).toBe(false);
    expect(await get_account_tokens(SHARED)).toEqual({
      access_token: null,
      refresh_token: null,
    });
  });

  it("refuses a shared sign-in that began before the mailbox was withdrawn", async () => {
    const mark = read_shared_session_mark(SHARED);

    note_shared_sign_in(SHARED, mark);
    await remove_stale_shared_accounts([]);
    withdraw_shared_session(SHARED);

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(false);
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
  });

  it("refuses a shared sign-in for a listed mailbox withdrawn while it ran", async () => {
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    withdraw_shared_session(SHARED);

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(false);
    expect(await get_account_kind(SHARED)).toBe("shared");
  });

  it("adds a shared sign-in as a shared mailbox, never as personal", async () => {
    await seed(false);
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(true);
    expect(await get_account_kind(SHARED)).toBe("shared");
  });

  it("adds a personal account with no shared history", async () => {
    const result = await add_account({
      id: OTHER,
      username: "carol",
      email: "carol@example.org",
    } as never);

    expect(result.success).toBe(true);
    expect(await get_account_kind(OTHER)).toBe("personal");
  });

  it("adds a personal sign-in for an account this device once held as shared", async () => {
    await remove_stale_shared_accounts([]);

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(true);
    expect(result.withdrawn).toBeUndefined();
    expect(await get_account_kind(SHARED)).toBe("personal");
  });

  it("never refuses a personal sign-in because of a withdrawal marker", async () => {
    withdraw_shared_session(OTHER);

    const result = await add_account({
      id: OTHER,
      username: "carol",
      email: "carol@example.org",
    } as never);

    expect(result.success).toBe(true);
    expect(await get_account_kind(OTHER)).toBe("personal");
  });

  it("refuses a withdrawn shared sign-in without waiting on the plan limit", async () => {
    await seed(false);
    h.plan_limit = () => new Promise<number | null>(() => undefined);
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    withdraw_shared_session(SHARED);

    const outcome = await Promise.race([
      add_account(SHARED_USER),
      new Promise<"held">((resolve) => setTimeout(() => resolve("held"), 300)),
    ]);

    expect(outcome).toMatchObject({ success: false, withdrawn: true });
    expect(h.plan_calls).toBe(0);
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
  });

  it("adds a shared sign-in without waiting on the plan limit", async () => {
    await seed(false);
    h.plan_limit = () => new Promise<number | null>(() => undefined);
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));

    const outcome = await Promise.race([
      add_account(SHARED_USER),
      new Promise<"held">((resolve) => setTimeout(() => resolve("held"), 300)),
    ]);

    expect(outcome).toEqual({ success: true });
    expect(h.plan_calls).toBe(0);
    expect(await get_account_kind(SHARED)).toBe("shared");
  });

  it("takes back a shared mailbox withdrawn while it was being saved", async () => {
    await seed(false);
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    h.on_save = () => withdraw_shared_session(SHARED);

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(false);
    expect(result.withdrawn).toBe(true);
    await reload_accounts_from_storage();
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
  });

  it("takes back a listed shared mailbox withdrawn while switching into it", async () => {
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    adopt_shared_session(SHARED);
    h.before_save = other_tab_removes_shared;

    const result = await add_account(SHARED_USER);

    expect(result.success).toBe(false);
    expect(result.withdrawn).toBe(true);
    await reload_accounts_from_storage();
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
    expect(
      (store.get(ACCOUNTS_KEY) as { current_account_id: string })
        .current_account_id,
    ).toBe(VIEWER);
    expect(await update_account_tokens(SHARED, "access", "refresh")).toBe(
      false,
    );
    expect(JSON.parse(localStorage.getItem(REMOVED_KEY) ?? "[]")).toContain(
      SHARED,
    );
    expect(await remove_stale_shared_accounts([])).toEqual([]);
  });

  it("keeps the sign-in open for the mailbox until it is taken", async () => {
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));

    expect(is_signing_in_shared(SHARED)).toBe(true);
    await add_account(SHARED_USER);
    expect(is_signing_in_shared(SHARED)).toBe(false);
  });

  it("does not switch into a shared mailbox removed while switching", async () => {
    h.before_save = other_tab_removes_shared;

    const switched = await switch_account(SHARED);

    expect(switched).toBeNull();
    await reload_accounts_from_storage();
    expect((await get_all_accounts()).map((a) => a.id)).toEqual([VIEWER]);
    expect(
      (store.get(ACCOUNTS_KEY) as { current_account_id: string })
        .current_account_id,
    ).toBe(VIEWER);
  });

  it("still switches into a listed shared mailbox", async () => {
    const switched = await switch_account(SHARED);

    expect(switched?.id).toBe(SHARED);
    expect(
      (store.get(ACCOUNTS_KEY) as { current_account_id: string })
        .current_account_id,
    ).toBe(SHARED);
  });
});

describe("signing in after a sign-out that could not finish", () => {
  const PENDING_KEY = "aster_pending_sign_out";
  const OTHER_USER = {
    id: OTHER,
    username: "carol",
    email: "carol@example.org",
  } as never;

  function keep_sign_out(account_id: string): void {
    localStorage.setItem(
      PENDING_KEY,
      JSON.stringify({
        kind: "account",
        account_id,
        survivor_id: null,
        attempts: 1,
      }),
    );
  }

  beforeEach(async () => {
    store.clear();
    localStorage.clear();
    h.plan_limit = () => Promise.resolve(null);
    h.on_save = null;
    h.before_save = null;
    await seed(false);
  });

  it("releases the kept sign-out for a newly added account", async () => {
    keep_sign_out(OTHER);

    expect((await add_account(OTHER_USER)).success).toBe(true);
    expect(localStorage.getItem(PENDING_KEY)).toBeNull();
  });

  it("releases the kept sign-out for an account still listed", async () => {
    keep_sign_out(VIEWER);

    const result = await add_account({
      id: VIEWER,
      username: "viewer",
      email: "viewer@example.org",
    } as never);

    expect(result.success).toBe(true);
    expect(localStorage.getItem(PENDING_KEY)).toBeNull();
  });

  it("releases a kept sign-out of every account", async () => {
    localStorage.setItem(
      PENDING_KEY,
      JSON.stringify({ kind: "all", attempts: 1 }),
    );

    expect((await add_account(OTHER_USER)).success).toBe(true);
    expect(localStorage.getItem(PENDING_KEY)).toBeNull();
  });

  it("keeps the sign-out of a different account", async () => {
    keep_sign_out(VIEWER);

    expect((await add_account(OTHER_USER)).success).toBe(true);
    expect(localStorage.getItem(PENDING_KEY)).not.toBeNull();
  });
});
