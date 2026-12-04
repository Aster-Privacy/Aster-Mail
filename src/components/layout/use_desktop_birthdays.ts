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
import type { DecryptedCalendarEvent } from "@/types/calendar";

import { useEffect, useMemo, useState } from "react";

import { AGENDA_REFRESH_INTERVAL_MS } from "@/components/layout/use_desktop_agenda";
import { use_suggestion_contacts } from "@/hooks/use_suggestion_contacts";
import { use_i18n } from "@/lib/i18n/context";
import { build_birthday_events } from "@/services/calendar/birthdays";

interface BirthdayOptions {
  enabled: boolean;
  color?: string;
  range_start: Date;
  range_end: Date;
}

interface DesktopBirthdays {
  events: DecryptedCalendarEvent[];
  has_any: boolean;
}

function use_retry_tick(enabled: boolean): number {
  const [tick, set_tick] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    const retry = () => set_tick((value) => value + 1);
    const handle_visibility = () => {
      if (document.visibilityState === "visible") retry();
    };
    const interval = window.setInterval(retry, AGENDA_REFRESH_INTERVAL_MS);

    document.addEventListener("visibilitychange", handle_visibility);
    window.addEventListener("online", retry);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handle_visibility);
      window.removeEventListener("online", retry);
    };
  }, [enabled]);

  return tick;
}

export function use_desktop_birthdays({
  enabled,
  color,
  range_start,
  range_end,
}: BirthdayOptions): DesktopBirthdays {
  const { t } = use_i18n();
  const contacts = use_suggestion_contacts(enabled, use_retry_tick(enabled));

  const has_any = enabled && contacts.some((contact) => !!contact.birthday);
  const events = useMemo(
    () =>
      enabled
        ? build_birthday_events(
            contacts,
            range_start,
            range_end,
            (name) => t("calendar.birthday_title", { name }),
            color,
          )
        : [],
    [enabled, contacts, range_start, range_end, t, color],
  );

  return { events, has_any };
}
