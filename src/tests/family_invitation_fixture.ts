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
import type { FamilyInvitation } from "@/services/api/family";

export function make_invitation(
  overrides: Partial<FamilyInvitation> = {},
): FamilyInvitation {
  return {
    state: "ready",
    id: "invitation-1",
    owner_name: "Sam",
    plan_name: "Nova",
    allocated_storage_bytes: 0,
    require_two_factor: false,
    created_at: "2026-12-20T00:00:00Z",
    expires_at: "2026-12-27T00:00:00Z",
    account_address: "kim@example.test",
    needs_confirmation: false,
    open_link: false,
    shares_main_address: false,
    replaces_plan: null,
    current_owner_name: null,
    ...overrides,
  };
}
