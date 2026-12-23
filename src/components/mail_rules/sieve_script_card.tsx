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
import type { RuleScriptState } from "@/hooks/use_rule_script";

import * as React from "react";
import { Bars3Icon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import { Island, Switch } from "@aster/ui";

import { SCRIPT_ITEM_ID } from "@/components/mail_rules/sieve_script_model";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";

interface SieveScriptCardProps {
  status: RuleScriptState["status"];
  has_script: boolean;
  enabled: boolean;
  busy: boolean;
  is_drag_over: boolean;
  can_drag: boolean;
  can_move_up: boolean;
  can_move_down: boolean;
  on_open: () => void;
  on_toggle: (enabled: boolean) => void;
  on_move: (delta: number) => void;
  on_drag_start: () => void;
  on_drag_over: (event: React.DragEvent) => void;
  on_drag_end: () => void;
  on_drop: () => void;
}

export function SieveScriptCard({
  status,
  has_script,
  enabled,
  busy,
  is_drag_over,
  can_drag,
  can_move_up,
  can_move_down,
  on_open,
  on_toggle,
  on_move,
  on_drag_start,
  on_drag_over,
  on_drag_end,
  on_drop,
}: SieveScriptCardProps) {
  const { t } = use_i18n();
  const [draggable_on, set_draggable_on] = React.useState(false);
  const name = t("mail_rules.script_title");
  const stop = (event: React.SyntheticEvent) => event.stopPropagation();
  const description =
    status === "failed"
      ? "mail_rules.script_load_failed"
      : has_script
        ? "mail_rules.script_card_description"
        : "mail_rules.script_subtitle";

  return (
    <Island
      data-ripple-row
      interactive
      className={`group relative cursor-pointer ${
        is_drag_over ? "ring-2 ring-[var(--accent-color)]/40" : ""
      }`}
      data-rule-id={SCRIPT_ITEM_ID}
      draggable={can_drag && draggable_on}
      padding="md"
      selected={is_drag_over}
      onClick={on_open}
      onDragEnd={() => {
        set_draggable_on(false);
        on_drag_end();
      }}
      onDragOver={on_drag_over}
      onDragStart={on_drag_start}
      onDrop={on_drop}
    >
      <div className="flex items-start gap-3">
        <button
          data-row-primary
          className="aster_row_stretch flex-1 text-start min-w-0 cursor-pointer rounded-[var(--aster-radius-control)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
          type="button"
        >
          <span className="flex items-center gap-1.5 mb-1">
            <span
              className={`text-[13px] font-medium truncate ${!has_script || enabled ? "text-txt-primary" : "text-txt-muted"}`}
            >
              {name}
            </span>
            {has_script && !enabled && (
              <span className="text-[11px] text-txt-muted flex-shrink-0">
                · {t("mail_rules.status_off")}
              </span>
            )}
          </span>
          <span className="block text-[12.5px] leading-5 text-txt-secondary break-words">
            {t(description)}
          </span>
        </button>
        {has_script && (
          <div
            className="relative z-[1] flex items-center gap-1 flex-shrink-0"
            onClick={stop}
            onKeyDown={stop}
          >
            {can_drag && (
              <span
                aria-hidden="true"
                className="hidden sm:inline-flex text-txt-muted cursor-grab transition-opacity opacity-0 group-hover:opacity-100"
                title={t("mail_rules.drag_handle")}
                onMouseDown={() => set_draggable_on(true)}
                onMouseUp={() => set_draggable_on(false)}
              >
                <Bars3Icon className="w-4 h-4" />
              </span>
            )}
            <Switch
              aria-label={t("mail_rules.toggle_rule_named", { name })}
              checked={enabled}
              disabled={busy || status !== "ready"}
              size="md"
              onCheckedChange={on_toggle}
            />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  aria-label={t("mail_rules.more_actions_named", { name })}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--aster-radius-control)] text-txt-muted hover:bg-[var(--aster-field-hover)] hover:text-txt-primary data-[state=open]:bg-[var(--aster-field-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-blue-500))]"
                  type="button"
                >
                  <EllipsisHorizontalIcon className="w-5 h-5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={on_open}>
                  {t("common.edit")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!can_move_up}
                  onClick={() => on_move(-1)}
                >
                  {t("mail_rules.move_up")}
                </DropdownMenuItem>
                <DropdownMenuItem
                  disabled={!can_move_down}
                  onClick={() => on_move(1)}
                >
                  {t("mail_rules.move_down")}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
      </div>
    </Island>
  );
}
