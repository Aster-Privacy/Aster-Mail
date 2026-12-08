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

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

vi.mock("@/services/account_manager", () => ({
  update_account_tokens: async () => true,
  get_current_account_id: async () => null,
  get_account_tokens: async () => ({ access_token: null, refresh_token: null }),
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("./client");
const { ACCOUNTS_ROSTER_KEY } = await import("./client/helpers");
const { clear_csrf_cache } = await import("./csrf");

type ClientInternals = {
  delay: (ms: number) => Promise<void>;
  recover_session_from_refresh_cookie: () => Promise<
    "recovered" | "denied" | "transient"
  >;
  initial_auth_verified: boolean;
  is_authenticated_flag: boolean;
  schedule_token_refresh: () => void;
};

const internals = api_client as unknown as ClientInternals;

function json_response(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: String(status),
    headers: { get: () => null },
    json: () => Promise.resolve(body),
    text: () => Promise.resolve(JSON.stringify(body)),
  } as unknown as Response;
}

function refresh_calls(): number {
  return vi
    .mocked(routed_fetch)
    .mock.calls.filter((c) => String(c[0]).includes("/auth/refresh")).length;
}

describe("session recovery from the refresh cookie", () => {
  beforeEach(() => {
    vi.mocked(routed_fetch).mockReset();
    localStorage.setItem(ACCOUNTS_ROSTER_KEY, "[]");
    internals.delay = () => Promise.resolve();
  });

  it("retries after a server error and keeps the session", async () => {
    vi.mocked(routed_fetch)
      .mockResolvedValueOnce(json_response(503, { error: "unavailable" }))
      .mockResolvedValueOnce(json_response(200, { csrf_token: "fresh" }));

    await expect(internals.recover_session_from_refresh_cookie()).resolves.toBe(
      "recovered",
    );
    expect(refresh_calls()).toBe(2);
  });

  it("retries after a network failure", async () => {
    vi.mocked(routed_fetch)
      .mockRejectedValueOnce(new TypeError("Load failed"))
      .mockResolvedValueOnce(json_response(200, { csrf_token: "fresh" }));

    await expect(internals.recover_session_from_refresh_cookie()).resolves.toBe(
      "recovered",
    );
    expect(refresh_calls()).toBe(2);
  });

  it("stops at once when the server rejects the session", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      json_response(401, { error: "unauthorized" }),
    );

    await expect(internals.recover_session_from_refresh_cookie()).resolves.toBe(
      "denied",
    );
    expect(refresh_calls()).toBe(1);
  });

  it("gives up after three failed attempts", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      json_response(502, { error: "bad gateway" }),
    );

    await expect(internals.recover_session_from_refresh_cookie()).resolves.toBe(
      "transient",
    );
    expect(refresh_calls()).toBe(3);
  });
});

describe("initial session check without a session cookie", () => {
  beforeEach(() => {
    vi.mocked(routed_fetch).mockReset();
    localStorage.setItem(ACCOUNTS_ROSTER_KEY, "[]");
    internals.delay = () => Promise.resolve();
    internals.initial_auth_verified = false;
    internals.is_authenticated_flag = false;
    internals.schedule_token_refresh = () => undefined;
    clear_csrf_cache();
  });

  it("keeps the session when the refresh endpoint stays unreachable", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      json_response(502, { error: "bad gateway" }),
    );

    await expect(api_client.verify_initial_auth()).resolves.toBe(true);
    expect(refresh_calls()).toBe(3);
  });

  it("signs out when the server rejects the refresh", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      json_response(401, { error: "unauthorized" }),
    );

    await expect(api_client.verify_initial_auth()).resolves.toBe(false);
    expect(refresh_calls()).toBe(1);
  });
});
