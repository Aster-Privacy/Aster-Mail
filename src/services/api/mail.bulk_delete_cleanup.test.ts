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

const del = vi.fn();
const forget = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    delete: (...args: unknown[]) => del(...args),
    post: vi.fn(),
    put: vi.fn(),
    get: vi.fn(),
  },
}));
vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  forget_deleted_plaintext: (...args: unknown[]) => forget(...args),
}));

const { bulk_permanent_delete } = await import("./mail");

const answer = (deleted_count: number) =>
  del.mockResolvedValue({ data: { success: true, deleted_count } });

describe("local copies after a permanent delete", () => {
  beforeEach(() => {
    del.mockReset();
    forget.mockReset();
    forget.mockResolvedValue(undefined);
  });

  it("clears them when every requested message was deleted", async () => {
    answer(2);

    await bulk_permanent_delete(["mail-1", "mail-2", "mail-1"]);

    expect(forget).toHaveBeenCalledWith(["mail-1", "mail-2", "mail-1"]);
  });

  it("keeps them when the server left some messages in place", async () => {
    answer(1);

    await bulk_permanent_delete(["mail-1", "mail-2"]);

    expect(forget).not.toHaveBeenCalled();
  });
});
