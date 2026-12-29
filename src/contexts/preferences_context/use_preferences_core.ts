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
import { hides_scrollbars } from "@/lib/scrollbar_preference";

import { useState, useCallback, useRef } from "react";

import {
  FONT_SIZE_DEFAULT,
  SaveStatus,
  apply_color_theme_class,
  label_to_language_code,
  normalize_font_size_scale,
  normalize_preferences,
} from "./helpers";

import { use_auth } from "@/contexts/auth_context";
import { useTheme } from "@/contexts/theme_context";
import {
  get_preferences,
  save_preferences,
  save_dev_mode,
  sync_quiet_hours_to_server,
  get_cached_sidebar_state,
  cache_preferences_locally,
  cached_require_encryption,
  get_cached_preferences,
  get_cached_text_size,
  prepare_preferences_payload,
  preferences_equal,
  reconcile_preferences,
  without_learned_base,
  DEFAULT_PREFERENCES,
  type UserPreferences,
} from "@/services/api/preferences";
import { sync_haptic_state } from "@/native/haptic_feedback";
import { load_notification_preferences } from "@/services/notification_service";
import { use_i18n } from "@/lib/i18n/context";
import { configure_session_timeout } from "@/services/session_timeout_service";
import {
  set_preload_email_font_px,
  set_preload_email_font_stack,
} from "@/components/email/hooks/preload_cache_store";
import { get_font_stack, get_email_font_stack } from "@/lib/font_options";
import { apply_writing_font } from "@/lib/writing_font";
import { get_effective_theme_fields } from "@/lib/theme_sync";
import { ignore_error } from "@/lib/ignore_error";
import { set_error_report_choice } from "@/services/error_report_consent";
import { sync_muted_folders } from "@/services/api/sync";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";

const SAVE_RETRY_BASE_MS = 3000;
const MAX_SAVE_RETRY_DELAY_MS = 60000;
const MAX_SAVE_RETRY_ATTEMPTS = 6;

export function compute_save_retry_delay(attempts: number): number | null {
  if (attempts >= MAX_SAVE_RETRY_ATTEMPTS) return null;

  return Math.min(SAVE_RETRY_BASE_MS * 2 ** attempts, MAX_SAVE_RETRY_DELAY_MS);
}

export function use_preferences_core() {
  const { vault, is_completing_registration } = use_auth();
  const { theme, set_theme_preference } = useTheme();
  const { set_language } = use_i18n();

  const [preferences, set_preferences] = useState<UserPreferences>(() => {
    const cached = get_cached_preferences();
    const text_size = cached ? null : get_cached_text_size();
    const base = normalize_preferences(
      cached ??
        (text_size
          ? {
              ...DEFAULT_PREFERENCES,
              font_size_scale: normalize_font_size_scale(
                text_size.font_size_scale,
              ),
              compact_mode: text_size.compact_mode === true,
            }
          : DEFAULT_PREFERENCES),
    );
    const scale = normalize_font_size_scale(base.font_size_scale);

    document.documentElement.style.setProperty(
      "--font-scale",
      String(scale / FONT_SIZE_DEFAULT),
    );
    document.documentElement.classList.toggle(
      "compact-mode",
      base.compact_mode === true,
    );
    set_preload_email_font_px(Math.round(14 * (scale / FONT_SIZE_DEFAULT)));
    set_preload_email_font_stack(
      get_email_font_stack(base.email_font_choice, base.font_choice),
    );

    return {
      ...base,
      sidebar_more_collapsed: get_cached_sidebar_state(
        "sidebar_more_collapsed",
      ),
      sidebar_folders_collapsed: get_cached_sidebar_state(
        "sidebar_folders_collapsed",
      ),
      sidebar_labels_collapsed: get_cached_sidebar_state(
        "sidebar_labels_collapsed",
      ),
      sidebar_aliases_collapsed: get_cached_sidebar_state(
        "sidebar_aliases_collapsed",
        true,
      ),
      sidebar_folders_show_all: get_cached_sidebar_state(
        "sidebar_folders_show_all",
      ),
      sidebar_labels_show_all: get_cached_sidebar_state(
        "sidebar_labels_show_all",
      ),
      sidebar_aliases_show_all: get_cached_sidebar_state(
        "sidebar_aliases_show_all",
      ),
    };
  });
  const [is_loading, set_is_loading] = useState(true);
  const [has_loaded_from_server, set_has_loaded_from_server] = useState(false);
  const [preferences_locked, set_preferences_locked] = useState(false);
  const [save_status, set_save_status] = useState<SaveStatus>("idle");

  const vault_ref = useRef(vault);

  vault_ref.current = vault ?? vault_ref.current;

  const vault_seen_live_ref = useRef(false);

  const current_vault_for_save = (): typeof vault => {
    const candidate = vault_ref.current;

    if (!candidate || !candidate.identity_key) return null;

    const live = get_vault_from_memory();

    if (live) {
      vault_seen_live_ref.current = true;

      if (live.identity_key !== candidate.identity_key) return null;

      return candidate;
    }

    if (vault_seen_live_ref.current) return null;

    return candidate;
  };

  const set_theme_ref = useRef(set_theme_preference);

  set_theme_ref.current = set_theme_preference;

  const theme_ref = useRef(theme);

  theme_ref.current = theme;

  const set_language_ref = useRef(set_language);

  set_language_ref.current = set_language;

  const preferences_ref = useRef(preferences);

  preferences_ref.current = preferences;

  const pending_keys_ref = useRef<Set<keyof UserPreferences>>(new Set());

  const has_loaded_ref = useRef(false);
  const fallback_base_ref = useRef<UserPreferences | null>(null);
  const server_base_ref = useRef<UserPreferences | null>(null);
  const applied_blob_marker_ref = useRef<string | null>(null);

  const debounce_timer = useRef<number | null>(null);
  const saved_indicator_timer = useRef<number | null>(null);
  const save_retry_timer = useRef<number | null>(null);
  const save_retry_attempts = useRef(0);
  const latest_prefs_ref = useRef<UserPreferences | null>(null);
  const is_saving_ref = useRef(false);
  const save_epoch_ref = useRef(0);
  const quiet_hours_unsynced_ref = useRef(false);
  const beacon_payload_ref = useRef<{
    account_id?: string;
    expected_version?: number;
    encrypted: string;
    nonce: string;
    identity: string;
  } | null>(null);

  const synced_muted_folders_ref = useRef<string | null>(null);

  const push_muted_folders = useCallback((prefs: UserPreferences) => {
    const sorted = [...(prefs.muted_folder_tokens ?? [])]
      .filter((token) => token.length > 0)
      .sort();
    const marker = JSON.stringify(sorted);

    if (synced_muted_folders_ref.current === marker) return;

    synced_muted_folders_ref.current = marker;

    void sync_muted_folders(sorted).catch(() => {
      synced_muted_folders_ref.current = null;
    });
  }, []);

  const clear_save_timers = useCallback(() => {
    for (const timer of [debounce_timer, save_retry_timer]) {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const clear_saved_indicator = useCallback(() => {
    if (saved_indicator_timer.current) {
      clearTimeout(saved_indicator_timer.current);
    }
    saved_indicator_timer.current = null;
  }, []);

  const discard_pending_save = useCallback(() => {
    save_epoch_ref.current += 1;
    clear_save_timers();
    clear_saved_indicator();
    save_retry_attempts.current = 0;
    latest_prefs_ref.current = null;
    beacon_payload_ref.current = null;
    quiet_hours_unsynced_ref.current = false;
    set_save_status("idle");
  }, [clear_save_timers, clear_saved_indicator]);

  const do_save = useCallback(
    async (prefs: UserPreferences): Promise<UserPreferences | null> => {
      if (!has_loaded_ref.current) {
        return null;
      }

      const v = current_vault_for_save();

      if (!v) {
        return null;
      }

      const epoch = save_epoch_ref.current;
      let to_save = prefs;
      const base = fallback_base_ref.current
        ? without_learned_base(fallback_base_ref.current)
        : server_base_ref.current;

      if (base) {
        let fresh = null;

        try {
          fresh = await get_preferences(v, true);
        } catch {
          fresh = null;
        }

        if (epoch !== save_epoch_ref.current) return null;

        if (fresh?.loaded_from_server && fresh.data) {
          if (!fresh.server_blob_unusable) {
            to_save = reconcile_preferences(base, prefs, fresh.data);
          } else if (
            fresh.data.require_encryption &&
            cached_require_encryption() === null
          ) {
            to_save = { ...prefs, require_encryption: true };
          }

          fallback_base_ref.current = null;
        } else {
          return null;
        }
      }

      try {
        const result = await save_preferences(to_save, v);

        if (!result.data.success || epoch !== save_epoch_ref.current) {
          return null;
        }

        server_base_ref.current = to_save;
        applied_blob_marker_ref.current = result.data.blob_marker ?? null;
        push_muted_folders(to_save);

        if (!latest_prefs_ref.current || latest_prefs_ref.current === prefs) {
          pending_keys_ref.current.clear();
        }

        return to_save;
      } catch (err) {
        if (import.meta.env.DEV) {
          console.error(
            "[prefs] do_save: exception during save_preferences:",
            err,
          );
        }

        return null;
      }
    },
    [push_muted_folders],
  );

  const schedule_save_retry = useCallback(() => {
    if (save_retry_timer.current) {
      clearTimeout(save_retry_timer.current);
      save_retry_timer.current = null;
    }

    const delay = compute_save_retry_delay(save_retry_attempts.current);

    if (delay === null) return;

    save_retry_attempts.current += 1;

    save_retry_timer.current = window.setTimeout(() => {
      save_retry_timer.current = null;
      void flush_save_ref.current();
    }, delay);
  }, []);

  const prepare_page_hide_save = useCallback((prefs: UserPreferences) => {
    const v = current_vault_for_save();

    if (v && v.identity_key) {
      const identity = v.identity_key;

      prepare_preferences_payload(prefs, v).then((payload) => {
        if (
          latest_prefs_ref.current === prefs &&
          has_loaded_ref.current &&
          !fallback_base_ref.current
        ) {
          beacon_payload_ref.current = payload
            ? { ...payload, identity }
            : null;
        }
      });
    }
  }, []);

  const flush_save = useCallback(async () => {
    if (is_saving_ref.current) return;

    const prefs = latest_prefs_ref.current;

    if (!prefs) return;

    const epoch = save_epoch_ref.current;

    is_saving_ref.current = true;
    latest_prefs_ref.current = null;
    set_save_status("saving");

    if (saved_indicator_timer.current) {
      clearTimeout(saved_indicator_timer.current);
      saved_indicator_timer.current = null;
    }

    const saved = await do_save(prefs);

    if (epoch !== save_epoch_ref.current) {
      is_saving_ref.current = false;

      if (latest_prefs_ref.current) void flush_save_ref.current();

      return;
    }

    if (saved) {
      cache_preferences_locally(saved);

      if (
        saved !== prefs &&
        !latest_prefs_ref.current &&
        !preferences_equal(saved, preferences_ref.current)
      ) {
        preferences_ref.current = saved;
        set_preferences(saved);
      }

      beacon_payload_ref.current = null;
      save_retry_attempts.current = 0;
      set_save_status(quiet_hours_unsynced_ref.current ? "error" : "saved");

      saved_indicator_timer.current = window.setTimeout(() => {
        set_save_status(quiet_hours_unsynced_ref.current ? "error" : "idle");
        saved_indicator_timer.current = null;
      }, 2000);

      const v = vault_ref.current;

      if (v) {
        load_notification_preferences(v).catch((caught) =>
          ignore_error(
            "contexts/preferences_context/use_preferences_core:use_preferences_core",
            caught,
          ),
        );
      }
    } else {
      set_save_status("error");

      cache_preferences_locally(prefs, false);

      if (!latest_prefs_ref.current) {
        latest_prefs_ref.current = prefs;
        prepare_page_hide_save(prefs);
      }

      is_saving_ref.current = false;
      schedule_save_retry();

      return;
    }

    is_saving_ref.current = false;

    if (latest_prefs_ref.current) {
      flush_save_ref.current();
    }
  }, [do_save, prepare_page_hide_save, schedule_save_retry]);

  const flush_save_ref = useRef(flush_save);

  flush_save_ref.current = flush_save;

  const track_page_hide_save = useCallback(
    async (prefs: UserPreferences, request: Promise<boolean>) => {
      const epoch = save_epoch_ref.current;

      clear_save_timers();
      clear_saved_indicator();
      set_save_status("saving");

      const saved = await request;

      if (epoch !== save_epoch_ref.current) return;
      if (latest_prefs_ref.current || is_saving_ref.current) return;

      if (!saved) {
        latest_prefs_ref.current = prefs;
        set_save_status("error");
        schedule_save_retry();

        return;
      }

      pending_keys_ref.current.clear();
      save_retry_attempts.current = 0;
      set_save_status(quiet_hours_unsynced_ref.current ? "error" : "idle");
    },
    [clear_save_timers, clear_saved_indicator, schedule_save_retry],
  );

  const push_quiet_hours = useCallback(async (prefs: UserPreferences) => {
    const epoch = save_epoch_ref.current;
    const synced = await sync_quiet_hours_to_server(
      prefs.quiet_hours_enabled,
      prefs.quiet_hours_start,
      prefs.quiet_hours_end,
    );

    if (epoch !== save_epoch_ref.current) return;

    const was_unsynced = quiet_hours_unsynced_ref.current;

    quiet_hours_unsynced_ref.current = !synced;

    if (!synced) {
      set_save_status("error");
    } else if (
      was_unsynced &&
      !latest_prefs_ref.current &&
      !is_saving_ref.current
    ) {
      set_save_status("idle");
    }
  }, []);

  const retry_save = useCallback(async () => {
    clear_save_timers();
    save_retry_attempts.current = 0;
    await flush_save_ref.current();

    if (quiet_hours_unsynced_ref.current) {
      await push_quiet_hours(preferences_ref.current);
    }
  }, [clear_save_timers, push_quiet_hours]);

  const schedule_save = useCallback(
    (prefs: UserPreferences) => {
      latest_prefs_ref.current = prefs;
      set_save_status("pending");

      if (saved_indicator_timer.current) {
        clearTimeout(saved_indicator_timer.current);
        saved_indicator_timer.current = null;
      }

      if (debounce_timer.current) {
        clearTimeout(debounce_timer.current);
      }

      prepare_page_hide_save(prefs);

      const save_delay = latest_prefs_ref.current?.low_network_mode
        ? 2000
        : 400;

      debounce_timer.current = window.setTimeout(() => {
        debounce_timer.current = null;
        flush_save_ref.current();
      }, save_delay);
    },
    [prepare_page_hide_save],
  );

  const trigger_save = useCallback(
    (prefs: UserPreferences) => {
      schedule_save(prefs);
    },
    [schedule_save],
  );

  const save_immediately = useCallback(
    (updated: UserPreferences) => {
      latest_prefs_ref.current = updated;
      beacon_payload_ref.current = null;

      if (debounce_timer.current) {
        clearTimeout(debounce_timer.current);
        debounce_timer.current = null;
      }

      if (saved_indicator_timer.current) {
        clearTimeout(saved_indicator_timer.current);
        saved_indicator_timer.current = null;
      }

      prepare_page_hide_save(updated);

      void flush_save_ref.current();
    },
    [prepare_page_hide_save],
  );

  const update_preference = useCallback(
    <K extends keyof UserPreferences>(
      key: K,
      value: UserPreferences[K],
      immediate?: boolean,
    ) => {
      pending_keys_ref.current.add(key);

      const updated: UserPreferences = {
        ...preferences_ref.current,
        [key]: value,
      };

      if (key === "obscure_subject_when_encrypted") {
        updated.obscure_subject_user_set = true;
      }

      if (key === "low_network_mode") {
        updated.low_network_mode_user_set = true;
      }

      if (key === "send_error_reports") {
        set_error_report_choice(value === true);
      }

      if (
        key === "session_timeout_enabled" ||
        key === "session_timeout_minutes"
      ) {
        configure_session_timeout(
          updated.session_timeout_enabled,
          updated.session_timeout_minutes,
        );
      }

      if (
        key === "quiet_hours_enabled" ||
        key === "quiet_hours_start" ||
        key === "quiet_hours_end"
      ) {
        void push_quiet_hours(updated);
      }

      preferences_ref.current = updated;
      set_preferences(updated);

      if (immediate) {
        save_immediately(updated);
      } else {
        trigger_save(updated);
      }
    },
    [trigger_save, save_immediately, push_quiet_hours],
  );

  const update_preferences = useCallback(
    (updates: Partial<UserPreferences>, immediate?: boolean) => {
      for (const key of Object.keys(updates) as (keyof UserPreferences)[]) {
        pending_keys_ref.current.add(key);
      }

      const updated = { ...preferences_ref.current, ...updates };

      if (typeof updates.send_error_reports === "boolean") {
        set_error_report_choice(updates.send_error_reports);
      }

      preferences_ref.current = updated;
      set_preferences(updated);

      if (immediate) {
        save_immediately(updated);
      } else {
        trigger_save(updated);
      }
    },
    [trigger_save, save_immediately],
  );

  const reset_to_defaults = useCallback(() => {
    for (const key of Object.keys(
      DEFAULT_PREFERENCES,
    ) as (keyof UserPreferences)[]) {
      pending_keys_ref.current.add(key);
    }

    const reset_preferences = {
      ...preferences_ref.current,
      ...DEFAULT_PREFERENCES,
    };

    set_error_report_choice(DEFAULT_PREFERENCES.send_error_reports);
    preferences_ref.current = reset_preferences;
    set_preferences(reset_preferences);
    set_theme_ref.current(DEFAULT_PREFERENCES.theme);

    const language_code = label_to_language_code(DEFAULT_PREFERENCES.language);

    if (language_code) {
      set_language_ref.current(language_code);
    }

    configure_session_timeout(
      DEFAULT_PREFERENCES.session_timeout_enabled,
      DEFAULT_PREFERENCES.session_timeout_minutes,
    );

    apply_color_theme_class(
      DEFAULT_PREFERENCES.color_theme,
      DEFAULT_PREFERENCES.accent_color,
      DEFAULT_PREFERENCES.accent_color_hover,
      DEFAULT_PREFERENCES.custom_theme_seed,
      theme_ref.current === "dark",
      DEFAULT_PREFERENCES.custom_theme_overrides,
    );

    sync_haptic_state(false);

    const v = vault_ref.current;

    if (v) {
      save_dev_mode(false, v);
    }

    sync_quiet_hours_to_server(
      DEFAULT_PREFERENCES.quiet_hours_enabled,
      DEFAULT_PREFERENCES.quiet_hours_start,
      DEFAULT_PREFERENCES.quiet_hours_end,
    );

    if (debounce_timer.current) {
      clearTimeout(debounce_timer.current);
      debounce_timer.current = null;
    }

    latest_prefs_ref.current = reset_preferences;
    void flush_save_ref.current();
  }, []);

  const reset_section = useCallback((keys: (keyof UserPreferences)[]) => {
    for (const key of keys) {
      pending_keys_ref.current.add(key);
    }

    const updated = { ...preferences_ref.current };

    for (const key of keys) {
      (updated as Record<string, unknown>)[key] = DEFAULT_PREFERENCES[key];
    }

    if (debounce_timer.current) {
      clearTimeout(debounce_timer.current);
      debounce_timer.current = null;
    }

    preferences_ref.current = updated;
    set_preferences(updated);

    latest_prefs_ref.current = updated;
    void flush_save_ref.current();
  }, []);

  const apply_visual_preferences = useCallback(
    (prefs: Partial<UserPreferences>) => {
      const effective_theme = get_effective_theme_fields({
        ...DEFAULT_PREFERENCES,
        ...prefs,
      });

      if (prefs.theme || prefs.theme_web) {
        set_theme_ref.current(effective_theme.theme);
      }

      const language_code = prefs.language
        ? label_to_language_code(prefs.language)
        : null;

      if (language_code) {
        set_language_ref.current(language_code);
      }

      configure_session_timeout(
        prefs.session_timeout_enabled ??
          DEFAULT_PREFERENCES.session_timeout_enabled,
        prefs.session_timeout_minutes ??
          DEFAULT_PREFERENCES.session_timeout_minutes,
      );

      if (prefs.color_theme || prefs.color_theme_web) {
        apply_color_theme_class(
          effective_theme.color_theme,
          prefs.accent_color ?? DEFAULT_PREFERENCES.accent_color,
          prefs.accent_color_hover ?? DEFAULT_PREFERENCES.accent_color_hover,
          effective_theme.custom_theme_seed,
          theme_ref.current === "dark",
          prefs.custom_theme_overrides ??
            DEFAULT_PREFERENCES.custom_theme_overrides,
        );
      }

      document.documentElement.style.setProperty(
        "--font-sans",
        get_font_stack(prefs.font_choice ?? DEFAULT_PREFERENCES.font_choice),
      );

      const root = document.documentElement;

      apply_writing_font(root, prefs.writing_font_choice);
      root.classList.toggle("reduce-motion", prefs.reduce_motion ?? false);
      root.classList.toggle("compact-mode", prefs.compact_mode ?? false);

      const email_scale = normalize_font_size_scale(prefs.font_size_scale);

      root.style.setProperty(
        "--font-scale",
        String(email_scale / FONT_SIZE_DEFAULT),
      );
      set_preload_email_font_px(
        Math.round(14 * (email_scale / FONT_SIZE_DEFAULT)),
      );
      set_preload_email_font_stack(
        get_email_font_stack(
          prefs.email_font_choice ?? DEFAULT_PREFERENCES.email_font_choice,
          prefs.font_choice ?? DEFAULT_PREFERENCES.font_choice,
        ),
      );

      root.classList.toggle("high-contrast", prefs.high_contrast ?? false);
      root.classList.toggle(
        "reduce-transparency",
        prefs.reduce_transparency ?? false,
      );
      root.classList.toggle("link-underlines", prefs.link_underlines ?? false);
      root.classList.toggle(
        "hide-scrollbars",
        hides_scrollbars(prefs.hide_scrollbars),
      );
      root.classList.toggle("dyslexia-font", prefs.dyslexia_font ?? false);
      root.classList.toggle("text-spacing", prefs.text_spacing ?? false);
    },
    [],
  );

  return {
    vault,
    is_completing_registration,
    theme,
    preferences,
    set_preferences,
    is_loading,
    set_is_loading,
    has_loaded_from_server,
    set_has_loaded_from_server,
    preferences_locked,
    set_preferences_locked,
    save_status,
    vault_ref,
    set_theme_ref,
    preferences_ref,
    pending_keys_ref,
    has_loaded_ref,
    fallback_base_ref,
    server_base_ref,
    applied_blob_marker_ref,
    debounce_timer,
    saved_indicator_timer,
    save_retry_timer,
    latest_prefs_ref,
    is_saving_ref,
    beacon_payload_ref,
    do_save,
    push_muted_folders,
    synced_muted_folders_ref,
    flush_save,
    retry_save,
    discard_pending_save,
    track_page_hide_save,
    schedule_save,
    update_preference,
    update_preferences,
    reset_to_defaults,
    reset_section,
    apply_visual_preferences,
  };
}
