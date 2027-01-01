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
import type { SidebarCountKind } from "@/components/common/sidebar_count";
import type { DragEvent, ElementType, ReactNode, RefObject } from "react";

import { Fragment, memo, useEffect, useRef, useState } from "react";
import {
  InboxIcon,
  StarIcon,
  PaperAirplaneIcon,
  DocumentTextIcon,
  ClockIcon,
  BellSnoozeIcon,
  ArchiveBoxIcon,
  ExclamationTriangleIcon,
  TrashIcon,
  UsersIcon,
  EnvelopeOpenIcon,
} from "@/components/icons/theme_icons";
import { SidebarNavRow } from "@aster/ui";
import { SidebarExpandRow } from "@/components/layout/sidebar/sidebar_section_controls";

import { AllMailIcon } from "@/components/common/icons";
import { CountBadge } from "@/components/common/count_badge";
import { SidebarRowTrailing } from "@/components/common/sidebar_row_trailing";
import { RailUnreadDot } from "@/components/common/rail_unread_dot";
import { NewTabTarget } from "@/components/layout/sidebar/new_tab_target";
import { use_i18n } from "@/lib/i18n/context";
import {
  resolve_sidebar_order,
  sidebar_segments,
  type SidebarMailItemId,
} from "@/lib/sidebar_order";
import { EmptyFolderContextMenu } from "@/components/layout/sidebar/empty_folder_context_menu";
import {
  request_empty_folder,
  type EmptyableFolder,
} from "@/components/email/inbox/empty_folder_request";
import {
  active_email_drag,
  is_email_drag,
  run_system_drop,
  use_category_drag_active,
} from "@/components/email/inbox/category_drag";
import {
  is_system_drop_target,
  system_drop_verdict,
} from "@/lib/system_drop_targets";
import { nav_icon } from "@/lib/nav_icon_pairs";

const DROP_OVER_CLASS =
  "[&_.sidebar-nav-btn]:!bg-brand/10 [&_.sidebar-nav-btn]:ring-2 [&_.sidebar-nav-btn]:ring-brand/60 forced-colors:[&_.sidebar-nav-btn]:outline-2 forced-colors:[&_.sidebar-nav-btn]:outline-solid forced-colors:[&_.sidebar-nav-btn]:outline-[Highlight]";

const SECTION_EXPAND_DELAY_MS = 600;

interface SidebarNavSectionProps {
  is_collapsed: boolean;
  effective_selected: string | null;
  stats: {
    inbox: number;
    unread: number;
    drafts: number;
    scheduled: number;
    snoozed: number;
    total_items: number;
    archived: number;
    spam: number;
    trash: number;
    contacts: number;
  };
  stats_loading?: boolean;
  section_collapsed: boolean;
  on_toggle_section: () => void;
  handle_nav_click: (callback: () => void) => void;
  set_selected_item: (item: string) => void;
  navigate: (path: string) => void;
  inbox_ref: RefObject<HTMLButtonElement>;
  sent_ref: RefObject<HTMLButtonElement>;
  scheduled_ref: RefObject<HTMLButtonElement>;
  snoozed_ref: RefObject<HTMLButtonElement>;
  drafts_ref: RefObject<HTMLButtonElement>;
  starred_ref: RefObject<HTMLButtonElement>;
  all_mail_ref: RefObject<HTMLButtonElement>;
  archive_ref: RefObject<HTMLButtonElement>;
  spam_ref: RefObject<HTMLButtonElement>;
  trash_ref: RefObject<HTMLButtonElement>;
  contacts_ref: RefObject<HTMLButtonElement>;
  subscriptions_ref: RefObject<HTMLButtonElement>;
  inbox_children_slot?: ReactNode;
  hidden_items?: string[];
  item_ids?: SidebarMailItemId[];
  more_ids?: SidebarMailItemId[];
  is_first?: boolean;
  spam_unread?: number | null;
}

interface NavItem {
  id: string;
  label: string;
  icon: ElementType;
  path: string;
  button_ref: RefObject<HTMLButtonElement>;
  count?: number;
  count_kind?: SidebarCountKind;
  hide_count?: boolean;
  on_after_navigate?: () => void;
  after?: ReactNode;
  empty_action?: { folder: EmptyableFolder; label: string };
}

export const SidebarNavSection = memo(function SidebarNavSection({
  is_collapsed,
  effective_selected,
  stats,
  stats_loading = false,
  spam_unread = null,
  section_collapsed,
  on_toggle_section,
  handle_nav_click,
  set_selected_item,
  navigate,
  inbox_ref,
  sent_ref,
  scheduled_ref,
  snoozed_ref,
  drafts_ref,
  starred_ref,
  all_mail_ref,
  archive_ref,
  spam_ref,
  trash_ref,
  contacts_ref,
  subscriptions_ref,
  inbox_children_slot,
  hidden_items,
  item_ids,
  more_ids,
  is_first = true,
}: SidebarNavSectionProps) {
  const { t } = use_i18n();
  const [drop_over_id, set_drop_over_id] = useState<string | null>(null);
  const drag_active = use_category_drag_active();
  const expand_timer_ref = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear_expand_timer = () => {
    if (expand_timer_ref.current === null) return;
    clearTimeout(expand_timer_ref.current);
    expand_timer_ref.current = null;
  };

  useEffect(() => {
    if (drag_active) return;
    set_drop_over_id(null);
    clear_expand_timer();
  }, [drag_active]);

  useEffect(() => clear_expand_timer, []);

  const drop_verdict = (id: string) =>
    system_drop_verdict(id, active_email_drag());

  const drop_handlers = (id: string) => ({
    onDragEnter: (e: DragEvent<HTMLDivElement>) => {
      if (!is_email_drag(e.dataTransfer)) return;
      if (drop_verdict(id) === "accept") set_drop_over_id(id);
    },
    onDragOver: (e: DragEvent<HTMLDivElement>) => {
      if (!is_email_drag(e.dataTransfer)) return;
      e.preventDefault();
      const accepts = drop_verdict(id) === "accept";

      e.dataTransfer.dropEffect = accepts ? "move" : "none";
      set_drop_over_id((current) =>
        accepts ? id : current === id ? null : current,
      );
    },
    onDragLeave: (e: DragEvent<HTMLDivElement>) => {
      const next = e.relatedTarget;

      if (next instanceof Node && e.currentTarget.contains(next)) return;
      set_drop_over_id((current) => (current === id ? null : current));
    },
    onDrop: (e: DragEvent<HTMLDivElement>) => {
      if (!is_email_drag(e.dataTransfer)) return;
      e.preventDefault();
      e.stopPropagation();
      set_drop_over_id(null);
      if (!is_system_drop_target(id) || drop_verdict(id) !== "accept") return;
      run_system_drop(id);
    },
  });

  const toggle_drop_handlers = {
    onDragOver: (e: DragEvent<HTMLDivElement>) => {
      if (!section_collapsed || !is_email_drag(e.dataTransfer)) return;
      if (expand_timer_ref.current !== null) return;
      expand_timer_ref.current = setTimeout(() => {
        expand_timer_ref.current = null;
        on_toggle_section();
      }, SECTION_EXPAND_DELAY_MS);
    },
    onDragLeave: (e: DragEvent<HTMLDivElement>) => {
      const next = e.relatedTarget;

      if (next instanceof Node && e.currentTarget.contains(next)) return;
      clear_expand_timer();
    },
    onDrop: clear_expand_timer,
  };

  const nav_items: NavItem[] = [
    {
      id: "inbox",
      label: t("mail.inbox"),
      icon: InboxIcon,
      path: "/",
      button_ref: inbox_ref,
      count: stats.unread,
      count_kind: "unread",
      on_after_navigate: () =>
        window.dispatchEvent(new CustomEvent("astermail:inbox-home")),
      after: inbox_children_slot,
    },
    {
      id: "sent",
      label: t("mail.sent"),
      icon: PaperAirplaneIcon,
      path: "/sent",
      button_ref: sent_ref,
    },
    {
      id: "scheduled",
      label: t("mail.scheduled"),
      icon: ClockIcon,
      path: "/scheduled",
      button_ref: scheduled_ref,
      count: stats.scheduled,
    },
    {
      id: "snoozed",
      label: t("mail.snoozed"),
      icon: BellSnoozeIcon,
      path: "/snoozed",
      button_ref: snoozed_ref,
      count: stats.snoozed,
    },
    {
      id: "drafts",
      label: t("mail.drafts"),
      icon: DocumentTextIcon,
      path: "/drafts",
      button_ref: drafts_ref,
      count: stats.drafts,
    },
    {
      id: "contacts",
      label: t("common.contacts"),
      icon: UsersIcon,
      path: "/contacts",
      button_ref: contacts_ref,
    },
    {
      id: "starred",
      label: t("mail.starred"),
      icon: StarIcon,
      path: "/starred",
      button_ref: starred_ref,
    },
    {
      id: "all",
      label: t("mail.all_mail"),
      icon: AllMailIcon,
      path: "/all",
      button_ref: all_mail_ref,
    },
    {
      id: "archive",
      label: t("mail.archive"),
      icon: ArchiveBoxIcon,
      path: "/archive",
      button_ref: archive_ref,
    },
    {
      id: "spam",
      label: t("mail.spam"),
      icon: ExclamationTriangleIcon,
      path: "/spam",
      button_ref: spam_ref,
      count: spam_unread ?? stats.spam,
      count_kind: spam_unread === null ? "total" : "unread",
      hide_count: spam_unread === null,
      empty_action: { folder: "spam", label: t("mail.empty_spam_button") },
    },
    {
      id: "trash",
      label: t("mail.trash"),
      icon: TrashIcon,
      path: "/trash",
      button_ref: trash_ref,
      count: stats.trash,
      empty_action: { folder: "trash", label: t("mail.empty_trash_button") },
    },
    {
      id: "subscriptions",
      label: t("common.subscriptions"),
      icon: EnvelopeOpenIcon,
      path: "/subscriptions",
      button_ref: subscriptions_ref,
    },
  ];

  const default_segment = sidebar_segments(
    resolve_sidebar_order(undefined, undefined),
    hidden_items,
  ).find((segment) => segment.kind === "items");
  const items_for = (ids: readonly SidebarMailItemId[]) =>
    ids.flatMap((id) => nav_items.filter((item) => item.id === id));
  const visible_primary_items = items_for(
    item_ids ?? default_segment?.items ?? [],
  );
  const visible_more_items = items_for(more_ids ?? default_segment?.more ?? []);

  const render_item = (item: NavItem) => {
    const selected = effective_selected === item.id;
    const go_to_item = () =>
      handle_nav_click(() => {
        set_selected_item(item.id);
        navigate(item.path);
        item.on_after_navigate?.();
      });
    const row = (
      <SidebarNavRow
        ref={item.button_ref}
        rail_tip
        collapsed_slot={
          item.id === "inbox" ? (
            <RailUnreadDot count={stats.unread} label={item.label} />
          ) : undefined
        }
        icon={nav_icon(item.icon, selected)}
        is_collapsed={is_collapsed}
        label={item.label}
        on_click={go_to_item}
        selected={selected}
        trailing={
          item.count !== undefined && !item.hide_count && !stats_loading ? (
            <SidebarRowTrailing>
              <CountBadge
                count={item.count}
                kind={item.count_kind ?? "total"}
              />
            </SidebarRowTrailing>
          ) : undefined
        }
      />
    );
    const empty_action = item.empty_action;

    return (
      <Fragment key={item.id}>
        <div
          className={
            drop_over_id === item.id
              ? `contents ${DROP_OVER_CLASS}`
              : "contents"
          }
          data-drop-target={item.id}
          {...drop_handlers(item.id)}
        >
          <NewTabTarget path={item.path}>
            {empty_action ? (
              <EmptyFolderContextMenu
                is_empty={(item.count ?? 0) === 0}
                label={empty_action.label}
                on_empty={() => {
                  go_to_item();
                  request_empty_folder(empty_action.folder);
                }}
              >
                {row}
              </EmptyFolderContextMenu>
            ) : (
              row
            )}
          </NewTabTarget>
        </div>
        {item.after}
      </Fragment>
    );
  };

  return (
    <>
      {!is_first && <div aria-hidden="true" className="mt-5" />}
      {visible_primary_items.map(render_item)}

      {visible_more_items.length > 0 && (
        <>
          <div className="contents" {...toggle_drop_handlers}>
            <SidebarExpandRow
              expanded={!section_collapsed}
              is_collapsed={is_collapsed}
              less_label={t("common.less")}
              more_label={t("common.more")}
              on_toggle={on_toggle_section}
            />
          </div>

          {!section_collapsed && <>{visible_more_items.map(render_item)}</>}
        </>
      )}
    </>
  );
});
