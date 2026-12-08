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
import { useMemo } from "react";
import { Tooltip } from "@aster/ui";

import { use_i18n } from "@/lib/i18n";
import { use_date_format } from "@/hooks/use_date_format";
import { use_minute_clock } from "@/hooks/use_minute_clock";
import {
  format_message_header_timestamp,
  message_header_has_relative,
} from "@/utils/date_format";

interface MessageHeaderDateProps {
  timestamp: string | number | Date | undefined | null;
  class_name?: string;
}

export function MessageHeaderDate({
  timestamp,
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

  return (
    <Tooltip tip={formatted.full}>
      <time
        aria-label={
          formatted.relative
            ? `${formatted.full} ${formatted.relative}`
            : formatted.full
        }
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
