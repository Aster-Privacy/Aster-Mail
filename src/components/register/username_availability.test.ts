//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, expect, it } from "vitest";

import {
  classify_availability_response,
  is_username_conflict_response,
} from "./username_availability";

describe("classify_availability_response", () => {
  it("reports an available address", () => {
    expect(classify_availability_response({ data: { available: true } })).toBe(
      "available",
    );
  });

  it("reports a taken address", () => {
    expect(classify_availability_response({ data: { available: false } })).toBe(
      "taken",
    );
  });

  it("reports the per-address budget as rate limited", () => {
    expect(
      classify_availability_response({
        error: "Too many requests",
        code: "RATE_LIMIT_EXCEEDED",
        status: 429,
      }),
    ).toBe("rate_limited");
    expect(
      classify_availability_response({ error: "Too many", status: 429 }),
    ).toBe("rate_limited");
  });

  it("treats a conflict answer as taken", () => {
    expect(
      classify_availability_response({
        error: "taken",
        code: "USERNAME_IN_USE",
        status: 409,
      }),
    ).toBe("taken");
  });

  it("lets network and server failures through to the register check", () => {
    expect(
      classify_availability_response({
        error: "Network error",
        code: "NETWORK_ERROR",
      }),
    ).toBe("unknown");
    expect(
      classify_availability_response({
        error: "Server error",
        code: "SERVER_ERROR",
        status: 500,
      }),
    ).toBe("unknown");
    expect(
      classify_availability_response({
        error: "Invalid",
        code: "VALIDATION_ERROR",
        status: 422,
      }),
    ).toBe("unknown");
  });

  it("ignores a body without a boolean answer", () => {
    expect(
      classify_availability_response({
        data: { available: "no" } as unknown as { available: boolean },
      }),
    ).toBe("unknown");
  });
});

describe("is_username_conflict_response", () => {
  it("matches the mapped client code", () => {
    expect(
      is_username_conflict_response({ code: "USERNAME_IN_USE", status: 409 }),
    ).toBe(true);
  });

  it("matches the raw server code", () => {
    expect(
      is_username_conflict_response({
        code: "CONFLICT",
        server_code: "USERNAME_IN_USE",
      }),
    ).toBe(true);
  });

  it("matches any 409 from register", () => {
    expect(
      is_username_conflict_response({ code: "CONFLICT", status: 409 }),
    ).toBe(true);
  });

  it("does not match other failures", () => {
    expect(
      is_username_conflict_response({
        code: "VALIDATION_ERROR",
        server_code: "RECOVERY_EMAIL_REQUIRED",
        status: 422,
      }),
    ).toBe(false);
    expect(
      is_username_conflict_response({
        code: "RATE_LIMIT_EXCEEDED",
        status: 429,
      }),
    ).toBe(false);
  });
});
