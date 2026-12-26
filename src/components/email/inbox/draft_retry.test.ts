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

const { get_draft_mock, vault_mock } = vi.hoisted(() => ({
  get_draft_mock: vi.fn(),
  vault_mock: vi.fn(),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  get_draft: get_draft_mock,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: vault_mock,
}));

import { retry_open_draft } from "./draft_retry";

const content = {
  to_recipients: ["a@b.com"],
  cc_recipients: [],
  bcc_recipients: [],
  subject: "Hi",
  message: "body",
};

describe("retry_open_draft", () => {
  beforeEach(() => {
    get_draft_mock.mockReset();
    vault_mock.mockReset();
    vault_mock.mockReturnValue({ identity_key: "k" });
  });

  it("opens a draft that decrypts on a second attempt", async () => {
    get_draft_mock.mockResolvedValue({
      data: {
        id: "d1",
        version: 3,
        draft_type: "new",
        updated_at: "2026-11-10T10:00:00.000Z",
        content,
      },
    });

    const data = await retry_open_draft("d1");

    expect(data?.id).toBe("d1");
    expect(data?.version).toBe(3);
    expect(data?.subject).toBe("Hi");
  });

  it("opens the draft with its message expiry and password", async () => {
    get_draft_mock.mockResolvedValue({
      data: {
        id: "d1",
        version: 3,
        draft_type: "new",
        updated_at: "2026-11-10T10:00:00.000Z",
        expires_at: "2026-12-10T10:00:00.000Z",
        content: {
          ...content,
          message_expires_at: "2027-03-01T10:00:00.000Z",
          message_password: "swordfish-4821",
        },
      },
    });

    expect(await retry_open_draft("d1")).toMatchObject({
      expires_at: "2027-03-01T10:00:00.000Z",
      expiry_password: "swordfish-4821",
    });
  });

  it("returns null when the draft is still unreadable", async () => {
    get_draft_mock.mockResolvedValue({
      data: { id: "d1", is_undecryptable: true, content },
    });

    expect(await retry_open_draft("d1")).toBeNull();
  });

  it("returns null when the request throws or the vault is gone", async () => {
    get_draft_mock.mockRejectedValue(new Error("offline"));
    expect(await retry_open_draft("d1")).toBeNull();

    vault_mock.mockReturnValue(null);
    expect(await retry_open_draft("d1")).toBeNull();
  });
});
