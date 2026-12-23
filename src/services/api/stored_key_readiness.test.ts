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

const h = vi.hoisted(() => ({
  account: "account-a" as string | null,
  get: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: h.get,
    get_expected_user_id: () => h.account,
  },
}));

import {
  get_stored_field_readiness,
  get_stored_key_readiness,
  reset_stored_key_readiness_cache,
} from "./stored_key_readiness";

describe("stored format readiness", () => {
  beforeEach(() => {
    h.account = "account-a";
    h.get.mockReset();
    reset_stored_key_readiness_cache();
  });

  it("answers both questions from one request", async () => {
    h.get.mockResolvedValue({
      data: { stored_keys_ready: true, stored_fields_ready: true },
    });

    expect(await get_stored_key_readiness()).toBe(true);
    expect(await get_stored_field_readiness()).toBe(true);
    expect(h.get).toHaveBeenCalledOnce();
  });

  it("keeps the older field format when the server does not mention fields", async () => {
    h.get.mockResolvedValue({ data: { stored_keys_ready: true } });

    expect(await get_stored_field_readiness()).toBe(false);
    expect(await get_stored_key_readiness()).toBe(true);
  });

  it("keeps the older format after a failed request and asks again", async () => {
    h.get
      .mockResolvedValueOnce({ error: "offline" })
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ data: { stored_fields_ready: true } });

    expect(await get_stored_field_readiness()).toBe(false);
    expect(await get_stored_field_readiness()).toBe(false);
    expect(await get_stored_field_readiness()).toBe(true);
  });

  it("does not reuse one account's answer for another", async () => {
    h.get
      .mockResolvedValueOnce({ data: { stored_fields_ready: true } })
      .mockResolvedValueOnce({ data: { stored_fields_ready: false } });

    expect(await get_stored_field_readiness()).toBe(true);
    h.account = "account-b";
    expect(await get_stored_field_readiness()).toBe(false);
  });

  it("drops an answer that arrives after an account switch", async () => {
    h.get.mockImplementationOnce(async () => {
      h.account = "account-b";

      return { data: { stored_fields_ready: true } };
    });

    expect(await get_stored_field_readiness()).toBe(false);
  });
});
