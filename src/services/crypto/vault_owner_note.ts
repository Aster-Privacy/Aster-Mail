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
let noted_owner: string | null = null;
let last_owner: string | null = null;
let owner_changes = 0;

export function note_vault_owner(user_id: string | null): void {
  noted_owner = user_id;
  if (user_id === null || user_id === last_owner) return;
  last_owner = user_id;
  owner_changes += 1;
}

export function vault_belongs_to_another(user_id: string | null): boolean {
  return noted_owner !== null && user_id !== null && noted_owner !== user_id;
}

export function vault_owner_changes(): number {
  return owner_changes;
}
