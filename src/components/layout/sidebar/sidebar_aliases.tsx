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
import type { DecryptedEmailAlias } from "@/services/api/aliases";
import type { SettingsSection } from "@/components/settings/settings_content";

import { memo } from "react";
import {
  SidebarRailSectionButton,
  SidebarSectionAddButton,
  SidebarSectionToggle,
  SidebarTagRow,
  Tooltip,
} from "@aster/ui";
import { SidebarEmptyRow } from "@/components/layout/sidebar/sidebar_section_controls";
import { ShieldExclamationIcon } from "@heroicons/react/24/solid";

import { SidebarExpandRow } from "@/components/layout/sidebar/sidebar_section_controls";

import { use_i18n } from "@/lib/i18n/context";
import {
  use_loading_deadline,
  use_retry_on_recovery,
} from "@/hooks/use_load_recovery";
import { CountBadge } from "@/components/common/count_badge";
import { SidebarRowTrailing } from "@/components/common/sidebar_row_trailing";
import { ExplainTip } from "@/components/ui/explain_tip";
import { NavSectionSkeleton } from "@/components/common/nav_section_skeleton";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { RailUnreadDot } from "@/components/common/rail_unread_dot";
import { AliasNavIcon } from "@/components/common/alias_nav_icon";
import { AliasContextMenu } from "@/components/layout/sidebar/alias_context_menu";
import { is_sidebar_orderable } from "@/hooks/sidebar_alias_order";
import { get_rail_section_action } from "@/components/layout/sidebar/rail_section_action";
import { AliasAtIcon } from "@/components/icons/alias_icons";

interface SidebarAliasesProps {
  is_collapsed: boolean;
  effective_selected: string | null;
  aliases: DecryptedEmailAlias[];
  aliases_expanded: boolean;
  set_aliases_expanded: (expanded: boolean) => void;
  is_loading: boolean;
  handle_nav_click: (callback: () => void) => void;
  set_selected_item: (item: string) => void;
  navigate: (path: string) => void;
  on_settings_click: (section?: SettingsSection) => void;
  on_create_alias: () => void;
  on_manage_alias?: (alias_id: string) => void;
  alias_refs: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  section_collapsed?: boolean;
  on_toggle_section?: () => void;
  unread_counts?: Record<string, number>;
  load_failed?: boolean;
  on_retry?: () => void;
  hidden_alias_count?: number;
  can_move_alias?: (alias_id: string, direction: "up" | "down") => boolean;
  on_move_alias?: (alias_id: string, direction: "up" | "down") => void;
  on_hide_alias?: (alias_id: string) => void;
  on_reveal_section?: () => void;
}

export const SidebarAliases = memo(function SidebarAliases({
  is_collapsed,
  effective_selected,
  aliases,
  aliases_expanded,
  set_aliases_expanded,
  is_loading,
  handle_nav_click,
  set_selected_item,
  navigate,
  on_settings_click,
  on_create_alias,
  on_manage_alias,
  alias_refs,
  section_collapsed = false,
  on_toggle_section,
  unread_counts = {},
  load_failed = false,
  on_retry,
  hidden_alias_count = 0,
  can_move_alias,
  on_move_alias,
  on_hide_alias,
  on_reveal_section,
}: SidebarAliasesProps) {
  const { t } = use_i18n();
  const skeleton_visible = is_loading;
  const load_stalled = use_loading_deadline(is_loading);
  const show_failure = (load_failed || load_stalled) && Boolean(on_retry);

  use_retry_on_recovery(show_failure, on_retry);

  const max_visible = is_collapsed ? 3 : 5;
  const removed_explanation = t("errors.alias_removed_for_safety_body");
  const has_more = aliases.length > max_visible;
  const visible_aliases = aliases_expanded
    ? aliases
    : aliases.slice(0, max_visible);
  const hidden_count = aliases.length - max_visible;

  const open_alias = (alias: DecryptedEmailAlias) =>
    handle_nav_click(() => {
      set_selected_item(`alias-${alias.full_address}`);
      navigate(`/alias/${encodeURIComponent(alias.full_address)}`);
    });

  const rail_action = get_rail_section_action(aliases.length, is_loading);
  const handle_rail_click = () => {
    if (rail_action === "create") {
      on_create_alias();

      return;
    }
    if (rail_action === "open" && aliases[0]) {
      open_alias(aliases[0]);

      return;
    }
    on_reveal_section?.();
  };

  return (
    <>
      <SidebarSectionToggle
        is_collapsed={is_collapsed}
        label={t("common.aliases")}
        on_toggle={on_toggle_section ?? (() => {})}
        right_slot={
          <SidebarSectionAddButton
            label={t("settings.create_alias")}
            on_click={on_create_alias}
          />
        }
        section_collapsed={section_collapsed}
      />

      {is_collapsed && (
        <SidebarRailSectionButton
          icon={AliasAtIcon}
          icon_style={{ color: "var(--accent-color)" }}
          label={
            rail_action === "create"
              ? t("settings.create_alias")
              : t("common.aliases")
          }
          on_click={handle_rail_click}
        />
      )}

      <div>
        {!section_collapsed &&
          visible_aliases.map((alias) => {
            const alias_item_id = `alias-${alias.full_address}`;
            const unread_count = alias.alias_address_hash
              ? (unread_counts[alias.alias_address_hash] ?? 0)
              : 0;
            const selected = effective_selected === alias_item_id;
            const orderable = is_sidebar_orderable(alias);
            const is_removed = alias.removed_for_safety === true;

            const row = (
              <SidebarTagRow
                button_ref={(el: HTMLButtonElement | null) => {
                  alias_refs.current[alias.full_address] = el;
                }}
                collapsed_slot={
                  <RailUnreadDot
                    count={unread_count}
                    label={alias.full_address}
                  />
                }
                icon_slot={
                  <AliasNavIcon
                    picture_size={is_collapsed ? 24 : 20}
                    profile_picture={alias.profile_picture}
                    size={is_collapsed ? 20 : 16}
                  />
                }
                is_collapsed={is_collapsed}
                label={
                  is_removed && is_collapsed
                    ? `${alias.full_address}: ${removed_explanation}`
                    : alias.full_address
                }
                on_click={() => open_alias(alias)}
                rail_tip={is_collapsed || !is_removed}
                selected={selected}
                trailing={
                  <SidebarRowTrailing>
                    {is_removed && (
                      <ShieldExclamationIcon
                        aria-label={t("errors.alias_removed_for_safety")}
                        className="h-4 w-4 flex-shrink-0 text-[var(--color-warning)]"
                        role="img"
                      />
                    )}
                    <CountBadge count={unread_count} is_active={selected} />
                  </SidebarRowTrailing>
                }
              />
            );

            return (
              <AliasContextMenu
                key={alias.id}
                alias={alias}
                can_move_down={can_move_alias?.(alias.id, "down") ?? false}
                can_move_up={can_move_alias?.(alias.id, "up") ?? false}
                on_hide={
                  orderable && on_hide_alias
                    ? () => on_hide_alias(alias.id)
                    : undefined
                }
                on_manage={() =>
                  on_manage_alias
                    ? on_manage_alias(alias.id)
                    : on_settings_click("aliases")
                }
                on_move_down={
                  orderable && on_move_alias
                    ? () => on_move_alias(alias.id, "down")
                    : undefined
                }
                on_move_up={
                  orderable && on_move_alias
                    ? () => on_move_alias(alias.id, "up")
                    : undefined
                }
              >
                {is_collapsed ? (
                  row
                ) : is_removed ? (
                  <div>
                    <ExplainTip
                      delay={500}
                      position="right"
                      tip={removed_explanation}
                    >
                      {row}
                    </ExplainTip>
                  </div>
                ) : (
                  <div>
                    <Tooltip
                      delay={500}
                      position="right"
                      tip={alias.full_address}
                    >
                      {row}
                    </Tooltip>
                  </div>
                )}
              </AliasContextMenu>
            );
          })}
        {has_more && !is_collapsed && !section_collapsed && (
          <SidebarExpandRow
            expanded={aliases_expanded}
            less_label={t("common.show_less")}
            more_label={t("common.more_aliases", { count: hidden_count })}
            on_toggle={() => set_aliases_expanded(!aliases_expanded)}
          />
        )}
        {aliases.length === 0 &&
          skeleton_visible &&
          !load_stalled &&
          !is_collapsed &&
          !section_collapsed && <NavSectionSkeleton rows={2} />}
        {aliases.length === 0 &&
          (!is_loading || load_stalled) &&
          !is_collapsed &&
          !section_collapsed &&
          (show_failure && on_retry ? (
            <LoadFailedNotice compact on_retry={on_retry} />
          ) : (
            <SidebarEmptyRow>
              {hidden_alias_count > 0
                ? t("common.aliases_all_hidden_from_sidebar")
                : t("common.no_aliases_yet")}
            </SidebarEmptyRow>
          ))}
      </div>
    </>
  );
});
