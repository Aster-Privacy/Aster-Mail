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
import type {} from "@/lib/i18n/types";
import type { ComposeToolbarState } from "@/components/compose/compose_shared";

import { useEffect, useRef, useState } from "react";
import { TrashIcon } from "@heroicons/react/20/solid";
import { Button } from "@aster/ui";

import { DraftStatusIndicator } from "./draft_status";
import { FormatBar } from "./format_bar";
import { InsertTools } from "./insert_tools";
import { PriorityPicker, PriorityTag } from "./priority_picker";
import { PublicKeyButton } from "./public_key_button";
import {
  ToolbarButton,
  read_format_bar_preference,
  store_format_bar_preference,
} from "./shared";

import { use_i18n } from "@/lib/i18n/context";
import {
  SendingLimitedTip,
  use_is_sending_limited,
} from "@/components/common/sending_limited_tip";
import { ButtonSpinner } from "@/components/ui/spinner";

export interface ComposeToolbarProps {
  compose: ComposeToolbarState;
  reduce_motion: boolean;
  show_expiration?: boolean;
  extra_toolbar_items?: React.ReactNode;
  show_priority_tag?: boolean;
}

function PlainTextTag({ compose }: { compose: ComposeToolbarState }) {
  const { t } = use_i18n();

  const handle_click = (e: React.MouseEvent<HTMLButtonElement>) => {
    const had_focus = document.activeElement === e.currentTarget;

    compose.toggle_plain_text_mode?.();
    if (had_focus) compose.editor?.focus();
  };

  return (
    <button
      aria-pressed
      className="inline-flex h-6 flex-shrink-0 items-center whitespace-nowrap rounded-full border border-[color-mix(in_srgb,var(--text-primary)_14%,transparent)] px-2 text-[11px] font-medium leading-4 text-txt-secondary outline-none transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent-color)_70%,transparent)]"
      title={t("common.switch_to_rich_text")}
      type="button"
      onClick={handle_click}
      onMouseDown={(e) => e.preventDefault()}
    >
      {t("common.plain_text_label")}
    </button>
  );
}

function is_discard_shortcut(e: KeyboardEvent): boolean {
  if (e.repeat || e.altKey || !e.shiftKey) return false;
  if (!e.ctrlKey && !e.metaKey) return false;

  return e.code === "KeyD" || e.key.toLowerCase() === "d";
}

export function ComposeToolbar({
  compose,
  reduce_motion,
  show_expiration = false,
  extra_toolbar_items,
  show_priority_tag = true,
}: ComposeToolbarProps) {
  const { t } = use_i18n();
  const [show_format_bar, set_show_format_bar] = useState(
    read_format_bar_preference,
  );
  const root_ref = useRef<HTMLDivElement>(null);
  const show_delete_confirm_ref = useRef(compose.handle_show_delete_confirm);

  show_delete_confirm_ref.current = compose.handle_show_delete_confirm;

  const has_delete_action = !!compose.handle_show_delete_confirm;
  const discard_shortcut_label = compose.is_mac ? "⌘+Shift+D" : "Ctrl+Shift+D";

  useEffect(() => {
    if (!has_delete_action) return;

    const handle_keydown = (e: KeyboardEvent) => {
      if (!is_discard_shortcut(e)) return;

      const scope = root_ref.current?.parentElement;

      if (!scope || !(e.target instanceof Node) || !scope.contains(e.target)) {
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      show_delete_confirm_ref.current?.();
    };

    document.addEventListener("keydown", handle_keydown, true);

    return () => document.removeEventListener("keydown", handle_keydown, true);
  }, [has_delete_action]);

  const toggle_format_bar = () => {
    set_show_format_bar((open) => {
      store_format_bar_preference(!open);

      return !open;
    });
  };

  const is_limited = use_is_sending_limited();
  const send_shortcut = compose.is_mac ? "⌘+Enter" : "Ctrl+Enter";
  const is_schedule_disabled =
    !compose.has_recipients || compose.is_loading_attachments;
  const is_send_disabled =
    !compose.has_recipients ||
    compose.is_sending ||
    compose.is_loading_attachments;

  return (
    <div
      ref={root_ref}
      data-toast-clear="bar"
      className="relative flex-shrink-0 border-t border-[var(--aster-floating-divider)]"
    >
      {show_format_bar && !compose.is_plain_text_mode && (
        <FormatBar
          className="px-3 pt-1.5 [&_:focus-visible]:[outline-offset:-2px]"
          compose={compose}
        />
      )}

      <div
        className={`px-4 ${show_format_bar && !compose.is_plain_text_mode ? "pt-1" : "pt-2.5"} pb-2.5 flex min-w-0 items-center gap-2`}
      >
        {compose.scheduled_time ? (
          <SendingLimitedTip is_disabled={is_schedule_disabled}>
            <Button
              className="px-5 rounded-[var(--aster-radius-control)]"
              data-compose-tab="send"
              disabled={is_schedule_disabled}
              is_loading={compose.is_scheduling}
              size="lg"
              variant="depth"
              onClick={compose.handle_scheduled_send}
            >
              {t("mail.schedule")}
            </Button>
          </SendingLimitedTip>
        ) : (
          <SendingLimitedTip is_disabled={is_send_disabled}>
            <Button
              className="px-6 rounded-[var(--aster-radius-control)]"
              data-compose-tab="send"
              disabled={is_send_disabled}
              size="lg"
              title={is_limited ? undefined : send_shortcut}
              variant="depth"
              onClick={compose.handle_send}
            >
              {t("mail.send")}
              {compose.is_sending && <ButtonSpinner />}
            </Button>
          </SendingLimitedTip>
        )}

        {compose.is_plain_text_mode && compose.toggle_plain_text_mode && (
          <PlainTextTag compose={compose} />
        )}

        {show_priority_tag && <PriorityTag compose={compose} />}

        <div
          className="flex min-w-0 shrink-[100] items-center gap-1 ms-1 overflow-x-auto scrollbar-hide [&_:focus-visible]:[outline-offset:-2px]"
          data-testid="compose_toolbar_tools"
        >
          {!compose.is_plain_text_mode && (
            <ToolbarButton
              active={show_format_bar}
              title={t("mail.text_formatting")}
              onClick={toggle_format_bar}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M5 17v2h14v-2H5zm4.5-4.2h5l.9 2.2h2.1L12.75 4h-1.5L6.5 15h2.1l.9-2.2zm2.5-6.13L13.87 11h-3.74L12 6.67z" />
              </svg>
            </ToolbarButton>
          )}

          {compose.toggle_plain_text_mode && (
            <ToolbarButton
              active={compose.is_plain_text_mode}
              title={
                compose.is_plain_text_mode
                  ? t("common.switch_to_rich_text")
                  : t("common.switch_to_plain_text")
              }
              onClick={compose.toggle_plain_text_mode}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 5h16v2H4V5zm0 4h16v2H4V9zm0 4h10v2H4v-2zm0 4h10v2H4v-2z" />
              </svg>
            </ToolbarButton>
          )}

          <InsertTools compose={compose} />

          <PriorityPicker compose={compose} />

          <PublicKeyButton compose={compose} />

          {compose.schedule_picker_element}

          {show_expiration && compose.expiration_picker_element}

          {extra_toolbar_items}

          {compose.template_picker_element}
        </div>

        <div className="ms-auto flex min-w-0 items-center justify-end gap-2">
          <DraftStatusIndicator
            compose={compose}
            reduce_motion={reduce_motion}
          />
          {compose.handle_show_delete_confirm && (
            <ToolbarButton
              title={`${t("common.delete_draft")} (${discard_shortcut_label})`}
              onClick={compose.handle_show_delete_confirm}
            >
              <TrashIcon className="w-5 h-5" />
            </ToolbarButton>
          )}
        </div>
      </div>
    </div>
  );
}
