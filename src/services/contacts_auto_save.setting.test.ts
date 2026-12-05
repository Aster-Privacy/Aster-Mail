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
  search: vi.fn(),
  create: vi.fn(),
}));

vi.mock("@/services/api/contacts", () => ({
  search_contacts: mocks.search,
  create_contact_encrypted: mocks.create,
}));

import { auto_save_recipients_to_contacts } from "./contacts_auto_save";
import { should_auto_save_contacts } from "./contacts_auto_save_gate";

beforeEach(() => {
  mocks.search.mockReset();
  mocks.search.mockResolvedValue({ data: { items: [] } });
  mocks.create.mockReset();
  mocks.create.mockResolvedValue({ data: { id: "c1" } });
});

describe("should_auto_save_contacts", () => {
  it("stays off when the setting is off", () => {
    expect(
      should_auto_save_contacts({
        preferences: { auto_save_recent_recipients: false },
        has_loaded_from_server: true,
      }),
    ).toBe(false);
  });

  it("stays off until the saved setting has loaded", () => {
    expect(
      should_auto_save_contacts({
        preferences: { auto_save_recent_recipients: true },
        has_loaded_from_server: false,
      }),
    ).toBe(false);
    expect(
      should_auto_save_contacts({
        preferences: { auto_save_recent_recipients: true },
      }),
    ).toBe(false);
  });

  it("stays off when the setting is missing", () => {
    expect(
      should_auto_save_contacts({
        preferences: {},
        has_loaded_from_server: true,
      }),
    ).toBe(false);
    expect(
      should_auto_save_contacts({
        preferences: null,
        has_loaded_from_server: true,
      }),
    ).toBe(false);
  });

  it("turns on only for a loaded setting that is on", () => {
    expect(
      should_auto_save_contacts({
        preferences: { auto_save_recent_recipients: true },
        has_loaded_from_server: true,
      }),
    ).toBe(true);
  });
});

describe("auto_save_recipients_to_contacts", () => {
  it("never looks up or creates a contact when disabled", async () => {
    await auto_save_recipients_to_contacts(["spam@example.com"], {
      enabled: false,
    });

    expect(mocks.search).not.toHaveBeenCalled();
    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("ignores a non-boolean enabled value", async () => {
    await auto_save_recipients_to_contacts(["spam@example.com"], {
      enabled: "true" as unknown as boolean,
    });

    expect(mocks.create).not.toHaveBeenCalled();
  });

  it("creates a contact for a new recipient when enabled", async () => {
    await auto_save_recipients_to_contacts(["friend@example.com"], {
      enabled: true,
      own_addresses: ["me@astermail.org"],
    });

    expect(mocks.create).toHaveBeenCalledTimes(1);
    expect(mocks.create.mock.calls[0][0]).toMatchObject({
      emails: ["friend@example.com"],
    });
  });

  it("skips own and known addresses when enabled", async () => {
    await auto_save_recipients_to_contacts(
      ["me@astermail.org", "known@example.com"],
      {
        enabled: true,
        known_emails: new Set(["known@example.com"]),
        own_addresses: ["me@astermail.org"],
      },
    );

    expect(mocks.create).not.toHaveBeenCalled();
  });
});
