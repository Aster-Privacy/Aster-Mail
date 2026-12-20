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
import { parse_contact_payload } from "./contact_payload";

describe("contact data", () => {
  it("retains legacy fields and strips envelope metadata", () => {
    expect(parse_contact_payload('{"work_email":"a@example.org","_version":2,"custom":42}'))
      .toEqual({ first_name: "", last_name: "", emails: [], work_email: "a@example.org", custom: 42 });
  });

  it("checks nested data before showing or migrating a contact", () => {
    for (const data of [
      null, [], {}, { first_name: 1 }, { emails: [{}] },
      { first_name: "A", groups: "x" }, { phone_entries: [{ type: "home", value: {} }] },
      { emails: [], revisions: [{ changed_at: "today", data: { address: 0 } }] },
      { emails: [], is_favorite: 1 },
    ]) {
      expect(() => parse_contact_payload(JSON.stringify(data))).toThrow();
    }
  });
});
