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
  contact_display_name,
  contact_token_input,
  has_contact_identity,
  has_invalid_contact_email,
  keeps_contact_identity,
  phone_only_key,
} from "./contact_identity";

const blank = { first_name: "", last_name: "", emails: [""], phone: "" };

describe("has_contact_identity", () => {
  it("accepts a name, an email, or a phone number on its own", () => {
    expect(has_contact_identity({ ...blank, first_name: "Ada" })).toBe(true);
    expect(has_contact_identity({ ...blank, emails: ["a@b.co"] })).toBe(true);
    expect(has_contact_identity({ ...blank, phone: "555 0100" })).toBe(true);
    expect(
      has_contact_identity({
        ...blank,
        phone_entries: [{ value: "555 0100", type: "mobile" }],
      }),
    ).toBe(true);
  });

  it("rejects a contact with none of them", () => {
    expect(has_contact_identity(blank)).toBe(false);
    expect(has_contact_identity({ ...blank, phone: "   " })).toBe(false);
  });
});

describe("has_invalid_contact_email", () => {
  it("ignores empty values and flags malformed ones", () => {
    expect(has_invalid_contact_email(["", "a@b.co"])).toBe(false);
    expect(has_invalid_contact_email(["nope"])).toBe(true);
  });

  it("leaves addresses the contact already had", () => {
    expect(has_invalid_contact_email(["old"], ["old"])).toBe(false);
  });
});

describe("contact_display_name", () => {
  it("falls back from name to email to phone", () => {
    const phone = { ...blank, emails: [], phone: "555 0100" };

    expect(contact_display_name(phone)).toBe("555 0100");
    expect(contact_display_name({ ...phone, emails: ["a@b.co"] })).toBe(
      "a@b.co",
    );
    expect(contact_display_name({ ...phone, last_name: "Byron" })).toBe(
      "Byron",
    );
  });
});

describe("contact_token_input", () => {
  const person = { first_name: "John", last_name: "Smith", emails: [] };

  it("tells same-named contacts without an email apart by phone", () => {
    expect(contact_token_input({ ...person, phone: "555 0100" })).not.toBe(
      contact_token_input({ ...person, phone: "555 0199" }),
    );
    expect(contact_token_input({ ...person, phone: "555 0100" })).toBe(
      "john smith \u00005550100",
    );
  });

  it("keeps the earlier input when there is an email or no phone", () => {
    expect(contact_token_input(person)).toBe("john smith ");
    expect(
      contact_token_input({
        ...person,
        emails: ["a@b.co"],
        phone: "555 0100",
      }),
    ).toBe("john smith a@b.co");
  });
});

describe("keeps_contact_identity", () => {
  const nothing = { first_name: "", last_name: "", emails: [], phone: "" };

  it("lets a contact that never had a name, email, or phone be saved", () => {
    expect(keeps_contact_identity(nothing, nothing)).toBe(true);
    expect(keeps_contact_identity(nothing)).toBe(false);
    expect(keeps_contact_identity(nothing, { ...nothing, phone: "1" })).toBe(
      false,
    );
  });

  it("does not count a middle name on its own", () => {
    expect(keeps_contact_identity({ ...nothing, middle_name: "Lee" })).toBe(
      false,
    );
  });
});

describe("phone_only_key", () => {
  const ada = { first_name: "Ada", last_name: "Byron", emails: [] };

  it("matches a stored contact whatever the number formatting is", () => {
    expect(phone_only_key({ ...ada, phone: "555-0100" })).toBe(
      phone_only_key({ ...ada, phone: "555 0100" }),
    );
  });

  it("stays empty when a name or number is missing or an email exists", () => {
    expect(phone_only_key(ada)).toBe("");
    expect(phone_only_key({ emails: [], phone: "555 0100" })).toBe("");
    expect(
      phone_only_key({ ...ada, emails: ["a@b.co"], phone: "555 0100" }),
    ).toBe("");
  });
});

describe("contact_token_input with only a work number", () => {
  it("uses the number for a contact with no name or email", () => {
    const contact = {
      first_name: "",
      last_name: "",
      emails: [],
      work_phone: "555 0100",
    };

    expect(contact_token_input(contact)).toBe(
      "\u0000contact-v1\u0000\u0000555 0100",
    );
  });
});
