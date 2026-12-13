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

const store = new Map<string, unknown>();

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: vi.fn(async (key: string, value: unknown) => {
    store.set(key, JSON.parse(JSON.stringify(value)));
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

const {
  get_account_tokens,
  reload_accounts_from_storage,
  update_account_tokens,
} = await import("./account_manager");
const {
  adopt_shared_session,
  begin_shared_sign_in,
  end_shared_sign_in,
  holds_current_shared_session,
  is_signing_in_shared,
  note_shared_sign_in,
  on_shared_session_withdrawn,
  read_shared_session_mark,
  shared_sign_in_withdrawn,
  take_shared_sign_in,
} = await import("./shared_session_withdrawal");

const ACCOUNTS_KEY = "astermail_accounts_v6";
const PREFIX = "astermail_shared_session_withdrawn_";
const VIEWER = "3c74a773-b6e8-40ed-a375-c9a26fe97d04";
const SHARED = "8e0d5b8a-4f3e-4f53-9a51-2b6f0c1d7e44";

function roster() {
  return {
    accounts: [
      { id: VIEWER, user: { id: VIEWER }, added_at: 1 },
      { id: SHARED, kind: "shared", user: { id: SHARED }, added_at: 2 },
    ],
    current_account_id: VIEWER,
  };
}

function other_tab_withdraws(generation: string): void {
  const key = PREFIX + SHARED;

  localStorage.setItem(key, generation);
  window.dispatchEvent(
    new StorageEvent("storage", { key, newValue: generation }),
  );
}

function listen_like_an_open_tab(open_account: string | null): () => void {
  return on_shared_session_withdrawn((account_id) => {
    if (open_account === account_id) return;
    if (is_signing_in_shared(account_id)) return;
    if (open_account !== null) adopt_shared_session(account_id);
  });
}

function drain_sign_ins(): void {
  while (is_signing_in_shared(SHARED)) {
    if (!take_shared_sign_in(SHARED)) end_shared_sign_in(SHARED);
  }
}

describe("a shared mailbox withdrawn while its sign-in waits on the network", () => {
  beforeEach(async () => {
    drain_sign_ins();
    store.clear();
    localStorage.clear();
    store.set(ACCOUNTS_KEY, roster());
    await reload_accounts_from_storage();
    localStorage.setItem(PREFIX + SHARED, "gen-1");
    adopt_shared_session(SHARED);
  });

  it("keeps the tab from taking on the withdrawal and refuses the token write", async () => {
    const mark = read_shared_session_mark(SHARED);

    begin_shared_sign_in(SHARED, mark);

    const stop = listen_like_an_open_tab(VIEWER);

    other_tab_withdraws("gen-2");
    stop();

    expect(is_signing_in_shared(SHARED)).toBe(true);
    expect(holds_current_shared_session(SHARED)).toBe(false);
    expect(await update_account_tokens(SHARED, "a-after", "r-after")).toBe(
      false,
    );
    expect((await get_account_tokens(SHARED)).refresh_token).toBeNull();

    end_shared_sign_in(SHARED);
  });

  it("refuses the token write even when the tab took on the withdrawal", async () => {
    begin_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    other_tab_withdraws("gen-2");
    adopt_shared_session(SHARED);

    expect(holds_current_shared_session(SHARED)).toBe(true);
    expect(shared_sign_in_withdrawn(SHARED)).toBe(true);
    expect(await update_account_tokens(SHARED, "a-after", "r-after")).toBe(
      false,
    );
    expect((await get_account_tokens(SHARED)).access_token).toBeNull();

    end_shared_sign_in(SHARED);
  });

  it("refuses the token write while a finished sign-in waits to be opened", async () => {
    note_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    other_tab_withdraws("gen-2");
    adopt_shared_session(SHARED);

    expect(await update_account_tokens(SHARED, "a-after", "r-after")).toBe(
      false,
    );
    expect(take_shared_sign_in(SHARED)).toEqual({ mark: "gen-1" });
  });

  it("still clears the tokens of a mailbox withdrawn while it signs in", async () => {
    begin_shared_sign_in(SHARED, read_shared_session_mark(SHARED));
    other_tab_withdraws("gen-2");

    expect(await update_account_tokens(SHARED, null, null)).toBe(true);

    end_shared_sign_in(SHARED);
  });

  it("saves the tokens of a sign-in that nothing withdraws", async () => {
    begin_shared_sign_in(SHARED, read_shared_session_mark(SHARED));

    expect(await update_account_tokens(SHARED, "a-1", "r-1")).toBe(true);
    expect((await get_account_tokens(SHARED)).refresh_token).toBe("r-1");

    end_shared_sign_in(SHARED);

    expect(is_signing_in_shared(SHARED)).toBe(false);
    expect(shared_sign_in_withdrawn(SHARED)).toBe(false);
  });

  it("counts overlapping sign-ins and ends each one once", () => {
    begin_shared_sign_in(SHARED);
    begin_shared_sign_in(SHARED);
    end_shared_sign_in(SHARED);

    expect(is_signing_in_shared(SHARED)).toBe(true);

    end_shared_sign_in(SHARED);

    expect(is_signing_in_shared(SHARED)).toBe(false);
  });
});
