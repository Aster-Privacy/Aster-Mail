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
  CalendarAttendeeResponse,
  DecryptedCalendarEvent,
} from "@/types/calendar";

import { event_organizer_email } from "@/services/calendar/itip";
import { is_known_own_address } from "@/services/calendar/own_addresses";

export function own_invite_response(
  event: DecryptedCalendarEvent,
): CalendarAttendeeResponse | null {
  if (!event.attendees || event.attendees.length === 0) {
    return null;
  }

  const organizer = event_organizer_email(event);

  if (organizer === null || is_known_own_address(organizer)) {
    return null;
  }

  return (
    event.attendees.find(
      (attendee) =>
        !attendee.is_organizer && is_known_own_address(attendee.email),
    )?.response ?? null
  );
}

export function is_tentative_event(event: DecryptedCalendarEvent): boolean {
  const response = own_invite_response(event);

  return (
    response === "tentative" ||
    (event.status === "tentative" &&
      response !== "declined" &&
      response !== "needs_action")
  );
}

export function is_unanswered_event(event: DecryptedCalendarEvent): boolean {
  return (
    event.status !== "cancelled" &&
    own_invite_response(event) === "needs_action"
  );
}
