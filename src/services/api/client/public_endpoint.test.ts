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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("../client");

function reply(status: number, payload: Record<string, unknown>): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: String(status),
    headers: { get: () => null },
    json: () => Promise.resolve(payload),
    text: () => Promise.resolve(JSON.stringify(payload)),
  } as unknown as Response;
}

type ClientInternals = {
  has_ever_authenticated: boolean;
  session_expired_dispatched: boolean;
  is_authenticated_flag: boolean;
};

const internals = api_client as unknown as ClientInternals;

describe("public endpoint requests", () => {
  const expired = vi.fn();

  beforeEach(() => {
    vi.mocked(routed_fetch).mockReset();
    expired.mockReset();
    internals.has_ever_authenticated = true;
    internals.session_expired_dispatched = false;
    internals.is_authenticated_flag = false;
    window.addEventListener("astermail:session-expired", expired);
  });

  afterEach(() => {
    window.removeEventListener("astermail:session-expired", expired);
    internals.session_expired_dispatched = false;
    vi.restoreAllMocks();
  });

  it("keeps a 401 from a public endpoint out of the session", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      reply(401, { error: "Recovery session expired" }),
    );

    const result = await api_client.post(
      "/core/v1/recovery/complete?case=public_401",
      {},
      { public_endpoint: true },
    );

    expect(result.status).toBe(401);
    expect(expired).not.toHaveBeenCalled();
    expect(
      vi
        .mocked(routed_fetch)
        .mock.calls.some(([url]) => String(url).includes("/auth/refresh")),
    ).toBe(false);
  });

  it("still ends the session for a 401 on a signed-in endpoint", async () => {
    vi.mocked(routed_fetch).mockResolvedValue(
      reply(401, { error: "Unauthorized" }),
    );

    await api_client.post("/core/v1/settings?case=private_401", {}, {
      skip_session_refresh: true,
    });

    expect(expired).toHaveBeenCalledTimes(1);
  });
});
