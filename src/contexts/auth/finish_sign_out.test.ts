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

const saved = vi.hoisted(() => ({
  accounts: [] as { id: string; user: { id: string } }[],
  failure: "none",
}));

vi.mock("./auth_helpers", () => ({
  with_timeout: (promise: Promise<unknown>) => promise.catch(() => null),
}));
vi.mock("./pending_sign_out", () => ({ read_pending_sign_out: () => null }));
vi.mock("@/services/account_manager", async (original) => ({
  ...(await original<typeof import("@/services/account_manager")>()),
  get_all_accounts: async () => saved.accounts,
  accounts_storage_failure: () => saved.failure,
}));
vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

import { finish_sign_out } from "./finish_sign_out";
import { erase_local_storage_traces } from "./local_data_registry";

import {
  FINISH_SIGN_OUT_KEY,
  FINISH_SIGN_OUT_VALUE,
  begin_sign_out,
  forget_unfinished_sign_out,
  keep_unfinished_sign_out,
  sign_out_unfinished,
} from "@/lib/finish_sign_out_marker";
import { logout_user } from "@/services/api/auth";
import { api_client } from "@/services/api/client";
import { routed_fetch } from "@/services/routing/routing_provider";

type Answers = Record<string, [number, Record<string, unknown>]>;

const LOGOUT = "/auth/logout";
const REFRESH = "/auth/refresh";
const ME = "/auth/me";

function network_down(): void {
  vi.mocked(routed_fetch).mockReset();
  vi.mocked(routed_fetch).mockRejectedValue(new TypeError("Failed to fetch"));
}

function network_up(answers: Answers = {}): void {
  vi.mocked(routed_fetch).mockReset();
  vi.mocked(routed_fetch).mockImplementation(async (url) => {
    const match = Object.keys(answers).find((path) =>
      String(url).endsWith(path),
    );
    const [status, payload] = match ? answers[match] : [200, {}];

    return {
      ok: status < 400,
      status,
      statusText: String(status),
      headers: { get: () => null },
      json: async () => payload,
      text: async () => JSON.stringify(payload),
    } as unknown as Response;
  });
}

function sent(path: string): number {
  return vi
    .mocked(routed_fetch)
    .mock.calls.filter(([url]) => String(url).endsWith(path)).length;
}

async function sign_out_without_network(): Promise<void> {
  network_down();
  begin_sign_out();
  await logout_user().catch(() => undefined);
  keep_unfinished_sign_out();
}

describe("finishing a sign-out at the next start", () => {
  beforeEach(() => {
    localStorage.clear();
    forget_unfinished_sign_out();
    saved.accounts = [];
    saved.failure = "none";
  });

  afterEach(() => {
    api_client.set_authenticated(false);
    forget_unfinished_sign_out();
    Reflect.deleteProperty(navigator, "onLine");
  });

  it("ends the old session after a sign-out without network", async () => {
    await sign_out_without_network();
    expect(sign_out_unfinished()).toBe(true);

    network_up();
    await finish_sign_out();

    expect(sent(LOGOUT)).toBe(1);
    expect(sign_out_unfinished()).toBe(false);
  });

  it("ends the old session after the device was erased without network", async () => {
    localStorage.setItem("something_for_user-1", "value");
    network_down();
    begin_sign_out();
    await logout_user().catch(() => undefined);
    expect(erase_local_storage_traces()).toEqual([]);
    keep_unfinished_sign_out();

    expect(localStorage.getItem("something_for_user-1")).toBeNull();
    expect(localStorage.getItem(FINISH_SIGN_OUT_KEY)).toBe(
      FINISH_SIGN_OUT_VALUE,
    );

    network_up();
    await finish_sign_out();

    expect(sent(LOGOUT)).toBe(1);
    expect(localStorage.getItem(FINISH_SIGN_OUT_KEY)).toBeNull();
  });

  it("erases a marker that carries anything else", () => {
    localStorage.setItem(FINISH_SIGN_OUT_KEY, "user-1");
    erase_local_storage_traces();

    expect(localStorage.getItem(FINISH_SIGN_OUT_KEY)).toBeNull();
  });

  it("leaves nothing to finish when the server confirmed the sign-out", async () => {
    network_up();
    begin_sign_out();
    await logout_user();
    keep_unfinished_sign_out();

    expect(sign_out_unfinished()).toBe(false);
  });

  it("clears the marker when the session is already gone", async () => {
    await sign_out_without_network();
    network_up({ [LOGOUT]: [401, {}], [REFRESH]: [401, {}] });
    await finish_sign_out();

    expect(sign_out_unfinished()).toBe(false);

    vi.mocked(routed_fetch).mockClear();
    await finish_sign_out();
    expect(routed_fetch).not.toHaveBeenCalled();
  });

  it("renews an expired session once and then ends it", async () => {
    await sign_out_without_network();
    network_up({ [LOGOUT]: [401, {}] });
    await finish_sign_out();

    expect(sent(REFRESH)).toBe(1);
    expect(sent(LOGOUT)).toBe(2);
    expect(sign_out_unfinished()).toBe(false);
  });

  it("keeps the marker when the server gives no usable answer", async () => {
    await sign_out_without_network();
    network_up({ [LOGOUT]: [500, {}] });
    await finish_sign_out();

    expect(sign_out_unfinished()).toBe(true);
  });

  it("leaves a new sign-in alone", async () => {
    await sign_out_without_network();
    network_up();
    api_client.set_authenticated(true);
    await finish_sign_out();

    expect(sign_out_unfinished()).toBe(false);
    expect(sent(LOGOUT)).toBe(0);
  });

  it("keeps the marker when a stored session is restored", async () => {
    await sign_out_without_network();
    api_client.set_authenticated(true, { restored: true });

    expect(sign_out_unfinished()).toBe(true);
  });

  it("leaves the session of an account that is still signed in", async () => {
    await sign_out_without_network();
    saved.accounts = [{ id: "user-2", user: { id: "user-2" } }];
    network_up({ [ME]: [200, { user_id: "user-2" }] });
    await finish_sign_out();

    expect(sent(ME)).toBe(1);
    expect(sent(LOGOUT)).toBe(0);
    expect(sign_out_unfinished()).toBe(false);
  });

  it("ends the session of an account that is no longer on the device", async () => {
    await sign_out_without_network();
    saved.accounts = [{ id: "user-2", user: { id: "user-2" } }];
    network_up({ [ME]: [200, { user_id: "user-1" }] });
    await finish_sign_out();

    expect(sent(LOGOUT)).toBe(1);
    expect(sign_out_unfinished()).toBe(false);
  });

  it("sends nothing when the saved accounts cannot be read", async () => {
    await sign_out_without_network();
    saved.failure = "undecryptable";
    network_up();
    await finish_sign_out();

    expect(routed_fetch).not.toHaveBeenCalled();
    expect(sign_out_unfinished()).toBe(true);
  });

  it("starts without waiting for a request while offline", async () => {
    await sign_out_without_network();
    vi.mocked(routed_fetch).mockClear();
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      get: () => false,
    });
    await finish_sign_out();

    expect(routed_fetch).not.toHaveBeenCalled();
    expect(sign_out_unfinished()).toBe(true);

    network_up();
    api_client.set_authenticated(true);
    expect(sign_out_unfinished()).toBe(false);
  });

  it("resolves when requests fail although the device looks online", async () => {
    await sign_out_without_network();
    await expect(finish_sign_out()).resolves.toBeUndefined();

    expect(sent(LOGOUT)).toBeGreaterThan(0);
    expect(sign_out_unfinished()).toBe(true);
  });
});
