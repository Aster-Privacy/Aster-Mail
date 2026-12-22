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
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BellIcon,
  BellSlashIcon,
  FolderIcon,
  FolderPlusIcon,
  KeyIcon,
  LockClosedIcon,
  LockOpenIcon,
  PencilIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import {
  BarsArrowDownIcon,
  ChevronDoubleDownIcon,
  ChevronDoubleUpIcon,
} from "@heroicons/react/16/solid";

import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context_menu";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";

interface FolderContextMenuProps {
  children: React.ReactNode;
  folder_token?: string;
  folder_color: string;
  password_set: boolean;
  is_unlocked?: boolean;
  can_have_children?: boolean;
  on_lock: () => void;
  on_lock_now?: () => void;
  on_unlock?: () => void;
  on_rename: () => void;
  on_recolor: () => void;
  on_move?: () => void;
  on_delete: () => void;
  on_create_subfolder?: () => void;
  on_move_up?: () => void;
  on_move_down?: () => void;
  can_move_up?: boolean;
  can_move_down?: boolean;
  on_expand_all?: () => void;
  on_collapse_all?: () => void;
  on_sort_a_to_z?: () => void;
  can_sort_a_to_z?: boolean;
}

export function FolderContextMenu({
  children,
  folder_token,
  folder_color,
  password_set,
  is_unlocked,
  can_have_children,
  on_lock,
  on_lock_now,
  on_unlock,
  on_rename,
  on_recolor,
  on_move,
  on_delete,
  on_create_subfolder,
  on_move_up,
  on_move_down,
  can_move_up,
  can_move_down,
  on_expand_all,
  on_collapse_all,
  on_sort_a_to_z,
  can_sort_a_to_z,
}: FolderContextMenuProps): React.ReactElement {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();

  const muted_tokens = preferences.muted_folder_tokens ?? [];
  const is_muted = folder_token ? muted_tokens.includes(folder_token) : false;

  const toggle_notifications = () => {
    if (!folder_token) return;

    const next = is_muted
      ? muted_tokens.filter((token) => token !== folder_token)
      : [...muted_tokens, folder_token];

    update_preference("muted_folder_tokens", next, true);
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent className="min-w-48">
        {on_create_subfolder && can_have_children && (
          <ContextMenuItem onClick={on_create_subfolder}>
            <FolderPlusIcon className="me-2 h-4 w-4" />
            {t("common.create_subfolder")}
          </ContextMenuItem>
        )}

        {on_expand_all && (
          <ContextMenuItem
            data-testid="folder-menu-expand-all"
            onClick={on_expand_all}
          >
            <ChevronDoubleDownIcon className="me-2 h-4 w-4" />
            {t("common.expand_all")}
          </ContextMenuItem>
        )}

        {on_collapse_all && (
          <ContextMenuItem
            data-testid="folder-menu-collapse-all"
            onClick={on_collapse_all}
          >
            <ChevronDoubleUpIcon className="me-2 h-4 w-4" />
            {t("common.collapse_all")}
          </ContextMenuItem>
        )}

        {password_set && is_unlocked && on_lock_now && (
          <ContextMenuItem
            data-testid="folder-menu-lock-now"
            onClick={on_lock_now}
          >
            <LockClosedIcon className="me-2 h-4 w-4" />
            {t("common.lock")}
          </ContextMenuItem>
        )}

        {password_set && !is_unlocked && on_unlock && (
          <ContextMenuItem data-testid="folder-menu-unlock" onClick={on_unlock}>
            <LockOpenIcon className="me-2 h-4 w-4" />
            {t("common.unlock")}
          </ContextMenuItem>
        )}

        {password_set ? (
          <ContextMenuItem
            data-testid="folder-menu-password-settings"
            onClick={on_lock}
          >
            <KeyIcon
              className="me-2 h-4 w-4"
              style={{ color: "var(--color-success)" }}
            />
            {t("common.folder_password_settings")}
          </ContextMenuItem>
        ) : (
          <ContextMenuItem onClick={on_lock}>
            <LockClosedIcon className="me-2 h-4 w-4" />
            {t("common.lock")}
          </ContextMenuItem>
        )}

        <ContextMenuItem onClick={on_rename}>
          <PencilIcon className="me-2 h-4 w-4" />
          {t("common.rename")}
        </ContextMenuItem>

        <ContextMenuItem onClick={on_recolor}>
          <FolderIcon
            className="me-2 h-4 w-4"
            style={{ color: folder_color }}
          />
          {t("common.change_color")}
        </ContextMenuItem>

        {folder_token && (
          <ContextMenuItem
            data-testid="folder-menu-toggle-notifications"
            onClick={toggle_notifications}
          >
            {is_muted ? (
              <BellIcon className="me-2 h-4 w-4" />
            ) : (
              <BellSlashIcon className="me-2 h-4 w-4" />
            )}
            {is_muted
              ? t("common.unmute_notifications")
              : t("common.mute_notifications")}
          </ContextMenuItem>
        )}

        {on_move && (
          <ContextMenuItem onClick={on_move}>
            <ArrowRightIcon className="me-2 h-4 w-4 rtl:-scale-x-100" />
            {t("common.move_to")}
          </ContextMenuItem>
        )}

        {on_move_up && (
          <ContextMenuItem disabled={!can_move_up} onClick={on_move_up}>
            <ArrowUpIcon className="me-2 h-4 w-4" />
            {t("common.move_up")}
          </ContextMenuItem>
        )}

        {on_move_down && (
          <ContextMenuItem disabled={!can_move_down} onClick={on_move_down}>
            <ArrowDownIcon className="me-2 h-4 w-4" />
            {t("common.move_down")}
          </ContextMenuItem>
        )}

        {on_sort_a_to_z && (
          <ContextMenuItem
            data-testid="folder-menu-sort-a-to-z"
            disabled={!can_sort_a_to_z}
            onClick={on_sort_a_to_z}
          >
            <BarsArrowDownIcon className="me-2 h-4 w-4" />
            {t("common.sort_a_to_z")}
          </ContextMenuItem>
        )}

        <ContextMenuSeparator />

        <ContextMenuItem
          className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
          onClick={on_delete}
        >
          <TrashIcon className="me-2 h-4 w-4" />
          {t("common.delete")}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
