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
import type { ContactFormData, ContactRevision } from "@/types/contacts";

type Fields = Record<string, unknown>;

interface MergeState {
  has_clash: boolean;
}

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

function merge_list(
  base: unknown[],
  mine: unknown[],
  theirs: unknown[],
): unknown[] {
  const base_items = new Set(base.map(signature));
  const mine_items = new Set(mine.map(signature));
  const their_items = new Set(theirs.map(signature));
  const kept = mine.filter((item) => {
    const id = signature(item);

    return !base_items.has(id) || their_items.has(id);
  });
  const added = theirs.filter((item) => {
    const id = signature(item);

    return !!id && !base_items.has(id) && !mine_items.has(id);
  });

  return [...kept, ...added];
}

function merge_value(
  base: unknown,
  mine: unknown,
  theirs: unknown,
  state: MergeState,
): unknown {
  if (signature(mine) === signature(base)) return theirs;
  if (
    signature(theirs) === signature(base) ||
    signature(theirs) === signature(mine)
  ) {
    return mine;
  }

  if (Array.isArray(mine) && Array.isArray(theirs)) {
    return merge_list(Array.isArray(base) ? base : [], mine, theirs);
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
    const value = merge_value(base[key], mine[key], theirs[key], state);

    if (value !== undefined) merged[key] = value;
  }

  return merged;
}

export function merge_contact_forms(
  base: ContactFormData | null,
  mine: ContactFormData,
  theirs: ContactFormData,
): ContactFormData {
  const { revisions: _base_history, ...base_fields } = base ?? ({} as Fields);
  const { revisions: my_history, ...my_fields } = mine;
  const { revisions: their_history, ...their_fields } = theirs;
  const state: MergeState = { has_clash: false };
  const merged = merge_record(
    base_fields as Fields,
    my_fields as Fields,
    their_fields as Fields,
    state,
  ) as unknown as ContactFormData;
  const history = new Map<string, ContactRevision>();

  for (const entry of [...(my_history ?? []), ...(their_history ?? [])]) {
    history.set(signature(entry), entry);
  }

  if (state.has_clash) {
    const entry: ContactRevision = {
      changed_at: new Date().toISOString(),
      data: their_fields as ContactFormData,
    };

    history.set(signature(entry), entry);
  }

  if (history.size > 0) {
    merged.revisions = [...history.values()].sort((a, b) =>
      b.changed_at.localeCompare(a.changed_at),
    );
  }

  return merged;
}
