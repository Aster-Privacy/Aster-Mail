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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  expected: "account-a" as string | null,
  authenticated: true,
  get: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: h.get,
    get_expected_user_id: () => h.expected,
    is_authenticated: () => h.authenticated,
  },
}));

const ACCOUNT_A = "account-a";
const ACCOUNT_B = "account-b";
const KEY_A = "aster:lockdown:account-a";

function info(user_id: string, enabled?: boolean) {
  return {
    data: {
      user_id,
      ...(enabled === undefined ? {} : { lockdown_mode_enabled: enabled }),
    },
  };
}

async function load() {
  const check = await import("./lockdown_check");
  const store = await import("./lockdown_store");
  const pending = await import("./lockdown_pending");
  const auth = await import("./api/auth");

  return { ...check, ...store, ...pending, get_user_info: auth.get_user_info };
}

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  window.localStorage.clear();
  h.expected = ACCOUNT_A;
  h.authenticated = true;
  h.get.mockReset();
});

afterEach(async () => {
  h.expected = null;
  window.dispatchEvent(new Event("online"));
  await vi.advanceTimersByTimeAsync(0);
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("account setting check after sign-in", () => {
  it("applies the setting the sign-in page already received, at once", async () => {
    const mod = await load();

    h.get.mockResolvedValueOnce(info(ACCOUNT_A, true));
    await mod.get_user_info();
    expect(mod.is_any_lockdown_active()).toBe(false);

    mod.begin_lockdown_check(ACCOUNT_A);

    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
    expect(mod.is_lockdown_held()).toBe(false);
    expect(h.get).toHaveBeenCalledTimes(1);
  });

  it("does not use a setting received for another account", async () => {
    const mod = await load();

    h.get.mockResolvedValueOnce(info(ACCOUNT_B, true));
    await mod.get_user_info();
    h.get.mockResolvedValue(info(ACCOUNT_A, false));
    mod.begin_lockdown_check(ACCOUNT_A);

    expect(mod.is_any_lockdown_active()).toBe(false);
    expect(mod.is_lockdown_held()).toBe(true);

    await vi.advanceTimersByTimeAsync(0);

    expect(mod.is_any_lockdown_active()).toBe(false);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("applies the setting after a failed first check", async () => {
    const mod = await load();

    h.get
      .mockResolvedValueOnce({ error: "offline", code: "NETWORK_ERROR" })
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(info(ACCOUNT_A, true));
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(0);

    expect(mod.is_lockdown_held()).toBe(true);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(false);

    await vi.advanceTimersByTimeAsync(3_000);

    expect(h.get).toHaveBeenCalledTimes(3);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("keeps the hold while the server is unreachable, then applies the answer", async () => {
    const mod = await load();

    h.get.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(5_001);
    expect(mod.is_lockdown_held()).toBe(true);

    await vi.advanceTimersByTimeAsync(3_600_000);
    expect(mod.is_lockdown_held()).toBe(true);
    expect(window.localStorage.getItem(KEY_A)).toBeNull();
    expect(h.get.mock.calls.length).toBeGreaterThan(100);
    expect(h.get.mock.calls.length).toBeLessThan(135);

    h.get.mockResolvedValue(info(ACCOUNT_A, true));
    await vi.advanceTimersByTimeAsync(30_000);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("asks again as soon as the connection returns", async () => {
    const mod = await load();

    h.get.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(120_000);

    const calls = h.get.mock.calls.length;

    h.get.mockResolvedValue(info(ACCOUNT_A, false));
    window.dispatchEvent(new Event("online"));
    await vi.advanceTimersByTimeAsync(0);

    expect(h.get.mock.calls.length).toBe(calls + 1);
    expect(mod.is_lockdown_held()).toBe(false);
    expect(mod.is_any_lockdown_active()).toBe(false);
  });

  it("takes an answer without the field as an answer after an outage", async () => {
    const mod = await load();

    h.get.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(mod.is_lockdown_held()).toBe(true);

    h.get.mockResolvedValue(info(ACCOUNT_A));
    await vi.advanceTimersByTimeAsync(30_000);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("ends the hold and ignores the late answer once the check is cancelled", async () => {
    const mod = await load();
    let answer: (value: unknown) => void = () => {};

    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer = resolve_answer;
      }),
    );
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(5_001);
    expect(mod.is_lockdown_held()).toBe(true);

    mod.cancel_lockdown_check();
    expect(mod.is_lockdown_held()).toBe(false);

    answer(info(ACCOUNT_A, true));
    await vi.advanceTimersByTimeAsync(0);
    expect(mod.is_any_lockdown_active()).toBe(false);
  });

  it("starts a check when a restore stops early while signed in", async () => {
    const mod = await load();

    h.get.mockResolvedValue(info(ACCOUNT_A, true));
    mod.hold_unknown_lockdown(ACCOUNT_A);
    mod.settle_interrupted_lockdown_hold();
    await vi.advanceTimersByTimeAsync(0);

    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("ends the hold when a restore stops early while signed out", async () => {
    const mod = await load();

    mod.hold_unknown_lockdown(ACCOUNT_A);
    h.authenticated = false;
    mod.settle_interrupted_lockdown_hold();

    expect(mod.is_lockdown_held()).toBe(false);
    expect(h.get).not.toHaveBeenCalled();
  });

  it("does not carry a hold over to an account whose setting is stored", async () => {
    window.localStorage.setItem("aster:lockdown:account-b", "0");
    const mod = await load();

    h.get.mockResolvedValue({ error: "offline" });
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(5_001);
    expect(mod.is_lockdown_held()).toBe(true);

    h.expected = ACCOUNT_B;
    mod.begin_lockdown_check(ACCOUNT_B);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("asks the server again when the same account signs in after a sign-out", async () => {
    const mod = await load();

    mod.set_lockdown_enabled(ACCOUNT_A, false);
    window.localStorage.removeItem(KEY_A);
    mod.forget_lockdown_values(ACCOUNT_A);
    h.get.mockResolvedValue(info(ACCOUNT_A, true));
    mod.begin_lockdown_check(ACCOUNT_A);

    expect(mod.is_lockdown_held()).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
  });

  it("follows a change made in another tab, also during a check", async () => {
    const mod = await load();
    let answer: (value: unknown) => void = () => {};

    mod.set_lockdown_enabled(ACCOUNT_A, false);
    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer = resolve_answer;
      }),
    );
    mod.begin_lockdown_check(ACCOUNT_A);
    window.localStorage.setItem(KEY_A, "1");
    window.dispatchEvent(
      new StorageEvent("storage", { key: KEY_A, newValue: "1" }),
    );
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);

    answer(info(ACCOUNT_A, false));
    await vi.advanceTimersByTimeAsync(0);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
  });

  it("stops after sign-out", async () => {
    const mod = await load();

    h.get.mockResolvedValue({ error: "offline" });
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(0);
    h.expected = null;
    h.get.mockResolvedValue(info(ACCOUNT_A, true));
    await vi.advanceTimersByTimeAsync(600_000);

    expect(h.get).toHaveBeenCalledTimes(1);
    expect(mod.is_any_lockdown_active()).toBe(false);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("drops a late answer after an account switch", async () => {
    const mod = await load();
    let answer_a: (value: unknown) => void = () => {};

    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer_a = resolve_answer;
      }),
    );
    mod.begin_lockdown_check(ACCOUNT_A);

    h.expected = ACCOUNT_B;
    h.get.mockResolvedValue(info(ACCOUNT_B, false));
    mod.begin_lockdown_check(ACCOUNT_B);
    await vi.advanceTimersByTimeAsync(0);
    answer_a(info(ACCOUNT_A, true));
    await vi.advanceTimersByTimeAsync(600_000);

    expect(h.get).toHaveBeenCalledTimes(2);
    expect(mod.is_any_lockdown_active()).toBe(false);
    expect(mod.is_lockdown_held()).toBe(false);
  });

  it("keeps the sign-out hold when an earlier check ends, until the next account is known", async () => {
    const mod = await load();
    let answer_a: (value: unknown) => void = () => {};

    mod.note_signed_in_account(ACCOUNT_A);
    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer_a = resolve_answer;
      }),
    );
    mod.begin_lockdown_check(ACCOUNT_A);
    mod.forget_lockdown_values(ACCOUNT_A);
    answer_a(info(ACCOUNT_A, false));
    await vi.advanceTimersByTimeAsync(10_000);

    expect(mod.is_lockdown_held()).toBe(true);
    expect(window.localStorage.getItem(KEY_A)).toBeNull();

    h.expected = ACCOUNT_B;
    h.get.mockResolvedValue(info(ACCOUNT_B, false));
    mod.begin_lockdown_check(ACCOUNT_B);
    expect(mod.is_lockdown_held()).toBe(true);
    await vi.advanceTimersByTimeAsync(0);

    expect(mod.is_lockdown_held()).toBe(false);
    expect(mod.is_any_lockdown_active()).toBe(false);
  });

  it("finishes without a restriction when the server omits the field", async () => {
    const mod = await load();

    h.get.mockResolvedValue(info(ACCOUNT_A));
    mod.begin_lockdown_check(ACCOUNT_A);
    await vi.advanceTimersByTimeAsync(600_000);

    expect(h.get).toHaveBeenCalledTimes(1);
    expect(mod.is_lockdown_held()).toBe(false);
    expect(mod.is_any_lockdown_active()).toBe(false);
  });

  it("keeps a stored on setting through failures and a missing field", async () => {
    window.localStorage.setItem(KEY_A, "1");
    const mod = await load();

    h.get
      .mockResolvedValueOnce({ error: "offline" })
      .mockResolvedValue(info(ACCOUNT_A));
    mod.begin_lockdown_check(ACCOUNT_A);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
    await vi.advanceTimersByTimeAsync(10_000);

    expect(h.get).toHaveBeenCalledTimes(2);
    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
  });

  it("never holds an account that is known to be off", async () => {
    const mod = await load();
    const changed = vi.fn();

    mod.set_lockdown_enabled(ACCOUNT_A, false);
    window.addEventListener(mod.LOCKDOWN_CHANGED_EVENT, changed);
    h.get.mockResolvedValue(info(ACCOUNT_A, false));
    mod.hold_unknown_lockdown(ACCOUNT_A);
    mod.begin_lockdown_check(ACCOUNT_A);

    expect(mod.is_lockdown_held()).toBe(false);
    await vi.advanceTimersByTimeAsync(0);
    window.removeEventListener(mod.LOCKDOWN_CHANGED_EVENT, changed);

    expect(changed).not.toHaveBeenCalled();
    expect(mod.is_any_lockdown_active()).toBe(false);
  });

  it("keeps a change made in settings while a check is running", async () => {
    const mod = await load();
    let answer: (value: unknown) => void = () => {};

    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer = resolve_answer;
      }),
    );
    mod.begin_lockdown_check(ACCOUNT_A);
    mod.set_lockdown_enabled(ACCOUNT_A, true);
    answer(info(ACCOUNT_A, false));
    await vi.advanceTimersByTimeAsync(10_000);

    expect(mod.is_lockdown_enabled(ACCOUNT_A)).toBe(true);
  });

  it("ignores a settings answer that arrives after an account switch", async () => {
    const mod = await load();
    let answer: (value: unknown) => void = () => {};

    h.get.mockReturnValueOnce(
      new Promise((resolve_answer) => {
        answer = resolve_answer;
      }),
    );
    const result = mod.init_lockdown_from_server(ACCOUNT_A);

    h.expected = ACCOUNT_B;
    answer({ data: { enabled: true } });

    expect(await result).toBe(false);
    expect(mod.is_any_lockdown_active()).toBe(false);
  });
});

describe("account setting check call sites", () => {
  const source = readFileSync(
    resolve(__dirname, "../contexts/auth/use_auth_account_state.ts"),
    "utf8",
  ).replace(/\r\n/g, "\n");

  it.each([
    ["const login = useCallback(", "begin_lockdown_check(user.id)"],
    ["const add_account = useCallback(", "begin_lockdown_check(user.id)"],
  ])("runs before sync connects in %s", (start, call) => {
    const body = source.slice(source.indexOf(start));
    const call_at = body.indexOf(call);

    expect(call_at).toBeGreaterThan(-1);
    expect(call_at).toBeLessThan(body.indexOf("sync_client.connect()"));
    expect(call_at).toBeLessThan(body.indexOf("current_account_id: user.id"));
  });

  it("holds an unknown setting before a restored session is shown", () => {
    const hold_at = source.indexOf("hold_unknown_lockdown(current.id)");

    expect(hold_at).toBeGreaterThan(-1);
    expect(hold_at).toBeLessThan(
      source.indexOf("set_state(auth_state(current.user))"),
    );
  });

  it("compares the change count before a slow profile answer is applied", () => {
    const start = source.indexOf("const backfill_user_profile = useCallback(");
    const body = source.slice(start, source.indexOf("useCallback(", start + 60));
    const count_at = body.indexOf("lockdown_change_count(");
    const request_at = body.indexOf("await get_user_info()");
    const compare_at = body.indexOf("=== lockdown_changes_at_start");

    expect(count_at).toBeGreaterThan(-1);
    expect(count_at).toBeLessThan(request_at);
    expect(compare_at).toBeGreaterThan(request_at);
    expect(compare_at).toBeLessThan(body.indexOf("adopt_user_info("));
    expect(compare_at).toBeLessThan(body.indexOf("set_lockdown_enabled("));
  });

  it.each([
    ["const reject_session = async", "cancel_lockdown_check()"],
    ["if (confirmed === null) {", "settle_interrupted_lockdown_hold()"],
  ])("ends the hold on the exit path %s", (start, call) => {
    const start_at = source.indexOf(start);

    expect(start_at).toBeGreaterThan(-1);
    expect(source.slice(start_at, start_at + 1_500)).toContain(call);
  });
});
