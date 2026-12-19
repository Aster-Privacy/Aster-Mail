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
import type { SpamSettings } from "@/services/api/preferences";
import type { MemberRetentionPolicy } from "@/services/api/family_org";

import { useState, useEffect, useRef, useCallback } from "react";
import { Capacitor } from "@capacitor/core";
import {
  Button,
  IslandSection,
  IslandSections,
  SettingControlRow,
  SettingToggleRow,
} from "@aster/ui";
import {
  BookOpenIcon,
  PencilSquareIcon,
  LockClosedIcon,
  ClockIcon,
  QuestionMarkCircleIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
  TrashIcon,
  ViewColumnsIcon,
  LanguageIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";

import { SettingsSaveIndicatorInline } from "../settings_save_indicator";

import {
  LanguagePicker,
  SIDEBAR_DEFAULT_WIDTH,
  SIDEBAR_MAX_WIDTH,
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_PRESET_WIDTHS,
  SelectSetting,
  ToggleSetting,
  UNDO_DEFAULT_SECONDS,
  UNDO_MAX_SECONDS,
  UNDO_MIN_SECONDS,
  UNDO_PRESET_SECONDS,
  undo_send_is_active,
  clamp_sidebar_width,
  clamp_undo_seconds,
} from "./shared";
import { TranslationPacks } from "./translation_packs";
import { DownloadFolderSetting } from "./download_folder_setting";
import { SidebarLayoutSetting } from "./sidebar_layout_setting";
import { apply_spam_settings_patch } from "./spam_settings_sync";

import { use_preferences } from "@/contexts/preferences_context";
import { use_auth } from "@/contexts/auth_context";
import {
  read_dev_mode_cache,
  write_dev_mode_cache,
} from "@/lib/dev_mode_cache";
import {
  get_dev_mode,
  save_dev_mode,
  get_spam_settings,
  save_spam_settings,
} from "@/services/api/preferences";
import { commit_on_enter } from "@/lib/commit_on_enter";
import { get_member_retention_policy } from "@/services/api/family_org";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert_dialog";
import { cn } from "@/lib/utils";
import { use_i18n } from "@/lib/i18n/context";
import { type LanguageCode } from "@/services/translation/engine_types";
import { derive_accepted_languages } from "@/services/translation/accepted_languages";
import { InfoPopover } from "@/components/ui/info_popover";
import { SkinToneSwatches } from "@/components/settings/skin_tone_swatches";
import { normalize_skin_tone } from "@/config/emoji/skin_tones";
import {
  INBOX_PAGE_SIZE_OPTIONS,
  clamp_inbox_page_size,
} from "@/lib/inbox_page_size";
import { UpgradeGate } from "@/components/common/upgrade_gate";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { ignore_error } from "@/lib/ignore_error";
import {
  get_close_to_tray,
  get_hide_dock_on_close,
  is_hide_dock_on_close_supported,
  set_close_to_tray,
  set_hide_dock_on_close,
} from "@/native/tauri_tray";
import {
  type LaunchAtLoginStatus,
  get_launch_at_login_status,
  set_launch_at_login,
  set_start_minimized,
} from "@/native/tauri_launch_at_login";
import {
  type DefaultMailStatus,
  get_default_mail_status,
  set_default_mail_app,
} from "@/native/desktop_default_mail";
import { show_toast } from "@/components/toast/simple_toast";
import {
  load_saves_sent_copies,
  set_saves_sent_copies,
  use_saves_sent_copies,
} from "@/services/api/sent_copies";
import {
  active_reading_pane,
  reading_pane_patch,
  type ReadingPanePosition,
} from "@/lib/reading_pane";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import {
  DEFAULT_SPAM_SETTINGS,
  behavior_section_ready,
  peek_family_policy,
  peek_spam_settings,
  remember_family_policy,
  remember_spam_settings,
} from "@/components/settings/behavior_section/behavior_load_cache";

export function BehaviorSection() {
  const { preferences, update_preference, update_preferences } =
    use_preferences();
  const { t, language } = use_i18n();
  const { is_feature_locked } = use_plan_limits();
  const { current_account_id } = use_auth();

  const navigator_languages =
    typeof navigator !== "undefined" ? (navigator.languages ?? []) : [];
  const read_languages_auto = preferences.translate_languages.length === 0;
  const read_languages = derive_accepted_languages(
    preferences.translate_languages,
    language,
    navigator_languages,
  );

  const add_read_language = (code: string) => {
    if (read_languages.includes(code as LanguageCode)) return;

    update_preference("translate_languages", [...read_languages, code], true);
  };

  const remove_read_language = (code: string) => {
    const remaining = read_languages.filter((c) => c !== code);

    if (remaining.length === 0) {
      show_toast(t("settings.translate_languages_keep_one"), "error");

      return;
    }

    update_preference("translate_languages", remaining, true);
  };

  const add_never_language = (code: string) => {
    const current = preferences.translate_never_languages;

    if (current.includes(code)) return;

    update_preference("translate_never_languages", [...current, code], true);
  };

  const remove_never_language = (code: string) => {
    update_preference(
      "translate_never_languages",
      preferences.translate_never_languages.filter((c) => c !== code),
      true,
    );
  };
  const [sidebar_width_input, set_sidebar_width_input] = useState<
    string | null
  >(null);
  const [undo_input_value, set_undo_input_value] = useState<string | null>(
    null,
  );
  const undo_send_active = undo_send_is_active(
    preferences.undo_send_enabled,
    preferences.undo_send_seconds,
  );
  const [dev_mode_enabled, set_dev_mode_enabled] = useState(
    () => read_dev_mode_cache(current_account_id) ?? false,
  );
  const [is_dragging_sidebar_width, set_is_dragging_sidebar_width] =
    useState(false);
  const commit_sidebar_width = useCallback(() => {
    update_preference(
      "sidebar_width",
      clamp_sidebar_width(preferences.sidebar_width ?? SIDEBAR_DEFAULT_WIDTH),
      true,
    );
  }, [preferences.sidebar_width, update_preference]);
  const [spam_settings, set_spam_settings] = useState<SpamSettings>(
    () => peek_spam_settings() ?? DEFAULT_SPAM_SETTINGS,
  );
  const [spam_settled, set_spam_settled] = useState(
    () => peek_spam_settings() !== null,
  );
  const dev_mode_generation_ref = useRef(0);
  const spam_generation_ref = useRef(0);
  const spam_loaded_ref = useRef(peek_spam_settings() !== null);
  const [spam_load_failed, set_spam_load_failed] = useState(false);
  const [family_policy, set_family_policy] =
    useState<MemberRetentionPolicy | null>(
      () => peek_family_policy()?.value ?? null,
    );
  const [family_policy_settled, set_family_policy_settled] = useState(
    () => peek_family_policy() !== null,
  );
  const [show_grouping_dialog, set_show_grouping_dialog] = useState(false);
  const [pending_translate_mode, set_pending_translate_mode] = useState<
    "ask" | "always" | null
  >(null);
  const [mailto_registered, set_mailto_registered] = useState(() => {
    try {
      return localStorage.getItem("aster:mailto_handler") === "true";
    } catch {
      return false;
    }
  });
  const is_web = !Capacitor.isNativePlatform() && !has_tauri_runtime();
  const is_desktop_app = has_tauri_runtime();
  const [close_to_tray, set_close_to_tray_state] = useState(() =>
    get_close_to_tray(),
  );
  const [hide_dock_supported, set_hide_dock_supported] = useState(false);
  const [hide_dock_on_close, set_hide_dock_on_close_state] = useState(() =>
    get_hide_dock_on_close(),
  );
  const hide_dock_busy_ref = useRef(false);

  useEffect(() => {
    if (!is_desktop_app) return;

    let is_active = true;

    is_hide_dock_on_close_supported().then((supported) => {
      if (is_active) set_hide_dock_supported(supported);
    });

    return () => {
      is_active = false;
    };
  }, [is_desktop_app]);

  const [launch_status, set_launch_status] = useState<LaunchAtLoginStatus>({
    supported: false,
    enabled: false,
    start_minimized: false,
    needs_install: false,
  });
  const launch_busy_ref = useRef(false);

  useEffect(() => {
    if (!is_desktop_app) return;

    let is_active = true;
    const refresh_status = () => {
      if (launch_busy_ref.current) return;
      get_launch_at_login_status().then((status) => {
        if (is_active && !launch_busy_ref.current) set_launch_status(status);
      });
    };

    refresh_status();
    window.addEventListener("focus", refresh_status);

    return () => {
      is_active = false;
      window.removeEventListener("focus", refresh_status);
    };
  }, [is_desktop_app]);

  const handle_launch_at_login_toggle = async () => {
    if (launch_busy_ref.current) return;

    const next = !launch_status.enabled;

    if (next && launch_status.needs_install) {
      show_toast(t("settings.launch_at_login_move_to_applications"), "info");

      return;
    }

    launch_busy_ref.current = true;
    set_launch_status((current) => ({ ...current, enabled: next }));

    const updated = await set_launch_at_login(
      next,
      t("settings.launch_at_login_reason"),
    );

    if (!updated) {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }

    set_launch_status(updated ?? (await get_launch_at_login_status()));
    launch_busy_ref.current = false;
  };

  const handle_start_minimized_toggle = async () => {
    if (launch_busy_ref.current) return;

    launch_busy_ref.current = true;

    const next = !launch_status.start_minimized;

    set_launch_status((current) => ({ ...current, start_minimized: next }));

    const updated = await set_start_minimized(next);

    if (!updated) {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }

    set_launch_status(updated ?? (await get_launch_at_login_status()));
    launch_busy_ref.current = false;
  };

  const [default_mail_status, set_default_mail_status] =
    useState<DefaultMailStatus>({ supported: false, is_default: false });
  const default_mail_busy_ref = useRef(false);

  useEffect(() => {
    if (!is_desktop_app) return;

    let is_active = true;
    const refresh_status = () => {
      get_default_mail_status().then((status) => {
        if (is_active) set_default_mail_status(status);
      });
    };

    refresh_status();
    window.addEventListener("focus", refresh_status);

    return () => {
      is_active = false;
      window.removeEventListener("focus", refresh_status);
    };
  }, [is_desktop_app]);

  const handle_default_mail_toggle = async () => {
    if (default_mail_busy_ref.current) return;

    default_mail_busy_ref.current = true;

    const next = !default_mail_status.is_default;
    const outcome = await set_default_mail_app(next);

    if (outcome === "failed") {
      show_toast(t("common.something_went_wrong_try_again"), "error");
    } else if (outcome === "needs_confirmation") {
      show_toast(
        t(
          next
            ? "settings.default_email_app_confirm_in_settings"
            : "settings.default_email_app_change_in_settings",
        ),
        "info",
      );
    }

    set_default_mail_status(await get_default_mail_status());
    default_mail_busy_ref.current = false;
  };

  const handle_close_to_tray_toggle = async () => {
    const previous = close_to_tray;
    const next = !previous;

    set_close_to_tray_state(next);
    const applied = await set_close_to_tray(next);

    if (!applied) {
      set_close_to_tray_state(previous);
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }
  };

  const handle_hide_dock_on_close_toggle = async () => {
    if (hide_dock_busy_ref.current) return;

    hide_dock_busy_ref.current = true;

    const previous = hide_dock_on_close;
    const next = !previous;

    set_hide_dock_on_close_state(next);
    const applied = await set_hide_dock_on_close(next);

    if (!applied) {
      set_hide_dock_on_close_state(previous);
      show_toast(t("common.something_went_wrong_try_again"), "error");
    }

    hide_dock_busy_ref.current = false;
  };

  useEffect(() => {
    const vault = get_vault_from_memory();
    const dev_mode_generation = ++dev_mode_generation_ref.current;
    const spam_generation = ++spam_generation_ref.current;

    get_dev_mode(vault).then((result) => {
      if (dev_mode_generation !== dev_mode_generation_ref.current) return;
      if (result.data === null) return;

      set_dev_mode_enabled(result.data);
      write_dev_mode_cache(current_account_id, result.data);
    });
    get_spam_settings()
      .then((result) => {
        if (spam_generation !== spam_generation_ref.current) return;

        if (result.data) {
          spam_loaded_ref.current = true;
          remember_spam_settings(result.data);
          set_spam_settings(result.data);
          set_spam_load_failed(false);

          return;
        }
        set_spam_load_failed(true);
      })
      .catch(() => {
        if (spam_generation !== spam_generation_ref.current) return;
        set_spam_load_failed(true);
      })
      .finally(() => {
        if (spam_generation !== spam_generation_ref.current) return;
        set_spam_settled(true);
      });
    get_member_retention_policy()
      .then((result) => {
        remember_family_policy(result.data ?? null);
        if (result.data) {
          set_family_policy(result.data);
        }
      })
      .catch((caught) =>
        ignore_error(
          "components/settings/behavior_section/behavior_section:remove_never_language",
          caught,
        ),
      )
      .finally(() => set_family_policy_settled(true));
  }, [current_account_id]);

  useEffect(() => {
    if (spam_loaded_ref.current) remember_spam_settings(spam_settings);
  }, [spam_settings]);

  const saves_sent_copies = use_saves_sent_copies();
  const [sent_copies_busy, set_sent_copies_busy] = useState(false);

  useEffect(() => {
    void load_saves_sent_copies();
  }, [current_account_id]);

  const handle_sent_copies_toggle = async () => {
    if (sent_copies_busy || saves_sent_copies === null) return;

    set_sent_copies_busy(true);

    try {
      await set_saves_sent_copies(!saves_sent_copies);
    } catch {
      show_toast(t("settings.save_sent_copies_failed"), "error");
    } finally {
      set_sent_copies_busy(false);
    }
  };

  const handle_dev_mode_toggle = async () => {
    const vault = get_vault_from_memory();

    if (!vault) {
      show_toast(t("settings.dev_mode_needs_unlock"), "error");

      return;
    }

    const new_value = !dev_mode_enabled;

    dev_mode_generation_ref.current += 1;
    set_dev_mode_enabled(new_value);
    write_dev_mode_cache(current_account_id, new_value);

    const saved = await save_dev_mode(new_value, vault);

    if (!saved.data.success) {
      set_dev_mode_enabled(!new_value);
      write_dev_mode_cache(current_account_id, !new_value);
      show_toast(t("common.something_went_wrong_try_again"), "error");

      return;
    }
    window.dispatchEvent(
      new CustomEvent("dev-mode-changed", { detail: new_value }),
    );
  };

  const reload_spam_settings = () => {
    const generation = ++spam_generation_ref.current;

    void get_spam_settings().then((result) => {
      if (generation !== spam_generation_ref.current) return;

      if (result.data) {
        spam_loaded_ref.current = true;
        set_spam_settings(result.data);
        set_spam_load_failed(false);

        return;
      }
      set_spam_load_failed(true);
    });
  };

  const apply_spam_settings = (patch: Partial<SpamSettings>) => {
    const generation = ++spam_generation_ref.current;

    if (spam_loaded_ref.current) {
      set_spam_settings((current) => ({ ...current, ...patch }));
    }

    apply_spam_settings_patch({
      loaded: spam_loaded_ref.current,
      current: spam_settings,
      patch,
      load: get_spam_settings,
      save: save_spam_settings,
    }).then((result) => {
      if (generation !== spam_generation_ref.current) return;

      spam_loaded_ref.current = result.loaded;
      set_spam_settings(result.next);
      set_spam_load_failed(!result.loaded);

      if (!result.saved) {
        show_toast(t("settings.failed_save_setting"), "error");
      }
    });
  };

  const retention_options = [
    { value: "7", label: t("settings.retention_7_days") },
    { value: "14", label: t("settings.retention_14_days") },
    { value: "30", label: t("settings.retention_30_days") },
    { value: "60", label: t("settings.retention_60_days") },
    { value: "90", label: t("settings.retention_90_days") },
    { value: "180", label: t("settings.retention_180_days") },
    { value: "365", label: t("settings.retention_365_days") },
    { value: "never", label: t("settings.retention_never") },
  ];

  const build_retention_options = (current: string) =>
    retention_options.some((option) => option.value === current)
      ? retention_options
      : [
          ...retention_options,
          {
            value: current,
            label: t("settings.retention_days_count", { days: current }),
          },
        ];

  const spam_retention_value =
    family_policy?.enforce_on_members &&
    family_policy.spam_retention_days != null
      ? family_policy.spam_retention_days === 0
        ? "never"
        : String(family_policy.spam_retention_days)
      : spam_settings.spam_retention_days === 0
        ? "never"
        : String(spam_settings.spam_retention_days);

  const trash_retention_value =
    family_policy?.enforce_on_members &&
    family_policy.trash_retention_days != null
      ? family_policy.trash_retention_days === 0
        ? "never"
        : String(family_policy.trash_retention_days)
      : spam_settings.trash_retention_days === 0
        ? "never"
        : String(spam_settings.trash_retention_days);

  const handle_mailto_toggle = () => {
    if (!mailto_registered) {
      try {
        navigator.registerProtocolHandler(
          "mailto",
          `${window.location.origin}/compose?to=%s`,
        );
        set_mailto_registered(true);
        localStorage.setItem("aster:mailto_handler", "true");
      } catch {
        set_mailto_registered(false);
      }
    } else {
      set_mailto_registered(false);
      localStorage.setItem("aster:mailto_handler", "false");
      try {
        const unregister = (
          navigator as Navigator & {
            unregisterProtocolHandler?: (scheme: string, url: string) => void;
          }
        ).unregisterProtocolHandler;

        if (!unregister) {
          show_toast(t("settings.mailto_unregister_manual"), "info");

          return;
        }

        unregister.call(
          navigator,
          "mailto",
          `${window.location.origin}/compose?to=%s`,
        );
      } catch (caught) {
        ignore_error("settings/behavior_section:handle_mailto_toggle", caught);
        show_toast(t("settings.mailto_unregister_manual"), "info");
      }
    }
  };

  if (!behavior_section_ready({ spam_settled, family_policy_settled })) {
    return <SettingsSkeleton />;
  }

  return (
    <IslandSections>
      <SettingsSaveIndicatorInline />

      <IslandSection
        icon={<BookOpenIcon />}
        title={t("settings.reading_and_conversations")}
      >
        <SelectSetting
          description={t("settings.mark_as_read_description")}
          info={{
            title: t("settings.mark_as_read"),
            description: t("settings.mark_as_read_description"),
          }}
          on_change={(v) =>
            update_preference(
              "mark_as_read_delay",
              v as "immediate" | "1_second" | "3_seconds" | "never",
              true,
            )
          }
          options={[
            { value: "immediate", label: t("settings.immediately") },
            { value: "1_second", label: t("settings.after_1_second") },
            { value: "3_seconds", label: t("settings.after_3_seconds") },
            { value: "never", label: t("settings.never_manual") },
          ]}
          title={t("settings.mark_as_read")}
          value={preferences.mark_as_read_delay}
        />

        <SelectSetting
          description={t("settings.calendar_invitations_description")}
          on_change={(v) =>
            update_preference(
              "calendar_auto_add_invitations",
              v as "always" | "when_responding",
              true,
            )
          }
          options={[
            {
              value: "when_responding",
              label: t("settings.calendar_invitations_when_responding"),
            },
            {
              value: "always",
              label: t("settings.calendar_invitations_on_open"),
            },
          ]}
          title={t("settings.calendar_invitations")}
          value={preferences.calendar_auto_add_invitations}
        />

        <SelectSetting
          description={t("settings.emails_per_page_description")}
          info={{
            title: t("settings.emails_per_page"),
            description: t("settings.emails_per_page_description"),
          }}
          on_change={(v) =>
            update_preference(
              "inbox_page_size",
              clamp_inbox_page_size(parseInt(v, 10)),
              true,
            )
          }
          options={INBOX_PAGE_SIZE_OPTIONS.map((size) => ({
            value: String(size),
            label: String(size),
          }))}
          title={t("settings.emails_per_page")}
          value={String(clamp_inbox_page_size(preferences.inbox_page_size))}
        />

        <ToggleSetting
          description={t("settings.continuous_scrolling_description")}
          enabled={preferences.inbox_continuous_scroll === true}
          info={{
            title: t("settings.continuous_scrolling"),
            description: t("settings.continuous_scrolling_description"),
          }}
          on_toggle={() =>
            update_preference(
              "inbox_continuous_scroll",
              preferences.inbox_continuous_scroll !== true,
              true,
            )
          }
          title={t("settings.continuous_scrolling")}
        />

        <SelectSetting
          description={t("settings.auto_advance_description")}
          on_change={(v) => update_preference("auto_advance", v, true)}
          options={[
            {
              value: "Go to next message",
              label: t("settings.auto_advance_next"),
            },
            {
              value: "Go to previous message",
              label: t("settings.auto_advance_previous"),
            },
            {
              value: "Go back to message list",
              label: t("settings.auto_advance_back"),
            },
          ]}
          title={t("settings.auto_advance")}
          value={preferences.auto_advance}
        />

        <SelectSetting
          description={t("settings.reading_pane_description")}
          on_change={(v) =>
            update_preferences(
              reading_pane_patch(preferences, v as ReadingPanePosition),
              true,
            )
          }
          options={[
            { value: "right", label: t("settings.right_side") },
            { value: "bottom", label: t("settings.bottom") },
            { value: "hidden", label: t("settings.hidden_click_to_open") },
          ]}
          title={t("settings.reading_pane_position")}
          value={active_reading_pane(preferences)}
        />

        <SelectSetting
          description={t("settings.thread_count_position_description")}
          on_change={(v) =>
            update_preference(
              "thread_count_position",
              v as "left" | "right",
              true,
            )
          }
          options={[
            { value: "left", label: t("settings.thread_count_left") },
            { value: "right", label: t("settings.thread_count_right") },
          ]}
          title={t("settings.thread_count_position")}
          value={preferences.thread_count_position ?? "left"}
        />

        <SettingToggleRow
          checked={preferences.conversation_grouping !== false}
          description={t("settings.conversation_grouping_description")}
          info={
            <InfoPopover
              description={t("settings.conversation_grouping_description")}
              title={t("settings.conversation_grouping")}
            />
          }
          label={t("settings.conversation_grouping")}
          on_change={(checked) => {
            if (!checked) {
              set_show_grouping_dialog(true);

              return;
            }
            update_preference("conversation_grouping", true, true);
          }}
        />

        <SelectSetting
          description={t("settings.conversation_order_description")}
          on_change={(v) =>
            update_preference("conversation_order", v as "asc" | "desc", true)
          }
          options={[
            { value: "asc", label: t("settings.oldest_first") },
            { value: "desc", label: t("settings.newest_first") },
          ]}
          title={t("settings.conversation_order")}
          value={preferences.conversation_order ?? "asc"}
        />

        <ToggleSetting
          description={t("settings.relative_dates_description")}
          enabled={preferences.relative_dates !== false}
          info={{
            title: t("settings.info_relative_dates_title"),
            description: t("settings.info_relative_dates_description"),
          }}
          on_toggle={() =>
            update_preference(
              "relative_dates",
              preferences.relative_dates === false,
              true,
            )
          }
          title={t("settings.relative_dates")}
        />

        <ToggleSetting
          description={t("settings.date_headers_description")}
          enabled={preferences.show_date_headers === true}
          info={{
            title: t("settings.date_headers"),
            description: t("settings.date_headers_description"),
          }}
          on_toggle={() =>
            update_preference(
              "show_date_headers",
              preferences.show_date_headers !== true,
              true,
            )
          }
          title={t("settings.date_headers")}
        />

        <SettingControlRow
          control={
            <SkinToneSwatches
              label={t("settings.emoji_skin_tone")}
              value={normalize_skin_tone(preferences.emoji_skin_tone)}
              on_change={(tone) =>
                update_preference("emoji_skin_tone", tone, true)
              }
            />
          }
          control_width="auto"
          description={t("settings.emoji_skin_tone_description")}
          info={
            <InfoPopover
              description={t("settings.info_emoji_skin_tone_description")}
              title={t("settings.info_emoji_skin_tone_title")}
            />
          }
          label={t("settings.emoji_skin_tone")}
        />

        <ToggleSetting
          description={t("settings.show_alias_indicators_description")}
          enabled={preferences.show_alias_indicators !== false}
          info={{
            title: t("settings.show_alias_indicators"),
            description: t("settings.show_alias_indicators_description"),
          }}
          on_toggle={() =>
            update_preference(
              "show_alias_indicators",
              preferences.show_alias_indicators === false,
              true,
            )
          }
          title={t("settings.show_alias_indicators")}
        />

        <ToggleSetting
          description={t("settings.sender_pictures_description")}
          enabled={preferences.show_profile_pictures !== false}
          info={{
            title: t("settings.sender_pictures"),
            description: t("settings.sender_pictures_description"),
          }}
          on_toggle={() =>
            update_preference(
              "show_profile_pictures",
              preferences.show_profile_pictures === false,
              true,
            )
          }
          title={t("settings.sender_pictures")}
        />

        <ToggleSetting
          description={t("settings.sender_logos_description")}
          enabled={preferences.hide_sender_logos !== true}
          info={{
            title: t("settings.sender_logos"),
            description: t("settings.sender_logos_description"),
          }}
          on_toggle={() =>
            update_preference(
              "hide_sender_logos",
              preferences.hide_sender_logos !== true,
              true,
            )
          }
          title={t("settings.sender_logos")}
        />

        <ToggleSetting
          description={t("settings.force_dark_mode_emails_description")}
          enabled={preferences.force_dark_mode_emails}
          info={{
            title: t("settings.force_dark_mode_emails"),
            description: t("settings.force_dark_mode_emails_description"),
          }}
          on_toggle={() =>
            update_preference(
              "force_dark_mode_emails",
              !preferences.force_dark_mode_emails,
              true,
            )
          }
          title={t("settings.force_dark_mode_emails")}
        />
      </IslandSection>

      <IslandSection icon={<LanguageIcon />} title={t("settings.translation")}>
        <SelectSetting
          description={t("settings.translate_incoming_description")}
          info={{
            title: t("settings.translate_incoming"),
            description: t("settings.translate_incoming_info"),
          }}
          on_change={(v) => {
            const mode = v as "off" | "ask" | "always";

            if (mode !== "off" && preferences.translate_incoming === "off") {
              set_pending_translate_mode(mode);

              return;
            }

            update_preference("translate_incoming", mode, true);
          }}
          options={[
            { value: "off", label: t("settings.translate_off") },
            { value: "ask", label: t("settings.translate_ask") },
            { value: "always", label: t("settings.translate_always") },
          ]}
          title={t("settings.translate_incoming")}
          value={preferences.translate_incoming}
        />

        {preferences.translate_incoming !== "off" && (
          <>
            <LanguagePicker
              add_label={t("settings.translate_add_language")}
              auto_label={t("settings.translate_auto_detected")}
              description={t("settings.translate_my_languages_description")}
              is_auto={read_languages_auto}
              on_add={add_read_language}
              on_remove={remove_read_language}
              selected={read_languages}
              title={t("settings.translate_my_languages")}
              ui_locale={language}
            />

            <LanguagePicker
              add_label={t("settings.translate_add_language")}
              auto_label={t("settings.translate_auto_detected")}
              description={t("settings.translate_never_languages_description")}
              is_auto={false}
              on_add={add_never_language}
              on_remove={remove_never_language}
              selected={preferences.translate_never_languages}
              title={t("settings.translate_never_languages")}
              ui_locale={language}
            />

            <TranslationPacks />
          </>
        )}
      </IslandSection>

      <IslandSection
        icon={<ViewColumnsIcon />}
        title={t("settings.navigation_panel")}
      >
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex-1 pe-4">
              <p className="text-sm font-medium text-txt-primary">
                {t("settings.sidebar_width")}
              </p>
              <p className="text-sm mt-0.5 text-txt-muted">
                {t("settings.sidebar_width_description")
                  .replace("{{min}}", String(SIDEBAR_MIN_WIDTH))
                  .replace("{{max}}", String(SIDEBAR_MAX_WIDTH))}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                aria-label={t("settings.sidebar_width")}
                className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                max={SIDEBAR_MAX_WIDTH}
                min={SIDEBAR_MIN_WIDTH}
                size="md"
                type="number"
                value={
                  sidebar_width_input ??
                  clamp_sidebar_width(
                    preferences.sidebar_width ?? SIDEBAR_DEFAULT_WIDTH,
                  )
                }
                onBlur={(e) => {
                  const parsed = parseInt(e.target.value, 10);

                  update_preference(
                    "sidebar_width",
                    clamp_sidebar_width(
                      Number.isFinite(parsed) ? parsed : SIDEBAR_DEFAULT_WIDTH,
                    ),
                    true,
                  );
                  set_sidebar_width_input(null);
                }}
                onChange={(e) => set_sidebar_width_input(e.target.value)}
                onFocus={(e) => set_sidebar_width_input(e.target.value)}
                onKeyDown={commit_on_enter}
              />
              <span className="text-sm text-txt-secondary">px</span>
            </div>
          </div>

          {(() => {
            const current_width = clamp_sidebar_width(
              preferences.sidebar_width ?? SIDEBAR_DEFAULT_WIDTH,
            );
            const percent =
              ((current_width - SIDEBAR_MIN_WIDTH) /
                (SIDEBAR_MAX_WIDTH - SIDEBAR_MIN_WIDTH)) *
              100;

            return (
              <div className="relative py-2 group/slider">
                <div
                  aria-hidden="true"
                  className="absolute start-0 end-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-edge-secondary pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute start-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full pointer-events-none transition-[width] duration-100 ease-out"
                  style={{
                    width: `${percent}%`,
                    background:
                      "linear-gradient(90deg, var(--accent-alpha-75, rgba(59, 130, 246, 0.75)), var(--accent-blue))",
                  }}
                />
                {is_dragging_sidebar_width && (
                  <div
                    className="absolute -top-8 -translate-x-1/2 px-2 py-1 rounded-md text-xs font-medium text-[var(--accent-fg,#ffffff)] bg-[var(--accent-blue)] shadow-lg pointer-events-none whitespace-nowrap transition-[left] duration-75 ease-out"
                    style={{ left: `${percent}%` }}
                  >
                    {current_width}px
                  </div>
                )}
                <input
                  aria-label={t("settings.sidebar_width")}
                  className="relative z-10 w-full h-4 appearance-none bg-transparent outline-none cursor-pointer active:cursor-grabbing [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:-mt-[5px] [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-0 [&::-webkit-slider-thumb]:shadow-[0_1px_3px_rgba(0,0,0,0.4)] [&::-webkit-slider-thumb]:bg-[var(--accent-blue)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-[transform,box-shadow] [&::-webkit-slider-thumb]:duration-150 [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:hover:shadow-[0_2px_8px_rgba(0,0,0,0.45)] [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:shadow-[0_1px_3px_rgba(0,0,0,0.4)] [&::-moz-range-thumb]:bg-[var(--accent-blue)] [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:transition-[transform,box-shadow] [&::-moz-range-thumb]:duration-150 [&::-moz-range-thumb]:hover:scale-125 [&::-moz-range-thumb]:hover:shadow-[0_2px_8px_rgba(0,0,0,0.45)] focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-[var(--accent-blue)]/30 focus-visible:[&::-moz-range-thumb]:ring-4 focus-visible:[&::-moz-range-thumb]:ring-[var(--accent-blue)]/30"
                  max={SIDEBAR_MAX_WIDTH}
                  min={SIDEBAR_MIN_WIDTH}
                  step={4}
                  type="range"
                  value={current_width}
                  onBlur={() => {
                    set_is_dragging_sidebar_width(false);
                    commit_sidebar_width();
                  }}
                  onChange={(e) => {
                    update_preference(
                      "sidebar_width",
                      clamp_sidebar_width(parseInt(e.target.value, 10)),
                    );
                  }}
                  onKeyUp={commit_sidebar_width}
                  onLostPointerCapture={() => {
                    set_is_dragging_sidebar_width(false);
                    commit_sidebar_width();
                  }}
                  onPointerDown={() => set_is_dragging_sidebar_width(true)}
                  onPointerUp={() => {
                    set_is_dragging_sidebar_width(false);
                    commit_sidebar_width();
                  }}
                />
              </div>
            );
          })()}

          <div className="flex items-center gap-2 mt-3">
            {SIDEBAR_PRESET_WIDTHS.map((width) => {
              const current = clamp_sidebar_width(
                preferences.sidebar_width ?? SIDEBAR_DEFAULT_WIDTH,
              );

              return (
                <button
                  key={width}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-[var(--aster-radius-control)] border-0 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent-blue)]",
                    current === width
                      ? "bg-[var(--accent-blue)] text-[var(--accent-fg,#ffffff)]"
                      : "bg-surf-secondary hover:bg-surf-hover",
                  )}
                  style={{
                    color:
                      current === width ? undefined : "var(--text-secondary)",
                  }}
                  type="button"
                  onClick={() =>
                    update_preference("sidebar_width", width, true)
                  }
                >
                  {width}px
                </button>
              );
            })}
          </div>
        </div>

        <ToggleSetting
          description={t("settings.minimize_sidebar_description")}
          enabled={preferences.sidebar_minimized}
          on_toggle={() =>
            update_preference(
              "sidebar_minimized",
              !preferences.sidebar_minimized,
              true,
            )
          }
          title={t("settings.minimize_sidebar")}
        />

        <ToggleSetting
          description={t("settings.show_side_panel_description")}
          enabled={preferences.show_side_panel}
          on_toggle={() =>
            update_preference(
              "show_side_panel",
              !preferences.show_side_panel,
              true,
            )
          }
          title={t("settings.show_side_panel")}
        />

        <ToggleSetting
          description={t("settings.show_inbox_footer_description")}
          enabled={preferences.show_inbox_footer !== false}
          on_toggle={() =>
            update_preference(
              "show_inbox_footer",
              preferences.show_inbox_footer === false,
              true,
            )
          }
          title={t("settings.show_inbox_footer")}
        />

        <SidebarLayoutSetting />
      </IslandSection>

      <IslandSection
        icon={<PencilSquareIcon />}
        title={t("settings.composing_and_replies")}
      >
        <SelectSetting
          description={t("settings.default_reply_description")}
          on_change={(v) =>
            update_preference(
              "default_reply_behavior",
              v as "reply" | "reply_all",
              true,
            )
          }
          options={[
            { value: "reply", label: t("settings.reply_to_sender") },
            { value: "reply_all", label: t("settings.reply_to_all") },
          ]}
          title={t("settings.default_reply")}
          value={preferences.default_reply_behavior}
        />

        <ToggleSetting
          description={t("settings.compose_from_selected_alias_description")}
          enabled={preferences.compose_from_selected_alias === true}
          info={{
            title: t("settings.info_compose_from_selected_alias_title"),
            description: t(
              "settings.info_compose_from_selected_alias_description",
            ),
          }}
          on_toggle={() =>
            update_preference(
              "compose_from_selected_alias",
              preferences.compose_from_selected_alias !== true,
              true,
            )
          }
          title={t("settings.compose_from_selected_alias")}
        />

        <ToggleSetting
          description={t(
            "settings.auto_save_recipients_to_contacts_description",
          )}
          enabled={preferences.auto_save_recent_recipients}
          on_toggle={() => {
            update_preference(
              "auto_save_recent_recipients",
              !preferences.auto_save_recent_recipients,
              true,
            );
          }}
          title={t("settings.auto_save_recipients_to_contacts")}
        />

        <ToggleSetting
          description={t("settings.show_reply_buttons_description")}
          enabled={preferences.show_reply_buttons !== false}
          on_toggle={() =>
            update_preference(
              "show_reply_buttons",
              preferences.show_reply_buttons === false,
              true,
            )
          }
          title={t("settings.show_reply_buttons")}
        />

        <ToggleSetting
          description={t("settings.reactions_enabled_description")}
          enabled={preferences.reactions_enabled !== false}
          on_toggle={() =>
            update_preference(
              "reactions_enabled",
              preferences.reactions_enabled === false,
              true,
            )
          }
          title={t("settings.reactions_enabled")}
        />

        <ToggleSetting
          description={t("settings.purge_locked_folder_on_delete_description")}
          enabled={preferences.purge_locked_folder_on_delete === true}
          on_toggle={() =>
            update_preference(
              "purge_locked_folder_on_delete",
              preferences.purge_locked_folder_on_delete !== true,
              true,
            )
          }
          title={t("settings.purge_locked_folder_on_delete")}
        />
      </IslandSection>

      <UpgradeGate
        description={t("settings.protected_folders_description")}
        feature_name={t("settings.feature_password_protected_folders")}
        is_locked={is_feature_locked("has_password_protected_folders")}
        min_plan="Nova"
      >
        <IslandSection
          icon={<LockClosedIcon />}
          title={t("settings.protected_folders")}
        >
          <SelectSetting
            description={t("settings.folder_lock_mode_description")}
            info={{
              title: t("settings.info_folder_lock_mode_title"),
              description: t("settings.info_folder_lock_mode_description"),
            }}
            on_change={(v) =>
              update_preference(
                "protected_folder_lock_mode",
                v as "session" | "on_leave",
                true,
              )
            }
            options={[
              { value: "session", label: t("settings.lock_mode_session") },
              { value: "on_leave", label: t("settings.lock_mode_on_leave") },
            ]}
            title={t("settings.folder_lock_mode")}
            value={preferences.protected_folder_lock_mode ?? "session"}
          />
        </IslandSection>
      </UpgradeGate>

      <IslandSection icon={<ClockIcon />} title={t("settings.undo_send")}>
        <ToggleSetting
          description={t("settings.undo_send_delay_description")}
          enabled={undo_send_active}
          on_toggle={() => {
            const undo_enabled = undo_send_active;

            if (undo_enabled) {
              update_preferences({ undo_send_enabled: false }, true);
            } else {
              const seconds = clamp_undo_seconds(
                preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
              );

              update_preferences(
                {
                  undo_send_enabled: true,
                  undo_send_seconds: seconds,
                  undo_send_period: `${seconds} seconds`,
                },
                true,
              );
            }
          }}
          title={t("settings.enable_undo_send")}
        />

        {undo_send_active && (
          <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1 pe-4">
                <p className="text-sm font-medium text-txt-primary">
                  {t("settings.cancellation_period")}
                </p>
                <p className="text-sm mt-0.5 text-txt-muted">
                  {t("settings.cancellation_period_description")
                    .replace("{{min}}", String(UNDO_MIN_SECONDS))
                    .replace("{{max}}", String(UNDO_MAX_SECONDS))}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Input
                  aria-label={t("settings.cancellation_period")}
                  className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  max={UNDO_MAX_SECONDS}
                  min={UNDO_MIN_SECONDS}
                  size="md"
                  type="number"
                  value={
                    undo_input_value ??
                    clamp_undo_seconds(
                      preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
                    )
                  }
                  onBlur={(e) => {
                    const parsed = parseInt(e.target.value, 10);
                    const clamped = clamp_undo_seconds(
                      Number.isFinite(parsed) ? parsed : UNDO_DEFAULT_SECONDS,
                    );

                    update_preferences(
                      {
                        undo_send_seconds: clamped,
                        undo_send_period: `${clamped} seconds`,
                      },
                      true,
                    );
                    set_undo_input_value(null);
                  }}
                  onChange={(e) => {
                    set_undo_input_value(e.target.value);
                  }}
                  onFocus={(e) => set_undo_input_value(e.target.value)}
                  onKeyDown={commit_on_enter}
                />
                <span className="text-sm text-txt-secondary">
                  {t("common.seconds")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {UNDO_PRESET_SECONDS.map((seconds) => {
                const current = clamp_undo_seconds(
                  preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
                );

                return (
                  <button
                    key={seconds}
                    className={cn(
                      "px-3 py-1.5 text-xs rounded-[var(--aster-radius-control)] transition-colors",
                      current === seconds
                        ? "bg-[var(--accent-blue)] text-[var(--accent-fg,#ffffff)]"
                        : "bg-surf-secondary hover:bg-surf-hover",
                    )}
                    style={{
                      color:
                        current === seconds
                          ? undefined
                          : "var(--text-secondary)",
                    }}
                    type="button"
                    onClick={() => {
                      set_undo_input_value(null);
                      update_preferences(
                        {
                          undo_send_seconds: seconds,
                          undo_send_period: `${seconds} seconds`,
                        },
                        true,
                      );
                    }}
                  >
                    {seconds}s
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </IslandSection>

      {saves_sent_copies !== null && (
        <IslandSection
          icon={<PaperAirplaneIcon />}
          title={t("settings.sent_mail")}
        >
          <ToggleSetting
            description={t("settings.save_sent_copies_description")}
            enabled={saves_sent_copies}
            on_toggle={handle_sent_copies_toggle}
            title={t("settings.save_sent_copies")}
          />
        </IslandSection>
      )}

      <IslandSection
        icon={<QuestionMarkCircleIcon />}
        title={t("settings.confirmations")}
      >
        <ToggleSetting
          description={t("settings.confirm_delete_description")}
          enabled={preferences.confirm_before_delete}
          on_toggle={() =>
            update_preference(
              "confirm_before_delete",
              !preferences.confirm_before_delete,
              true,
            )
          }
          title={t("settings.confirm_delete")}
        />

        <ToggleSetting
          description={t("settings.confirm_permanent_delete_description")}
          enabled={preferences.confirm_before_permanent_delete !== false}
          on_toggle={() =>
            update_preference(
              "confirm_before_permanent_delete",
              preferences.confirm_before_permanent_delete === false,
              true,
            )
          }
          title={t("settings.confirm_permanent_delete")}
        />

        <ToggleSetting
          description={t("settings.confirm_archive_description")}
          enabled={preferences.confirm_before_archive}
          on_toggle={() =>
            update_preference(
              "confirm_before_archive",
              !preferences.confirm_before_archive,
              true,
            )
          }
          title={t("settings.confirm_archive")}
        />

        <ToggleSetting
          description={t("settings.confirm_spam_description")}
          enabled={preferences.confirm_before_spam}
          on_toggle={() =>
            update_preference(
              "confirm_before_spam",
              !preferences.confirm_before_spam,
              true,
            )
          }
          title={t("settings.confirm_spam")}
        />
      </IslandSection>

      <IslandSection
        description={t("settings.spam_filtering_description")}
        icon={<ShieldCheckIcon />}
        title={t("settings.spam_filtering_title")}
      >
        {spam_load_failed && (
          <div className="flex items-center justify-between gap-3 px-4 py-4">
            <p className="text-xs text-txt-muted">
              {t("settings.spam_settings_load_failed")}
            </p>
            <Button size="sm" variant="outline" onClick={reload_spam_settings}>
              {t("common.retry")}
            </Button>
          </div>
        )}

        {!spam_load_failed && (
          <>
            <ToggleSetting
              description={t("settings.spam_filter_enabled_description")}
              enabled={spam_settings.spam_filter_enabled}
              on_toggle={() => {
                apply_spam_settings({
                  spam_filter_enabled: !spam_settings.spam_filter_enabled,
                });
              }}
              title={t("settings.spam_filter_enabled")}
            />

            <SelectSetting
              description={t("settings.spam_sensitivity_description")}
              info={{
                title: t("settings.info_spam_sensitivity_title"),
                description: t("settings.info_spam_sensitivity_description"),
              }}
              on_change={(value) => {
                apply_spam_settings({ spam_sensitivity: value });
              }}
              options={[
                { value: "low", label: t("settings.spam_low") },
                { value: "medium", label: t("settings.spam_medium") },
                { value: "high", label: t("settings.spam_high") },
              ]}
              title={t("settings.spam_sensitivity")}
              value={spam_settings.spam_sensitivity}
            />

            <SelectSetting
              description={t("settings.auto_delete_spam_description")}
              disabled={
                !!family_policy?.enforce_on_members &&
                family_policy.spam_retention_days != null
              }
              disabled_note={t("settings.controlled_by_family_admin")}
              on_change={(value) => {
                const days = value === "never" ? 0 : parseInt(value, 10);

                apply_spam_settings({
                  spam_retention_days: days,
                });
              }}
              options={build_retention_options(spam_retention_value)}
              title={t("settings.auto_delete_spam_after")}
              value={spam_retention_value}
            />
          </>
        )}
      </IslandSection>

      {!spam_load_failed && (
        <IslandSection icon={<TrashIcon />} title={t("mail.trash")}>
          <SelectSetting
            description={t("settings.auto_delete_trash_description")}
            disabled={
              !!family_policy?.enforce_on_members &&
              family_policy.trash_retention_days != null
            }
            disabled_note={t("settings.controlled_by_family_admin")}
            on_change={(value) => {
              const days = value === "never" ? 0 : parseInt(value, 10);

              apply_spam_settings({
                trash_retention_days: days,
              });
            }}
            options={build_retention_options(trash_retention_value)}
            title={t("settings.auto_delete_trash_after")}
            value={trash_retention_value}
          />
        </IslandSection>
      )}

      <IslandSection icon={<Cog6ToothIcon />} title={t("settings.advanced")}>
        <SelectSetting
          description={t("settings.settings_view_mode_description")}
          on_change={(v) =>
            update_preference(
              "settings_view_mode",
              v as "fullpage" | "popup",
              true,
            )
          }
          options={[
            { value: "fullpage", label: t("settings.full_page") },
            { value: "popup", label: t("settings.popup") },
          ]}
          title={t("settings.settings_view_mode")}
          value={preferences.settings_view_mode ?? "fullpage"}
        />
        {is_web && (
          <ToggleSetting
            description={t("settings.default_email_app_description")}
            enabled={mailto_registered}
            on_toggle={handle_mailto_toggle}
            title={t("settings.default_email_app")}
          />
        )}
        {is_desktop_app && default_mail_status.supported && (
          <ToggleSetting
            description={t("settings.default_email_app_desktop_description")}
            enabled={default_mail_status.is_default}
            on_toggle={handle_default_mail_toggle}
            title={t("settings.default_email_app")}
          />
        )}
        {is_desktop_app && launch_status.supported && (
          <ToggleSetting
            description={t("settings.launch_at_login_description")}
            enabled={launch_status.enabled}
            on_toggle={handle_launch_at_login_toggle}
            title={t("settings.launch_at_login")}
          />
        )}
        {is_desktop_app && launch_status.supported && launch_status.enabled && (
          <ToggleSetting
            description={t("settings.start_minimized_description")}
            enabled={launch_status.start_minimized}
            on_toggle={handle_start_minimized_toggle}
            title={t("settings.start_minimized")}
          />
        )}
        {is_desktop_app && (
          <ToggleSetting
            description={t("settings.close_to_tray_description")}
            enabled={close_to_tray}
            info={{
              title: t("settings.close_to_tray"),
              description: t("settings.close_to_tray_description"),
            }}
            on_toggle={handle_close_to_tray_toggle}
            title={t("settings.close_to_tray")}
          />
        )}
        {is_desktop_app && hide_dock_supported && close_to_tray && (
          <ToggleSetting
            description={t("settings.hide_dock_on_close_description")}
            enabled={hide_dock_on_close}
            on_toggle={handle_hide_dock_on_close_toggle}
            title={t("settings.hide_dock_on_close")}
          />
        )}
        {is_desktop_app && <DownloadFolderSetting />}
        <ToggleSetting
          description={t("settings.developer_mode_description")}
          enabled={dev_mode_enabled}
          on_toggle={handle_dev_mode_toggle}
          title={t("settings.developer_mode")}
        />
      </IslandSection>

      <AlertDialog
        open={pending_translate_mode !== null}
        onOpenChange={(open) => {
          if (!open) set_pending_translate_mode(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("settings.translate_confirm_title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.translate_confirm_description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="max-sm:flex-row max-sm:gap-3">
            <AlertDialogCancel className="max-sm:flex-1">
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="max-sm:flex-1"
              onClick={() => {
                if (pending_translate_mode) {
                  update_preference(
                    "translate_incoming",
                    pending_translate_mode,
                    true,
                  );
                }

                set_pending_translate_mode(null);
              }}
            >
              {t("settings.translate_confirm_enable")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={show_grouping_dialog}
        onOpenChange={set_show_grouping_dialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("settings.conversation_grouping_confirm_title")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.conversation_grouping_confirm_description")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="max-sm:flex-row max-sm:gap-3">
            <AlertDialogCancel className="max-sm:flex-1">
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              className="max-sm:flex-1"
              onClick={() => {
                update_preference("conversation_grouping", false, true);
                set_show_grouping_dialog(false);
              }}
            >
              {t("common.confirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </IslandSections>
  );
}
