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

const request_creation_token = vi.fn();

vi.mock("@/components/auth/turnstile_widget", () => ({
  request_creation_token: () => request_creation_token(),
}));

vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({
    errors: { send_verification_required: "verify to send" },
  }),
}));

import {
  SEND_VERIFICATION_REQUIRED_CODE,
  with_send_verification,
} from "./send_verification";

const required = {
  error: "Complete the verification to send this message.",
  status: 403,
  server_code: SEND_VERIFICATION_REQUIRED_CODE,
};

describe("with_send_verification", () => {
  beforeEach(() => {
    request_creation_token.mockReset();
  });

  it("sends once without a token when no step is required", async () => {
    const post = vi.fn().mockResolvedValue({ data: { ok: true } });

    const result = await with_send_verification(post);

    expect(result).toEqual({ data: { ok: true } });
    expect(post).toHaveBeenCalledTimes(1);
    expect(post).toHaveBeenCalledWith();
    expect(request_creation_token).not.toHaveBeenCalled();
  });

  it("passes other errors through without prompting", async () => {
    const failure = { error: "nope", status: 429, server_code: "RATE" };
    const post = vi.fn().mockResolvedValue(failure);

    const result = await with_send_verification(post);

    expect(result).toBe(failure);
    expect(request_creation_token).not.toHaveBeenCalled();
  });

  it("retries once with the token after the step is completed", async () => {
    request_creation_token.mockResolvedValue("tok-1");
    const post = vi
      .fn()
      .mockResolvedValueOnce(required)
      .mockResolvedValueOnce({ data: { ok: true } });

    const result = await with_send_verification(post);

    expect(result).toEqual({ data: { ok: true } });
    expect(post).toHaveBeenCalledTimes(2);
    expect(post).toHaveBeenLastCalledWith("tok-1");
  });

  it("does not loop when the retry is refused again", async () => {
    request_creation_token.mockResolvedValue("tok-1");
    const post = vi.fn().mockResolvedValue(required);

    const result = await with_send_verification(post);

    expect(result).toBe(required);
    expect(post).toHaveBeenCalledTimes(2);
    expect(request_creation_token).toHaveBeenCalledTimes(1);
  });

  it.each([null, undefined, ""])(
    "stops without retrying when the step is canceled (%s)",
    async (token) => {
      request_creation_token.mockResolvedValue(token);
      const post = vi.fn().mockResolvedValue(required);

      const result = await with_send_verification(post);

      expect(post).toHaveBeenCalledTimes(1);
      expect(result.error).toBe("verify to send");
      expect(result.server_code).toBe(SEND_VERIFICATION_REQUIRED_CODE);
    },
  );
});
