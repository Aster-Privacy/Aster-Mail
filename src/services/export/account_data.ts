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

import { serialize_vcards, type VCardContact } from "@/utils/export";
import { list_contacts, decrypt_contacts } from "@/services/api/contacts";
import { load_contact_group_names } from "@/utils/contact_group_export";
import { list_all_aliases, decrypt_aliases } from "@/services/api/aliases";
import {
  list_ghost_aliases,
  decrypt_ghost_aliases,
} from "@/services/api/ghost_aliases";
import { list_rules } from "@/services/api/mail_rules";
import { list_signatures } from "@/services/api/signatures";
import { list_templates } from "@/services/api/templates";
import { get_vacation_reply } from "@/services/api/vacation_reply";
import { list_blocked_senders } from "@/services/api/blocked_senders";
import {
  list_allowed_senders,
  type DecryptedAllowedSender,
} from "@/services/api/allowed_senders";
import { list_forwarding_rules } from "@/services/api/auto_forward";
import { list_external_accounts } from "@/services/api/external_accounts";
import { get_cached_folders } from "@/hooks/use_folders";
import { is_folder_token_locked } from "@/services/locked_folders";

export interface AccountDataSelection {
  contacts: boolean;
  settings: boolean;
}

export interface AccountDataFile {
  name: string;
  bytes: Uint8Array;
}

function to_json_bytes(obj: unknown): Uint8Array {
  return new TextEncoder().encode(JSON.stringify(obj, null, 2));
}

function contact_to_vcard(
  c: DecryptedContact,
  group_names: Record<string, string>,
): VCardContact {
  const addr = c.address;
  const address_text = addr
    ? [addr.street, addr.city, addr.state, addr.postal_code, addr.country]
        .filter(Boolean)
        .join(", ")
    : undefined;
  const social_links =
    c.social_links &&
    Object.entries(c.social_links).map(([k, v]) => ({
      service: k,
      url: v,
    }));

  const address_entries = c.address_entries?.length
    ? c.address_entries.map((entry) => ({
        street: entry.street,
        city: entry.city,
        state: entry.state,
        postal_code: entry.postal_code,
        country: entry.country,
        type: entry.type,
      }))
    : addr
      ? [
          {
            street: addr.street,
            city: addr.city,
            state: addr.state,
            postal_code: addr.postal_code,
            country: addr.country,
          },
        ]
      : undefined;

  return {
    first_name: c.first_name,
    middle_name: c.middle_name,
    last_name: c.last_name,
    nickname: c.nickname,
    pronouns: c.pronouns,
    display_name: `${c.first_name ?? ""} ${c.last_name ?? ""}`.trim(),
    emails: c.emails,
    email_entries: c.email_entries?.map((entry) => ({
      value: entry.value,
      type: entry.type,
    })),
    phone: c.phone,
    phone_entries: c.phone_entries?.map((entry) => ({
      value: entry.value,
      type: entry.type,
    })),
    company: c.company,
    department: c.department,
    job_title: c.job_title,
    role: c.role,
    address: address_text,
    address_entries,
    birthday: c.birthday,
    notes: c.notes,
    social_links,
    avatar_url: c.avatar_url,
    categories: (c.groups ?? []).map((id) => group_names[id]).filter(Boolean),
    created_at: c.created_at,
    updated_at: c.updated_at,
  };
}

async function safe<T>(
  label: string,
  fn: () => Promise<T>,
  on_failure?: () => void,
): Promise<T | null> {
  try {
    return await fn();
  } catch (err) {
    if (import.meta.env.DEV) {
      console.warn(`[export] ${label} failed`, err);
    }
    on_failure?.();

    return null;
  }
}

async function fetch_all_contacts(all: DecryptedContact[]): Promise<void> {
  let cursor: string | undefined = undefined;

  for (let i = 0; i < 200; i++) {
    const res = await list_contacts({ limit: 200, cursor });

    if (res.error) throw new Error(res.error);
    const page = res.data;

    if (!page?.items?.length) break;
    const decrypted = await decrypt_contacts(page.items);

    all.push(...decrypted);
    if (!page.has_more || !page.next_cursor) break;
    cursor = page.next_cursor;
  }
}

const ALLOWED_SENDERS_PAGE_SIZE = 500;
const ALLOWED_SENDERS_MAX_PAGES = 100;

async function fetch_all_allowed_senders(): Promise<DecryptedAllowedSender[]> {
  const all: DecryptedAllowedSender[] = [];
  let offset = 0;

  for (let i = 0; i < ALLOWED_SENDERS_MAX_PAGES; i++) {
    const res = await list_allowed_senders(ALLOWED_SENDERS_PAGE_SIZE, offset);

    if (res.error) throw new Error(res.error);
    const page = res.data ?? [];

    if (page.length === 0) break;
    all.push(...page);
    offset += page.length;
  }

  return all;
}

const README_FILE_LINES: readonly (readonly [string, readonly string[]])[] = [
  [
    "contacts.vcf",
    [
      "  - contacts.vcf           Standard vCard 4.0, importable into",
      "                           any mail/contacts app (Apple, Google,",
      "                           Thunderbird, Outlook, etc.)",
    ],
  ],
  [
    "contacts.json",
    [
      "  - contacts.json          Full contact data including extended",
      "                           fields not covered by vCard",
    ],
  ],
  ["aliases.json", ["  - aliases.json           Email aliases"]],
  [
    "ghost_aliases.json",
    ["  - ghost_aliases.json     Temporary ghost aliases"],
  ],
  ["mail_rules.json", ["  - mail_rules.json        Inbox automation rules"]],
  ["auto_forward_rules.json", ["  - auto_forward_rules.json Forwarding rules"]],
  ["signatures.json", ["  - signatures.json        Email signatures"]],
  ["templates.json", ["  - templates.json         Saved templates"]],
  ["vacation_reply.json", ["  - vacation_reply.json    Out-of-office reply"]],
  ["blocked_senders.json", ["  - blocked_senders.json   Blocklist"]],
  ["allowed_senders.json", ["  - allowed_senders.json   Allowlist"]],
  [
    "external_accounts.json",
    [
      "  - external_accounts.json Connected external accounts",
      "                           (credentials are not included)",
    ],
  ],
  ["folders.json", ["  - folders.json           Folder/label structure"]],
];

export async function build_account_data_files(
  selection: AccountDataSelection,
): Promise<AccountDataFile[]> {
  const files: AccountDataFile[] = [];
  const failed_files: string[] = [];
  const note_failed =
    (...names: string[]) =>
    () => {
      failed_files.push(...names);
    };
  const push_failed_files = () => {
    if (failed_files.length === 0) return;

    files.push({
      name: "failed_files.json",
      bytes: to_json_bytes(failed_files),
    });
  };

  if (selection.contacts) {
    const contacts: DecryptedContact[] = [];

    await safe(
      "contacts",
      () => fetch_all_contacts(contacts),
      note_failed("contacts.vcf", "contacts.json"),
    );

    if (contacts.length > 0) {
      const grouped = await safe("contact_groups", () =>
        load_contact_group_names(contacts),
      );
      const vcards = serialize_vcards(
        (grouped?.contacts ?? contacts).map((contact) =>
          contact_to_vcard(contact, grouped?.group_names ?? {}),
        ),
      );

      files.push({ name: "contacts.vcf", bytes: vcards });
      files.push({
        name: "contacts.json",
        bytes: to_json_bytes(contacts),
      });
    }
  }

  if (!selection.settings) {
    push_failed_files();

    return files;
  }

  const aliases = await safe(
    "aliases",
    async () => {
      const res = await list_all_aliases();

      if (res.error) throw new Error(res.error);

      return decrypt_aliases(res.aliases);
    },
    note_failed("aliases.json"),
  );

  if (aliases?.length) {
    files.push({ name: "aliases.json", bytes: to_json_bytes(aliases) });
  }

  const ghost = await safe(
    "ghost_aliases",
    async () => {
      const res = await list_ghost_aliases();

      if (res.error) throw new Error(res.error);

      return decrypt_ghost_aliases(res.data?.aliases ?? []);
    },
    note_failed("ghost_aliases.json"),
  );

  if (ghost?.length) {
    files.push({ name: "ghost_aliases.json", bytes: to_json_bytes(ghost) });
  }

  const rules = await safe(
    "mail_rules",
    async () => {
      const res = await list_rules();

      if (res.error) throw new Error(res.error);

      return res.data?.rules ?? [];
    },
    note_failed("mail_rules.json"),
  );

  if (rules?.length) {
    files.push({ name: "mail_rules.json", bytes: to_json_bytes(rules) });
  }

  const forwarding = await safe(
    "auto_forward",
    async () => {
      const res = await list_forwarding_rules();

      if (res.error) throw new Error(res.error);

      return res.data ?? [];
    },
    note_failed("auto_forward_rules.json"),
  );

  if (forwarding?.length) {
    files.push({
      name: "auto_forward_rules.json",
      bytes: to_json_bytes(forwarding),
    });
  }

  const signatures = await safe(
    "signatures",
    async () => {
      const res = await list_signatures();

      if (res.error) throw new Error(res.error);

      return res.data?.signatures ?? [];
    },
    note_failed("signatures.json"),
  );

  if (signatures?.length) {
    files.push({
      name: "signatures.json",
      bytes: to_json_bytes(signatures),
    });
  }

  const templates = await safe(
    "templates",
    async () => {
      const res = await list_templates();

      if (res.error) throw new Error(res.error);

      return res.data?.templates ?? [];
    },
    note_failed("templates.json"),
  );

  if (templates?.length) {
    files.push({
      name: "templates.json",
      bytes: to_json_bytes(templates),
    });
  }

  const vacation = await safe(
    "vacation_reply",
    async () => {
      const res = await get_vacation_reply();

      if (res.error && res.code !== "NOT_FOUND") throw new Error(res.error);

      return res.data ?? null;
    },
    note_failed("vacation_reply.json"),
  );

  if (vacation) {
    files.push({
      name: "vacation_reply.json",
      bytes: to_json_bytes(vacation),
    });
  }

  const blocked = await safe(
    "blocked_senders",
    async () => {
      const res = await list_blocked_senders();

      if (res.error) throw new Error(res.error);

      return res.data ?? [];
    },
    note_failed("blocked_senders.json"),
  );

  if (blocked?.length) {
    files.push({
      name: "blocked_senders.json",
      bytes: to_json_bytes(blocked),
    });
  }

  const allowed = await safe(
    "allowed_senders",
    fetch_all_allowed_senders,
    note_failed("allowed_senders.json"),
  );

  if (allowed?.length) {
    files.push({
      name: "allowed_senders.json",
      bytes: to_json_bytes(allowed),
    });
  }

  const external = await safe(
    "external_accounts",
    async () => {
      const res = await list_external_accounts();

      if (res.error) throw new Error(res.error);

      return res.data ?? [];
    },
    note_failed("external_accounts.json"),
  );

  if (external?.length) {
    files.push({
      name: "external_accounts.json",
      bytes: to_json_bytes(external),
    });
  }

  const folders = get_cached_folders().filter(
    (folder) => !is_folder_token_locked(folder.folder_token),
  );

  if (folders.length > 0) {
    files.push({
      name: "folders.json",
      bytes: to_json_bytes(folders),
    });
  }

  push_failed_files();

  const included = new Set(files.map((file) => file.name));

  files.push({
    name: "README.txt",
    bytes: new TextEncoder().encode(
      [
        "Aster Mail Account Export",
        "",
        "This bundle contains your account data exported from Aster Mail.",
        "",
        "Files included:",
        "  - mailbox.mbox or eml/   Your messages in RFC5322 format",
        ...README_FILE_LINES.filter(([name]) => included.has(name)).flatMap(
          ([, lines]) => lines,
        ),
        "",
        "Privacy note: this export contains your decrypted data in plain",
        "text. Treat it as sensitive and store it accordingly.",
        "",
        "Generated by Aster Mail.",
        "",
      ].join("\n"),
    ),
  });

  return files;
}
