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
import type { ContactFormData } from "@/types/contacts";

import { TAG_COLOR_PRESETS } from "@/components/ui/email_tag";
import {
  add_contacts_to_group,
  create_contact_group,
  generate_contact_token,
  list_contact_groups,
  list_contacts,
} from "@/services/api/contacts";

const GROUP_ASSIGN_PAGE_LIMIT = 100;
const MAX_GROUP_ASSIGN_PAGES = 1000;
const GROUP_ASSIGN_CHUNK = 100;

export async function resolve_group_ids(
  names: string[],
): Promise<Map<string, string>> {
  const by_name = new Map<string, string>();

  if (!names.some((name) => name.trim())) return by_name;

  const existing = await list_contact_groups();

  if (existing.error || !existing.data) {
    throw new Error(existing.error);
  }

  for (const group of existing.data.groups) {
    by_name.set(group.name.trim().toLowerCase(), group.id);
  }

  let color_index = existing.data.groups.length;

  for (const name of names) {
    const trimmed = name.trim();
    const key = trimmed.toLowerCase();

    if (!trimmed || by_name.has(key)) continue;

    const response = await create_contact_group({
      name: trimmed,
      color: TAG_COLOR_PRESETS[color_index % TAG_COLOR_PRESETS.length].hex,
    });

    color_index += 1;
    if (response.data) by_name.set(key, response.data.id);
  }

  return by_name;
}

export async function assign_imported_groups(
  payload: ContactFormData[],
): Promise<void> {
  const pending = new Map<string, Set<string>>();

  for (const contact of payload) {
    if (!contact.groups || contact.groups.length === 0) continue;

    const token = await generate_contact_token(contact);
    const group_ids = pending.get(token) ?? new Set<string>();

    for (const group_id of contact.groups) group_ids.add(group_id);
    pending.set(token, group_ids);
  }

  if (pending.size === 0) return;

  const members_by_group = new Map<string, string[]>();
  let cursor: string | undefined;

  for (let page = 0; page < MAX_GROUP_ASSIGN_PAGES; page += 1) {
    const response = await list_contacts({
      limit: GROUP_ASSIGN_PAGE_LIMIT,
      cursor,
    });

    if (response.error || !response.data) break;

    for (const item of response.data.items) {
      const group_ids = pending.get(item.contact_token);

      if (!group_ids) continue;
      pending.delete(item.contact_token);
      for (const group_id of group_ids) {
        const members = members_by_group.get(group_id) ?? [];

        members.push(item.id);
        members_by_group.set(group_id, members);
      }
    }

    if (pending.size === 0) break;
    if (!response.data.has_more || !response.data.next_cursor) break;
    cursor = response.data.next_cursor;
  }

  for (const [group_id, contact_ids] of members_by_group) {
    for (let i = 0; i < contact_ids.length; i += GROUP_ASSIGN_CHUNK) {
      await add_contacts_to_group(
        group_id,
        contact_ids.slice(i, i + GROUP_ASSIGN_CHUNK),
      );
    }
  }
}
