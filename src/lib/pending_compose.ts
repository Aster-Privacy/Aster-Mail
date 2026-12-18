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
export type pending_compose_detail = {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
};

let pending: pending_compose_detail | null = null;

export function set_pending_compose(detail: pending_compose_detail): void {
  pending = detail;
}

export function take_pending_compose(): pending_compose_detail | null {
  const detail = pending;

  pending = null;

  return detail;
}
