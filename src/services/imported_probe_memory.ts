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
export interface ImportedProbe {
  result: Promise<boolean>;
  checked_at: number;
}

export const imported_probes = new Map<string, ImportedProbe>();
export const known_imported_locks = new Set<string>();

export function forget_imported_attachment_probe(
  account_id?: string | null,
): void {
  if (account_id) {
    imported_probes.delete(account_id);
    known_imported_locks.delete(account_id);

    return;
  }

  imported_probes.clear();
  known_imported_locks.clear();
}
