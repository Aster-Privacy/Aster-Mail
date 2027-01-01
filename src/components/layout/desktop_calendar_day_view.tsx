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
import {
  is_tentative_event,
  is_unanswered_event,
} from "@/services/calendar/event_state";
import {
  event_fill_color,
  event_ink_color,
} from "@/components/layout/desktop_calendar_colors";
import type {
  DecryptedCalendar,
  DecryptedCalendarEvent,
} from "@/types/calendar";
import type {
  CSSProperties,
  FormEvent,
  PointerEvent as ReactPointerEvent,
} from "react";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Button, Input } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EventChipIcon,
  NOW_COLOR,
} from "@/components/layout/desktop_calendar_agenda_parts";
import {
  DEFAULT_DRAFT_MINUTES,
  HOUR_HEIGHT,
  MINUTES_PER_DAY,
  MIN_EVENT_MINUTES,
  SNAP_MINUTES,
  clamp_minute,
  date_at_minute,
  minute_to_offset,
  minutes_into_day,
  offset_to_minute,
  snap_minute,
  type DayLayout,
  type TimedPlacement,
} from "@/components/layout/desktop_calendar_timeline_layout";
import {
  is_over_event,
  is_settled_event,
  safe_color,
} from "@/components/layout/desktop_calendar_days";

const CANCELED_COLOR = "#9aa0a6";
const GUTTER_WIDTH = 84;
const LABEL_CLEARANCE = 12;
const VISIBLE_ALL_DAY = 2;
const COMPACT_HEIGHT = 36;
const ROOMY_HEIGHT = 60;
const DRAG_THRESHOLD_PX = 4;
const NOW_LABEL_CLEARANCE_MINUTES = 25;

export interface DraftRange {
  start_minute: number;
  end_minute: number;
}

export interface TimelineFormatters {
  time: Intl.DateTimeFormat;
  hour: Intl.DateTimeFormat;
}

function event_color_style(color: string): CSSProperties {
  const fill = event_fill_color(color);

  return {
    "--cal_color": fill,
    "--cal_dark_color": event_fill_color(color, true),
    "--cal_ink": event_ink_color(fill),
  } as CSSProperties;
}

function is_past_event(
  event: DecryptedCalendarEvent,
  now: Date,
  fades_past: boolean,
): boolean {
  return (
    is_settled_event(event) ||
    (fades_past && is_over_event(event, now.getTime()))
  );
}

function event_state_class(
  event: DecryptedCalendarEvent,
  now: Date,
  fades_past: boolean,
): string {
  return [
    is_past_event(event, now, fades_past) && "calendar_panel_event_past",
    is_tentative_event(event) && "calendar_panel_event_tentative",
    is_unanswered_event(event) && "calendar_panel_event_unanswered",
  ]
    .filter(Boolean)
    .join(" ");
}

function event_title(event: DecryptedCalendarEvent, fallback: string): string {
  return event.title.trim() || fallback;
}

export function format_minute_range(
  day: Date,
  range: DraftRange,
  formatters: TimelineFormatters,
): string {
  const start = formatters.time.format(date_at_minute(day, range.start_minute));
  const end = formatters.time.format(date_at_minute(day, range.end_minute));

  return `${start} - ${end}`;
}

interface AllDayStripProps {
  events: DecryptedCalendarEvent[];
  now: Date;
  fades_past?: boolean;
  color_of: (event: DecryptedCalendarEvent) => string;
  on_open: (event: DecryptedCalendarEvent) => void;
  is_embedded?: boolean;
}

export function AllDayStrip({
  events,
  now,
  fades_past = true,
  color_of,
  on_open,
  is_embedded = false,
}: AllDayStripProps) {
  const { t } = use_i18n();
  const [is_expanded, set_is_expanded] = useState(false);

  if (events.length === 0) return null;

  const overflow = events.length - VISIBLE_ALL_DAY;
  const shown =
    is_expanded || overflow <= 1 ? events : events.slice(0, VISIBLE_ALL_DAY);

  return (
    <div
      aria-label={t("calendar.all_day")}
      className={
        is_embedded
          ? "flex min-w-0 flex-1"
          : "flex flex-shrink-0 border-b border-edge-secondary py-1.5 pe-3"
      }
      data-testid="desktop_calendar_all_day"
      role="group"
    >
      {!is_embedded && (
        <span
          className="flex-shrink-0 whitespace-nowrap ps-4 pt-[8px] text-start text-[12px] font-medium leading-none text-txt-muted"
          style={{ width: GUTTER_WIDTH }}
        >
          {t("calendar.all_day")}
        </span>
      )}
      <ul className="flex min-w-0 flex-1 flex-col gap-1">
        {shown.map((event) => {
          const color =
            event.status === "cancelled" ? CANCELED_COLOR : color_of(event);

          return (
            <li key={`${event.id}-${event.starts_at}`}>
              <button
                className={`calendar_panel_event flex h-7 w-full min-w-0 items-center gap-1.5 px-2.5 text-start text-[13px] font-semibold ${event_state_class(event, now, fades_past)}`}
                data-event-id={event.id}
                style={event_color_style(color)}
                title={event_title(event, t("calendar.untitled_event"))}
                type="button"
                onClick={() => on_open(event)}
              >
                <EventChipIcon event={event} />
                <span className="truncate">
                  {event_title(event, t("calendar.untitled_event"))}
                </span>
              </button>
            </li>
          );
        })}
        {overflow > 1 && (
          <li>
            <button
              aria-expanded={is_expanded}
              className="flex h-6 items-center rounded-[6px] px-2 text-[12px] font-medium text-txt-secondary transition-colors duration-150 hover:bg-[var(--aster-hover)] hover:text-txt-primary focus:outline-none focus-visible:shadow-[0_0_0_2px_var(--accent-color)]"
              type="button"
              onClick={() => set_is_expanded((value) => !value)}
            >
              {is_expanded
                ? t("calendar.panel_show_less")
                : t("calendar.more_events", { count: overflow })}
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}

interface TimelineChipProps {
  placement: TimedPlacement;
  now: Date;
  fades_past: boolean;
  color: string;
  formatters: TimelineFormatters;
  on_open: (event: DecryptedCalendarEvent) => void;
}

function TimelineChip({
  placement,
  now,
  fades_past,
  color,
  formatters,
  on_open,
}: TimelineChipProps) {
  const { t } = use_i18n();
  const { event, start_minute, end_minute, column, column_count } = placement;
  const visual_end = Math.min(
    MINUTES_PER_DAY,
    Math.max(end_minute, start_minute + MIN_EVENT_MINUTES),
  );
  const top = minute_to_offset(start_minute) + 1;
  const height = Math.max(18, minute_to_offset(visual_end - start_minute) - 3);
  const title = event_title(event, t("calendar.untitled_event"));
  const time = formatters.time.format(new Date(event.starts_at));
  const ends_at = new Date(event.ends_at);
  const range = Number.isNaN(ends_at.getTime())
    ? time
    : `${time} - ${formatters.time.format(ends_at)}`;
  const location = (event.location ?? "").trim();
  const is_compact = height < COMPACT_HEIGHT;
  const width = 100 / column_count;
  const is_shared_row = column_count > 1;
  const meta = is_compact
    ? is_shared_row
      ? null
      : time
    : is_shared_row
      ? time
      : range;

  return (
    <li
      className="absolute"
      style={{
        top,
        height,
        insetInlineStart: `${column * width}%`,
        width: `calc(${width}% - 1px)`,
      }}
    >
      <button
        aria-label={`${title}, ${range}`}
        className={`calendar_panel_event flex h-full w-full min-w-0 overflow-hidden ps-2 pe-[5px] text-start ${
          is_compact ? "items-center gap-1.5" : "flex-col gap-px py-1"
        } ${event_state_class(event, now, fades_past)}`}
        data-event-id={event.id}
        style={event_color_style(color)}
        title={
          location ? `${title}\n${range}\n${location}` : `${title}\n${range}`
        }
        type="button"
        onClick={() => on_open(event)}
      >
        <span
          className={`flex min-w-0 items-center gap-1 text-[13px] font-semibold leading-[17px] ${
            is_compact ? "flex-shrink" : ""
          }`}
        >
          <EventChipIcon event={event} />
          <span className="truncate">{title}</span>
        </span>
        {meta && (
          <span
            className={`calendar_panel_event_meta truncate text-[12px] leading-[15px] tabular-nums ${
              is_compact ? "flex-shrink-0" : ""
            }`}
            dir="ltr"
          >
            {meta}
          </span>
        )}
        {!is_compact && height >= ROOMY_HEIGHT && location && (
          <span className="calendar_panel_event_meta truncate text-[12px] leading-[15px]">
            {location}
          </span>
        )}
      </button>
    </li>
  );
}

interface DayTimelineProps {
  day: Date;
  now: Date;
  fades_past?: boolean;
  is_today: boolean;
  layout: DayLayout;
  scroll_minute: number;
  scroll_token?: number;
  bottom_inset?: number;
  formatters: TimelineFormatters;
  draft: DraftRange | null;
  draft_title: string;
  draft_color: string;
  color_of: (event: DecryptedCalendarEvent) => string;
  on_open: (event: DecryptedCalendarEvent) => void;
  on_draft: (range: DraftRange) => void;
  on_draft_preview: (range: DraftRange | null) => void;
}

interface DragState {
  pointer_id: number;
  origin_y: number;
  anchor_minute: number;
  has_moved: boolean;
}

export function DayTimeline({
  day,
  now,
  fades_past = true,
  is_today,
  layout,
  scroll_minute,
  scroll_token = 0,
  bottom_inset = 0,
  formatters,
  draft,
  draft_title,
  draft_color,
  color_of,
  on_open,
  on_draft,
  on_draft_preview,
}: DayTimelineProps) {
  const { t } = use_i18n();
  const scroll_ref = useRef<HTMLDivElement | null>(null);
  const area_ref = useRef<HTMLDivElement | null>(null);
  const drag_ref = useRef<DragState | null>(null);
  const day_key = day.getTime();
  const hours = useMemo(
    () =>
      Array.from({ length: 24 }, (_, hour) => ({
        hour,
        label: formatters.hour.format(date_at_minute(day, hour * 60)),
      })),
    [day, formatters],
  );
  const now_minute = is_today ? clamp_minute(minutes_into_day(now, day)) : -1;
  const draft_height = draft
    ? Math.max(18, minute_to_offset(draft.end_minute - draft.start_minute) - 3)
    : 0;
  const is_draft_compact = draft_height < COMPACT_HEIGHT;

  useLayoutEffect(() => {
    const node = scroll_ref.current;

    if (!node) return;
    node.scrollTop = Math.max(
      0,
      minute_to_offset(Math.floor(scroll_minute / 60) * 60) - LABEL_CLEARANCE,
    );
  }, [day_key, scroll_token, scroll_minute]);

  const draft_start = draft?.start_minute;
  const draft_end = draft?.end_minute;

  useEffect(() => {
    const node = scroll_ref.current;

    if (!node || draft_start === undefined || draft_end === undefined) return;

    const reveal = () => {
      const top = minute_to_offset(draft_start);
      const bottom = minute_to_offset(draft_end);
      const margin = HOUR_HEIGHT / 2;

      if (top < node.scrollTop) {
        node.scrollTop = Math.max(0, top - margin);
      } else if (bottom > node.scrollTop + node.clientHeight - bottom_inset) {
        node.scrollTop = Math.min(
          top - margin,
          bottom + margin - node.clientHeight + bottom_inset,
        );
      }
    };

    reveal();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(reveal);

    observer.observe(node);

    return () => observer.disconnect();
  }, [draft_start, draft_end, bottom_inset]);

  const minute_at = (client_y: number): number => {
    const rect = area_ref.current?.getBoundingClientRect();

    if (!rect) return 0;

    return offset_to_minute(client_y - rect.top);
  };

  const range_from = (anchor: number, pointer: number): DraftRange => {
    const low = Math.min(anchor, pointer);
    const high = Math.max(anchor, pointer);
    const start = snap_minute(low);
    let end = clamp_minute(Math.ceil(high / SNAP_MINUTES) * SNAP_MINUTES);

    if (end - start < SNAP_MINUTES) end = start + SNAP_MINUTES;
    if (end > MINUTES_PER_DAY) {
      return {
        start_minute: MINUTES_PER_DAY - SNAP_MINUTES,
        end_minute: MINUTES_PER_DAY,
      };
    }

    return { start_minute: start, end_minute: end };
  };

  const handle_pointer_down = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    if (event.target !== event.currentTarget) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag_ref.current = {
      pointer_id: event.pointerId,
      origin_y: event.clientY,
      anchor_minute: minute_at(event.clientY),
      has_moved: false,
    };
  };

  const handle_pointer_move = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = drag_ref.current;

    if (!drag || drag.pointer_id !== event.pointerId) return;
    if (!drag.has_moved) {
      if (Math.abs(event.clientY - drag.origin_y) < DRAG_THRESHOLD_PX) return;
      drag.has_moved = true;
    }
    on_draft_preview(range_from(drag.anchor_minute, minute_at(event.clientY)));
  };

  const handle_pointer_up = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = drag_ref.current;

    if (!drag || drag.pointer_id !== event.pointerId) return;
    drag_ref.current = null;

    if (drag.has_moved) {
      on_draft(range_from(drag.anchor_minute, minute_at(event.clientY)));

      return;
    }

    const start = snap_minute(drag.anchor_minute);
    const bounded = Math.min(start, MINUTES_PER_DAY - DEFAULT_DRAFT_MINUTES);

    on_draft({
      start_minute: bounded,
      end_minute: bounded + DEFAULT_DRAFT_MINUTES,
    });
  };

  const handle_pointer_cancel = () => {
    if (!drag_ref.current) return;
    drag_ref.current = null;
    on_draft_preview(null);
  };

  return (
    <div
      ref={scroll_ref}
      className="calendar_panel_scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
      data-testid="desktop_calendar_timeline"
      style={bottom_inset > 0 ? { paddingBottom: bottom_inset } : undefined}
    >
      <div
        className="relative"
        style={{ height: HOUR_HEIGHT * 24 + 28, paddingTop: 10 }}
      >
        <div className="relative" style={{ height: HOUR_HEIGHT * 24 }}>
          {hours.map(({ hour, label }) => (
            <div
              key={hour}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 flex"
              style={{ top: hour * HOUR_HEIGHT }}
            >
              <span
                className="relative h-0 flex-shrink-0"
                style={{ width: GUTTER_WIDTH }}
              >
                {hour > 0 &&
                  Math.abs(hour * 60 - now_minute) >=
                    NOW_LABEL_CLEARANCE_MINUTES && (
                    <span className="absolute start-4 top-0 -translate-y-1/2 whitespace-nowrap text-[12px] font-medium leading-none tabular-nums text-txt-muted">
                      {label}
                    </span>
                  )}
              </span>
              <span className="calendar_panel_gridline h-px flex-1 me-3" />
            </div>
          ))}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 flex"
            data-testid="desktop_calendar_day_end"
            style={{ top: HOUR_HEIGHT * 24 }}
          >
            <span className="flex-shrink-0" style={{ width: GUTTER_WIDTH }} />
            <span className="calendar_panel_gridline h-px flex-1 me-3" />
          </div>
          <div
            ref={area_ref}
            aria-label={t("calendar.panel_timeline_hint")}
            className="calendar_panel_area absolute inset-y-0 end-3 cursor-cell touch-none select-none"
            data-testid="desktop_calendar_grid"
            role="presentation"
            style={{ insetInlineStart: GUTTER_WIDTH }}
            onPointerCancel={handle_pointer_cancel}
            onPointerDown={handle_pointer_down}
            onPointerMove={handle_pointer_move}
            onPointerUp={handle_pointer_up}
          >
            <ul className="pointer-events-none absolute inset-0 [&>li>button]:pointer-events-auto">
              {layout.timed.map((placement) => (
                <TimelineChip
                  key={`${placement.event.id}-${placement.event.starts_at}`}
                  color={
                    placement.event.status === "cancelled"
                      ? CANCELED_COLOR
                      : color_of(placement.event)
                  }
                  fades_past={fades_past}
                  formatters={formatters}
                  now={now}
                  placement={placement}
                  on_open={on_open}
                />
              ))}
            </ul>
            {draft && (
              <div
                aria-hidden="true"
                className={`calendar_panel_draft pointer-events-none absolute inset-x-0 flex overflow-hidden px-2 ${
                  is_draft_compact
                    ? "items-center gap-1.5"
                    : "flex-col gap-px py-1"
                }`}
                data-testid="desktop_calendar_draft"
                style={{
                  ...event_color_style(draft_color),
                  top: minute_to_offset(draft.start_minute) + 1,
                  height: draft_height,
                }}
              >
                <span className="min-w-0 truncate text-[13px] font-semibold leading-[17px]">
                  {draft_title.trim() || t("calendar.untitled_event")}
                </span>
                <span
                  className="calendar_panel_event_meta flex-shrink-0 truncate text-[12px] leading-[15px] tabular-nums"
                  dir="ltr"
                >
                  {format_minute_range(day, draft, formatters)}
                </span>
              </div>
            )}
          </div>
          {now_minute >= 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 z-[2] flex h-0 items-center"
              data-testid="desktop_calendar_now_line"
              style={{ top: minute_to_offset(now_minute) }}
            >
              <span
                className="relative h-0 flex-shrink-0"
                style={{ width: GUTTER_WIDTH }}
              >
                <span
                  className="calendar_panel_now_label absolute start-4 top-0 -translate-y-1/2 whitespace-nowrap text-[12px] font-semibold leading-none tabular-nums"
                  dir="ltr"
                >
                  {formatters.time.format(now)}
                </span>
              </span>
              <span className="flex h-0 flex-1 items-center me-3">
                <span
                  className="-ms-[5px] h-2.5 w-2.5 flex-shrink-0 rounded-full"
                  style={{
                    backgroundColor: NOW_COLOR,
                    boxShadow: "0 0 0 2px var(--bg-primary)",
                  }}
                />
                <span
                  className="h-0.5 flex-1"
                  style={{ backgroundColor: NOW_COLOR }}
                />
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface QuickCreateProps {
  day: Date;
  range: DraftRange;
  calendars: DecryptedCalendar[];
  default_calendar_id: string;
  formatters: TimelineFormatters;
  date_label: string;
  on_cancel: () => void;
  on_title_change?: (title: string) => void;
  on_save: (input: {
    title: string;
    calendar_id: string;
    range: DraftRange;
  }) => Promise<boolean>;
  on_height_change?: (height: number) => void;
}

export function QuickCreate({
  day,
  range,
  calendars,
  default_calendar_id,
  formatters,
  date_label,
  on_cancel,
  on_title_change,
  on_save,
  on_height_change,
}: QuickCreateProps) {
  const { t } = use_i18n();
  const input_ref = useRef<HTMLInputElement | null>(null);
  const form_ref = useRef<HTMLFormElement | null>(null);
  const [title, set_title] = useState("");
  const [calendar_id, set_calendar_id] = useState(default_calendar_id);
  const [is_saving, set_is_saving] = useState(false);
  const [has_failed, set_has_failed] = useState(false);
  const selected_calendar = calendars.find((item) => item.id === calendar_id);

  use_escape_layer(true, on_cancel, "calendar_panel_quick_create", false);

  useEffect(() => {
    input_ref.current?.focus();
  }, []);

  useLayoutEffect(() => {
    const node = form_ref.current;

    if (!node || !on_height_change) return;

    const report = () => on_height_change(node.offsetHeight);

    report();
    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(report);

    observer?.observe(node);

    return () => {
      observer?.disconnect();
      on_height_change(0);
    };
  }, [on_height_change]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (is_saving || !calendar_id) return;

    set_is_saving(true);
    set_has_failed(false);

    const ok = await on_save({ title: title.trim(), calendar_id, range });

    if (!ok) {
      set_is_saving(false);
      set_has_failed(true);
    }
  };

  return (
    <form
      ref={form_ref}
      aria-label={t("calendar.new_event")}
      className="calendar_panel_quick_create absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2.5 border-t border-edge-secondary bg-surf-primary px-3 pb-3 pt-2.5"
      data-testid="desktop_calendar_quick_create"
      onSubmit={submit}
    >
      <div className="flex flex-col gap-1">
        <Input
          ref={input_ref}
          aria-label={t("calendar.event_title")}
          disabled={is_saving}
          maxLength={500}
          placeholder={t("calendar.event_title_placeholder")}
          value={title}
          onChange={(event) => {
            set_title(event.target.value);
            on_title_change?.(event.target.value);
          }}
        />
        <p className="flex min-w-0 items-center gap-3 px-1 text-[12px] text-txt-secondary">
          <span className="truncate">{date_label}</span>
          <span className="flex-shrink-0 tabular-nums" dir="ltr">
            {format_minute_range(day, range, formatters)}
          </span>
        </p>
      </div>
      {calendars.length > 1 && (
        <Select
          disabled={is_saving}
          value={calendar_id}
          onValueChange={set_calendar_id}
        >
          <SelectTrigger
            aria-label={t("calendar.calendar")}
            className="h-9 w-full font-normal"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    safe_color(selected_calendar?.color) ??
                    "var(--accent-color)",
                }}
              />
              <SelectValue />
            </span>
          </SelectTrigger>
          <SelectContent>
            {calendars.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      {has_failed && (
        <p className="px-1 text-[12px] text-[var(--color-danger)]" role="alert">
          {t("calendar.panel_save_failed")}
        </p>
      )}
      <div className="flex items-center justify-end gap-2">
        <Button
          disabled={is_saving}
          size="sm"
          type="button"
          variant="ghost"
          onClick={on_cancel}
        >
          {t("common.cancel")}
        </Button>
        <Button disabled={is_saving} size="sm" type="submit" variant="depth">
          {t("common.save")}
        </Button>
      </div>
    </form>
  );
}
