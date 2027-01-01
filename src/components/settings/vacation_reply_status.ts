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
export type VacationReplyStatus = "off" | "scheduled" | "active" | "ended";

interface VacationReplyPeriod {
  is_enabled: boolean;
  start_date: string | null;
  end_date: string | null;
}

export function vacation_reply_status(
  { is_enabled, start_date, end_date }: VacationReplyPeriod,
  now: Date = new Date(),
): VacationReplyStatus {
  if (!is_enabled) return "off";

  const today = now.toISOString().slice(0, 10);

  if (end_date && today > end_date.slice(0, 10)) return "ended";
  if (start_date && today < start_date.slice(0, 10)) return "scheduled";

  return "active";
}
