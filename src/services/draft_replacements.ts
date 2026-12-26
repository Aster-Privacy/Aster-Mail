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
const replacements = new Map<string, string>();

export function note_draft_replaced(old_id: string, new_id: string): void {
  if (!old_id || !new_id || old_id === new_id) return;
  replacements.set(old_id, new_id);
}

export function find_draft_replacement(draft_id: string): string | undefined {
  const seen = new Set([draft_id]);
  let latest = replacements.get(draft_id);

  while (latest !== undefined && !seen.has(latest)) {
    seen.add(latest);

    const next = replacements.get(latest);

    if (next === undefined) return latest;
    latest = next;
  }

  return undefined;
}

export function reset_draft_replacements(): void {
  replacements.clear();
}
