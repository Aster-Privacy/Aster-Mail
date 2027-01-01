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
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  Button,
  Island,
  IslandRow,
  IslandSection,
  SettingToggleRow,
} from "@aster/ui";
import {
  Bars2Icon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/16/solid";
import { QueueListIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import { use_drag_to_reorder } from "@/components/settings/behavior_section/use_drag_to_reorder";
import {
  SIDEBAR_ITEM_LABEL_KEYS,
  use_sidebar_layout_controls,
} from "@/components/settings/behavior_section/use_sidebar_layout_controls";
import {
  SIDEBAR_MORE_ID,
  ids_under_more,
  move_in_sidebar_order,
  type SidebarOrderId,
} from "@/lib/sidebar_order";

const ICON_BUTTON_CLASS =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-txt-muted outline-none transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] aria-disabled:pointer-events-none aria-disabled:opacity-30";

function mark_rows_under_more(
  rows: HTMLElement[],
  order: readonly SidebarOrderId[],
) {
  const held_at = rows.findIndex((row) => row.dataset.dragging);
  const held = rows[held_at]?.dataset.sidebarOrderId as
    SidebarOrderId | undefined;
  const next = held ? move_in_sidebar_order(order, held, held_at) : order;
  const under_more = ids_under_more(next);

  rows.forEach((row) => {
    if (under_more.has(row.dataset.sidebarOrderId as SidebarOrderId)) {
      row.dataset.underMore = "true";
    } else {
      delete row.dataset.underMore;
    }
  });
}

function SidebarOrderList() {
  const { t } = use_i18n();
  const layout = use_sidebar_layout_controls();
  const reduce_motion = useReducedMotion();
  const [draft, set_draft] = useState<SidebarOrderId[] | null>(null);
  const [announcement, set_announcement] = useState("");
  const saved_key = layout.order.join();
  const order = draft ?? layout.order;
  const under_more = ids_under_more(order);

  useEffect(() => set_draft(null), [saved_key]);

  const announce = (id: SidebarOrderId, next: SidebarOrderId[]) =>
    set_announcement(
      t("settings.sidebar_moved", {
        name: t(SIDEBAR_ITEM_LABEL_KEYS[id]),
        position: next.indexOf(id) + 1,
        total: next.length,
      }),
    );

  const { list_ref, start_drag, remember_positions } = use_drag_to_reorder({
    order_key: order.join(),
    should_animate: !reduce_motion,
    on_preview: (rows) => mark_rows_under_more(rows, order),
    on_drop: (from, to) => {
      const next = move_in_sidebar_order(order, order[from], to);

      set_draft(next);
      announce(order[from], next);
      window.setTimeout(() => layout.save_order(next), 0);
    },
  });

  const move_by = (id: SidebarOrderId, direction: -1 | 1) => {
    const next = move_in_sidebar_order(
      order,
      id,
      order.indexOf(id) + direction,
      direction,
    );

    if (next.join() === order.join()) return;
    remember_positions();
    announce(id, next);
    layout.save_order(next);
  };

  return (
    <Island>
      <div ref={list_ref} className="sidebar_order_list">
        {order.map((id, index) => {
          const name = t(SIDEBAR_ITEM_LABEL_KEYS[id]);
          const is_movable_only = id === "inbox" || id === SIDEBAR_MORE_ID;
          const is_hidden = layout.is_hidden(id);

          return (
            <div
              key={id}
              className="sidebar_order_row group"
              data-hidden-item={is_hidden || undefined}
              data-sidebar-order-id={id}
              data-under-more={under_more.has(id) || undefined}
              onPointerDown={(event) => {
                if (event.button !== 0 || event.pointerType !== "mouse") return;
                if (
                  (event.target as HTMLElement).closest(
                    "button, input, label, [role=switch]",
                  )
                )
                  return;
                event.preventDefault();
                start_drag(index, event.clientY);
              }}
            >
              <button
                aria-label={t("settings.sidebar_drag_handle", { name })}
                className={cn(ICON_BUTTON_CLASS, "sidebar_order_handle")}
                type="button"
                onKeyDown={(event) => {
                  const direction =
                    event.key === "ArrowUp"
                      ? -1
                      : event.key === "ArrowDown"
                        ? 1
                        : 0;

                  if (!direction) return;
                  event.preventDefault();
                  move_by(id, direction);
                }}
                onPointerDown={(event) => {
                  if (event.button !== 0) return;
                  event.preventDefault();
                  event.currentTarget.focus();
                  if (event.currentTarget.hasPointerCapture?.(event.pointerId))
                    event.currentTarget.releasePointerCapture(event.pointerId);
                  start_drag(index, event.clientY);
                }}
              >
                <Bars2Icon aria-hidden="true" className="h-4 w-4" />
              </button>
              <IslandRow
                className="min-w-0 flex-1"
                description={
                  id === "inbox"
                    ? t("settings.sidebar_mail_section_description")
                    : id === SIDEBAR_MORE_ID
                      ? t("settings.sidebar_more_description")
                      : undefined
                }
                label={name}
                toggle={
                  is_movable_only
                    ? undefined
                    : {
                        checked: !is_hidden,
                        on_change: (checked) => layout.set_hidden(id, !checked),
                        size: "lg",
                        aria_label: name,
                      }
                }
                trailing={
                  <span className="sidebar_order_moves flex items-center">
                    <button
                      aria-label={t("settings.sidebar_move_section_up", {
                        name,
                      })}
                      className={ICON_BUTTON_CLASS}
                      aria-disabled={index === 0}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        move_by(id, -1);
                      }}
                    >
                      <ChevronUpIcon aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      aria-label={t("settings.sidebar_move_section_down", {
                        name,
                      })}
                      className={ICON_BUTTON_CLASS}
                      aria-disabled={index === order.length - 1}
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        move_by(id, 1);
                      }}
                    >
                      <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </span>
                }
              />
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only" role="status">
        {announcement}
      </p>
    </Island>
  );
}

export function SidebarLayoutSetting() {
  const { t } = use_i18n();
  const layout = use_sidebar_layout_controls();

  return (
    <IslandSection
      bare
      description={t("settings.sidebar_layout_description")}
      icon={<QueueListIcon />}
      title={t("settings.sidebar_layout")}
    >
      <SidebarOrderList />

      {!layout.is_default && (
        <div className="flex justify-end">
          <Button size="sm" variant="outline" onClick={layout.reset}>
            {t("settings.reset_sidebar_layout")}
          </Button>
        </div>
      )}

      <Island>
        <SettingToggleRow
          checked={layout.show_all_folders}
          description={t("settings.sidebar_show_all_folders_description")}
          label={t("settings.sidebar_show_all_folders")}
          on_change={layout.set_show_all_folders}
        />
        <SettingToggleRow
          checked={layout.show_spam_unread}
          description={t("settings.sidebar_spam_unread_count_description")}
          label={t("settings.sidebar_spam_unread_count")}
          on_change={layout.set_show_spam_unread}
        />
        <SettingToggleRow
          checked={layout.show_label_unread}
          description={t("settings.sidebar_label_unread_count_description")}
          label={t("settings.sidebar_label_unread_count")}
          on_change={layout.set_show_label_unread}
        />
      </Island>
    </IslandSection>
  );
}
