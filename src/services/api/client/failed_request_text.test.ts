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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

vi.mock("@/lib/i18n/translations", async (import_original) => {
  const unloaded = new Proxy({}, { get: () => "" });

  return {
    ...(await import_original<typeof import("@/lib/i18n/translations")>()),
    get_active_translations: () => ({ common: unloaded, errors: unloaded }),
  };
});

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("../client");

function reply(status: number): Response {
  return {
    ok: false,
    status,
    statusText: "",
    headers: { get: () => null },
    json: () => Promise.resolve({}),
    text: () => Promise.resolve("{}"),
  } as unknown as Response;
}

describe("api client failures before translations load", () => {
  beforeEach(() => {
    vi.mocked(routed_fetch).mockReset();
    vi.stubEnv("DEV", false);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([403, 500])(
    "reports a %s reply with text that callers can test",
    async (status) => {
      vi.mocked(routed_fetch).mockResolvedValue(reply(status));

      const response = await api_client.get("/core/v1/security/sessions");

      expect(response.code).toBeDefined();
      expect(response.error).toBeTruthy();
    },
  );
});
