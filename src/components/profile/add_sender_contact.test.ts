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

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  list_all: vi.fn(),
  decrypt: vi.fn(),
  update: vi.fn(),
}));

vi.mock("@/services/api/contacts", () => ({
  create_contact_encrypted: mocks.create,
  list_all_contacts: mocks.list_all,
  decrypt_contacts: mocks.decrypt,
  update_contact_encrypted: mocks.update,
}));

import { add_sender_contact } from "@/components/profile/add_sender_contact";

const form = {
  first_name: "Ada",
  last_name: "Lovelace",
  emails: ["ada@example.org"],
  is_favorite: false,
};

const trashed = {
  id: "contact_7",
  first_name: "Ada",
  last_name: "Lovelace",
  emails: ["Ada@Example.org"],
  is_favorite: false,
  notes: "met at the conference",
  deleted_at: "2026-12-01T10:00:00Z",
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-12-01T10:00:00Z",
};

describe("adding a sender to contacts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("brings the contact back from Trash when it is already there", async () => {
    mocks.create.mockResolvedValue({
      error: "Contact already exists",
      code: "CONFLICT",
      status: 409,
    });
    mocks.list_all.mockResolvedValue({ data: [{ id: "contact_7" }] });
    mocks.decrypt.mockResolvedValue([trashed]);
    mocks.update.mockResolvedValue({ data: { success: true } });

    await expect(add_sender_contact(form)).resolves.toEqual({
      data: { id: "contact_7" },
    });

    expect(mocks.decrypt).toHaveBeenCalledWith([{ id: "contact_7" }], true);
    expect(mocks.update).toHaveBeenCalledTimes(1);
    const [id, data] = mocks.update.mock.calls[0];

    expect(id).toBe("contact_7");
    expect(data.deleted_at).toBeUndefined();
    expect(data.notes).toBe("met at the conference");
  });

  it("creates the contact when nothing is in the way", async () => {
    mocks.create.mockResolvedValue({
      data: { id: "contact_9", success: true },
    });

    await expect(add_sender_contact(form)).resolves.toEqual({
      data: { id: "contact_9", success: true },
    });
    expect(mocks.list_all).not.toHaveBeenCalled();
  });

  it("reports the conflict when no trashed contact matches", async () => {
    const conflict = { error: "Contact already exists", code: "CONFLICT" };

    mocks.create.mockResolvedValue(conflict);
    mocks.list_all.mockResolvedValue({ data: [] });
    mocks.decrypt.mockResolvedValue([]);

    await expect(add_sender_contact(form)).resolves.toBe(conflict);
    expect(mocks.update).not.toHaveBeenCalled();
  });
});
