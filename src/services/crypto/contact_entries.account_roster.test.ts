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
  account_id: null as string | null,
  unreadable: false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.account_id,
  get_current_account: async () => null,
  accounts_storage_unreadable: () => h.unreadable,
}));

vi.mock("./memory_key_store", async (original) => ({
  ...(await original<typeof import("./memory_key_store")>()),
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
}));

import { open_contact_as } from "./contact_entries";
import { StorageNamesUnavailableError } from "./storage_key_names";

const CONTACT = "dana@customer.example";

beforeEach(() => {
  h.account_id = null;
  h.unreadable = false;
});

describe("contact entries and the account list", () => {
  it("does not open a contact while the account list is unreadable", async () => {
    h.unreadable = true;

    await expect(open_contact_as(CONTACT, "external")).rejects.toBeInstanceOf(
      StorageNamesUnavailableError,
    );
  });

  it("opens a contact when no account is signed in", async () => {
    const slot = await open_contact_as(CONTACT, "external");

    expect(slot.uid).toBeNull();
  });

  it("opens a contact for the current account", async () => {
    h.account_id = "acct-1";

    const slot = await open_contact_as(CONTACT, "external");

    expect(slot.uid).toBe("acct-1");
  });
});
