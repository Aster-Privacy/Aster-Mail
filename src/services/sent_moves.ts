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
const SUPPORT_STORAGE_KEY = "aster_sent_moves_supported";

export interface SentMoveScope {
  moved_from_sent?: boolean;
  include_thread?: boolean;
}

interface SentMoveSubject {
  item_type?: string;
  moved_from_sent?: boolean;
  folders?: readonly unknown[];
  labels?: readonly unknown[];
}

const moved_ids = new Set<string>();
let active_view = "";
let supported: boolean | null = null;

export function sent_moves_supported(): boolean {
  if (supported === null) {
    try {
      supported = localStorage.getItem(SUPPORT_STORAGE_KEY) === "1";
    } catch {
      supported = false;
    }
  }

  return supported;
}

export function set_sent_moves_supported(next: boolean): boolean {
  const changed = sent_moves_supported() !== next;

  supported = next;

  try {
    localStorage.setItem(SUPPORT_STORAGE_KEY, next ? "1" : "0");
  } catch {
    return changed;
  }

  return changed;
}

export function set_active_mail_view(view: string): void {
  active_view = view;
}

export function get_active_mail_view(): string {
  return active_view;
}

export function enter_search_view(): () => void {
  const previous = active_view;

  active_view = "search";

  return () => {
    if (active_view === "search") active_view = previous;
  };
}

export function moves_out_of_sent(view: string = active_view): boolean {
  return view === "sent" && sent_moves_supported();
}

export function is_moved_out_of_sent(item: SentMoveSubject): boolean {
  if (!sent_moves_supported()) return false;
  if (item.item_type !== "sent" || item.moved_from_sent !== true) return false;

  return (item.folders?.length ?? 0) + (item.labels?.length ?? 0) > 0;
}

export function note_moved_from_sent(
  items: readonly { id: string; moved_from_sent?: boolean }[],
): void {
  for (const item of items) {
    if (item.moved_from_sent) {
      moved_ids.add(item.id);
    } else {
      moved_ids.delete(item.id);
    }
  }
}

export function note_sent_move(
  ids: readonly string[],
  moved_from_sent: boolean | undefined,
): void {
  if (moved_from_sent === undefined) return;

  note_moved_from_sent(ids.map((id) => ({ id, moved_from_sent })));
}

export function sent_move_scope(view: string = active_view): SentMoveScope {
  return moves_out_of_sent(view) ? { moved_from_sent: true } : {};
}

export interface SentStateGroup {
  ids: string[];
  scope: SentMoveScope;
}

export function capture_sent_state(
  ids: readonly string[],
  view: string = active_view,
): SentStateGroup[] {
  if (!sent_moves_supported()) return [{ ids: [...ids], scope: {} }];

  const moved = ids.filter((id) => moved_ids.has(id));
  const rest = ids.filter((id) => !moved_ids.has(id));
  const groups: SentStateGroup[] = [];

  if (moved.length > 0) {
    groups.push({ ids: moved, scope: { moved_from_sent: true } });
  }
  if (rest.length > 0) {
    groups.push({
      ids: rest,
      scope: view === "sent" ? { moved_from_sent: false } : {},
    });
  }

  return groups;
}

export async function restore_sent_state<T>(
  groups: readonly SentStateGroup[],
  ids: readonly string[],
  add: (ids: string[], scope: SentMoveScope) => Promise<T>,
): Promise<T[]> {
  const wanted = new Set(ids);
  const results: T[] = [];
  const exact = groups.some((group) => group.scope.moved_from_sent === true);

  if (exact) results.push(await add([...ids], {}));

  for (const group of groups) {
    const subset = group.ids.filter((id) => wanted.has(id));

    if (subset.length === 0) continue;
    if (!exact) {
      results.push(await add(subset, group.scope));
    } else if (group.scope.moved_from_sent !== undefined) {
      results.push(
        await add(subset, { ...group.scope, include_thread: false }),
      );
    }
  }

  return results;
}

export function reset_sent_moves_for_test(): void {
  moved_ids.clear();
  active_view = "";
  supported = null;
}
