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
import type { TranslationKey } from "@/lib/i18n/types";

import { useState, useMemo, useCallback, useEffect } from "react";
import { isAfter, isBefore } from "date-fns";
import {
  ClockIcon,
  CalendarIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import { is_future_instant } from "@/utils/schedule_targets";
import { use_is_future_instant } from "@/hooks/use_is_future_instant";
import {
  exceeds_sealed_schedule_window,
  latest_schedule_instant,
} from "@/lib/schedule_window";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import {
  format_datetime_hint,
  format_hour_choice,
  zoned_calendar_day,
  zoned_instant_from_calendar_day,
  get_zoned_parts,
} from "@/utils/date_format";
import {
  get_in_one_hour,
  get_next_monday_morning,
  get_tonight,
  get_tomorrow_afternoon,
  get_tomorrow_morning,
} from "@/utils/schedule_targets";

interface SchedulePickerProps {
  scheduled_time: Date | null;
  on_schedule: (date: Date | null) => void;
  disabled?: boolean;
  force_picker?: boolean;
  trigger?: React.ReactNode;
  tooltip_key?: TranslationKey;
}

interface QuickOption {
  label: string;
  description: string;
  icon: React.ReactNode;
  get_date: () => Date;
}

export function SchedulePicker({
  scheduled_time,
  on_schedule,
  disabled = false,
  force_picker = false,
  trigger,
  tooltip_key = "mail.schedule_send",
}: SchedulePickerProps) {
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);
  const [show_custom, set_show_custom] = useState(false);
  const [selected_date, set_selected_date] = useState<Date | undefined>(
    scheduled_time ? zoned_calendar_day(scheduled_time) : undefined,
  );
  const [selected_hour, set_selected_hour] = useState(
    scheduled_time ? get_zoned_parts(scheduled_time).hours : 9,
  );
  const [selected_minute, set_selected_minute] = useState(
    scheduled_time ? get_zoned_parts(scheduled_time).minutes : 0,
  );

  useEffect(() => {
    if (!is_open) return;

    set_selected_date(
      scheduled_time ? zoned_calendar_day(scheduled_time) : undefined,
    );
    set_selected_hour(
      scheduled_time ? get_zoned_parts(scheduled_time).hours : 9,
    );
    set_selected_minute(
      scheduled_time ? get_zoned_parts(scheduled_time).minutes : 0,
    );
  }, [is_open, scheduled_time]);

  const quick_options: QuickOption[] = useMemo(() => {
    void is_open;

    return [
      {
        label: t("common.in_one_hour"),
        description: format_datetime_hint(get_in_one_hour(), true),
        icon: <ClockIcon className="w-4 h-4" />,
        get_date: get_in_one_hour,
      },
      ...(is_future_instant(get_tonight())
        ? [
            {
              label: t("common.tonight"),
              description: format_datetime_hint(get_tonight(), true),
              icon: <MoonIcon className="w-4 h-4" />,
              get_date: get_tonight,
            },
          ]
        : []),
      {
        label: t("common.tomorrow_morning"),
        description: format_datetime_hint(get_tomorrow_morning(), true),
        icon: <SunIcon className="w-4 h-4" />,
        get_date: get_tomorrow_morning,
      },
      {
        label: t("common.tomorrow_afternoon"),
        description: format_datetime_hint(get_tomorrow_afternoon(), true),
        icon: <SunIcon className="w-4 h-4" />,
        get_date: get_tomorrow_afternoon,
      },
      {
        label: t("common.monday_morning"),
        description: format_datetime_hint(get_next_monday_morning(), true),
        icon: <CalendarIcon className="w-4 h-4" />,
        get_date: get_next_monday_morning,
      },
    ];
  }, [t, is_open]);

  const handle_quick_select = useCallback(
    (option: QuickOption) => {
      const date = option.get_date();

      on_schedule(date);
      set_is_open(false);
      set_show_custom(false);
    },
    [on_schedule],
  );

  const handle_custom_confirm = useCallback(() => {
    if (!selected_date) return;

    const scheduled = zoned_instant_from_calendar_day(
      selected_date,
      selected_hour,
      selected_minute,
    );

    if (
      !is_future_instant(scheduled) ||
      exceeds_sealed_schedule_window(scheduled)
    ) {
      return;
    }

    on_schedule(scheduled);
    set_is_open(false);
    set_show_custom(false);
  }, [selected_date, selected_hour, selected_minute, on_schedule]);

  const handle_clear = useCallback(() => {
    on_schedule(null);
    set_selected_date(undefined);
    set_is_open(false);
    set_show_custom(false);
  }, [on_schedule]);

  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);

  const minutes = useMemo(
    () => Array.from({ length: 12 }, (_, i) => i * 5),
    [],
  );

  const format_hour = (hour: number) =>
    format_hour_choice(hour, t("common.am"), t("common.pm"));

  const custom_instant = useMemo(() => {
    if (!selected_date) return null;

    return zoned_instant_from_calendar_day(
      selected_date,
      selected_hour,
      selected_minute,
    );
  }, [selected_date, selected_hour, selected_minute]);

  const is_custom_too_far_ahead =
    custom_instant !== null && exceeds_sealed_schedule_window(custom_instant);

  const is_custom_future = use_is_future_instant(
    custom_instant,
    is_open && show_custom,
  );

  const is_valid_custom_time = is_custom_future && !is_custom_too_far_ahead;

  const is_custom_in_past = custom_instant !== null && !is_custom_future;

  const is_beyond_window = (hour: number, minute: number) =>
    !!selected_date &&
    exceeds_sealed_schedule_window(
      zoned_instant_from_calendar_day(selected_date, hour, minute),
    );

  const handle_hour_select = (hour: number) => {
    set_selected_hour(hour);

    if (is_beyond_window(hour, selected_minute)) {
      set_selected_minute(
        minutes.filter((minute) => !is_beyond_window(hour, minute)).pop() ?? 0,
      );
    }
  };

  if (scheduled_time && !force_picker) {
    return (
      <div className="flex items-center gap-1">
        <div
          className="flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium"
          style={{
            backgroundColor: "var(--cat-accent-solid)",
            color: "var(--cat-accent-on-solid)",
          }}
        >
          <ClockIcon className="w-3.5 h-3.5" />
          <span>{format_datetime_hint(scheduled_time, false)}</span>
          <button
            aria-label={t("common.clear")}
            className="ms-0.5 hover:bg-[color-mix(in_srgb,var(--color-info)_20%,transparent)] rounded p-0.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            disabled={disabled}
            type="button"
            onClick={handle_clear}
          >
            <XMarkIcon className="w-3 h-3" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <Popover open={is_open} onOpenChange={set_is_open}>
      <Tooltip tip={t(tooltip_key)}>
        <PopoverTrigger asChild>
          {trigger ?? (
            <button
              aria-label={t(tooltip_key)}
              data-compose-action="schedule"
              className="press_scale w-9 h-9 p-0 inline-flex items-center justify-center flex-shrink-0 rounded-full transition-transform duration-150 hover:bg-[var(--aster-hover)] text-txt-tertiary hover:text-txt-primary disabled:cursor-not-allowed disabled:opacity-50"
              disabled={disabled}
              type="button"
            >
              <ClockIcon className="size-[18px] shrink-0" />
            </button>
          )}
        </PopoverTrigger>
      </Tooltip>
      <PopoverContent align="end" className="w-auto p-1.5" side="top">
        {!show_custom ? (
          <div className="p-2 min-w-[280px]">
            <div className="px-2 py-1.5 mb-1">
              <span className="text-xs font-medium text-txt-muted">
                {t("mail.schedule_send")}
              </span>
            </div>
            {quick_options.map((option) => (
              <button
                key={option.label}
                className="w-full flex items-center gap-3 px-2 py-2 rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
                type="button"
                onClick={() => handle_quick_select(option)}
              >
                <span className="text-txt-muted">{option.icon}</span>
                <div className="flex-1 text-start">
                  <div className="text-sm font-medium text-txt-primary">
                    {option.label}
                  </div>
                  <div className="text-xs text-txt-muted">
                    {option.description}
                  </div>
                </div>
              </button>
            ))}
            <div className="aster_floating_divider -mx-3.5" />
            <button
              className="w-full flex items-center gap-3 px-2 py-2 rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)]"
              type="button"
              onClick={() => set_show_custom(true)}
            >
              <span className="text-txt-muted">
                <CalendarIcon className="w-4 h-4" />
              </span>
              <div className="flex-1 text-start">
                <div className="text-sm font-medium text-txt-primary">
                  {t("mail.pick_date_time")}
                </div>
                <div className="text-xs text-txt-muted">
                  {t("common.choose_specific_time")}
                </div>
              </div>
            </button>
          </div>
        ) : (
          <div className="p-3">
            <div className="flex items-center justify-between mb-3">
              <button
                className="text-xs font-medium hover:underline text-txt-muted"
                type="button"
                onClick={() => set_show_custom(false)}
              >
                {t("common.back")}
              </button>
              <span className="text-xs font-medium text-txt-primary">
                {t("mail.pick_date_time")}
              </span>
              <div className="w-8" />
            </div>
            <Calendar
              initialFocus
              disabled={(date) =>
                isBefore(date, zoned_calendar_day(new Date())) ||
                isAfter(date, zoned_calendar_day(latest_schedule_instant()))
              }
              mode="single"
              selected={selected_date}
              onSelect={set_selected_date}
            />
            <div className="aster_floating_divider -mx-[18px]" />
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-txt-muted">
                {t("common.time_label")}
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="h-8 w-16" size="md" variant="outline">
                    {format_hour(selected_hour)}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="max-h-60 overflow-y-auto">
                  {hours.map((hour) => (
                    <DropdownMenuItem
                      key={hour}
                      disabled={is_beyond_window(hour, 0)}
                      onClick={() => handle_hour_select(hour)}
                    >
                      {format_hour(hour)}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
              <span className="text-txt-muted">:</span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button className="h-8 w-14" size="md" variant="outline">
                    {selected_minute.toString().padStart(2, "0")}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="max-h-60 overflow-y-auto">
                  {minutes.map((minute) => (
                    <DropdownMenuItem
                      key={minute}
                      disabled={is_beyond_window(selected_hour, minute)}
                      onClick={() => set_selected_minute(minute)}
                    >
                      {minute.toString().padStart(2, "0")}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {is_custom_too_far_ahead && (
              <p
                className="mt-2 max-w-[252px] text-xs text-txt-muted"
                role="status"
              >
                {t("common.scheduled_too_far_ahead")}
              </p>
            )}
            {is_custom_in_past && (
              <p
                className="mt-2 max-w-[252px] text-xs text-txt-muted"
                role="status"
              >
                {t("mail_rules.snooze_needs_future")}
              </p>
            )}
            <div className="flex mt-4 gap-2">
              <Button
                size="md"
                variant="ghost"
                onClick={() => {
                  set_show_custom(false);
                  set_is_open(false);
                }}
              >
                {t("common.cancel")}
              </Button>
              <Button
                className="flex-1"
                disabled={!is_valid_custom_time}
                size="md"
                variant="depth"
                onClick={handle_custom_confirm}
              >
                {t("mail.schedule")}
              </Button>
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
