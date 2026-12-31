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
import type {
  ContactFormData,
  ContactRevision,
  DecryptedContact,
} from "@/types/contacts";

import {
  CONTACT_REVISION_LIMIT,
  contact_revision_snapshot,
} from "@/lib/contact_history";
import {
  decode_relation,
  relation_dedupe_key,
} from "@/utils/contact_relations";
import { sync_legacy_fields } from "@/components/common/hooks/contacts_state_helpers";
import {
  DEFAULT_BANNER,
  to_address_entries,
  to_email_entries,
  to_phone_entries,
} from "@/components/common/contacts/contact_detail_panel/helpers";

type Fields = Record<string, unknown>;

interface MergeState {
  has_clash: boolean;
}

const TRASH_KEY = "deleted_at";

const COUPLED_UNITS = [
  ["emails", "email_entries"],
  ["phone", "phone_entries"],
  ["address", "address_entries"],
  ["job_title", "role"],
  ["first_name", "last_name"],
];

const ENTRY_UNITS = ["email_entries", "phone_entries", "address_entries"];

function canonical(value: unknown): unknown {
  if (value === "" || value === false || value === null) return undefined;

  if (Array.isArray(value)) {
    const items = value.map(canonical).filter((item) => item !== undefined);

    return items.length > 0 ? items : undefined;
  }

  if (typeof value !== "object") return value;
  if ((value as Fields).value === "") return undefined;

  const entries = Object.keys(value as Fields)
    .sort()
    .map((key) => [key, canonical((value as Fields)[key])] as const)
    .filter(([, entry]) => entry !== undefined);

  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

function signature(value: unknown): string {
  return JSON.stringify(canonical(value)) ?? "";
}

function is_record(value: unknown): value is Fields {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function normalize_form(form: ContactFormData): Fields {
  const contact = form as DecryptedContact;
  const trimmed = Object.fromEntries(
    Object.entries(form).map(([key, value]) => [
      key,
      typeof value === "string" ? value.trim() : value,
    ]),
  ) as unknown as ContactFormData;
  const next = sync_legacy_fields(
    {
      ...trimmed,
      email_entries: to_email_entries(contact),
      phone_entries: to_phone_entries(contact),
      address_entries: to_address_entries(contact),
    },
    trimmed,
  ) as unknown as Fields;
  const title = next.role || next.job_title;

  if (title) {
    next.job_title = next.job_title || title;
    next.role = title;
  }
  if (next.profile_color === DEFAULT_BANNER) delete next.profile_color;

  return next;
}

function item_key(item: unknown): string {
  if (!is_record(item)) return signature(item);

  const value = typeof item.value === "string" ? item.value : "";

  if (value) return value.trim().toLowerCase();

  const { type: _type, label: _label, ...rest } = item;

  return signature(rest).toLowerCase();
}

function typed_item_key(item: unknown): string {
  const type = is_record(item) ? String(item.type ?? "") : "";
  const label =
    is_record(item) && type === "other"
      ? String(item.label ?? "")
          .trim()
          .toLowerCase()
      : "";

  return `${type}\u0000${label}\u0000${item_key(item)}`;
}

function relation_key(item: unknown): string {
  const decoded = decode_relation(item);

  return decoded ? relation_dedupe_key(decoded) : item_key(item);
}

const LIST_KEYS: Record<string, (item: unknown) => string> = {
  social_networks: typed_item_key,
  instant_messengers: typed_item_key,
  date_entries: typed_item_key,
  related_people: relation_key,
};

function phone_key(item: unknown): string {
  return item_key(item).replace(/[\s().-]/g, "");
}

function merge_list(
  base: unknown[],
  mine: unknown[],
  theirs: unknown[],
  key_of: (item: unknown) => string,
  state: MergeState,
): unknown[] {
  const index = (items: unknown[]) =>
    new Map(items.map((item) => [key_of(item), item]));
  const base_items = index(base);
  const mine_items = index(mine);
  const their_items = index(theirs);
  const unchanged = (item: unknown, key: string) =>
    signature(item) === signature(base_items.get(key));
  const merged: unknown[] = [];

  for (const [key, item] of mine_items) {
    if (their_items.has(key)) {
      merged.push(
        merge_value(base_items.get(key), item, their_items.get(key), state),
      );
    } else if (!base_items.has(key) || !unchanged(item, key)) {
      merged.push(item);
    }
  }

  for (const [key, item] of their_items) {
    if (mine_items.has(key)) continue;
    if (!base_items.has(key) || !unchanged(item, key)) merged.push(item);
  }

  return merged;
}

function merge_value(
  base: unknown,
  mine: unknown,
  theirs: unknown,
  state: MergeState,
  key_of: (item: unknown) => string = item_key,
): unknown {
  if (signature(mine) === signature(base)) return theirs;
  if (
    signature(theirs) === signature(base) ||
    signature(theirs) === signature(mine)
  ) {
    return mine;
  }

  if (Array.isArray(mine) && Array.isArray(theirs)) {
    return merge_list(
      Array.isArray(base) ? base : [],
      mine,
      theirs,
      key_of,
      state,
    );
  }

  if (is_record(mine) && is_record(theirs)) {
    return merge_record(is_record(base) ? base : {}, mine, theirs, state);
  }

  state.has_clash = true;

  return mine;
}

function merge_record(
  base: Fields,
  mine: Fields,
  theirs: Fields,
  state: MergeState,
): Fields {
  const merged: Fields = {};

  for (const key of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
    const value = merge_value(
      base[key],
      mine[key],
      theirs[key],
      state,
      LIST_KEYS[key] ?? item_key,
    );

    if (value !== undefined) merged[key] = value;
  }

  return merged;
}

function pick(source: Fields, keys: string[]): Fields {
  return Object.fromEntries(
    keys
      .filter((key) => source[key] !== undefined)
      .map((key) => [key, source[key]]),
  );
}

function merge_unit(
  unit: string[],
  base: Fields,
  mine: Fields,
  theirs: Fields,
  state: MergeState,
): Fields {
  const same = (a: Fields, b: Fields) =>
    unit.every((key) => signature(a[key]) === signature(b[key]));

  if (same(mine, base)) return pick(theirs, unit);
  if (same(theirs, base) || same(theirs, mine)) return pick(mine, unit);

  const entries_key = unit.find((key) => ENTRY_UNITS.includes(key));

  if (!entries_key) {
    state.has_clash = true;

    return pick(mine, unit);
  }

  const list = (source: Fields) =>
    Array.isArray(source[entries_key])
      ? (source[entries_key] as unknown[])
      : [];
  const entries = merge_list(
    list(base),
    list(mine),
    list(theirs),
    entries_key === "phone_entries" ? phone_key : item_key,
    state,
  );
  const synced = sync_legacy_fields({
    [entries_key]: entries,
  } as unknown as ContactFormData) as unknown as Fields;

  return pick(synced, unit);
}

export function merge_contact_forms(
  base: ContactFormData | null,
  mine: ContactFormData,
  theirs: ContactFormData,
): ContactFormData {
  const split = (form: ContactFormData) => {
    const {
      revisions,
      [TRASH_KEY]: trashed_at,
      ...fields
    } = normalize_form(form) as Fields;

    return {
      revisions: (revisions ?? []) as ContactRevision[],
      trashed_at,
      fields,
    };
  };
  const original = base ? split(base) : null;
  const base_fields: Fields = original?.fields ?? {};
  const local = split(mine);
  const remote = split(theirs);
  const state: MergeState = { has_clash: false };
  const unit_keys = new Set(COUPLED_UNITS.flat());
  const single_keys = (source: Fields) =>
    pick(
      source,
      Object.keys(source).filter((key) => !unit_keys.has(key)),
    );
  const merged = merge_record(
    single_keys(base_fields),
    single_keys(local.fields),
    single_keys(remote.fields),
    state,
  );

  for (const unit of COUPLED_UNITS) {
    Object.assign(
      merged,
      merge_unit(unit, base_fields, local.fields, remote.fields, state),
    );
  }

  const edited = signature(local.fields) !== signature(base_fields);
  const trash_untouched =
    signature(local.trashed_at) === signature(original?.trashed_at);
  const trashed_at = !trash_untouched
    ? local.trashed_at
    : edited && !original?.trashed_at
      ? undefined
      : remote.trashed_at;

  if (trashed_at) merged[TRASH_KEY] = trashed_at;

  const history = new Map<string, ContactRevision>();

  for (const entry of [...local.revisions, ...remote.revisions]) {
    history.set(signature(entry), entry);
  }

  if (state.has_clash) {
    const entry: ContactRevision = {
      changed_at: new Date().toISOString(),
      data: contact_revision_snapshot(
        remote.fields as unknown as ContactFormData,
      ),
    };

    history.set(signature(entry), entry);
  }

  if (history.size > 0) {
    merged.revisions = [...history.values()]
      .sort((a, b) => b.changed_at.localeCompare(a.changed_at))
      .slice(0, CONTACT_REVISION_LIMIT);
  }

  return merged as unknown as ContactFormData;
}
