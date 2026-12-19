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
import type { ItipMessage } from "@/services/calendar/itip";
import type { InviteAnswer } from "@/services/calendar/invite_answers";
import type { DecryptedCalendarEvent } from "@/types/calendar";

import { useContext, useEffect, useRef } from "react";

import { PreferencesContext } from "@/contexts/preferences_context/helpers";
import { write_invite_answer } from "@/services/calendar/invite_answers";
import {
  organizer_differs_from_sender,
  save_request_response,
  update_from_organizer,
} from "@/services/calendar/invite_store";
import { is_own_address } from "@/services/calendar/own_addresses";

interface InviteAutoAddOptions {
  account_id: string;
  self_email: string;
  attendee_email: string;
  sender_email: string | undefined;
  trusted_sender: string | undefined;
  ready: boolean;
  calendar_ok: boolean;
  is_own_copy: boolean;
  message: ItipMessage | null;
  event: DecryptedCalendarEvent | null;
  series: DecryptedCalendarEvent | null;
  stored_answer: InviteAnswer | null;
  on_added: (saved: DecryptedCalendarEvent) => void;
}

const adding = new Set<string>();

function can_add_without_response(options: InviteAutoAddOptions): boolean {
  const { message, event, series, self_email, trusted_sender } = options;

  if (!options.ready || !options.calendar_ok || options.is_own_copy) {
    return false;
  }

  if (!message || event || options.stored_answer || !trusted_sender) {
    return false;
  }

  if (
    message.method !== "REQUEST" ||
    !message.uid ||
    message.event.status === "cancelled" ||
    !message.organizer ||
    is_own_address(message.organizer.email, self_email) ||
    organizer_differs_from_sender(message, options.sender_email, self_email)
  ) {
    return false;
  }

  if (!series) {
    return true;
  }

  return (
    update_from_organizer(message, series, trusted_sender) &&
    !(
      message.recurrence_id !== null &&
      series.recurrence_exceptions.includes(message.recurrence_id)
    )
  );
}

export function use_invite_auto_add(options: InviteAutoAddOptions): void {
  const preferences = useContext(PreferencesContext)?.preferences;
  const enabled = preferences?.calendar_auto_add_invitations === "always";
  const attempted = useRef(new Set<string>());

  useEffect(() => {
    const { message } = options;

    if (!enabled || !message || !can_add_without_response(options)) {
      return;
    }

    const key = `${options.account_id}:${message.uid}:${message.recurrence_id ?? ""}`;

    if (adding.has(key) || attempted.current.has(key)) {
      return;
    }

    attempted.current.add(key);
    adding.add(key);

    void save_request_response(
      message,
      options.attendee_email,
      null,
      null,
      options.trusted_sender,
      options.series,
    )
      .then(async (saved) => {
        if (!saved) return;

        await write_invite_answer(
          {
            account_id: options.account_id,
            uid: message.uid,
            recurrence_id: message.recurrence_id,
            organizer: message.organizer?.email ?? null,
          },
          "needs_action",
          message.sequence,
        );
        options.on_added(saved);
      })
      .catch(() => undefined)
      .finally(() => adding.delete(key));
  });
}
