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

const routed_fetch = vi.fn();

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch,
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 2,
  get_effective_retry_delay: () => 1,
}));

vi.mock("@/services/account_manager", () => ({
  update_account_tokens: async () => true,
  get_current_account_id: async () => null,
  get_account_tokens: async () => ({ access_token: null, refresh_token: null }),
}));

const { ApiClient } = await import("./client/api_client");

const BASE = "/mail/v1/labels/folder_a/password";
const BODY = { password_hash: "hash" };

describe("folder password requests that are refused for now", () => {
  beforeEach(() => {
    localStorage.clear();
    routed_fetch.mockReset();
  });

  it.each([
    [
      "verify",
      (c: InstanceType<typeof ApiClient>) => c.post(`${BASE}/verify`, BODY),
    ],
    ["change", (c: InstanceType<typeof ApiClient>) => c.put(BASE, BODY)],
    [
      "remove",
      (c: InstanceType<typeof ApiClient>) => c.delete(BASE, { data: BODY }),
    ],
  ])("sends %s once and passes the reset time on", async (_name, send) => {
    const resets_at = new Date(Date.now() + 600_000).toISOString();

    routed_fetch.mockImplementation(
      async () =>
        new Response(
          JSON.stringify({
            error: "Too many failed folder password attempts",
            code: "RATE_LIMIT_EXCEEDED",
            resets_at,
          }),
          { status: 429, headers: { "content-type": "application/json" } },
        ),
    );

    const response = await send(new ApiClient());
    const sent = routed_fetch.mock.calls.filter(([url]) =>
      String(url).includes("/password"),
    );

    expect(sent).toHaveLength(1);
    expect(response.status).toBe(429);
    expect(response.resets_at).toBe(resets_at);
  });
});
