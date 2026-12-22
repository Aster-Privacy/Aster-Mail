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

const h = vi.hoisted(() => ({ saved: false }));

vi.mock("./crypto/shared_mailbox", () => ({
  fetch_member_public_key: vi.fn(async () => "bob-key"),
}));
vi.mock("./key_trust_consent", () => ({ confirm_unconfirmed_keys: vi.fn() }));
vi.mock("./send_queue_recipients", () => ({
  owner_key_pinned_before_send: vi.fn(async () => h.saved),
}));
vi.mock("./unconfirmed_recipient_keys", () => ({
  find_unconfirmed_contacts: vi.fn(),
  find_unsaved_contacts: vi.fn(),
  is_first_contact: vi.fn(async () => true),
}));

const { fetch_member_public_key } = await import("./crypto/shared_mailbox");
const { fetch_saved_member_key, MemberKeyUnconfirmedError } = await import(
  "./shared_mailbox_member_keys"
);

describe("fetch_saved_member_key", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the key of a member whose key is saved", async () => {
    h.saved = true;

    await expect(
      fetch_saved_member_key("bob", "bob@astermail.org"),
    ).resolves.toBe("bob-key");
  });

  it("refuses a first contact whose key was never confirmed", async () => {
    h.saved = false;

    await expect(
      fetch_saved_member_key("bob", "bob@astermail.org"),
    ).rejects.toThrow(MemberKeyUnconfirmedError);
    expect(fetch_member_public_key).not.toHaveBeenCalled();
  });
});
