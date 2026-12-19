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
import { useState, useMemo, useCallback } from "react";
import { addDays, isAfter, isBefore } from "date-fns";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { Button } from "@aster/ui";

import { is_future_instant } from "@/utils/schedule_targets";
import { use_is_future_instant } from "@/hooks/use_is_future_instant";
import { use_i18n } from "@/lib/i18n/context";
import { Calendar } from "@/components/ui/calendar";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
} from "@/components/ui/modal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import {
  format_hour_choice,
  zoned_calendar_day,
  zoned_instant_from_calendar_day,
} from "@/utils/date_format";

const MAX_SNOOZE_DAYS = 365;

interface CustomSnoozeModalProps {
  is_open: boolean;
  on_close: () => void;
  on_snooze: (snooze_until: Date) => Promise<boolean | void>;
}

export function CustomSnoozeModal({
  is_open,
  on_close,
  on_snooze,
}: CustomSnoozeModalProps) {
  const { t } = use_i18n();
  const [selected_date, set_selected_date] = useState<Date | undefined>(
    undefined,
  );
  const [selected_hour, set_selected_hour] = useState(9);
  const [selected_minute, set_selected_minute] = useState(0);
  const [is_loading, set_is_loading] = useState(false);
  const [blocked_instant_ms, set_blocked_instant_ms] = useState<number | null>(
    null,
  );

  const hours = useMemo(() => Array.from({ length: 24 }, (_, i) => i), []);
  const minutes = useMemo(() => [0, 15, 30, 45], []);

  const format_hour = (hour: number) =>
    format_hour_choice(hour, t("common.am"), t("common.pm"));

  const selected_instant = useMemo(() => {
    if (!selected_date) return null;

    return zoned_instant_from_calendar_day(
      selected_date,
      selected_hour,
      selected_minute,
    );
  }, [selected_date, selected_hour, selected_minute]);

  const is_selected_future = use_is_future_instant(selected_instant, is_open);

  const is_blocked =
    selected_instant !== null &&
    blocked_instant_ms === selected_instant.getTime();

  const is_valid_custom_time = is_selected_future && !is_blocked;

  const show_past_error = selected_instant !== null && !is_valid_custom_time;

  const handle_confirm = useCallback(async () => {
    if (!selected_instant || !is_valid_custom_time) return;

    if (!is_future_instant(selected_instant)) {
      set_blocked_instant_ms(selected_instant.getTime());

      return;
    }

    set_is_loading(true);
    try {
      const result = await on_snooze(selected_instant);

      if (result === false) return;

      on_close();
      set_selected_date(undefined);
      set_selected_hour(9);
      set_selected_minute(0);
    } finally {
      set_is_loading(false);
    }
  }, [selected_instant, is_valid_custom_time, on_snooze, on_close]);

  const handle_close = useCallback(() => {
    on_close();
    set_selected_date(undefined);
    set_selected_hour(9);
    set_selected_minute(0);
  }, [on_close]);

  return (
    <Modal is_open={is_open} on_close={handle_close} size="md">
      <ModalHeader>
        <ModalTitle>{t("common.pick_snooze_time")}</ModalTitle>
      </ModalHeader>
      <ModalBody>
        <Calendar
          classNames={{
            selected:
              "rounded-full bg-[var(--accent-color)]! [&>button]:bg-transparent! [&>button]:text-white!",
          }}
          disabled={(date) => {
            const today = zoned_calendar_day(new Date());

            return (
              isBefore(date, today) ||
              isAfter(date, addDays(today, MAX_SNOOZE_DAYS - 1))
            );
          }}
          mode="single"
          selected={selected_date}
          onSelect={set_selected_date}
        />
        <div className="my-3 h-px bg-[var(--aster-floating-divider)]" />
        <div
          aria-label={t("common.time_label")}
          className="flex flex-wrap items-center justify-center gap-3"
          role="group"
        >
          <span className="text-sm font-medium text-txt-secondary">
            {t("common.time_label")}
          </span>
          <div className="flex items-center gap-2" dir="ltr">
            <TimeChoice
              format={format_hour}
              on_change={set_selected_hour}
              options={hours}
              value={selected_hour}
            />
            <span aria-hidden="true" className="text-txt-muted">
              :
            </span>
            <TimeChoice
              format={(minute) => String(minute).padStart(2, "0")}
              on_change={set_selected_minute}
              options={minutes}
              value={selected_minute}
            />
          </div>
        </div>
        {show_past_error && (
          <p className="mt-2 text-center text-xs text-txt-muted" role="status">
            {t("mail_rules.snooze_needs_future")}
          </p>
        )}
        <div className="mx-auto mt-5 grid w-full max-w-[272px] grid-cols-2 gap-3">
          <Button
            className="min-w-0"
            size="lg"
            variant="outline"
            onClick={handle_close}
          >
            {t("common.cancel")}
          </Button>
          <Button
            className="min-w-0"
            disabled={!is_valid_custom_time || is_loading}
            size="lg"
            variant="depth"
            onClick={handle_confirm}
          >
            {t("mail.snooze")}
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
}

function TimeChoice({
  format,
  on_change,
  options,
  value,
}: {
  format: (value: number) => string;
  on_change: (value: number) => void;
  options: readonly number[];
  value: number;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="min-w-[88px] gap-2 tabular-nums"
          size="lg"
          type="button"
          variant="outline"
        >
          {format(value)}
          <ChevronDownIcon
            aria-hidden="true"
            className="h-4 w-4 text-txt-muted"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="center"
        avoidCollisions={false}
        className="max-h-[min(14rem,var(--radix-dropdown-menu-content-available-height))] min-w-28 overflow-y-auto tabular-nums"
        side="top"
        sideOffset={6}
      >
        <DropdownMenuRadioGroup
          value={String(value)}
          onValueChange={(next) => on_change(Number(next))}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem key={option} value={String(option)}>
              {format(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
