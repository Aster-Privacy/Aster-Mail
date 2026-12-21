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
import { describe, expect, it } from "vitest";

import {
  contacts_changed_by_import,
  import_preview_details,
} from "@/components/contacts/contact_import_result";

describe("contacts changed by an import", () => {
  it("counts contacts a re-import updated so the list reloads", () => {
    expect(
      contacts_changed_by_import({
        imported: 0,
        updated: 12,
        skipped: 0,
        failed: 0,
      }),
    ).toBe(12);
  });

  it("adds new and updated contacts", () => {
    expect(
      contacts_changed_by_import({
        imported: 3,
        updated: 2,
        skipped: 4,
        failed: 1,
      }),
    ).toBe(5);
  });

  it("reports nothing when there is no result", () => {
    expect(contacts_changed_by_import(null)).toBe(0);
  });
});

describe("contact import preview", () => {
  it("shows the company and every labeled phone number without a personal name", () => {
    const details = import_preview_details({
      first_name: "",
      last_name: "",
      emails: [],
      company: "Baker Street",
      phone_entries: [
        { value: "5550100", type: "other", label: "Front desk" },
        { value: "5550101", type: "other", label: "Billing" },
      ],
    });

    expect(details).toEqual({
      title: "Baker Street",
      subtitle: "",
      details: "Front desk 5550100 · Billing 5550101",
    });
  });
});
