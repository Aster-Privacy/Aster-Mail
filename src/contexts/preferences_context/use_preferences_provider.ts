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
import type { UserPreferences } from "@/services/api/preferences";

import { useEffect, useCallback } from "react";

import {
  CROSS_DEVICE_REFRESH_LIVE_POLL_MS,
  CROSS_DEVICE_REFRESH_MIN_INTERVAL_MS,
  CROSS_DEVICE_REFRESH_POLL_MS,
  FONT_SIZE_DEFAULT,
  apply_color_theme_class,
  apply_pending_preferences,
  normalize_font_size_scale,
  normalize_preferences,
  reconcile_low_network_mode,
} from "./helpers";
import { use_preferences_core } from "./use_preferences_core";

import {
  get_preferences,
  sync_quiet_hours_to_server,
  cache_sidebar_state,
  cache_preferences_locally,
  cached_require_encryption,
  get_cached_preferences,
  preferences_equal,
  DEFAULT_PREFERENCES,
} from "@/services/api/preferences";
import { get_csrf_token_from_cookie } from "@/services/api/csrf";
import { api_client } from "@/services/api/client";
import { request_cache } from "@/services/api/request_cache";
import { get_effective_base_url } from "@/services/routing/routing_provider";
import { connection_store } from "@/services/routing/connection_store";
import { is_relay_host_allowed } from "@/services/routing/cdn_relay_transport";
import { sync_client } from "@/services/sync_client";
import { sync_haptic_state } from "@/native/haptic_feedback";
import { write_support_theme_cookie } from "@/lib/support_theme_cookie";
import { set_toast_min_duration } from "@/components/toast/simple_toast";
import {
  set_display_date_format,
  set_display_relative_dates,
  set_display_time_format,
  set_display_time_zone,
} from "@/utils/date_format";
import { set_display_week_start } from "@/utils/week_start";
import { load_notification_preferences } from "@/services/notification_service";
import { set_low_network_mode } from "@/services/low_network_state";
import { set_sender_logos_enabled } from "@/services/sender_logos_state";
import { set_iconic_sounds_enabled } from "@/services/iconic_sounds";
import {
  set_reply_include_quoted,
  set_reply_prefix_subject,
} from "@/lib/reply_defaults";
import { take_onboarding_preferences } from "@/lib/onboarding_preferences";
import { stop_version_check } from "@/lib/version_check";
import { get_font_stack } from "@/lib/font_options";
import { apply_writing_font } from "@/lib/writing_font";
import {
  get_primary_font_family,
  is_font_family_loaded,
} from "@/lib/loaded_fonts";
import { get_effective_theme_fields } from "@/lib/theme_sync";
import { ignore_error } from "@/lib/ignore_error";
import {
  has_unsaved_error_report_decline,
  set_error_report_choice,
} from "@/services/error_report_consent";
import { device_traces_erased } from "@/lib/device_erase_latch";
import {
  CLIENT_VAULT_LEVEL,
  VAULT_LEVEL_HEADER,
} from "@/services/api/client/helpers";
import { set_badge_count_enabled } from "@/native/badge_preference";
import {
  configure_learned_senders,
  sanitize_learned_senders,
} from "@/services/learned_category_senders";
import {
  get_vault_from_memory,
  on_vault_cleared,
} from "@/services/crypto/memory_key_store";
import {
  should_skip_interval_tick,
  subscribe_page_resume,
} from "@/lib/page_resume";

const PAGE_HIDE_BODY_LIMIT = 60 * 1024;

export function use_preferences_provider() {
  const {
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
  } = use_preferences_core();

  const reload_preferences = useCallback(
    async (background = false) => {
      const v = vault_ref.current;

      if (!v) return;

      let response = await get_preferences(
        v,
        false,
        background ? applied_blob_marker_ref.current : null,
      );
      let attempt = 0;

      if (background && !response.loaded_from_server) return;
      if (response.unchanged) {
        if (server_base_ref.current && cached_require_encryption() === null) {
          cache_preferences_locally(preferences_ref.current);
        }

        return;
      }

      while (!response.loaded_from_server && attempt < 6) {
        attempt += 1;
        const delay_ms = Math.min(500 * 2 ** (attempt - 1), 8000);

        await new Promise((resolve) => setTimeout(resolve, delay_ms));
        response = await get_preferences(v);
      }

      if (response.loaded_from_server && response.data) {
        fallback_base_ref.current = null;
        let merged = normalize_preferences({
          ...DEFAULT_PREFERENCES,
          ...response.data,
        });

        const reconciled = reconcile_low_network_mode(merged);

        if (reconciled !== merged) {
          merged = reconciled;
          cache_preferences_locally(merged);
          do_save(merged).catch((caught) =>
            ignore_error(
              "contexts/preferences_context/use_preferences_provider:use_preferences_provider",
              caught,
            ),
          );
        }

        const url_low_bandwidth = new URLSearchParams(
          window.location.search,
        ).get("low_bandwidth");
        const is_same_origin_nav =
          !document.referrer ||
          new URL(document.referrer).origin === window.location.origin;

        if (url_low_bandwidth !== null && is_same_origin_nav) {
          const want_enabled =
            url_low_bandwidth === "1" || url_low_bandwidth === "true";
          const want_disabled =
            url_low_bandwidth === "0" || url_low_bandwidth === "false";

          if (want_enabled || want_disabled) {
            merged = {
              ...merged,
              low_network_mode: want_enabled,
              low_network_mode_user_set: true,
            };
            cache_preferences_locally(merged);
            do_save(merged).catch((caught) =>
              ignore_error(
                "contexts/preferences_context/use_preferences_provider:use_preferences_provider",
                caught,
              ),
            );
          }
        }

        if (
          merged.send_error_reports === true &&
          has_unsaved_error_report_decline()
        ) {
          merged = { ...merged, send_error_reports: false };
          cache_preferences_locally(merged);
          set_error_report_choice(false);
          do_save(merged).catch((caught) =>
            ignore_error(
              "contexts/preferences_context/use_preferences_provider:use_preferences_provider",
              caught,
            ),
          );
        }

        has_loaded_ref.current = true;
        server_base_ref.current = merged;
        push_muted_folders(merged);

        const applied = apply_pending_preferences(
          merged,
          preferences_ref.current,
          pending_keys_ref.current,
        );

        if (vault_ref.current?.identity_key === v.identity_key) {
          applied_blob_marker_ref.current = response.blob_marker ?? null;
        }

        cache_preferences_locally(applied);

        const changed = !preferences_equal(applied, preferences_ref.current);

        if (changed) {
          preferences_ref.current = applied;
          set_preferences(applied);
        }

        if (changed || !background) {
          set_low_network_mode(applied.low_network_mode);
          apply_visual_preferences(applied);
        }
      } else {
        const cached = get_cached_preferences();

        if (cached) {
          const applied = apply_pending_preferences(
            cached,
            preferences_ref.current,
            pending_keys_ref.current,
          );

          preferences_ref.current = applied;
          set_preferences(applied);
          set_low_network_mode(applied.low_network_mode);
          apply_visual_preferences(applied);
          has_loaded_ref.current = true;
          fallback_base_ref.current = applied;
        }
      }

      set_has_loaded_from_server(response.loaded_from_server);
      set_preferences_locked(response.preferences_locked === true);
    },
    [apply_visual_preferences, push_muted_folders],
  );

  const save_now = useCallback(async () => {
    if (!vault_ref.current) return;

    await retry_save();
  }, [retry_save, vault_ref]);

  const vault_identity = vault?.identity_key ?? null;

  useEffect(() => {
    if (!vault_identity || is_completing_registration) {
      set_has_loaded_from_server(false);
      set_preferences_locked(false);
      set_is_loading(false);

      return;
    }

    const v = vault_ref.current;

    if (!v) {
      set_is_loading(false);

      return;
    }

    let cancelled = false;

    discard_pending_save();
    pending_keys_ref.current.clear();
    has_loaded_ref.current = false;
    fallback_base_ref.current = null;
    server_base_ref.current = null;
    applied_blob_marker_ref.current = null;
    synced_muted_folders_ref.current = null;

    (async () => {
      try {
        let attempt = 0;
        let cached_applied = false;

        const apply_cached_fallback = () => {
          if (cached_applied) return;

          const cached = get_cached_preferences();

          if (!cached) return;

          const applied = apply_pending_preferences(
            cached,
            preferences_ref.current,
            pending_keys_ref.current,
          );

          preferences_ref.current = applied;
          set_preferences(applied);
          apply_visual_preferences(applied);
          has_loaded_ref.current = true;
          fallback_base_ref.current = applied;
          cached_applied = true;
          set_is_loading(false);
        };

        apply_cached_fallback();

        let response = await get_preferences(v);

        while (!response.loaded_from_server && attempt < 6) {
          if (cancelled) return;
          attempt += 1;
          const delay_ms = Math.min(500 * 2 ** (attempt - 1), 8000);

          await new Promise((resolve) => setTimeout(resolve, delay_ms));
          response = await get_preferences(v);
        }

        if (cancelled) return;

        const is_locked = response.preferences_locked === true;

        if (!response.loaded_from_server) {
          apply_cached_fallback();

          if (cached_applied) {
            response = {
              data: preferences_ref.current,
              loaded_from_server: false,
            };
          }
        }

        if (is_locked && !cached_applied) {
          const without_footer: UserPreferences = {
            ...preferences_ref.current,
            show_aster_branding: false,
          };

          preferences_ref.current = without_footer;
          set_preferences(without_footer);
        }

        if (response.loaded_from_server && response.data) {
          has_loaded_ref.current = true;
          fallback_base_ref.current = null;

          const normalized = normalize_preferences({
            ...DEFAULT_PREFERENCES,
            ...response.data,
          });
          const merged = reconcile_low_network_mode(normalized);

          server_base_ref.current = merged;
          push_muted_folders(merged);

          const queued = take_onboarding_preferences();

          for (const key of Object.keys(queued) as (keyof UserPreferences)[]) {
            preferences_ref.current = {
              ...preferences_ref.current,
              [key]: queued[key],
            };
            pending_keys_ref.current.add(key);
          }

          const applied = apply_pending_preferences(
            merged,
            preferences_ref.current,
            pending_keys_ref.current,
          );

          applied_blob_marker_ref.current = response.blob_marker ?? null;
          cache_preferences_locally(applied);
          preferences_ref.current = applied;
          set_preferences(applied);
          set_is_loading(false);

          if (
            merged !== normalized ||
            latest_prefs_ref.current ||
            pending_keys_ref.current.size > 0
          ) {
            schedule_save(applied);
          }

          cache_sidebar_state(
            "sidebar_more_collapsed",
            applied.sidebar_more_collapsed,
          );
          cache_sidebar_state(
            "sidebar_folders_collapsed",
            applied.sidebar_folders_collapsed,
          );
          cache_sidebar_state(
            "sidebar_labels_collapsed",
            applied.sidebar_labels_collapsed,
          );
          cache_sidebar_state(
            "sidebar_aliases_collapsed",
            applied.sidebar_aliases_collapsed,
          );
          cache_sidebar_state(
            "sidebar_folders_show_all",
            applied.sidebar_folders_show_all,
          );
          cache_sidebar_state(
            "sidebar_labels_show_all",
            applied.sidebar_labels_show_all,
          );
          cache_sidebar_state(
            "sidebar_aliases_show_all",
            applied.sidebar_aliases_show_all,
          );
          apply_visual_preferences(applied);

          await load_notification_preferences(v);

          if (applied.quiet_hours_enabled) {
            sync_quiet_hours_to_server(
              applied.quiet_hours_enabled,
              applied.quiet_hours_start,
              applied.quiet_hours_end,
            );
          }
        }

        set_has_loaded_from_server(response.loaded_from_server);
        set_preferences_locked(is_locked);
      } finally {
        set_is_loading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [vault_identity, is_completing_registration]);

  const learned_senders_key = JSON.stringify(
    preferences.learned_category_senders ?? [],
  );
  const learning_enabled = preferences.learn_from_category_moves !== false;

  useEffect(() => {
    const list = has_loaded_from_server
      ? sanitize_learned_senders(JSON.parse(learned_senders_key))
      : [];

    configure_learned_senders({
      loaded: has_loaded_from_server,
      enabled: learning_enabled,
      list,
      persist: has_loaded_from_server
        ? (next) => update_preference("learned_category_senders", next)
        : null,
    });
  }, [
    learned_senders_key,
    learning_enabled,
    has_loaded_from_server,
    update_preference,
  ]);

  useEffect(() => {
    set_display_time_zone(preferences.time_zone);
  }, [preferences.time_zone]);

  useEffect(() => {
    set_badge_count_enabled(preferences.badge_count !== false);
  }, [preferences.badge_count]);

  useEffect(() => {
    set_sender_logos_enabled(preferences.hide_sender_logos !== true);
  }, [preferences.hide_sender_logos]);

  useEffect(() => {
    set_iconic_sounds_enabled(preferences.iconic_sounds_enabled === true);
  }, [preferences.iconic_sounds_enabled]);

  useEffect(() => {
    set_reply_include_quoted(preferences.reply_include_quoted);
  }, [preferences.reply_include_quoted]);

  useEffect(() => {
    set_reply_prefix_subject(preferences.reply_prefix_subject);
  }, [preferences.reply_prefix_subject]);

  useEffect(() => {
    set_display_time_format(preferences.time_format);
    try {
      if (preferences.time_format)
        localStorage.setItem("astermail_time_format", preferences.time_format);
    } catch {
      return;
    }
  }, [preferences.time_format]);

  useEffect(() => {
    set_display_week_start(preferences.calendar_week_starts_on);
  }, [preferences.calendar_week_starts_on]);

  useEffect(() => {
    set_display_date_format(preferences.date_format);
    try {
      if (preferences.date_format)
        localStorage.setItem("astermail_date_format", preferences.date_format);
    } catch {
      return;
    }
  }, [preferences.date_format]);

  useEffect(() => {
    const enabled = preferences.relative_dates !== false;

    set_display_relative_dates(enabled);
    try {
      localStorage.setItem("astermail_relative_dates", String(enabled));
    } catch {
      return;
    }
  }, [preferences.relative_dates]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "reduce-motion",
      preferences.reduce_motion,
    );
  }, [preferences.reduce_motion]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "compact-mode",
      preferences.compact_mode,
    );
  }, [preferences.compact_mode]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--font-scale",
      String(
        normalize_font_size_scale(preferences.font_size_scale) /
          FONT_SIZE_DEFAULT,
      ),
    );
  }, [preferences.font_size_scale]);

  const effective_theme_fields = get_effective_theme_fields(preferences);

  useEffect(() => {
    apply_color_theme_class(
      effective_theme_fields.color_theme,
      preferences.accent_color,
      preferences.accent_color_hover,
      effective_theme_fields.custom_theme_seed,
      theme === "dark",
      preferences.custom_theme_overrides,
    );
  }, [
    effective_theme_fields.color_theme,
    preferences.accent_color,
    preferences.accent_color_hover,
    effective_theme_fields.custom_theme_seed,
    preferences.custom_theme_overrides,
    theme,
  ]);

  useEffect(() => {
    if (is_loading) return;
    if (!has_loaded_ref.current) return;

    set_theme_ref.current(effective_theme_fields.theme);
  }, [effective_theme_fields.theme, is_loading]);

  useEffect(() => {
    if (is_loading) return;
    if (!has_loaded_ref.current) return;

    write_support_theme_cookie(
      effective_theme_fields.theme,
      effective_theme_fields.color_theme,
      preferences.accent_color,
      effective_theme_fields.custom_theme_seed,
    );
  }, [
    is_loading,
    effective_theme_fields.theme,
    effective_theme_fields.color_theme,
    preferences.accent_color,
    effective_theme_fields.custom_theme_seed,
  ]);

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--font-sans",
      get_font_stack(preferences.font_choice),
    );
  }, [preferences.font_choice]);

  useEffect(() => {
    apply_writing_font(
      document.documentElement,
      preferences.writing_font_choice,
    );
  }, [preferences.writing_font_choice]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "high-contrast",
      preferences.high_contrast,
    );
  }, [preferences.high_contrast]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "reduce-transparency",
      preferences.reduce_transparency,
    );
  }, [preferences.reduce_transparency]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "link-underlines",
      preferences.link_underlines,
    );
  }, [preferences.link_underlines]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "hide-scrollbars",
      hides_scrollbars(preferences.hide_scrollbars),
    );
  }, [preferences.hide_scrollbars]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dyslexia-font",
      preferences.dyslexia_font,
    );
  }, [preferences.dyslexia_font]);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "text-spacing",
      preferences.text_spacing,
    );
  }, [preferences.text_spacing]);

  useEffect(() => {
    sync_haptic_state(preferences.haptic_enabled);
  }, [preferences.haptic_enabled]);

  useEffect(() => {
    set_toast_min_duration(preferences.toast_duration_ms);
  }, [preferences.toast_duration_ms]);

  useEffect(() => {
    const style_id = "aster-low-network-fonts";

    const sync_low_network_style = () => {
      const existing = document.getElementById(style_id);

      if (!preferences.low_network_mode) {
        existing?.remove();

        return;
      }

      const rules = [
        "@media all { .animate-pulse, [class*='animate-'] { animation: none !important; transition: none !important; } }",
      ];
      const family = get_primary_font_family(
        get_font_stack(preferences.font_choice),
      );

      if (family && !is_font_family_loaded(family)) {
        rules.unshift(
          "*, *::before, *::after { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important; }",
        );
      }

      const style = existing ?? document.createElement("style");

      style.id = style_id;
      style.textContent = rules.join("\n");

      if (!existing) document.head.appendChild(style);
    };

    if (preferences.low_network_mode) {
      stop_version_check();
    }

    sync_low_network_style();
    set_low_network_mode(preferences.low_network_mode);

    if (!preferences.low_network_mode || typeof document === "undefined") {
      return;
    }

    const fonts = document.fonts;

    if (!fonts?.addEventListener) return;

    fonts.addEventListener("loadingdone", sync_low_network_style);

    return () => {
      fonts.removeEventListener("loadingdone", sync_low_network_style);
    };
  }, [preferences.low_network_mode, preferences.font_choice]);

  useEffect(() => {
    const nav_conn = (
      navigator as unknown as {
        connection?: {
          saveData?: boolean;
          effectiveType?: string;
          addEventListener: (e: string, h: () => void) => void;
          removeEventListener: (e: string, h: () => void) => void;
        };
      }
    ).connection;

    if (!nav_conn || typeof nav_conn.addEventListener !== "function") return;
    if (preferences.low_network_mode_user_set) return;
    if (preferences.low_network_mode) return;

    const handle_connection_change = () => {
      if (nav_conn.saveData !== true) return;

      update_preferences({ low_network_mode: true }, true);
    };

    nav_conn.addEventListener("change", handle_connection_change);

    return () =>
      nav_conn.removeEventListener("change", handle_connection_change);
  }, [
    preferences.low_network_mode,
    preferences.low_network_mode_user_set,
    update_preferences,
  ]);

  useEffect(() => {
    if (!vault_identity || is_completing_registration) return;

    let cancelled = false;
    let in_flight = false;
    let last_refresh_ms = 0;

    const refresh_from_other_devices = () => {
      if (cancelled || in_flight) return;
      if (document.visibilityState !== "visible") return;
      if (is_saving_ref.current) return;
      if (!has_loaded_ref.current) return;
      if (latest_prefs_ref.current) {
        if (!debounce_timer.current && !save_retry_timer.current) {
          void flush_save();
        }

        return;
      }

      const now = Date.now();

      if (now - last_refresh_ms < CROSS_DEVICE_REFRESH_MIN_INTERVAL_MS) return;
      last_refresh_ms = now;
      in_flight = true;

      reload_preferences(true)
        .catch((caught) =>
          ignore_error(
            "contexts/preferences_context/use_preferences_provider:refresh_from_other_devices",
            caught,
          ),
        )
        .finally(() => {
          in_flight = false;
        });
    };

    const poll_from_other_devices = () => {
      if (should_skip_interval_tick()) return;
      if (
        sync_client.is_connected() &&
        Date.now() - last_refresh_ms < CROSS_DEVICE_REFRESH_LIVE_POLL_MS
      ) {
        return;
      }

      refresh_from_other_devices();
    };

    const poll_id = window.setInterval(
      poll_from_other_devices,
      CROSS_DEVICE_REFRESH_POLL_MS,
    );

    const unsubscribe_resume = subscribe_page_resume(
      refresh_from_other_devices,
    );

    return () => {
      cancelled = true;
      window.clearInterval(poll_id);
      unsubscribe_resume();
    };
  }, [
    vault_identity,
    is_completing_registration,
    reload_preferences,
    flush_save,
  ]);

  useEffect(() => {
    const flush_via_beacon = () => {
      if (device_traces_erased()) return;
      if (!latest_prefs_ref.current || !beacon_payload_ref.current) return;

      if (fallback_base_ref.current) {
        beacon_payload_ref.current = null;

        return;
      }

      if (!has_loaded_ref.current) {
        discard_pending_save();

        return;
      }

      const live_vault = get_vault_from_memory();

      if (
        live_vault &&
        live_vault.identity_key !== beacon_payload_ref.current.identity
      ) {
        discard_pending_save();

        return;
      }

      cache_preferences_locally(latest_prefs_ref.current, false);

      const method = connection_store.get_method();
      const relay_unavailable =
        method === "cdn_relay" &&
        !is_relay_host_allowed(connection_store.get_cdn_relay_url() ?? "");

      if (method === "tor" || method === "tor_snowflake" || relay_unavailable) {
        return;
      }

      let url: string;

      try {
        const api_base = import.meta.env.VITE_API_URL || "/api";

        url = `${get_effective_base_url(api_base)}/settings/v1/preferences`;
      } catch {
        return;
      }

      const account = beacon_payload_ref.current.account_id;

      if (account && account !== api_client.get_expected_user_id?.()) return;

      const body = JSON.stringify({
        encrypted_preferences: beacon_payload_ref.current.encrypted,
        preferences_nonce: beacon_payload_ref.current.nonce,
        expected_version: beacon_payload_ref.current.expected_version,
      });

      if (body.length > PAGE_HIDE_BODY_LIMIT) return;

      const csrf = get_csrf_token_from_cookie();
      const transport = api_client.session_transport();
      const headers: Record<string, string> = {
        ...transport.headers,
        "Content-Type": "application/json",
        [VAULT_LEVEL_HEADER]: CLIENT_VAULT_LEVEL,
      };

      if (csrf) {
        headers["X-CSRF-Token"] = csrf;
      }

      const prefs = latest_prefs_ref.current;

      beacon_payload_ref.current = null;
      latest_prefs_ref.current = null;

      request_cache.invalidate("/settings/v1/preferences");
      const request = fetch(url, {
        method: "PUT",
        headers,
        credentials: transport.credentials,
        keepalive: true,
        body,
      }).then(
        (response) => response.ok,
        (caught) => {
          ignore_error(
            "contexts/preferences_context/use_preferences_provider:flush_via_beacon",
            caught,
          );

          return false;
        },
      );

      void track_page_hide_save(prefs, request);
    };

    const flush_on_hide = () => {
      if (document.visibilityState !== "hidden") return;

      flush_via_beacon();
    };

    const drop_beacon_on_vault_clear = on_vault_cleared((event) => {
      if (!event.same_owner) discard_pending_save();
    });

    window.addEventListener("beforeunload", flush_via_beacon);
    window.addEventListener("pagehide", flush_via_beacon);
    document.addEventListener("visibilitychange", flush_on_hide);

    return () => {
      drop_beacon_on_vault_clear();
      window.removeEventListener("beforeunload", flush_via_beacon);
      window.removeEventListener("pagehide", flush_via_beacon);
      document.removeEventListener("visibilitychange", flush_on_hide);

      if (latest_prefs_ref.current) {
        do_save(latest_prefs_ref.current);
      }

      if (debounce_timer.current) {
        clearTimeout(debounce_timer.current);
      }

      if (saved_indicator_timer.current) {
        clearTimeout(saved_indicator_timer.current);
      }

      if (save_retry_timer.current) {
        clearTimeout(save_retry_timer.current);
        save_retry_timer.current = null;
      }
    };
  }, [do_save, discard_pending_save, track_page_hide_save]);

  const has_unsaved_changes =
    save_status === "pending" || save_status === "saving";

  return {
    preferences,
    is_loading,
    has_loaded_from_server,
    preferences_locked,
    save_status,
    update_preference,
    update_preferences,
    reset_to_defaults,
    reset_section,
    reload_preferences,
    save_now,
    has_unsaved_changes,
  };
}
