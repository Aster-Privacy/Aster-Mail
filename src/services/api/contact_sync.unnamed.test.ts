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
import { describe, expect, it, vi } from "vitest";

import { auto_map_csv_headers, parse_csv, parse_vcard } from "./contact_sync";
import { generate_contact_token } from "./contacts";

vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  load_storage_write_key_bytes: async () =>
    crypto.getRandomValues(new Uint8Array(32)),
}));

describe("contact import without a personal name or email", () => {
  it("keeps companies and custom phone labels per row and reports unmapped records", () => {
    const headers = [
      "Name",
      "Organization Name",
      "Phone 1 - Label",
      "Phone 1 - Value",
      "Unmapped",
    ];
    const skipped: number[] = [];
    const csv = [
      headers.join(","),
      ",Example Co,,,",
      "North,North,* After hours emergency,5550100,",
      ",,Billing,5550101,",
      ",,,,unsupported",
      ",,Label only,,",
    ].join("\n");
    const contacts = parse_csv(csv, auto_map_csv_headers(headers), (number) =>
      skipped.push(number),
    );

    expect(skipped).toEqual([5, 6]);
    expect(contacts).toHaveLength(3);
    expect(contacts[0]).toMatchObject({
      company: "Example Co",
      first_name: "",
    });
    expect(contacts[1]).toMatchObject({
      company: "North",
      first_name: "",
      last_name: "",
      phone_entries: [{ value: "5550100", label: "After hours emergency" }],
    });
    expect(contacts[2].phone_entries).toEqual([
      { value: "5550101", type: "other", label: "Billing" },
    ]);
  });

  it("keeps organizations and phone labels in vCards and counts empty cards", () => {
    const skipped: number[] = [];
    const cards = [
      "BEGIN:VCARD\nFN:West Group\nN:;;;;\nORG:West Group\nEND:VCARD",
      "BEGIN:VCARD\nN:;;;;\nCATEGORIES:Group\nEND:VCARD",
      "BEGIN:VCARD\nitem1.TEL:5550102\nitem1.X-ABLabel:Direct line\nEND:VCARD",
      "BEGIN:VCARD\nORG:South\nEND:VCARD",
    ].join("\n");
    const contacts = parse_vcard(cards, (number) => skipped.push(number));

    expect(skipped).toEqual([2]);
    expect(contacts).toHaveLength(3);
    expect(contacts[0]).toMatchObject({
      company: "West Group",
      first_name: "",
      last_name: "",
    });
    expect(contacts[1].phone_entries?.[0]).toMatchObject({
      value: "5550102",
      label: "Direct line",
    });
    expect(contacts[2].company).toBe("South");
  });

  it("distinguishes nameless records while keeping repeat imports stable", async () => {
    const base = { first_name: "", last_name: "", emails: [] };
    const contacts = [
      { ...base, company: "South" },
      { ...base, company: "East" },
      { ...base, company: "East", phone: "5550102" },
      { ...base, phone: "5550102" },
      { ...base, phone: "5550103" },
      { ...base, notes: "Office" },
      { ...base, notes: "Warehouse" },
    ];
    const tokens = await Promise.all(contacts.map(generate_contact_token));

    expect(new Set(tokens).size).toBe(contacts.length);
    expect(await Promise.all(contacts.map(generate_contact_token))).toEqual(
      tokens,
    );
  });
});
