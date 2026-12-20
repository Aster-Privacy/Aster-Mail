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
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  app_locale,
  date_from_zoned_parts,
  get_zoned_parts,
  local_date_key,
  zoned_add_days,
} from "@/utils/date_format";
import {
  same_sort_text,
  texts_in_sort_order,
} from "@/services/mail_sort/sort_keys";
import { get_first_week_day } from "@/utils/search_operators/dates";

export const MAIL_DATE_GROUP_KEYS = [
  "today",
  "yesterday",
  "this_week",
  "last_week",
  "this_month",
  "last_month",
  "older",
] as const;

export type MailDateGroupKey = (typeof MAIL_DATE_GROUP_KEYS)[number];

export type MailSenderGroupKey = `sender:${string}`;

export type MailListGroupKey = MailDateGroupKey | MailSenderGroupKey;

export type MailListGroupBy = "date" | "sender";

export interface MailDateGroup<T> {
  key: MailListGroupKey;
  label?: string;
  items: T[];
}

export function is_sender_group_key(
  key: MailListGroupKey,
): key is MailSenderGroupKey {
  return key.startsWith("sender:");
}

function group_starts(now: Date): [number, MailDateGroupKey][] {
  const parts = get_zoned_parts(now);
  const today = date_from_zoned_parts({ ...parts, hours: 0, minutes: 0 });
  const weekday = new Date(
    Date.UTC(parts.year, parts.month - 1, parts.day),
  ).getUTCDay();
  const days_into_week = (weekday - get_first_week_day() + 7) % 7;
  const week = zoned_add_days(today, -days_into_week);
  const month_start = { ...parts, day: 1, hours: 0, minutes: 0 };

  return [
    [today.getTime(), "today"],
    [zoned_add_days(today, -1).getTime(), "yesterday"],
    [week.getTime(), "this_week"],
    [zoned_add_days(week, -7).getTime(), "last_week"],
    [date_from_zoned_parts(month_start).getTime(), "this_month"],
    [
      date_from_zoned_parts({
        ...month_start,
        month: parts.month - 1,
      }).getTime(),
      "last_month",
    ],
  ];
}

function key_for(time: number, starts: [number, MailDateGroupKey][]) {
  if (Number.isNaN(time)) return "older";

  for (const [start, key] of starts) {
    if (time >= start) return key;
  }

  return "older";
}

export function mail_date_group_key(
  timestamp: string,
  now: Date,
): MailDateGroupKey {
  return key_for(new Date(timestamp).getTime(), group_starts(now));
}

interface DatedItem {
  raw_timestamp?: string;
}

function smooth_ranks(raw: number[], direction: 1 | -1): number[] | null {
  const last = raw.length - 1;
  const step = (to: number, from: number) => (to - from) * direction;
  const ranks = [...raw];

  if (last > 0 && step(raw[1], raw[0]) < 0) ranks[0] = raw[1];

  for (let i = 1; i <= last; i++) {
    const previous = ranks[i - 1];

    if (step(raw[i], previous) >= 0) {
      const isolated =
        i < last &&
        step(raw[i + 1], raw[i]) < 0 &&
        step(raw[i + 1], previous) >= 0 &&
        (i + 1 === last || step(raw[i + 2], raw[i + 1]) >= 0);

      if (isolated) ranks[i] = previous;
      continue;
    }

    const stray_last =
      i === last && (i < 2 || step(raw[i - 1], ranks[i - 2]) >= 0);

    if (!stray_last) return null;
    ranks[i] = previous;
  }

  return ranks;
}

export function group_by_mail_date<T extends DatedItem>(
  items: T[],
  now: Date,
  { oldest_first = false }: { oldest_first?: boolean } = {},
): MailDateGroup<T>[] | null {
  if (items.length === 0) return [];

  const starts = group_starts(now);
  const raw: number[] = [];

  for (const item of items) {
    if (!item.raw_timestamp) return null;
    const time = new Date(item.raw_timestamp).getTime();

    if (Number.isNaN(time)) return null;
    raw.push(MAIL_DATE_GROUP_KEYS.indexOf(key_for(time, starts)));
  }

  const ranks = smooth_ranks(raw, oldest_first ? -1 : 1);

  if (!ranks) return null;
  const groups: MailDateGroup<T>[] = [];

  ranks.forEach((rank, index) => {
    const key = MAIL_DATE_GROUP_KEYS[rank];
    const current = groups[groups.length - 1];

    if (current?.key === key) {
      current.items.push(items[index]);
    } else {
      groups.push({ key, items: [items[index]] });
    }
  });

  return groups;
}

interface SenderItem {
  sender_sort_text?: string;
}

function sender_key_base(text: string, locale: string | undefined): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/#/g, "")
    .toLocaleLowerCase(locale);
}

export function group_by_mail_sender<T extends SenderItem>(
  items: T[],
  locale: string | undefined = app_locale(),
): MailDateGroup<T>[] {
  const groups: MailDateGroup<T>[] = [];
  const runs = new Map<string, number>();

  for (const item of items) {
    const text = (item.sender_sort_text ?? "").trim();
    const current = groups[groups.length - 1];

    if (current && same_sort_text(current.label ?? "", text, locale)) {
      current.items.push(item);
      continue;
    }

    const base = sender_key_base(text, locale);
    const run = (runs.get(base) ?? 0) + 1;

    runs.set(base, run);
    groups.push({
      key: `sender:${base}${run > 1 ? `#${run}` : ""}`,
      label: text,
      items: [item],
    });
  }

  return groups;
}

export interface MailDateGroupsState<T> {
  groups: MailDateGroup<T>[] | null;
  collapsed: ReadonlySet<MailListGroupKey>;
  visible: T[];
  toggle: (key: MailListGroupKey) => void;
}

interface MailDateGroupsOptions {
  by?: MailListGroupBy;
  now?: Date;
  oldest_first?: boolean;
  reveal?: (string | null | undefined)[];
  scope?: string;
}

const NO_COLLAPSED_GROUPS: ReadonlySet<MailListGroupKey> = new Set();

export function use_mail_date_groups<
  T extends DatedItem & SenderItem & { id: string },
>(
  items: T[],
  enabled: boolean,
  options: MailDateGroupsOptions = {},
): MailDateGroupsState<T> {
  const scope = options.scope ?? "";
  const [collapsed_state, set_collapsed_state] = useState<{
    scope: string;
    keys: ReadonlySet<MailListGroupKey>;
  }>(() => ({ scope, keys: NO_COLLAPSED_GROUPS }));
  const collapsed =
    collapsed_state.scope === scope
      ? collapsed_state.keys
      : NO_COLLAPSED_GROUPS;
  const set_collapsed = useCallback(
    (
      update: (
        prev: ReadonlySet<MailListGroupKey>,
      ) => ReadonlySet<MailListGroupKey>,
    ) => {
      set_collapsed_state((prev) => {
        const base = prev.scope === scope ? prev.keys : NO_COLLAPSED_GROUPS;
        const keys = update(base);

        return keys === prev.keys && prev.scope === scope
          ? prev
          : { scope, keys };
      });
    },
    [scope],
  );
  const fixed_now = options.now?.getTime();
  const oldest_first = options.oldest_first === true;
  const by = options.by ?? "date";
  const today = local_date_key(new Date(fixed_now ?? Date.now()));

  const groups = useMemo(() => {
    if (!enabled) return null;

    if (
      by === "sender" &&
      texts_in_sort_order(
        items.map((item) => (item.sender_sort_text ?? "").trim()),
        oldest_first ? "oldest_first" : "newest_first",
        app_locale(),
      )
    ) {
      return group_by_mail_sender(items);
    }

    return today
      ? group_by_mail_date(items, new Date(fixed_now ?? Date.now()), {
          oldest_first,
        })
      : null;
  }, [items, enabled, by, today, fixed_now, oldest_first]);

  const visible = useMemo(() => {
    if (!groups || collapsed.size === 0) return items;

    return groups.flatMap((group) =>
      collapsed.has(group.key) ? [] : group.items,
    );
  }, [groups, collapsed, items]);

  const toggle = useCallback(
    (key: MailListGroupKey) => {
      set_collapsed((prev) => {
        const next = new Set(prev);

        if (!next.delete(key)) next.add(key);

        return next;
      });
    },
    [set_collapsed],
  );

  const reveal_key = (options.reveal ?? []).filter(Boolean).join("\n");
  const revealed_ref = useRef({ key: "", done: new Set<string>() });

  useEffect(() => {
    if (revealed_ref.current.key !== reveal_key) {
      revealed_ref.current = { key: reveal_key, done: new Set() };
    }
    if (!reveal_key || !groups) return;
    const { done } = revealed_ref.current;
    const holding: MailListGroupKey[] = [];

    for (const id of reveal_key.split("\n")) {
      if (done.has(id)) continue;
      const group = groups.find((g) => g.items.some((item) => item.id === id));

      if (!group) continue;
      done.add(id);
      holding.push(group.key);
    }

    if (holding.length === 0) return;
    set_collapsed((prev) => {
      if (!holding.some((key) => prev.has(key))) return prev;
      const next = new Set(prev);

      for (const key of holding) next.delete(key);

      return next;
    });
  }, [reveal_key, groups, set_collapsed]);

  return { groups, collapsed, visible, toggle };
}
