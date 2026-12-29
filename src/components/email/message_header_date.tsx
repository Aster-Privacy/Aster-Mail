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
import type { DecryptedThreadMessage } from "@/types/thread";
import type { TranslationKey } from "@/lib/i18n";

import { useMemo } from "react";
import { Tooltip } from "@aster/ui";

import { use_i18n } from "@/lib/i18n";
import { use_date_format } from "@/hooks/use_date_format";
import { use_minute_clock } from "@/hooks/use_minute_clock";
import {
  format_exact_datetime,
  format_message_header_timestamp,
  message_header_has_relative,
} from "@/utils/date_format";

const SHOWN_RECIPIENTS = 5;

interface MessageHeaderDateProps {
  timestamp: string | number | Date | undefined | null;
  direction?: "sent" | "received" | null;
  from_address?: string;
  to_addresses?: string[];
  class_name?: string;
}

export function message_date_details(
  message: DecryptedThreadMessage,
  is_own_message: boolean,
  from_address: string | undefined,
): Pick<MessageHeaderDateProps, "direction" | "from_address" | "to_addresses"> {
  const is_unsent = message.item_type === "draft";

  return {
    direction: is_unsent
      ? null
      : is_own_message || message.item_type === "sent"
        ? "sent"
        : "received",
    from_address,
    to_addresses: message.to_recipients?.map((r) => r.email),
  };
}

export function message_date_label(
  message: Pick<DecryptedThreadMessage, "item_type">,
  t: (key: TranslationKey, params?: Record<string, string>) => string,
): string {
  if (message.item_type === "sent") {
    return t("mail.exact_sent", { date: "" }).trim();
  }
  if (message.item_type === "received") {
    return t("mail.exact_received", { date: "" }).trim();
  }

  return t("common.date_label");
}

export function MessageHeaderDate({
  timestamp,
  direction = null,
  from_address,
  to_addresses,
  class_name = "",
}: MessageHeaderDateProps): React.ReactElement | null {
  const { t } = use_i18n();
  const { options } = use_date_format();
  const date = useMemo(() => {
    if (timestamp === null || timestamp === undefined || timestamp === "") {
      return null;
    }
    const parsed = new Date(timestamp);

    return isNaN(parsed.getTime()) ? null : parsed;
  }, [timestamp]);
  const live = !!date && message_header_has_relative(date, options);
  const minute = use_minute_clock(live);

  if (!date) return null;

  const now = new Date(Math.max(Date.now(), minute * 60_000));
  const formatted = format_message_header_timestamp(date, options, t, now);
  const exact = format_exact_datetime(date, options, t);
  const recipients = (to_addresses ?? []).filter(Boolean);
  const hidden_recipients = recipients.length - SHOWN_RECIPIENTS;
  const details = [
    direction === "sent"
      ? t("mail.exact_sent", { date: exact })
      : direction === "received"
        ? t("mail.exact_received", { date: exact })
        : exact,
    from_address ? `${t("common.from_label")} ${from_address}` : "",
    recipients.length > 0
      ? `${t("common.to_label")} ${recipients.slice(0, SHOWN_RECIPIENTS).join(", ")}${hidden_recipients > 0 ? ` +${hidden_recipients}` : ""}`
      : "",
  ].filter(Boolean);

  return (
    <Tooltip tip={details.join("\n")}>
      <time
        aria-label={[details[0], formatted.relative, ...details.slice(1)]
          .filter(Boolean)
          .join(", ")}
        className={`flex min-w-0 items-baseline gap-1 whitespace-nowrap text-xs leading-none text-txt-muted ${class_name}`}
        dateTime={date.toISOString()}
      >
        <span className="min-w-0 truncate">{formatted.label}</span>
        {formatted.relative && (
          <span className="hidden flex-shrink-0 @[30rem]/msg-row:inline">
            {formatted.relative}
          </span>
        )}
      </time>
    </Tooltip>
  );
}
