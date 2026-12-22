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
import type { SettingsSection } from "@/components/settings/settings_content";

import { memo } from "react";
import { UserGroupIcon } from "@heroicons/react/24/solid";
import { PanelToggleIcon, Tooltip } from "@aster/ui";

import {
  StorageMeter,
  scroll_to_storage_addons,
} from "@/components/layout/storage_meter";
import { use_i18n } from "@/lib/i18n/context";

export const STORAGE_VISIBLE_PERCENT = 80;

const footer_row_class =
  "sidebar_footer_row flex items-center h-8 rounded-lg text-txt-secondary hover:text-txt-primary hover:bg-[var(--aster-hover,var(--bg-hover))]";

interface SidebarAccountSwitcherProps {
  is_collapsed: boolean;
  storage_percentage: number;
  storage_used_bytes: number;
  storage_total_bytes: number;
  on_settings_click: (section?: SettingsSection) => void;
  on_modal_open?: () => void;
  on_toggle_collapse?: () => void;
}

export const SidebarAccountSwitcher = memo(function SidebarAccountSwitcher({
  is_collapsed,
  storage_percentage,
  storage_used_bytes,
  storage_total_bytes,
  on_settings_click,
  on_modal_open,
  on_toggle_collapse,
}: SidebarAccountSwitcherProps) {
  const { t } = use_i18n();
  const shows_storage =
    storage_total_bytes > 0 && storage_percentage > STORAGE_VISIBLE_PERCENT;
  const invite_label = t("settings.invite_friends");
  const handle_invite = () => {
    on_modal_open?.();
    on_settings_click("referral");
  };

  if (is_collapsed) {
    return (
      <div className="mt-auto flex-shrink-0 px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-col items-center gap-0.5">
          <Tooltip tip={invite_label}>
            <button
              aria-label={invite_label}
              className="sidebar-rail-btn"
              type="button"
              onClick={handle_invite}
            >
              <UserGroupIcon className="w-5 h-5" />
            </button>
          </Tooltip>
          {on_toggle_collapse && (
            <Tooltip tip={t("common.expand_sidebar")}>
              <button
                aria-label={t("common.expand_sidebar")}
                className="sidebar-rail-btn"
                type="button"
                onClick={on_toggle_collapse}
              >
                <PanelToggleIcon className="w-5 h-5" direction="expand" />
              </button>
            </Tooltip>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-auto flex-shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {shows_storage && (
        <StorageMeter
          className="px-2.5 pb-3 pt-1"
          storage_percentage={storage_percentage}
          storage_total_bytes={storage_total_bytes}
          storage_used_bytes={storage_used_bytes}
          on_buy_more={() => {
            on_settings_click("storage");
            scroll_to_storage_addons();
          }}
          on_open={() => on_settings_click("storage")}
        />
      )}
      <div className="flex items-center gap-1">
        <button
          className={`${footer_row_class} flex-1 min-w-0 gap-2.5 px-2.5 text-[14px]`}
          type="button"
          onClick={handle_invite}
        >
          <UserGroupIcon className="w-[18px] h-[18px] flex-shrink-0" />
          <span className="truncate">{invite_label}</span>
        </button>
        {on_toggle_collapse && (
          <Tooltip tip={t("common.collapse_sidebar")}>
            <button
              aria-label={t("common.collapse_sidebar")}
              className={`${footer_row_class} flex-shrink-0 justify-center w-8`}
              type="button"
              onClick={on_toggle_collapse}
            >
              <PanelToggleIcon
                className="w-5 h-5 text-txt-muted hover:text-txt-primary"
                direction="collapse"
              />
            </button>
          </Tooltip>
        )}
      </div>
    </div>
  );
});
