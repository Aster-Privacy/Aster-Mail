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
import type { ResealApi } from "./reseal_io";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const session = vi.hoisted(() => ({
  owner: "user-1",
  epoch: 0,
  api: null as unknown,
}));

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
  read_stored_refresh_token: vi.fn().mockResolvedValue(null),
}));

vi.mock("../memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("../memory_key_store")>()),
  get_vault_from_memory: () => ({
    data_kek: "data-kek",
    data_kek_random: true,
    storage_rekey: { state: "pending" },
  }),
  get_vault_account_epoch: () => session.epoch,
  is_vault_owned_by: (user_id: string) => user_id === session.owner,
}));

vi.mock("./run", async (import_original) => ({
  ...(await import_original<typeof import("./run")>()),
  run_storage_reseal: vi.fn(async (options: { api: unknown }) => {
    session.api = options.api;

    return { status: "failed", counts: {} };
  }),
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("@/services/api/client");
const { start_storage_reseal } = await import("./background");

const PATH = "/core/v1/preferences";

async function start_run(): Promise<ResealApi> {
  await start_storage_reseal("passphrase");
  vi.mocked(routed_fetch).mockClear();

  return session.api as ResealApi;
}

const send_all = (api: ResealApi) =>
  Promise.all([api.get(PATH), api.post(PATH, {}), api.put(PATH, {})]);

describe("storage reseal requests", () => {
  beforeEach(() => {
    session.owner = "user-1";
    session.epoch = 0;
    session.api = null;
    vi.mocked(routed_fetch).mockReset();
    vi.mocked(routed_fetch).mockImplementation(
      async () =>
        ({
          ok: true,
          status: 200,
          headers: { get: () => null },
          text: async () =>
            JSON.stringify({ may_start: true, level2_admitted: true }),
        }) as unknown as Response,
    );
    api_client.set_authenticated(true);
  });

  afterEach(() => {
    api_client.set_authenticated(false);
    api_client.set_expected_user_id(null);
  });

  it("sends requests while the run's account is current", async () => {
    const api = await start_run();
    const responses = await send_all(api);

    expect(responses.map((response) => response.code)).not.toContain(
      "FORBIDDEN",
    );
    expect(routed_fetch).toHaveBeenCalled();
  });

  it.each(["vault owner", "account epoch", "signed-in user"])(
    "sends nothing after the %s changes",
    async (change) => {
      const api = await start_run();

      if (change === "vault owner") session.owner = "user-2";
      if (change === "account epoch") session.epoch += 1;
      if (change === "signed-in user") {
        api_client.set_expected_user_id("user-2");
      }

      const responses = await send_all(api);

      expect(responses.map((response) => response.code)).toEqual([
        "FORBIDDEN",
        "FORBIDDEN",
        "FORBIDDEN",
      ]);
      expect(routed_fetch).not.toHaveBeenCalled();
    },
  );
});
