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

import { describe, it, expect, beforeEach, vi } from "vitest";

const post_mock = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: { post: (...args: unknown[]) => post_mock(...args) },
}));

import { send_via_external_account } from "@/services/api/external_accounts/api";

function sent_payload(): Record<string, unknown> {
  return post_mock.mock.calls[0][1] as Record<string, unknown>;
}

function send_with_name(from_name?: string) {
  return send_via_external_account(
    "token-1",
    ["someone@example.com"],
    [],
    [],
    "Hello",
    "<p>Hi</p>",
    undefined,
    undefined,
    false,
    from_name,
  );
}

describe("send_via_external_account sender name", () => {
  beforeEach(() => {
    post_mock.mockReset();
    post_mock.mockResolvedValue({ data: { success: true, message: "ok" } });
  });

  it("sends the account display name as from_name", async () => {
    await send_with_name("  Jane Doe ");

    expect(post_mock).toHaveBeenCalledTimes(1);
    expect(post_mock.mock.calls[0][0]).toBe("/mail/v1/external_accounts/send");
    expect(sent_payload().from_name).toBe("Jane Doe");
  });

  it("omits from_name when the account has no display name", async () => {
    await send_with_name("   ");

    expect(sent_payload()).not.toHaveProperty("from_name");
  });

  it("omits from_name when none is given", async () => {
    await send_with_name();

    expect(sent_payload()).not.toHaveProperty("from_name");
  });
});
