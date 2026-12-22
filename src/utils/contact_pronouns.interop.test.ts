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
import type { DecryptedContact } from "@/types/contacts";

import { describe, expect, it } from "vitest";

import {
  contact_to_share_text,
  contact_to_vcard,
  contact_vcard_file,
  contacts_to_csv,
  contacts_to_vcard,
} from "./contact_export";
import { serialize_vcard } from "./export/vcard";

import {
  auto_map_csv_headers,
  parse_csv,
  parse_vcard,
} from "@/services/api/contact_sync";
import { parse_csv_records } from "@/utils/contact_utils";

const RTL = "\u05d4\u05d9\u05d0/\u05d4\u05dd";
const FAMILY = "\u{1f469}\u200d\u{1f469}\u200d\u{1f467}";

function contact(pronouns?: string, id = "c1"): DecryptedContact {
  return {
    id,
    first_name: "Sam",
    last_name: "Rivera",
    emails: [`${id}@example.com`],
    is_favorite: false,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...(pronouns === undefined ? {} : { pronouns }),
  };
}

function vcard(...lines: string[]): string {
  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Sam Rivera",
    "N:Rivera;Sam;;;",
    ...lines,
    "END:VCARD",
    "",
  ].join("\r\n");
}

function unfolded(text: string): string[] {
  return text.replace(/\r\n[ \t]/g, "").split("\r\n");
}

function import_csv_text(csv: string) {
  return parse_csv(csv, auto_map_csv_headers(parse_csv_records(csv)[0]));
}

describe("contact pronouns in vcard files", () => {
  it.each(["PRONOUNS", "X-PRONOUNS", "X-ASTER-PRONOUNS"])(
    "reads the %s property",
    (name) => {
      expect(parse_vcard(vcard(`${name}:they/them`))[0].pronouns).toBe(
        "they/them",
      );
    },
  );

  it("reads a standard property with parameters", () => {
    expect(
      parse_vcard(vcard("PRONOUNS;LANGUAGE=en;PREF=1:xe/xir"))[0].pronouns,
    ).toBe("xe/xir");
  });

  it("keeps the first value that is not blank", () => {
    const parsed = parse_vcard(
      vcard("PRONOUNS: ", "X-PRONOUNS:she/her", "X-ASTER-PRONOUNS:they/them"),
    );

    expect(parsed[0].pronouns).toBe("she/her");
  });

  it("leaves the field out when a card has no value", () => {
    expect(parse_vcard(vcard())[0].pronouns).toBeUndefined();
    expect(parse_vcard(vcard("X-PRONOUNS: "))[0].pronouns).toBeUndefined();
    expect(contact_to_vcard(contact())).not.toContain("PRONOUNS");
    expect(contact_to_vcard(contact("  \n "))).not.toContain("PRONOUNS");
  });

  it("flattens line breaks and limits the length on import", () => {
    expect(parse_vcard(vcard("X-PRONOUNS:she\\nher"))[0].pronouns).toBe(
      "she her",
    );
    expect(
      Array.from(
        parse_vcard(vcard(`X-PRONOUNS:${"\u{1f308}".repeat(500)}`))[0]
          .pronouns ?? "",
      ),
    ).toHaveLength(200);
  });

  it.each([
    "they/them",
    "she, her; hers",
    "back\\slash",
    RTL,
    `${FAMILY} they`,
    "\u{1f308}".repeat(200),
  ])("round trips %s", (value) => {
    const text = contact_to_vcard(contact(value));

    expect(parse_vcard(text)[0].pronouns).toBe(value);
  });

  it("cannot add lines or control characters to an exported card", () => {
    const hostile =
      "they\r\nEMAIL:other@example.net\u2028\u0000\u0007END:VCARD";

    for (const text of [
      contact_to_vcard(contact(hostile)),
      serialize_vcard({ first_name: "Sam", pronouns: hostile }),
    ]) {
      const lines = unfolded(text);

      expect(lines.filter((line) => line.includes("they"))).toHaveLength(1);
      expect(lines.some((line) => line.startsWith("EMAIL:other"))).toBe(false);
      expect(lines.filter((line) => line === "END:VCARD")).toHaveLength(1);
      expect(text).not.toMatch(/[\u0000\u0007\u2028]/);
    }
  });

  it("writes the standard property in the account export", () => {
    const text = serialize_vcard({
      first_name: "Sam",
      pronouns: "she, her",
    });

    expect(unfolded(text)).toContain("PRONOUNS:she\\, her");
    expect(parse_vcard(text)[0].pronouns).toBe("she, her");
    expect(serialize_vcard({ first_name: "Sam" })).not.toContain("PRONOUNS");
  });
});

describe("contact pronouns in csv files", () => {
  it("adds the column only when a contact has a value", () => {
    expect(contacts_to_csv([contact()])).not.toContain("Pronouns");
    expect(contacts_to_csv([contact(" ")])).not.toContain("Pronouns");
    expect(
      parse_csv_records(contacts_to_csv([contact("they/them")]))[0],
    ).toContain("Pronouns");
  });

  it("round trips through the automatic mapping", () => {
    const parsed = import_csv_text(
      contacts_to_csv([
        contact(`${RTL}, "${FAMILY}"`, "c1"),
        contact(undefined, "c2"),
      ]),
    );

    expect(parsed.map((entry) => entry.pronouns)).toEqual([
      `${RTL}, "${FAMILY}"`,
      undefined,
    ]);
  });

  it("maps a pronouns header and cleans the value", () => {
    const parsed = import_csv_text(
      'First Name,Email,Pronouns\r\nSam,sam@example.com,"she\nher"\r\n',
    );

    expect(parsed[0].pronouns).toBe("she her");
    expect(parsed[0].notes ?? "").not.toContain("she");
  });
});

describe("contact pronouns when sharing and exporting", () => {
  it("keeps the value in a full export and in a contact card file", async () => {
    const saved = contact("they/them");

    expect(contacts_to_vcard([saved])).toContain("X-PRONOUNS:they/them");
    expect(contacts_to_csv([saved])).toContain("they/them");
    expect(await contact_vcard_file(saved)?.text()).toContain(
      "X-PRONOUNS:they/them",
    );
  });

  it("leaves the value out of shared text", () => {
    expect(contact_to_share_text(contact("they/them"))).toBe("Sam Rivera");
  });
});
