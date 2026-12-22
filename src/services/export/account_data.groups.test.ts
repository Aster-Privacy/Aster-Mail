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
import { beforeEach, describe, it, expect, vi } from "vitest";

const { get_mock, allowed_mock } = vi.hoisted(() => ({
  get_mock: vi.fn(),
  allowed_mock: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: get_mock,
    post: vi.fn(),
    patch: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("@/services/api/aliases", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/api/aliases")>();

  return {
    ...actual,
    decrypt_aliases: vi.fn(async (aliases: { id: string }[]) =>
      aliases.map((a) => ({ id: a.id, local_part: a.id })),
    ),
  };
});

vi.mock("@/services/api/allowed_senders", () => ({
  list_allowed_senders: allowed_mock,
}));

vi.mock("@/services/api/contacts", () => ({
  list_contacts: vi.fn(async () => ({ data: { items: [{ id: "ann" }] } })),
  decrypt_contacts: vi.fn(async () => [
    {
      id: "ann",
      first_name: "Ann",
      last_name: "Doe",
      emails: [],
      pronouns: "she/her",
    },
  ]),
  list_contact_groups: vi.fn(async () => ({
    data: { groups: [{ id: "g1", name: "Friends, old" }] },
  })),
  list_group_memberships: vi.fn(async () => ({
    data: { memberships: [{ contact_id: "ann", group_id: "g1" }] },
  })),
}));
vi.mock("@/services/api/ghost_aliases", () => ({
  list_ghost_aliases: vi.fn(async () => ({ data: { aliases: [] } })),
  decrypt_ghost_aliases: vi.fn(async () => []),
}));
vi.mock("@/services/api/mail_rules", () => ({
  list_rules: vi.fn(async () => ({ data: { rules: [] } })),
}));
vi.mock("@/services/api/signatures", () => ({
  list_signatures: vi.fn(async () => ({ data: { signatures: [] } })),
}));
vi.mock("@/services/api/templates", () => ({
  list_templates: vi.fn(async () => ({ data: { templates: [] } })),
}));
vi.mock("@/services/api/vacation_reply", () => ({
  get_vacation_reply: vi.fn(async () => ({ data: null })),
}));
vi.mock("@/services/api/blocked_senders", () => ({
  list_blocked_senders: vi.fn(async () => ({ data: [] })),
}));
vi.mock("@/services/api/auto_forward", () => ({
  list_forwarding_rules: vi.fn(async () => ({ data: [] })),
}));
vi.mock("@/services/api/external_accounts", () => ({
  list_external_accounts: vi.fn(async () => ({ data: [] })),
}));
vi.mock("@/hooks/use_folders", () => ({
  get_cached_folders: () => [],
}));
vi.mock("@/services/locked_folders", () => ({
  is_folder_token_locked: () => false,
}));

import { build_account_data_files } from "./account_data";

import { list_contacts } from "@/services/api/contacts";
import { list_rules } from "@/services/api/mail_rules";
import { get_vacation_reply } from "@/services/api/vacation_reply";

function text_of(
  files: Awaited<ReturnType<typeof build_account_data_files>>,
  name: string,
): string | null {
  const file = files.find((entry) => entry.name === name);

  return file ? new TextDecoder().decode(file.bytes) : null;
}

describe("build_account_data_files failed files", () => {
  beforeEach(() => {
    get_mock.mockReset();
    get_mock.mockResolvedValue({
      data: { aliases: [], total: 0, has_more: false },
    });
    allowed_mock.mockReset();
    allowed_mock.mockResolvedValue({ data: [] });
  });

  it("names a file that could not be loaded and leaves it out of the README", async () => {
    vi.mocked(list_rules).mockResolvedValueOnce({ error: "offline" });

    const files = await build_account_data_files({
      contacts: true,
      settings: true,
    });
    const readme = text_of(files, "README.txt");

    expect(JSON.parse(text_of(files, "failed_files.json") ?? "[]")).toEqual([
      "mail_rules.json",
    ]);
    expect(readme).toContain("contacts.vcf");
    expect(readme).not.toContain("mail_rules.json");
  });

  it("adds no list of failed files when everything loads", async () => {
    vi.mocked(get_vacation_reply).mockResolvedValueOnce({
      error: "not found",
      code: "NOT_FOUND",
    });

    const files = await build_account_data_files({
      contacts: true,
      settings: true,
    });

    expect(text_of(files, "failed_files.json")).toBeNull();
  });

  it("keeps the loaded contacts when a later page fails", async () => {
    vi.mocked(list_contacts)
      .mockResolvedValueOnce({
        data: { items: [{ id: "ann" }], has_more: true, next_cursor: "next" },
      } as never)
      .mockResolvedValueOnce({ error: "offline" });

    const files = await build_account_data_files({
      contacts: true,
      settings: false,
    });

    expect(text_of(files, "contacts.vcf")).toContain("Ann");
    expect(JSON.parse(text_of(files, "failed_files.json") ?? "[]")).toEqual([
      "contacts.vcf",
      "contacts.json",
    ]);
  });
});

describe("build_account_data_files contact groups", () => {
  it("writes group names as vcard categories", async () => {
    const files = await build_account_data_files({
      contacts: true,
      settings: false,
    });
    const vcf = files.find((f) => f.name === "contacts.vcf");

    expect(new TextDecoder().decode(vcf!.bytes)).toContain(
      "CATEGORIES:Friends\\, old\r\n",
    );
  });

  it("writes pronouns to the vcard file", async () => {
    const files = await build_account_data_files({
      contacts: true,
      settings: false,
    });
    const vcf = files.find((f) => f.name === "contacts.vcf");

    expect(new TextDecoder().decode(vcf!.bytes)).toContain(
      "PRONOUNS:she/her\r\n",
    );
  });
});
