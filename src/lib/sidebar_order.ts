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
import {
  SIDEBAR_SECTION_IDS,
  is_sidebar_item_hidden,
  resolve_sidebar_section_order,
  sanitize_sidebar_hidden_items,
  type SidebarSectionId,
} from "@/lib/sidebar_layout";

export const SIDEBAR_MORE_ID = "more";

export const DEFAULT_SIDEBAR_ORDER = [
  "inbox",
  "sent",
  "scheduled",
  "snoozed",
  "drafts",
  "contacts",
  "more",
  "starred",
  "all",
  "archive",
  "spam",
  "trash",
  "subscriptions",
  "folders",
  "labels",
  "aliases",
] as const;

export type SidebarOrderId = (typeof DEFAULT_SIDEBAR_ORDER)[number];
export type SidebarBlockId = Exclude<SidebarSectionId, "mail">;
export type SidebarMailItemId = Exclude<
  SidebarOrderId,
  SidebarBlockId | "more"
>;

export type SidebarSegment =
  | { kind: "section"; id: SidebarBlockId }
  | {
      kind: "items";
      id: string;
      items: SidebarMailItemId[];
      more: SidebarMailItemId[];
    };

const KNOWN_IDS = new Set<string>(DEFAULT_SIDEBAR_ORDER);
const BLOCK_IDS = new Set<string>(
  SIDEBAR_SECTION_IDS.filter((id) => id !== "mail"),
);

export function is_sidebar_block(id: string): id is SidebarBlockId {
  return BLOCK_IDS.has(id);
}

function sections_in(order: readonly SidebarOrderId[]): SidebarSectionId[] {
  return order.flatMap((id): SidebarSectionId[] => {
    if (id === "inbox") return ["mail"];

    return is_sidebar_block(id) ? [id] : [];
  });
}

function group_by_section(
  order: readonly SidebarOrderId[],
  sections: readonly SidebarSectionId[],
): SidebarOrderId[] {
  const mail_items = order.filter((id) => !is_sidebar_block(id));

  return sections.flatMap((id): SidebarOrderId[] =>
    id === "mail" ? mail_items : [id],
  );
}

function with_missing_ids(listed: SidebarOrderId[]): SidebarOrderId[] {
  const result = [...listed];

  DEFAULT_SIDEBAR_ORDER.forEach((id, index) => {
    if (result.includes(id)) return;
    const previous = DEFAULT_SIDEBAR_ORDER.slice(0, index)
      .reverse()
      .find((candidate) => result.includes(candidate));

    result.splice(previous ? result.indexOf(previous) + 1 : 0, 0, id);
  });

  return result;
}

export function resolve_sidebar_order(
  item_order: unknown,
  section_order: unknown,
): SidebarOrderId[] {
  const sections = resolve_sidebar_section_order(section_order);
  const listed = sanitize_sidebar_hidden_items(item_order).filter(
    (id): id is SidebarOrderId => KNOWN_IDS.has(id),
  );

  if (listed.length === 0) {
    return group_by_section(DEFAULT_SIDEBAR_ORDER, sections);
  }

  const order = with_missing_ids(listed);
  const is_in_step = sections_in(order).every(
    (id, index) => id === sections[index],
  );

  return is_in_step ? order : group_by_section(order, sections);
}

export function section_order_for(
  order: readonly SidebarOrderId[],
  saved_section_order: readonly string[],
): string[] {
  const sections = sections_in(order);
  const known = new Set<string>(SIDEBAR_SECTION_IDS);
  let next = 0;
  const kept = saved_section_order.map((id) =>
    known.has(id) ? sections[next++] : id,
  );

  return [...kept, ...sections.slice(next)];
}

function more_group_bounds(order: readonly SidebarOrderId[]) {
  const more = order.indexOf(SIDEBAR_MORE_ID);

  return { more, end: more + 1 + ids_under_more(order).size };
}

function move_more_with_its_items(
  order: readonly SidebarOrderId[],
  before: SidebarOrderId | undefined,
): SidebarOrderId[] {
  const { more, end } = more_group_bounds(order);
  const group = order.slice(more, end);
  const rest = [...order.slice(0, more), ...order.slice(end)];
  let at = before ? rest.indexOf(before) + 1 : 0;

  while (at < rest.length && !is_sidebar_block(rest[at])) at += 1;
  rest.splice(at, 0, ...group);

  return rest;
}

export function move_in_sidebar_order(
  order: readonly SidebarOrderId[],
  id: SidebarOrderId,
  to: number,
  direction: -1 | 0 | 1 = 0,
): SidebarOrderId[] {
  const from = order.indexOf(id);

  if (from < 0) return [...order];

  const next = order.filter((entry) => entry !== id);
  let at = Math.max(0, Math.min(to, next.length));

  if (id === SIDEBAR_MORE_ID) {
    const passed = next.slice(Math.min(from, at), Math.max(from, at));

    if (passed.some(is_sidebar_block)) {
      return move_more_with_its_items(order, next[at - 1]);
    }
  }

  if (is_sidebar_block(id)) {
    const { more, end } = more_group_bounds(next);

    if (at > more && at < end) {
      const goes_above = direction === 0 ? at - more < end - at : direction < 0;

      at = goes_above ? more : end;
    }
  }

  next.splice(at, 0, id);

  return next;
}

export function ids_under_more(
  order: readonly SidebarOrderId[],
): Set<SidebarOrderId> {
  const start = order.indexOf(SIDEBAR_MORE_ID) + 1;
  const after = order.slice(start);
  const end = after.findIndex(is_sidebar_block);

  return new Set(end < 0 ? after : after.slice(0, end));
}

export function is_default_sidebar_order(
  order: readonly SidebarOrderId[],
): boolean {
  return order.every((id, index) => id === DEFAULT_SIDEBAR_ORDER[index]);
}

export function sidebar_segments(
  order: readonly SidebarOrderId[],
  hidden: unknown,
): SidebarSegment[] {
  const under_more = ids_under_more(order);
  const segments: SidebarSegment[] = [];

  for (const id of order) {
    if (id === SIDEBAR_MORE_ID || is_sidebar_item_hidden(hidden, id)) continue;
    if (is_sidebar_block(id)) {
      segments.push({ kind: "section", id });
      continue;
    }

    const last = segments.at(-1);
    const segment =
      last?.kind === "items"
        ? last
        : { kind: "items" as const, id: `items_${id}`, items: [], more: [] };

    if (segment !== last) segments.push(segment);
    (under_more.has(id) ? segment.more : segment.items).push(
      id as SidebarMailItemId,
    );
  }

  return segments;
}
