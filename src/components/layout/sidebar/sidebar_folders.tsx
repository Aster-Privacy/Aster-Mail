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
import type { DecryptedFolder, FolderTreeNode } from "@/hooks/use_folders";
import type { InboxEmailFolder } from "@/types/email";

import {
  memo,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useSyncExternalStore,
} from "react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown_menu";
import { sort_folder_tree_a_z } from "@/hooks/use_folders/sort";
import { BarsArrowDownIcon } from "@heroicons/react/16/solid";
import { FolderIcon, LockClosedIcon } from "@heroicons/react/24/solid";
import {
  SidebarRailSectionButton,
  SidebarSectionAddButton,
  SidebarSectionToggle,
} from "@aster/ui";
import {
  SidebarEmptyRow,
  SidebarExpandRow,
  SidebarSectionSlot,
} from "@/components/layout/sidebar/sidebar_section_controls";

import {
  build_folder_tree,
  build_tree_guides,
  flatten_folder_tree,
  flatten_visible_tree,
  get_sibling_folders,
  is_folder_tree_sorted_a_z,
} from "@/hooks/use_folders";
import {
  is_email_drag,
  read_email_drag,
  run_scope_drop,
} from "@/components/email/inbox/category_drag";
import { SidebarFolderRow } from "@/components/layout/sidebar/sidebar_folder_row";
import { NavSectionSkeleton } from "@/components/common/nav_section_skeleton";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { FolderContextMenu } from "@/components/folders/folder_context_menu";
import {
  is_folder_unlocked,
  lock_all_folders,
  lock_folder_by_id,
} from "@/hooks/use_protected_folder";
import {
  use_folder_unlock_version,
  use_unlocked_folder_count,
} from "@/hooks/use_folder_unlock_state";
import {
  use_loading_deadline,
  use_retry_on_recovery,
} from "@/hooks/use_load_recovery";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  get_expanded_folders,
  set_expanded_folders,
  subscribe_expanded_folders,
} from "@/services/expanded_folders_store";
import { new_tab_handlers } from "@/components/layout/sidebar/new_tab_target";
import { get_rail_section_action } from "@/components/layout/sidebar/rail_section_action";

export interface FolderModalData {
  folder_id: string;
  folder_name: string;
  folder_token: string;
  folder_color: string;
  is_locked?: boolean;
  hasChildren?: boolean;
}

interface SidebarFoldersProps {
  account_id?: string;
  is_collapsed: boolean;
  effective_selected: string | null;
  folders: DecryptedFolder[];
  all_folders?: DecryptedFolder[];
  folder_unread_counts?: Record<string, number>;
  folders_expanded: boolean;
  set_folders_expanded: (expanded: boolean) => void;
  is_loading: boolean;
  handle_nav_click: (callback: () => void) => void;
  set_selected_item: (item: string) => void;
  navigate: (path: string) => void;
  set_is_create_folder_open: (open: boolean) => void;
  set_create_folder_parent_token?: (token: string | undefined) => void;
  handle_folder_modal: (
    folder: FolderModalData,
    action: "rename" | "recolor" | "delete" | "move",
  ) => void;
  handle_folder_lock: (folder: FolderModalData, password_set: boolean) => void;
  set_password_modal_folder: (
    data: {
      folder_id: string;
      folder_name: string;
      folder_token: string;
      mode: "setup" | "unlock" | "settings";
    } | null,
  ) => void;
  folder_refs: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  on_drop_emails?: (
    email_ids: string[],
    folder_token: string,
    folder_name: string,
    previous_folders?: InboxEmailFolder[],
  ) => void;
  section_collapsed?: boolean;
  on_toggle_section?: () => void;
  variant?: "section" | "pinned";
  reorder_folders?: (
    entries: { id: string; sort_order: number }[],
  ) => Promise<boolean>;
  sort_folders_a_z?: () => Promise<boolean>;
  load_failed?: boolean;
  on_retry?: () => void;
  on_reveal_section?: () => void;
}

export const SidebarFolders = memo(function SidebarFolders({
  account_id = "",
  is_collapsed,
  effective_selected,
  folders,
  all_folders,
  folder_unread_counts,
  folders_expanded,
  set_folders_expanded,
  is_loading,
  handle_nav_click,
  set_selected_item,
  navigate,
  set_is_create_folder_open,
  set_create_folder_parent_token,
  handle_folder_modal,
  handle_folder_lock,
  set_password_modal_folder,
  folder_refs,
  on_drop_emails,
  section_collapsed = false,
  on_toggle_section,
  variant = "section",
  reorder_folders,
  sort_folders_a_z,
  load_failed = false,
  on_retry,
  on_reveal_section,
}: SidebarFoldersProps) {
  const { t } = use_i18n();
  const skeleton_visible = is_loading;
  const load_stalled = use_loading_deadline(is_loading);
  const show_failure = (load_failed || load_stalled) && Boolean(on_retry);

  use_retry_on_recovery(show_failure, on_retry);
  const is_pinned = variant === "pinned";

  const [drag_over_token, set_drag_over_token] = useState<string | null>(null);
  const get_expanded_snapshot = useCallback(
    () => get_expanded_folders(account_id),
    [account_id],
  );
  const expanded_folders = useSyncExternalStore(
    subscribe_expanded_folders,
    get_expanded_snapshot,
  );

  useEffect(() => {
    const handle_drag_end = () => set_drag_over_token(null);

    window.addEventListener("dragend", handle_drag_end);

    return () => window.removeEventListener("dragend", handle_drag_end);
  }, []);

  use_folder_unlock_version();
  const unlocked_folder_count = use_unlocked_folder_count();
  const handle_lock_all = () => {
    if (lock_all_folders() > 0) {
      show_toast(t("common.folders_locked_notice"), "success");
    }
  };
  const handle_lock_now = (folder_id: string) => {
    if (lock_folder_by_id(folder_id)) {
      show_toast(t("common.folder_locked_notice"), "success");
    }
  };

  const { preferences } = use_preferences();
  const muted_folder_tokens = useMemo(
    () => new Set(preferences.muted_folder_tokens ?? []),
    [preferences.muted_folder_tokens],
  );
  const tree = useMemo(() => build_folder_tree(folders), [folders]);
  const [sorting_folders, set_sorting_folders] = useState(false);
  const can_sort_a_to_z = useMemo(
    () => folders.length > 1 && !is_folder_tree_sorted_a_z(folders),
    [folders],
  );
  const handle_sort_a_to_z = sort_folders_a_z
    ? async () => {
        if (!can_sort_a_to_z || (await sort_folders_a_z())) {
          show_toast(t("common.folders_sorted_a_to_z"), "success");
        } else {
          show_toast(t("common.something_went_wrong_try_again"), "error");
        }
      }
    : undefined;
  const tree_guides = useMemo(() => build_tree_guides(tree), [tree]);

  const visible_nodes = useMemo(() => {
    if (is_pinned) {
      return flatten_visible_tree(tree, expanded_folders);
    }

    const max_visible = 5;
    const root_nodes = folders_expanded ? tree : tree.slice(0, max_visible);

    return flatten_visible_tree(root_nodes, expanded_folders);
  }, [tree, folders_expanded, expanded_folders, is_pinned]);

  const root_count = tree.length;
  const max_visible = 5;
  const has_more = root_count > max_visible;
  const hidden_count = root_count - max_visible;

  const toggle_expanded = (folder_token: string) => {
    const next = new Set(expanded_folders);

    if (next.has(folder_token)) {
      next.delete(folder_token);
    } else {
      next.add(folder_token);
    }

    set_expanded_folders(account_id, next);
  };

  const set_subtree_expanded = (node: FolderTreeNode, expanded: boolean) => {
    const next = new Set(expanded_folders);

    for (const item of flatten_folder_tree([node])) {
      if (item.children.length === 0) continue;
      if (expanded) {
        next.add(item.folder.folder_token);
      } else {
        next.delete(item.folder.folder_token);
      }
    }

    set_expanded_folders(account_id, next);
  };

  const open_folder = (folder: DecryptedFolder) =>
    handle_nav_click(() => {
      if (folder.is_password_protected) {
        if (!folder.password_set) {
          set_password_modal_folder({
            folder_id: folder.id,
            folder_name: folder.name,
            folder_token: folder.folder_token,
            mode: "setup",
          });

          return;
        }
        if (!is_folder_unlocked(folder.id)) {
          set_password_modal_folder({
            folder_id: folder.id,
            folder_name: folder.name,
            folder_token: folder.folder_token,
            mode: "unlock",
          });

          return;
        }
      }
      set_selected_item(`folder-${folder.folder_token}`);
      navigate(`/folder/${encodeURIComponent(folder.folder_token)}`);
    });

  const rail_action = get_rail_section_action(tree.length, is_loading);
  const handle_rail_click = () => {
    if (rail_action === "create") {
      set_is_create_folder_open(true);

      return;
    }
    if (rail_action === "open" && tree[0]) {
      open_folder(tree[0].folder);

      return;
    }
    on_reveal_section?.();
  };

  return (
    <>
      {!is_pinned && (
        <SidebarSectionSlot
          heading={
            <SidebarSectionToggle
              data_onboarding="folders-section"
              is_collapsed={false}
              label={t("common.folders")}
              on_toggle={on_toggle_section ?? (() => {})}
              right_slot={
                <>
                  {handle_sort_a_to_z && folders.length > 1 && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button
                          aria-label={t("common.sort_a_to_z")}
                          data-testid="folders-sort-menu"
                          className="flex size-6 items-center justify-center rounded-md text-icon-muted hover:bg-[var(--bg-hover)]"
                          disabled={sorting_folders}
                          type="button"
                        >
                          <BarsArrowDownIcon
                            aria-hidden="true"
                            className="size-4"
                          />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="min-w-32">
                        <DropdownMenuItem
                          data-testid="folders-sort-a-to-z"
                          disabled={sorting_folders}
                          onClick={async () => {
                            set_sorting_folders(true);
                            try {
                              await handle_sort_a_to_z();
                            } finally {
                              set_sorting_folders(false);
                            }
                          }}
                        >
                          {t("mail.sort_a_to_z")}
                        </DropdownMenuItem>
                        {reorder_folders && (
                          <DropdownMenuItem
                            disabled={sorting_folders}
                            onClick={async () => {
                              set_sorting_folders(true);
                              try {
                                const saved = await reorder_folders(
                                  sort_folder_tree_a_z(folders, true),
                                );
                                show_toast(
                                  t(
                                    saved
                                      ? "common.saved"
                                      : "common.something_went_wrong_try_again",
                                  ),
                                  saved ? "success" : "error",
                                );
                              } finally {
                                set_sorting_folders(false);
                              }
                            }}
                          >
                            {t("mail.sort_z_to_a")}
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                  {unlocked_folder_count > 0 && (
                    <button
                      aria-label={t("common.lock_all_folders")}
                      className="p-1 text-icon-muted"
                      data-rail-tip={t("common.lock_all_folders")}
                      data-testid="folders-lock-all"
                      type="button"
                      onClick={handle_lock_all}
                    >
                      <LockClosedIcon aria-hidden="true" className="w-4 h-4" />
                    </button>
                  )}
                  <SidebarSectionAddButton
                    rail_tip
                    label={t("common.create_folder")}
                    on_click={() => set_is_create_folder_open(true)}
                  />
                </>
              }
              section_collapsed={section_collapsed}
            />
          }
          is_collapsed={is_collapsed}
          rail={
            <SidebarRailSectionButton
              icon={FolderIcon}
              label={
                rail_action === "create"
                  ? t("common.create_folder")
                  : t("common.folders")
              }
              on_click={handle_rail_click}
            />
          }
        />
      )}


      <div>
        {(!section_collapsed || is_pinned) &&
          visible_nodes.map((node) => {
            const folder = node.folder;
            const folder_item_id = `folder-${folder.folder_token}`;
            const folder_color = folder.color || "#3b82f6";
            const folder_data: FolderModalData = {
              folder_id: folder.id,
              folder_name: folder.name,
              folder_token: folder.folder_token,
              folder_color,
              hasChildren: node.children.length > 0,
            };
            const hasChildren = node.children.length > 0;
            const is_expanded = expanded_folders.has(folder.folder_token);
            const siblings = reorder_folders
              ? get_sibling_folders(folders, folder.id)
              : [];
            const sibling_index = siblings.findIndex((f) => f.id === folder.id);
            const handle_sibling_reorder = async (direction: number) => {
              const target = sibling_index + direction;

              if (
                !reorder_folders ||
                sibling_index < 0 ||
                target < 0 ||
                target >= siblings.length
              ) {
                return;
              }

              const next = [...siblings];
              const [moved] = next.splice(sibling_index, 1);

              next.splice(target, 0, moved);

              const entries = next
                .map((f, i) => ({ id: f.id, sort_order: i }))
                .filter((entry, i) => next[i].sort_order !== entry.sort_order);

              if (!(await reorder_folders(entries))) {
                show_toast(t("common.something_went_wrong_try_again"), "error");
              }
            };
            const selected = effective_selected === folder_item_id;
            const unread_count =
              folder_unread_counts?.[folder.folder_token] ??
              folder.unread_count ??
              0;
            const guides = tree_guides.get(folder.folder_token);
            const is_session_unlocked =
              folder.password_set && is_folder_unlocked(folder.id);
            const is_locked_closed =
              folder.is_locked ||
              (folder.is_password_protected && !is_session_unlocked);

            return (
              <FolderContextMenu
                key={folder.id}
                can_have_children={node.depth < 4}
                can_move_down={
                  sibling_index >= 0 && sibling_index < siblings.length - 1
                }
                can_move_up={sibling_index > 0}
                can_sort_a_to_z={can_sort_a_to_z}
                folder_color={folder_color}
                folder_token={folder.folder_token}
                is_unlocked={is_session_unlocked}
                on_collapse_all={
                  hasChildren && !is_collapsed
                    ? () => set_subtree_expanded(node, false)
                    : undefined
                }
                on_create_subfolder={
                  set_create_folder_parent_token
                    ? () => {
                        set_create_folder_parent_token(folder.folder_token);
                        set_is_create_folder_open(true);
                      }
                    : undefined
                }
                on_delete={() => handle_folder_modal(folder_data, "delete")}
                on_expand_all={
                  hasChildren && !is_collapsed
                    ? () => set_subtree_expanded(node, true)
                    : undefined
                }
                on_lock={() =>
                  handle_folder_lock(folder_data, folder.password_set)
                }
                on_lock_now={() => handle_lock_now(folder.id)}
                on_move={() => handle_folder_modal(folder_data, "move")}
                on_move_down={
                  reorder_folders ? () => handle_sibling_reorder(1) : undefined
                }
                on_move_up={
                  reorder_folders ? () => handle_sibling_reorder(-1) : undefined
                }
                on_recolor={() => handle_folder_modal(folder_data, "recolor")}
                on_sort_a_to_z={
                  handle_sort_a_to_z
                    ? () => void handle_sort_a_to_z()
                    : undefined
                }
                on_rename={() => handle_folder_modal(folder_data, "rename")}
                on_unlock={() =>
                  set_password_modal_folder({
                    folder_id: folder.id,
                    folder_name: folder.name,
                    folder_token: folder.folder_token,
                    mode: "unlock",
                  })
                }
                password_set={folder.password_set}
              >
                <div
                  className="relative"
                  {...new_tab_handlers(
                    folder.is_password_protected
                      ? null
                      : `/folder/${encodeURIComponent(folder.folder_token)}`,
                  )}
                >
                  <SidebarFolderRow
                    button_ref={(el: HTMLButtonElement | null) => {
                      folder_refs.current[folder.folder_token] = el;
                    }}
                    collapse_label={t("common.collapse")}
                    color={folder_color}
                    depth={node.depth}
                    drag_over={drag_over_token === folder.folder_token}
                    expand_label={t("common.expand")}
                    guide_has_next={guides?.has_next ?? false}
                    guide_trail={guides?.trail}
                    has_children={hasChildren}
                    is_collapsed={is_collapsed}
                    is_expanded={is_expanded}
                    is_locked_closed={is_locked_closed}
                    label={folder.name}
                    muted_label={
                      muted_folder_tokens.has(folder.folder_token)
                        ? t("common.notifications_muted")
                        : undefined
                    }
                    on_click={() => open_folder(folder)}
                    on_toggle_expanded={() =>
                      toggle_expanded(folder.folder_token)
                    }
                    on_drag_enter={(e) => {
                      if (!is_email_drag(e.dataTransfer)) return;
                      set_drag_over_token(folder.folder_token);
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
                          kind: "folder",
                          token: folder.folder_token,
                          name: folder.name,
                        })
                      ) {
                        return;
                      }
                      if (!payload || payload.ids.length === 0) return;
                      if (!on_drop_emails) return;
                      const existing_folders = payload.folder_tokens;

                      if (existing_folders.includes(folder.folder_token)) {
                        on_drop_emails([], folder.folder_token, folder.name);

                        return;
                      }
                      const previous_folders = (all_folders ?? folders)
                        .filter((f) =>
                          existing_folders.includes(f.folder_token),
                        )
                        .map((f) => ({
                          folder_token: f.folder_token,
                          name: f.name,
                          color: f.color,
                        }));

                      on_drop_emails(
                        payload.ids,
                        folder.folder_token,
                        folder.name,
                        previous_folders,
                      );
                    }}
                    selected={selected}
                    unread_count={unread_count}
                  />
                </div>
              </FolderContextMenu>
            );
          })}
        {has_more && !section_collapsed && !is_pinned && (
          <SidebarExpandRow
            expanded={folders_expanded}
            is_collapsed={is_collapsed}
            less_label={t("common.show_less")}
            more_label={t("common.more_folders", { count: hidden_count })}
            on_toggle={() => set_folders_expanded(!folders_expanded)}
          />
        )}
        <div data-sidebar-wide="">
          {root_count === 0 &&
            !section_collapsed &&
            !is_pinned &&
            (skeleton_visible && !load_stalled ? (
              <NavSectionSkeleton rows={3} />
            ) : show_failure && on_retry ? (
              <LoadFailedNotice compact on_retry={on_retry} />
            ) : (
              <SidebarEmptyRow>{t("common.no_folders_yet")}</SidebarEmptyRow>
            ))}
        </div>
      </div>
    </>
  );
});
