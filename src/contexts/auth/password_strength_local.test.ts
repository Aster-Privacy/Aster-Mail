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

const post = vi.hoisted(() => vi.fn(async () => ({ data: {} })));

vi.mock("@/services/api/client", () => ({
  api_client: { post, get: vi.fn(), put: vi.fn(), delete: vi.fn() },
}));

import { record_password_strength_from_input } from "@/contexts/auth/vault_decryption";
import { read_password_strength } from "@/services/password_strength_record";

describe("password strength", () => {
  beforeEach(() => {
    localStorage.clear();
    post.mockClear();
  });

  it("stays on the device", async () => {
    record_password_strength_from_input("a long typed password 42!", "user-1");
    await Promise.resolve();

    expect(post).not.toHaveBeenCalled();
    expect(await read_password_strength("user-1")).not.toBeNull();
    expect(await read_password_strength("user-2")).toBeNull();
    expect(Object.values({ ...localStorage })).not.toContain(
      String(await read_password_strength("user-1")),
    );
  });
});
