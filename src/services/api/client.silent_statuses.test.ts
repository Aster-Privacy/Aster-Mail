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

const report = vi.hoisted(() => vi.fn());

vi.mock("@/services/error_reporter", async (original) => ({
  ...(await original<typeof import("@/services/error_reporter")>()),
  report_client_error: report,
}));

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: (default_retry: number) => default_retry,
  get_effective_retry_delay: () => 1,
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("./client");

function feed_failure(status: number): Response {
  return new Response(
    JSON.stringify({ error: "unreachable", code: "UPSTREAM_FAILED" }),
    { status, headers: { "content-type": "application/json" } },
  );
}

describe("silent statuses", () => {
  beforeEach(() => {
    report.mockReset();
    vi.mocked(routed_fetch).mockReset();
  });

  it("returns the error without reporting a status the caller expects", async () => {
    vi.mocked(routed_fetch).mockImplementation(async () => feed_failure(502));

    const result = await api_client.get("/calendar/v1/feed?case=silent", {
      skip_cache: true,
      silent_statuses: [502],
    });

    expect(result.error).toBeTruthy();
    expect(report).not.toHaveBeenCalled();
  });

  it("still reports every other status", async () => {
    vi.mocked(routed_fetch).mockImplementation(async () => feed_failure(500));

    await api_client.get("/calendar/v1/feed?case=loud", {
      skip_cache: true,
      silent_statuses: [502],
    });

    expect(report).toHaveBeenCalledWith(
      expect.objectContaining({ http_status: 500, severity: "error" }),
    );
  });
});
