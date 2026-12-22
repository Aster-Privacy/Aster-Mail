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
import type { MutableRefObject } from "react";
import type { DecryptedTag } from "@/hooks/use_tags";

import {
  memo,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from "react";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  TagIcon,
} from "@heroicons/react/24/outline";
import {
  SidebarRailSectionButton,
  SidebarSectionAddButton,
  SidebarTagRow,
} from "@aster/ui";
import { CountBadge } from "@/components/common/count_badge";
import { RailUnreadDot } from "@/components/common/rail_unread_dot";
import {
  SidebarExpandRow,
  SidebarSectionHeading,
} from "@/components/layout/sidebar/sidebar_section_controls";

import {
  is_email_drag,
  read_email_drag,
  run_scope_drop,
} from "@/components/email/inbox/category_drag";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { TagContextMenu } from "@/components/tags/tag_context_menu";
import { tag_icon_map } from "@/components/ui/email_tag";
import { resolve_label_icon_name } from "@/lib/label_icon";
import { use_i18n } from "@/lib/i18n/context";
import {
  use_loading_deadline,
  use_retry_on_recovery,
} from "@/hooks/use_load_recovery";
import {
  build_tag_tree,
  flatten_visible_tag_tree,
  get_sibling_tags,
  is_tag_tree_sorted_a_z,
  plan_tag_sibling_move,
  type TagMoveDirection,
  type TagOrderEntry,
} from "@/hooks/tag_tree";
import { show_toast } from "@/components/toast/simple_toast";
import {
  get_expanded_tags,
  set_expanded_tags,
  subscribe_expanded_tags,
} from "@/services/expanded_tags_store";
import { new_tab_handlers } from "@/components/layout/sidebar/new_tab_target";
import { get_rail_section_action } from "@/components/layout/sidebar/rail_section_action";

export type TagModalAction =
  "rename" | "recolor" | "reicon" | "move" | "delete";

export interface TagModalData {
  tag_id: string;
  tag_name: string;
  tag_token: string;
  tag_color: string;
  tag_icon?: string;
  tag_parent_token?: string;
}

interface SidebarTagsProps {
  account_id?: string;
  is_collapsed: boolean;
  effective_selected: string | null;
  tags: DecryptedTag[];
  labels_expanded: boolean;
  set_labels_expanded: (expanded: boolean) => void;
  is_loading: boolean;
  handle_nav_click: (callback: () => void) => void;
  set_selected_item: (item: string) => void;
  navigate: (path: string) => void;
  set_is_create_tag_open: (open: boolean) => void;
  handle_tag_modal: (tag: TagModalData, action: TagModalAction) => void;
  on_create_sublabel?: (parent_token: string) => void;
  tag_refs: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  on_drop_emails?: (
    email_ids: string[],
    tag_token: string,
    tag_name: string,
  ) => void;
  section_collapsed?: boolean;
  on_toggle_section?: () => void;
  load_failed?: boolean;
  on_retry?: () => void;
  reorder_tags?: (entries: TagOrderEntry[]) => Promise<boolean>;
  sort_tags_a_z?: () => Promise<boolean>;
  on_reveal_section?: () => void;
  tag_unread_counts?: Record<string, number>;
}

export const SidebarTags = memo(function SidebarTags({
  account_id = "",
  is_collapsed,
  effective_selected,
  tags,
  labels_expanded,
  set_labels_expanded,
  is_loading,
  handle_nav_click,
  set_selected_item,
  navigate,
  set_is_create_tag_open,
  handle_tag_modal,
  on_create_sublabel,
  tag_refs,
  on_drop_emails,
  section_collapsed = false,
  on_toggle_section,
  load_failed = false,
  on_retry,
  reorder_tags,
  sort_tags_a_z,
  on_reveal_section,
  tag_unread_counts,
}: SidebarTagsProps) {
  const { t } = use_i18n();
  const load_stalled = use_loading_deadline(is_loading);
  const show_failure = (load_failed || load_stalled) && Boolean(on_retry);

  use_retry_on_recovery(show_failure, on_retry);

  const [drag_over_token, set_drag_over_token] = useState<string | null>(null);

  useEffect(() => {
    const handle_drag_end = () => set_drag_over_token(null);

    window.addEventListener("dragend", handle_drag_end);

    return () => window.removeEventListener("dragend", handle_drag_end);
  }, []);

  const get_expanded_snapshot = useCallback(
    () => get_expanded_tags(account_id),
    [account_id],
  );
  const expanded_tags = useSyncExternalStore(
    subscribe_expanded_tags,
    get_expanded_snapshot,
  );

  const all_tags = tags;
  const tree = useMemo(() => build_tag_tree(tags), [tags]);
  const max_visible = is_collapsed ? 3 : 5;
  const root_count = tree.length;
  const has_more = root_count > max_visible;
  const hidden_count = root_count - max_visible;

  const visible_nodes = useMemo(() => {
    const root_nodes = labels_expanded ? tree : tree.slice(0, max_visible);

    if (is_collapsed) {
      return root_nodes.map((node) => ({ ...node, children: [] }));
    }

    return flatten_visible_tag_tree(root_nodes, expanded_tags);
  }, [tree, labels_expanded, max_visible, is_collapsed, expanded_tags]);

  const can_sort_a_to_z = useMemo(
    () => tags.length > 1 && !is_tag_tree_sorted_a_z(tags),
    [tags],
  );

  const handle_sort_a_to_z = sort_tags_a_z
    ? async () => {
        if (await sort_tags_a_z()) {
          show_toast(t("common.labels_sorted_a_to_z"), "success");
        } else {
          show_toast(t("common.something_went_wrong_try_again"), "error");
        }
      }
    : undefined;

  const handle_sibling_move = async (
    tag_id: string,
    direction: TagMoveDirection,
  ) => {
    if (!reorder_tags) return;

    const entries = plan_tag_sibling_move(tags, tag_id, direction);

    if (!entries) return;
    if (!(await reorder_tags(entries))) {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const toggle_expanded = (tag_token: string) => {
    const next = new Set(expanded_tags);

    if (next.has(tag_token)) {
      next.delete(tag_token);
    } else {
      next.add(tag_token);
    }

    set_expanded_tags(account_id, next);
  };

  const empty_section =
    all_tags.length === 0 && !is_loading && !show_failure;

  const open_tag = (tag: DecryptedTag) =>
    handle_nav_click(() => {
      set_selected_item(`tag-${tag.tag_token}`);
      navigate(`/tag/${encodeURIComponent(tag.tag_token)}`);
    });

  const rail_action = get_rail_section_action(all_tags.length, is_loading);
  const handle_rail_click = () => {
    if (rail_action === "create") {
      set_is_create_tag_open(true);

      return;
    }
    if (rail_action === "open" && all_tags[0]) {
      open_tag(all_tags[0]);

      return;
    }
    on_reveal_section?.();
  };

  return (
    <>
      {empty_section ? (
        !is_collapsed && (
          <div className="sidebar_section_heading">
            <span className="sidebar_section_heading_btn">
              <TagIcon aria-hidden="true" className="size-3" />
              {t("common.labels")}
            </span>
            <div className="sidebar_section_heading_actions">
              <SidebarSectionAddButton
                label={t("common.create_label")}
                on_click={() => set_is_create_tag_open(true)}
              />
            </div>
          </div>
        )
      ) : (
        <SidebarSectionHeading
          is_collapsed={is_collapsed}
          label={t("common.labels")}
          on_toggle={on_toggle_section ?? (() => {})}
          right_slot={
            <SidebarSectionAddButton
              label={t("common.create_label")}
              on_click={() => set_is_create_tag_open(true)}
            />
          }
          section_collapsed={section_collapsed}
        />
      )}

      {is_collapsed && (
        <SidebarRailSectionButton
          icon={TagIcon}
          label={
            rail_action === "create"
              ? t("common.create_label")
              : t("common.labels")
          }
          on_click={handle_rail_click}
        />
      )}

      <div aria-busy={is_loading}>
        {!section_collapsed &&
          visible_nodes.map((node) => {
            const tag = node.tag;
            const tag_item_id = `tag-${tag.tag_token}`;
            const tag_color = tag.color || "#3b82f6";
            const has_children = node.children.length > 0;
            const unread_count = tag_unread_counts?.[tag.tag_token] ?? 0;
            const is_expanded = expanded_tags.has(tag.tag_token);
            const row_inset =
              !is_collapsed && node.depth > 0 ? node.depth * 16 + 4 : 0;
            const RowIcon = tag_icon_map[resolve_label_icon_name(tag.icon)];
            const tag_data: TagModalData = {
              tag_id: tag.id,
              tag_name: tag.name,
              tag_token: tag.tag_token,
              tag_color,
              tag_icon: tag.icon,
              tag_parent_token: tag.parent_token,
            };
            const siblings = reorder_tags ? get_sibling_tags(tags, tag.id) : [];
            const sibling_index = siblings.findIndex((s) => s.id === tag.id);

            return (
              <TagContextMenu
                key={tag.id}
                can_move_down={
                  sibling_index >= 0 && sibling_index < siblings.length - 1
                }
                can_move_up={sibling_index > 0}
                can_sort_a_to_z={can_sort_a_to_z}
                on_add_sublabel={
                  on_create_sublabel && !tag.is_undecryptable
                    ? () => on_create_sublabel(tag.tag_token)
                    : undefined
                }
                on_delete={() => handle_tag_modal(tag_data, "delete")}
                on_move={() => handle_tag_modal(tag_data, "move")}
                on_move_down={
                  reorder_tags
                    ? () => void handle_sibling_move(tag.id, 1)
                    : undefined
                }
                on_move_up={
                  reorder_tags
                    ? () => void handle_sibling_move(tag.id, -1)
                    : undefined
                }
                on_sort_a_to_z={
                  handle_sort_a_to_z
                    ? () => void handle_sort_a_to_z()
                    : undefined
                }
                on_recolor={() => handle_tag_modal(tag_data, "recolor")}
                on_reicon={() => handle_tag_modal(tag_data, "reicon")}
                on_rename={
                  tag.is_undecryptable
                    ? undefined
                    : () => handle_tag_modal(tag_data, "rename")
                }
                tag_color={tag_color}
              >
                <div
                  className="relative"
                  {...new_tab_handlers(
                    `/tag/${encodeURIComponent(tag.tag_token)}`,
                  )}
                  style={
                    row_inset > 0
                      ? { paddingInlineStart: `${row_inset}px` }
                      : undefined
                  }
                >
                  <SidebarTagRow
                    rail_tip
                    button_ref={(el: HTMLButtonElement | null) => {
                      tag_refs.current[tag.tag_token] = el;
                    }}
                    collapsed_slot={
                      unread_count > 0 ? (
                        <RailUnreadDot count={unread_count} label={tag.name} />
                      ) : undefined
                    }
                    color={tag_color}
                    drag_over={drag_over_token === tag.tag_token}
                    icon_slot={
                      !is_collapsed && has_children ? (
                        <>
                          <span
                            aria-expanded={is_expanded}
                            aria-label={
                              is_expanded
                                ? t("common.collapse")
                                : t("common.expand")
                            }
                            className="absolute start-0 top-1/2 -translate-y-1/2 p-0.5"
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggle_expanded(tag.tag_token);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                toggle_expanded(tag.tag_token);
                              }
                            }}
                          >
                            {is_expanded ? (
                              <ChevronDownIcon className="w-3 h-3" />
                            ) : (
                              <ChevronRightIcon className="w-3 h-3 rtl:-scale-x-100" />
                            )}
                          </span>
                          <RowIcon
                            className="w-4 h-4 flex-shrink-0 ms-2"
                            style={{ color: tag_color }}
                          />
                        </>
                      ) : undefined
                    }
                    is_collapsed={is_collapsed}
                    label={tag.name}
                    on_click={() => open_tag(tag)}
                    on_drag_enter={(e) => {
                      if (!is_email_drag(e.dataTransfer)) return;
                      set_drag_over_token(tag.tag_token);
                    }}
                    on_drag_leave={(e) => {
                      if (e.currentTarget.contains(e.relatedTarget as Node))
                        return;
                      set_drag_over_token(null);
                    }}
                    on_drag_over={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = is_email_drag(e.dataTransfer)
                        ? "move"
                        : "none";
                    }}
                    on_drop={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      set_drag_over_token(null);
                      const payload = read_email_drag(e.dataTransfer);

                      if (
                        run_scope_drop(e.dataTransfer, {
                          kind: "tag",
                          token: tag.tag_token,
                          name: tag.name,
                        })
                      ) {
                        return;
                      }
                      if (!payload || payload.ids.length === 0) return;
                      if (!on_drop_emails) return;
                      if (payload.tag_tokens.includes(tag.tag_token)) {
                        on_drop_emails([], tag.tag_token, tag.name);

                        return;
                      }
                      on_drop_emails(payload.ids, tag.tag_token, tag.name);
                    }}
                    selected={effective_selected === tag_item_id}
                    tag_icon={RowIcon}
                    trailing={
                      unread_count > 0 ? (
                        <CountBadge
                          count={unread_count}
                          is_active={effective_selected === tag_item_id}
                        />
                      ) : undefined
                    }
                  />
                </div>
              </TagContextMenu>
            );
          })}
        {has_more && !is_collapsed && !section_collapsed && (
          <SidebarExpandRow
            expanded={labels_expanded}
            less_label={t("common.show_less")}
            more_label={t("common.more_labels", { count: hidden_count })}
            on_toggle={() => set_labels_expanded(!labels_expanded)}
          />
        )}
        {all_tags.length === 0 &&
          (!is_loading || load_stalled) &&
          !is_collapsed &&
          !section_collapsed &&
          show_failure &&
          on_retry && <LoadFailedNotice compact on_retry={on_retry} />}
      </div>
    </>
  );
});
