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
import type { TranslationKey } from "@/lib/i18n/types";

import { useMemo, useState, useEffect } from "react";
import { Switch } from "@aster/ui";

import {
  get_unique_shortcuts_by_category,
  get_all_shortcuts_for_action,
  type ShortcutDefinition,
  type ShortcutModifier,
  type ShortcutActionId,
} from "@/constants/keyboard_shortcuts";
import { is_mac_platform } from "@/lib/utils";
import { use_preferences } from "@/contexts/preferences_context";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { use_i18n } from "@/lib/i18n/context";

interface KeyboardShortcutsModalProps {
  is_open: boolean;
  on_close: () => void;
}

interface ShortcutSection {
  title: string;
  shortcuts: ShortcutDefinition[];
}

function ShortcutToggle({
  enabled,
  label,
  on_toggle,
}: {
  enabled: boolean;
  label: string;
  on_toggle: () => void;
}) {
  return (
    <Switch
      aria-label={label}
      checked={enabled}
      size="sm"
      onCheckedChange={on_toggle}
    />
  );
}

export function KeyboardShortcutsModal({
  is_open,
  on_close,
}: KeyboardShortcutsModalProps) {
  const { t } = use_i18n();

  const shortcut_description_keys: Record<ShortcutActionId, TranslationKey> = {
    next_email: "mail.shortcut_next_email",
    prev_email: "mail.shortcut_previous_email",
    open_email: "mail.shortcut_open_email",
    close_viewer: "mail.shortcut_close_back",
    archive: "mail.archive_action",
    delete: "mail.shortcut_delete_trash",
    spam: "mail.mark_as_spam",
    toggle_star: "mail.shortcut_star_unstar",
    mark_read: "mail.mark_as_read",
    mark_unread: "mail.mark_as_unread",
    snooze: "mail.snooze",
    labels: "common.labels",
    select_email: "mail.select",
    go_inbox: "mail.inbox",
    go_starred: "mail.starred",
    go_sent: "mail.sent",
    go_drafts: "mail.drafts",
    go_all: "mail.all_mail",
    compose: "mail.shortcut_compose_new",
    reply: "mail.reply",
    reply_all: "mail.reply_all",
    forward: "mail.forward",
    search: "mail.shortcut_search",
    command_palette: "mail.shortcut_command_palette",
    lock_folders: "common.lock_all_folders",
    show_shortcuts: "mail.shortcut_show_shortcuts",
    next_field: "mail.shortcut_next_field",
    prev_field: "mail.shortcut_previous_field",
    send: "mail.send",
    schedule_send: "mail.schedule_send",
    save_draft: "mail.save_draft",
    discard_draft: "mail.discard",
    close_composer: "mail.close_compose",
    minimize_composer: "mail.minimize_compose",
    attach_file: "mail.attach_file",
    focus_to: "mail.shortcut_focus_to",
    focus_from: "mail.shortcut_focus_from",
    focus_subject: "mail.shortcut_focus_subject",
    add_cc: "mail.shortcut_add_cc",
    add_bcc: "mail.shortcut_add_bcc",
    bold: "mail.bold",
    italic: "mail.italic",
    underline: "mail.underline",
    strikethrough: "mail.strikethrough",
    insert_link: "mail.insert_link",
    numbered_list: "mail.numbered_list",
    bullet_list: "mail.bullet_list",
    blockquote: "mail.blockquote",
    indent: "mail.shortcut_indent",
    outdent: "mail.shortcut_outdent",
    remove_formatting: "mail.remove_formatting",
    paste_plain: "mail.shortcut_paste_plain",
    undo: "common.undo",
    redo: "mail.shortcut_redo",
  };

  const [is_mac, set_is_mac] = useState(false);
  const { preferences, update_preference } = use_preferences();

  useEffect(() => {
    set_is_mac(is_mac_platform());
  }, []);

  const shortcut_columns: ShortcutSection[][] = useMemo(
    () => [
      [
        {
          title: t("common.navigation"),
          shortcuts: get_unique_shortcuts_by_category("navigation"),
        },
        {
          title: t("common.actions"),
          shortcuts: get_unique_shortcuts_by_category("actions"),
        },
        {
          title: t("settings.compose"),
          shortcuts: get_unique_shortcuts_by_category("compose"),
        },
        {
          title: t("common.global"),
          shortcuts: get_unique_shortcuts_by_category("global"),
        },
      ],
      [
        {
          title: t("mail.shortcut_section_writing"),
          shortcuts: get_unique_shortcuts_by_category("writing"),
        },
      ],
    ],
    [t],
  );

  const format_key = (key: string, modifier?: ShortcutModifier): string[] => {
    const keys: string[] = [];

    if (modifier === "cmd+shift" || modifier === "ctrl+shift") {
      keys.push(is_mac ? "⌘" : "Ctrl");
      keys.push(is_mac ? "⇧" : "Shift");
    } else if (modifier === "cmd" || modifier === "ctrl") {
      keys.push(is_mac ? "⌘" : "Ctrl");
    } else if (modifier === "shift") {
      keys.push(is_mac ? "⇧" : "Shift");
    } else if (modifier === "alt") {
      keys.push(is_mac ? "⌥" : "Alt");
    }

    if (key === "Enter") {
      keys.push("↵");
    } else if (key === "Tab") {
      keys.push("Tab");
    } else if (key === "Escape") {
      keys.push("Esc");
    } else if (key.includes(" ")) {
      for (const part of key.split(" ")) {
        keys.push(part.toUpperCase());
      }
    } else {
      keys.push(key.toUpperCase());
    }

    return keys;
  };

  const get_alternative_shortcuts = (
    action_id: string,
  ): ShortcutDefinition[] => {
    const all_shortcuts = get_all_shortcuts_for_action(action_id);

    return all_shortcuts.slice(1);
  };

  const handle_toggle_shortcuts = () => {
    update_preference(
      "keyboard_shortcuts_enabled",
      !preferences.keyboard_shortcuts_enabled,
      true,
    );
  };

  const render_keys = (keys: string[]) => (
    <span className="flex items-center gap-1">
      {keys.map((key, kidx) => (
        <kbd
          key={kidx}
          className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm bg-modal-bg px-1.5 font-sans text-[12px] font-semibold text-txt-primary shadow-[inset_0_-1px_0_var(--aster-floating-divider),0_0_0_1px_var(--aster-floating-divider)]"
        >
          {key}
        </kbd>
      ))}
    </span>
  );

  return (
    <Modal is_open={is_open} on_close={on_close} size="2xl">
      <ModalHeader>
        <ModalTitle>{t("common.keyboard_shortcuts")}</ModalTitle>
        <label className="mt-3 flex w-fit cursor-pointer items-center gap-2.5 text-[14px] text-txt-secondary">
          <ShortcutToggle
            enabled={preferences.keyboard_shortcuts_enabled}
            label={t("common.enable_shortcuts")}
            on_toggle={handle_toggle_shortcuts}
          />
          {t("common.enable_shortcuts")}
        </label>
      </ModalHeader>
      <ModalBody className="relative pb-2">
        {!preferences.keyboard_shortcuts_enabled && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-modal-bg/90">
            <span className="rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] px-4 py-2 text-[13px] font-medium text-txt-secondary">
              {t("common.shortcuts_disabled_message")}
            </span>
          </div>
        )}
        <div className="grid grid-cols-1 items-start gap-x-4 gap-y-5 md:grid-cols-2">
          {shortcut_columns.map((column) => (
            <div
              key={column[0].title}
              className="flex min-w-0 flex-col gap-5"
              data-testid="shortcut_column"
            >
              {column.map((section) => (
                <section key={section.title}>
                  <h3 className="mb-2 px-1 text-[12px] font-semibold text-txt-muted">
                    {section.title}
                  </h3>
                  <div className="flex flex-col gap-[3px] overflow-hidden rounded-[var(--aster-radius-control)]">
                    {section.shortcuts.map((shortcut) => {
                      const alternatives = get_alternative_shortcuts(
                        shortcut.action_id,
                      );

                      return (
                        <div
                          key={shortcut.action_id}
                          className="flex h-11 items-center justify-between gap-4 bg-[var(--aster-field-bg)] px-4"
                        >
                          <span className="truncate text-[14px] text-txt-primary">
                            {t(shortcut_description_keys[shortcut.action_id])}
                          </span>
                          <span className="flex flex-shrink-0 items-center gap-2">
                            {render_keys(
                              format_key(shortcut.key, shortcut.modifier),
                            )}
                            {alternatives.map((alt) => (
                              <span
                                key={`${alt.action_id}-${alt.key}`}
                                className="flex items-center gap-2"
                              >
                                <span className="text-[12px] text-txt-muted">
                                  {t("common.or_conjunction")}
                                </span>
                                {render_keys(format_key(alt.key, alt.modifier))}
                              </span>
                            ))}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          ))}
        </div>
      </ModalBody>
      <ModalFooter className="pt-4 text-[13px] text-txt-muted">
        <span className="me-auto flex items-center gap-2">
          {t("common.press_label")}
          {render_keys(["?"])}
          {t("common.anywhere_to_open_shortcuts")}
        </span>
        <span className="flex items-center gap-2">
          {t("common.showing_shortcuts_for")}
          <span className="rounded-full bg-[var(--aster-field-bg)] px-2.5 py-1 font-medium text-txt-secondary">
            {is_mac ? t("settings.macos") : t("settings.windows_linux")}
          </span>
        </span>
      </ModalFooter>
    </Modal>
  );
}
