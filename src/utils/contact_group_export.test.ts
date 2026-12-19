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
import type { ContactFormData, DecryptedContact } from "@/types/contacts";

import { beforeEach, describe, expect, it, vi } from "vitest";

const server = vi.hoisted(() => ({
  groups: [] as { id: string; name: string }[],
  memberships: [] as { contact_id: string; group_id: string }[],
  contacts: [] as { id: string; contact_token: string }[],
  blobs: [] as Blob[],
}));

vi.mock("@/utils/download_blob", () => ({
  trigger_download: (blob: Blob) => server.blobs.push(blob),
}));

vi.mock("@/services/api/contacts", () => ({
  list_contact_groups: async () => ({ data: { groups: [...server.groups] } }),
  create_contact_group: async (data: { name: string }) => {
    const group = { id: `new-${server.groups.length}`, name: data.name };

    server.groups.push(group);

    return { data: group };
  },
  list_group_memberships: async () => ({
    data: { memberships: [...server.memberships] },
  }),
  add_contacts_to_group: async (group_id: string, contact_ids: string[]) => {
    for (const contact_id of contact_ids) {
      server.memberships.push({ contact_id, group_id });
    }

    return { data: {} };
  },
  list_contacts: async () => ({
    data: { items: server.contacts, has_more: false },
  }),
  generate_contact_token: async (contact: ContactFormData) =>
    contact.emails.join(" "),
}));

import { export_contacts_with_groups } from "./contact_group_export";
import {
  assign_imported_groups,
  resolve_group_ids,
} from "./contact_group_import";

import { parse_vcard } from "@/services/api/contact_sync";

const NAMES = [
  "Work",
  "Friends, old; and \\ new",
  "A very long group name that forces the categories line to be folded ".repeat(
    2,
  ) + "end",
];

function contact(id: string): DecryptedContact {
  return {
    id,
    first_name: id,
    last_name: "Doe",
    emails: [`${id}@example.com`],
    is_favorite: false,
    groups: [],
  } as unknown as DecryptedContact;
}

function members_by_name(): Record<string, string[]> {
  const result: Record<string, string[]> = {};

  for (const group of server.groups) {
    result[group.name] = server.memberships
      .filter((m) => m.group_id === group.id)
      .map((m) => m.contact_id)
      .sort();
  }

  return result;
}

const read_blob = (blob: Blob): Promise<string> =>
  new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result as string);
    reader.readAsText(blob);
  });

describe("vcf contact group round trip", () => {
  beforeEach(() => {
    server.groups = NAMES.map((name, i) => ({ id: `g${i}`, name }));
    server.contacts = ["ann", "bob"].map((id) => ({
      id,
      contact_token: `${id}@example.com`,
    }));
    server.memberships = [
      { contact_id: "ann", group_id: "g0" },
      { contact_id: "ann", group_id: "g1" },
      { contact_id: "bob", group_id: "g0" },
      { contact_id: "bob", group_id: "g2" },
    ];
    server.blobs = [];
  });

  async function round_trip() {
    await export_contacts_with_groups(
      [contact("ann"), contact("bob")],
      "vcard",
    );

    const parsed = parse_vcard(await read_blob(server.blobs[0]));
    const ids = await resolve_group_ids(parsed.flatMap((c) => c.groups ?? []));

    await assign_imported_groups(
      parsed.map((c) => ({
        ...c,
        groups: (c.groups ?? []).map(
          (name) => ids.get(name.trim().toLowerCase()) as string,
        ),
      })),
    );
  }

  it("recreates missing groups with the same members", async () => {
    const before = members_by_name();

    server.blobs = [];
    await export_contacts_with_groups(
      [contact("ann"), contact("bob")],
      "vcard",
    );
    const file = server.blobs[0];

    server.groups = [];
    server.memberships = [];
    const parsed = parse_vcard(await read_blob(file));
    const ids = await resolve_group_ids(parsed.flatMap((c) => c.groups ?? []));

    await assign_imported_groups(
      parsed.map((c) => ({
        ...c,
        groups: (c.groups ?? []).map(
          (name) => ids.get(name.trim().toLowerCase()) as string,
        ),
      })),
    );

    expect(members_by_name()).toEqual(before);
  });

  it("reuses existing groups by name instead of duplicating them", async () => {
    await round_trip();

    expect(server.groups.map((g) => g.name)).toEqual(NAMES);
  });
});
