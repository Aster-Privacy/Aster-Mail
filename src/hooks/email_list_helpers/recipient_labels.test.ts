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
import { afterEach, describe, expect, it } from "vitest";

import {
  recipient_list_fields,
  saved_recipient_names,
  typed_recipient_list_fields,
} from "./recipient_labels";

import {
  clear_sender_trust_context,
  set_trust_contacts,
} from "@/lib/sender_trust_store";

afterEach(() => {
  clear_sender_trust_context();
});

describe("saved_recipient_names", () => {
  it("shows the saved contact name for a known address", () => {
    set_trust_contacts([
      { name: "Aster Support", emails: ["hello@astermail.org"] },
    ]);

    expect(
      saved_recipient_names(
        ["Hello@astermail.org", "info@example.com"],
        ["Hello@astermail.org", "info@example.com"],
      ),
    ).toEqual(["Aster Support", "info@example.com"]);
  });

  it("matches on the exact address only", () => {
    set_trust_contacts([
      { name: "Aster Support", emails: ["hello@astermail.org"] },
    ]);

    expect(
      saved_recipient_names(["hello@other.example"], ["hello@other.example"]),
    ).toEqual(["hello@other.example"]);
  });

  it("does not shift names when one recipient has no address", () => {
    set_trust_contacts([{ name: "Bea Vale", emails: ["bea@example.com"] }]);

    expect(
      saved_recipient_names(
        ["Undisclosed", "bea@example.com"],
        ["bea@example.com"],
      ),
    ).toEqual(["Undisclosed", "Bea Vale"]);
  });

  it("keeps a missing list missing", () => {
    expect(saved_recipient_names(undefined, undefined)).toBeUndefined();
  });
});

describe("recipient_list_fields", () => {
  it("reads plain addresses and named addresses", () => {
    expect(
      recipient_list_fields(["a@example.com", "Bea Vale <bea@example.com>"]),
    ).toEqual({
      recipient_addresses: ["a@example.com", "bea@example.com"],
      recipient_names: ["a@example.com", "Bea Vale"],
    });
  });

  it("keeps an unfinished recipient visible", () => {
    expect(typed_recipient_list_fields(["a@example.com", " bob ", ""])).toEqual(
      {
        recipient_addresses: ["a@example.com", "bob"],
        recipient_names: ["a@example.com", "bob"],
      },
    );
  });

  it("returns empty lists for no recipients", () => {
    expect(recipient_list_fields([])).toEqual({
      recipient_addresses: [],
      recipient_names: [],
    });
  });
});
