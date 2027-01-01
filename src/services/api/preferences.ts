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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { CustomCategoryRule } from "@/data/category_catalog";
import type { LanguageCode } from "@/lib/i18n/types";
import type { SkinTone } from "@/config/emoji/skin_tones";
import type { IcsSubscription } from "@/services/calendar/subscriptions";

import { api_client } from "./client";
import { get_stored_field_readiness } from "./stored_key_readiness";

import {
  get_tab_account_id,
  read_tab_account_binding,
  tab_shares_session_cookies,
} from "@/lib/tab_account";
import { HASH_ALG } from "@/services/crypto/constants";
import {
  is_usable_identity_key,
  with_identity_key,
} from "@/services/crypto/identity_key_required";
import {
  account_data_write_key,
  retry_after_account_key_load,
} from "@/services/crypto/account_data_writer";
import {
  has_revision,
  open_record,
  seal_record,
} from "@/services/crypto/preference_record";
import {
  accept_preferences_snapshot,
  accepted_preferences_version,
  may_initialize_preferences,
  requires_revision,
} from "@/services/crypto/preference_checkpoint";
import {
  decrypt_account_context_with_fallback,
  get_account_data_crypto_keys,
} from "@/services/crypto/legacy_keks";
import {
  floor_retired_bytes,
  floor_retired_preferences,
  is_plain_object,
  type ProtectionBaseline,
} from "@/services/crypto/retired_protection_floor";
import { array_to_base64, base64_to_array } from "@/services/crypto/envelope";
import {
  DEFAULT_ENABLED_CATEGORIES,
  sanitize_custom_categories,
} from "@/data/category_catalog";
import {
  type LearnedCategorySender,
  reconcile_learned_senders,
  sanitize_learned_senders,
} from "@/services/learned_category_senders";
import {
  DEFAULT_INBOX_PAGE_SIZE,
  clamp_inbox_page_size,
} from "@/lib/inbox_page_size";
import { ignore_error } from "@/lib/ignore_error";
import { is_skin_tone, normalize_skin_tone } from "@/config/emoji/skin_tones";
import { device_traces_erased } from "@/lib/device_erase_latch";
import {
  apply_loaded_error_report_preference,
  forget_error_report_grant,
} from "@/services/error_report_consent";
import {
  DEFAULT_SIDEBAR_SECTION_ORDER,
  sanitize_sidebar_hidden_items,
  sanitize_sidebar_section_order,
} from "@/lib/sidebar_layout";
import { locale_date_format, locale_time_format } from "@/utils/date_format";
import { sanitize_kept_senders } from "@/utils/kept_unsubscribe_senders";
import {
  reconcile_watched_aliases,
  sanitize_watched_aliases,
} from "@/utils/watched_aliases";
import {
  reconcile_trusted_image_domains,
  sanitize_trusted_image_domains,
} from "@/lib/trusted_image_domains";
import {
  is_week_start_preference,
  type WeekStartPreference,
} from "@/utils/week_start";
import {
  detect_browser_language,
  get_display_name,
} from "@/lib/i18n/languages";

export type NotificationContentMode = "full" | "sender_only" | "hidden";

export function sanitize_notification_content(
  value: unknown,
): NotificationContentMode {
  return value === "sender_only" || value === "hidden" ? value : "full";
}

export type InboxSortField = "date" | "sender" | "subject" | "size";

const INBOX_SORT_FIELDS: readonly InboxSortField[] = [
  "date",
  "sender",
  "subject",
  "size",
];

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  language_explicit?: boolean;
  time_zone: string;
  date_format: string;
  time_format: "12h" | "24h";
  calendar_week_starts_on?: WeekStartPreference;
  calendar_auto_add_invitations: "always" | "when_responding";
  calendar_birthdays_hidden?: boolean;
  calendar_birthdays_removed?: boolean;
  calendar_birthdays_color?: string;
  calendar_ics_subscriptions?: IcsSubscription[];
  relative_dates: boolean;
  emoji_skin_tone: SkinTone;
  compose_from_selected_alias: boolean;
  auto_save_drafts: boolean;
  auto_save_recent_recipients: boolean;
  density: string;
  mail_list_density: string;
  show_profile_pictures: boolean;
  hide_sender_logos: boolean;
  show_email_preview: boolean;
  default_send_mode: string;
  undo_send_period: string;
  undo_send_enabled: boolean;
  undo_send_seconds: number;
  auto_advance: string;
  smart_reply: boolean;
  desktop_notifications: boolean;
  sound: boolean;
  badge_count: boolean;
  push_notifications: boolean;
  notify_new_email: boolean;
  notify_replies: boolean;
  notify_mentions: boolean;
  toast_position:
    | "top"
    | "bottom"
    | "top-right"
    | "bottom-right"
    | "top-left"
    | "bottom-left";
  toast_duration_ms: number;
  quiet_hours_enabled: boolean;
  quiet_hours_start: string;
  quiet_hours_end: string;
  two_factor_auth: boolean;
  show_read_receipts: boolean;
  review_prompt_web_done: boolean;
  review_prompt_android_done: boolean;
  send_read_receipts: boolean;
  block_external_images: boolean;
  encrypt_emails: boolean;
  attach_public_key: boolean;
  warn_external_recipients: boolean;
  auto_discover_keys: boolean;
  require_encryption: boolean;
  obscure_subject_when_encrypted: boolean;
  obscure_subject_user_set: boolean;
  show_encryption_indicators: boolean;
  publish_to_wkd: boolean;
  publish_to_keyservers: boolean;
  signature_mode: "disabled" | "auto" | "manual";
  signature_placement: "below" | "above";
  default_signature_id: string | null;
  profile_color: string;
  email_view_mode: "popup" | "split" | "fullpage";
  settings_view_mode: "fullpage" | "popup";
  close_popup_on_outside_click: boolean;
  open_popup_maximized: boolean;
  keyboard_shortcuts_enabled: boolean;
  confirm_before_delete: boolean;
  confirm_before_permanent_delete: boolean;
  confirm_before_archive: boolean;
  confirm_before_spam: boolean;
  confirm_before_quick_actions: boolean;
  mark_as_read_delay: "immediate" | "1_second" | "3_seconds" | "never";
  reading_pane_position: "right" | "bottom" | "hidden";
  default_reply_behavior: "reply" | "reply_all";
  reply_include_quoted: boolean;
  reply_prefix_subject: boolean;
  compose_spellcheck: boolean;
  load_remote_images: "always" | "ask" | "never";
  block_external_content: boolean;
  external_content_blocking_mode: "trackers" | "images" | "both";
  block_remote_images: boolean;
  block_remote_fonts: boolean;
  block_remote_css: boolean;
  block_tracking_pixels: boolean;
  show_tracking_protection: boolean;
  skip_draft_delete_confirmation: boolean;
  split_pane_width: number;
  split_pane_ratio: number;
  split_pane_height: number;
  contacts_pane_width: number;
  session_timeout_enabled: boolean;
  session_timeout_minutes: number;
  forward_secrecy_enabled: boolean;
  key_rotation_hours: number;
  key_history_limit: number;
  accent_color: string;
  accent_color_hover: string;
  color_theme:
    | "default"
    | "custom"
    | "purple"
    | "green"
    | "rose"
    | "orange"
    | "teal"
    | "indigo"
    | "amber"
    | "cyan"
    | "slate"
    | "aster-blue"
    | "lime"
    | "fuchsia"
    | "emerald"
    | "pink"
    | "black";
  custom_theme_seed: string;
  custom_theme_overrides: Record<string, string>;
  theme_sync_enabled_web: boolean;
  theme_web: string;
  color_theme_web: string;
  custom_theme_seed_web: string;
  theme_sync_enabled_ios?: boolean;
  theme_ios?: string;
  color_theme_ios?: string;
  custom_theme_seed_ios?: string;
  theme_sync_enabled_android?: boolean;
  theme_android?: string;
  color_theme_android?: string;
  custom_theme_seed_android?: string;
  font_choice: string;
  email_font_choice: string;
  writing_font_choice?: string;
  reduce_motion: boolean;
  compact_mode: boolean;
  font_size_scale: number;
  high_contrast: boolean;
  reduce_transparency: boolean;
  link_underlines: boolean;
  hide_scrollbars: boolean;
  fill_all_icons: boolean;
  keep_empty_reading_pane: boolean;
  hide_recovery_email_reminder: boolean;
  dyslexia_font: boolean;
  text_spacing: boolean;
  color_vision_mode:
    "none" | "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";
  external_link_warning_dismissed: boolean;
  unsubscribe_confirm_dismissed: boolean;
  notification_banner_dismissed: boolean;
  account_security_banner_dismissed: boolean;
  two_factor_prompt_snoozed_until: number;
  special_offer_seen: boolean;
  special_offer_dismissed: boolean;
  gift_button_dismissed: boolean;
  twin_address_banner_dismissed: boolean;
  new_domain_announcement_seen: boolean;
  locked_data_banner_dismissed: string;
  external_account_health_banner_dismissed: string;
  biometric_app_lock_enabled: boolean;
  biometric_send_enabled: boolean;
  biometric_settings_enabled: boolean;
  haptic_enabled: boolean;
  compose_mode: "rich_text" | "plain_text";
  compose_font_size: "small" | "normal" | "large" | "huge";
  compose_font_color: string;
  protected_folder_lock_mode: "session" | "on_leave";
  mobile_toolbar_actions: string[];
  swipe_left_action: string;
  swipe_right_action: string;
  sidebar_more_collapsed: boolean;
  sidebar_folders_collapsed: boolean;
  sidebar_labels_collapsed: boolean;
  sidebar_aliases_collapsed: boolean;
  sidebar_folders_show_all: boolean;
  sidebar_spam_unread_count: boolean;
  sidebar_label_unread_count: boolean;
  sidebar_labels_show_all: boolean;
  sidebar_aliases_show_all: boolean;
  sidebar_minimized: boolean;
  sidebar_width: number;
  sidebar_section_order: string[];
  sidebar_hidden_items: string[];
  sidebar_item_order: string[];
  notification_banner_snooze_until: string;
  storage_format: "aster" | "ipfs";
  force_dark_mode_emails: boolean;
  conversation_grouping: boolean;
  conversation_order: "asc" | "desc";
  inbox_sort_order: "newest_first" | "oldest_first";
  inbox_sort_field: InboxSortField;
  inbox_categories_enabled: boolean;
  enabled_categories: string[];
  custom_categories: CustomCategoryRule[];
  learn_from_category_moves: boolean;
  learned_category_senders: LearnedCategorySender[];
  show_message_size: boolean;
  show_date_headers: boolean;
  inbox_continuous_scroll: boolean;
  show_alias_indicators: boolean;
  show_badges_in_signature: boolean;
  show_aster_branding: boolean;
  show_signature_separator: boolean;
  viewer_toolbar_mode: "simple" | "advanced";
  search_encrypted_content: boolean;
  migration_haptic_v1_done: boolean;
  migration_tracker_blocking_v2_done: boolean;
  migration_toast_position_v1_done: boolean;
  migration_viewer_toolbar_v1_done: boolean;
  migration_signature_placement_v1_done: boolean;
  html_rendering_mode: "html" | "plain_text";
  prefer_plain_text: boolean;
  low_network_mode: boolean;
  low_network_mode_user_set: boolean;
  show_side_panel: boolean;
  strip_exif_on_compose: boolean;
  send_error_reports: boolean;
  thread_count_position: "left" | "right";
  compose_window_mode: "default" | "fullscreen" | "minimized";
  reactions_enabled: boolean;
  show_reply_buttons: boolean;
  show_inbox_footer: boolean;
  purge_locked_folder_on_delete: boolean;
  family_setup_wizard_dismissed: boolean;
  translate_incoming: "off" | "ask" | "always";
  translate_languages: string[];
  translate_never_languages: string[];
  muted_folder_tokens: string[];
  kept_unsubscribe_senders: string[];
  watched_aliases: string[];
  trusted_image_domains: string[];
  muted_notification_categories: string[];
  inbox_page_size: number;
  iconic_sounds_enabled: boolean;
  notification_content: NotificationContentMode;
}

const QUIET_HOURS_RETRY_DELAY_MS = 2000;

let quiet_hours_sequence = 0;
let quiet_hours_chain: Promise<unknown> = Promise.resolve();

export function sync_quiet_hours_to_server(
  enabled: boolean,
  start_time: string,
  end_time: string,
): Promise<boolean> {
  quiet_hours_sequence += 1;

  const sequence = quiet_hours_sequence;
  const run = quiet_hours_chain.then(() =>
    send_quiet_hours(sequence, enabled, start_time, end_time),
  );

  quiet_hours_chain = run.catch(() => undefined);

  return run;
}

async function send_quiet_hours(
  sequence: number,
  enabled: boolean,
  start_time: string,
  end_time: string,
): Promise<boolean> {
  if (sequence !== quiet_hours_sequence) return true;

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const attempt = async (): Promise<boolean> => {
    try {
      const response = await api_client.put(
        "/sync/v1/quiet-hours",
        {
          enabled,
          start_time,
          end_time,
          timezone,
        },
        { skip_upgrade_prompt: true },
      );

      return !response.error;
    } catch (e) {
      if (import.meta.env.DEV) console.error(e);

      return false;
    }
  };

  if (await attempt()) return true;

  await new Promise((resolve) =>
    setTimeout(resolve, QUIET_HOURS_RETRY_DELAY_MS),
  );

  if (sequence !== quiet_hours_sequence) return true;

  return attempt();
}

interface GetPreferencesApiResponse {
  encrypted_preferences: string | null;
  preferences_nonce: string | null;
  preferences_version?: number;
}

interface SavePreferencesApiResponse {
  preferences_version?: number;
  success: boolean;
}

export async function derive_preferences_key_raw(
  identity_key: string,
): Promise<Uint8Array> {
  const key_material = new TextEncoder().encode(
    identity_key + "astermail-preferences-v1",
  );
  const hash = await crypto.subtle.digest(HASH_ALG, key_material);

  return new Uint8Array(hash);
}

async function derive_preferences_key(
  vault: EncryptedVault,
): Promise<CryptoKey> {
  const raw = await derive_preferences_key_raw(vault.identity_key);

  return crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function preference_account(): string | null {
  return api_client.get_expected_user_id?.() ?? null;
}

async function revision_writes(account: string | null): Promise<boolean> {
  return (
    import.meta.env.VITE_PREFERENCE_REVISION === "true" ||
    requires_revision(account) ||
    (!!account && (await get_stored_field_readiness()))
  );
}

function scoped_preference_keys(key: CryptoKey | null): CryptoKey[] {
  return [
    ...(key ? [key] : []),
    ...get_account_data_crypto_keys(PREFERENCES_CONTEXT),
  ];
}

async function encrypt_preferences(
  preferences: UserPreferences,
  vault: EncryptedVault,
  account: string | null,
  expected: number | undefined,
  bound: boolean,
): Promise<{ encrypted: string; nonce: string }> {
  if (bound && expected === undefined)
    throw new Error("Load preferences first");
  const key =
    (await account_data_write_key("astermail-preferences-v1")) ??
    (await derive_preferences_key(with_identity_key(vault)));
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const data = new TextEncoder().encode(JSON.stringify(preferences));

  const encrypted =
    bound && expected !== undefined
      ? await seal_record(key, nonce, data, account, expected + 1)
      : await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, key, data);

  return {
    encrypted: array_to_base64(encrypted),
    nonce: array_to_base64(nonce),
  };
}

async function decrypt_preferences(
  encrypted: string,
  nonce: string,
  vault: EncryptedVault,
  account: string | null,
  version: number | undefined,
): Promise<UserPreferences> {
  const key = is_usable_identity_key(vault.identity_key)
    ? await derive_preferences_key(vault)
    : null;
  const encrypted_data = Uint8Array.from(atob(encrypted), (c) =>
    c.charCodeAt(0),
  );
  const nonce_data = Uint8Array.from(atob(nonce), (c) => c.charCodeAt(0));

  const opening = { retired: false };
  const decrypted = await retry_after_account_key_load(() =>
    has_revision(encrypted_data)
      ? open_record(
          scoped_preference_keys(key),
          nonce_data,
          encrypted_data,
          account,
          version,
        )
      : decrypt_account_context_with_fallback(
          "astermail-preferences-v1",
          key,
          encrypted_data,
          nonce_data,
          () => {
            opening.retired = true;
          },
        ),
  );
  const parsed = JSON.parse(new TextDecoder().decode(decrypted));

  if (opening.retired && is_plain_object(parsed)) {
    floor_retired_preferences(parsed, retired_preferences_baseline());
  }

  return parsed;
}

export function retired_preferences_baseline(): ProtectionBaseline {
  return get_cached_preferences() ?? DEFAULT_PREFERENCES;
}

export type PreferencesConversionResult =
  | "converted"
  | "already_converted"
  | "not_found"
  | "unavailable"
  | "conflict"
  | "failed";

const PREFERENCES_CONTEXT = "astermail-preferences-v1";

function equal_bytes(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;

  let diff = 0;

  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];

  return diff === 0;
}

function is_preferences_object(bytes: Uint8Array): boolean {
  try {
    const parsed = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );

    return !!parsed && typeof parsed === "object" && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

export async function convert_preferences_to_account_key(
  vault: EncryptedVault,
): Promise<PreferencesConversionResult> {
  const account = preference_account();
  const write_key = await account_data_write_key(PREFERENCES_CONTEXT);

  if (!write_key) return "unavailable";

  let response;

  try {
    response = await api_client.get<GetPreferencesApiResponse>(
      "/settings/v1/preferences",
      { skip_cache: true },
    );
  } catch {
    return "failed";
  }

  if (response.error || !response.data) return "failed";

  const { encrypted_preferences, preferences_nonce, preferences_version } =
    response.data;

  if (!encrypted_preferences || !preferences_nonce)
    return may_initialize_preferences(account) ? "not_found" : "failed";
  if (
    typeof preferences_version !== "number" ||
    !Number.isInteger(preferences_version) ||
    preferences_version < 0
  ) {
    return "unavailable";
  }

  let ciphertext: Uint8Array;
  let stored_nonce: Uint8Array;

  try {
    ciphertext = base64_to_array(encrypted_preferences);
    stored_nonce = base64_to_array(preferences_nonce);
  } catch {
    return "failed";
  }

  const bound = has_revision(ciphertext);

  if (!bound && requires_revision(account)) return "failed";
  const already_converted = await (
    bound
      ? open_record(
          [write_key],
          stored_nonce,
          ciphertext,
          account,
          preferences_version,
        )
      : crypto.subtle.decrypt(
          { name: "AES-GCM", iv: stored_nonce },
          write_key,
          ciphertext,
        )
  ).then(
    () => true,
    () => false,
  );

  if (already_converted)
    return account === preference_account() &&
      (await accept_preferences_snapshot(
        account,
        preferences_version,
        encrypted_preferences,
      ))
      ? "already_converted"
      : "failed";

  let plaintext: Uint8Array;
  const opening = { retired: false };

  try {
    plaintext = new Uint8Array(
      bound
        ? await open_record(
            scoped_preference_keys(
              is_usable_identity_key(vault.identity_key)
                ? await derive_preferences_key(vault)
                : null,
            ),
            stored_nonce,
            ciphertext,
            account,
            preferences_version,
          )
        : await decrypt_account_context_with_fallback(
            "astermail-preferences-v1",
            is_usable_identity_key(vault.identity_key)
              ? await derive_preferences_key(vault)
              : null,
            ciphertext,
            stored_nonce,
            () => {
              opening.retired = true;
            },
          ),
    );
  } catch {
    return "failed";
  }

  if (opening.retired) {
    const floored = floor_retired_bytes(plaintext, (opened) =>
      floor_retired_preferences(opened, retired_preferences_baseline()),
    );

    plaintext.fill(0);
    if (!floored) return "failed";
    plaintext = floored;
  }

  try {
    if (!is_preferences_object(plaintext)) return "failed";

    const nonce = crypto.getRandomValues(new Uint8Array(12));

    if (
      account !== preference_account() ||
      !(await accept_preferences_snapshot(
        account,
        preferences_version,
        encrypted_preferences,
      ))
    )
      return "failed";
    const bind = bound || (await revision_writes(account));
    const next = preferences_version + 1;
    const sealed = bind
      ? await seal_record(write_key, nonce, plaintext, account, next)
      : new Uint8Array(
          await crypto.subtle.encrypt(
            { name: "AES-GCM", iv: nonce },
            write_key,
            plaintext,
          ),
        );
    const reopened = new Uint8Array(
      bind
        ? await open_record([write_key], nonce, sealed, account, next)
        : await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: nonce },
            write_key,
            sealed,
          ),
    );

    if (!equal_bytes(reopened, plaintext)) return "failed";
    reopened.fill(0);

    if (account !== preference_account()) return "failed";
    const saved = await api_client.put<SavePreferencesApiResponse>(
      "/settings/v1/preferences",
      {
        encrypted_preferences: array_to_base64(sealed),
        preferences_nonce: array_to_base64(nonce),
        expected_version: preferences_version,
      },
    );

    if (saved.server_code === "PREFERENCES_VERSION_CONFLICT") {
      return "conflict";
    }

    return !saved.error &&
      saved.data?.success === true &&
      account === preference_account() &&
      (!bind || saved.data.preferences_version === next) &&
      (await accept_preferences_snapshot(
        account,
        saved.data.preferences_version,
        array_to_base64(sealed),
      ))
      ? "converted"
      : "failed";
  } catch {
    return "failed";
  } finally {
    plaintext.fill(0);
  }
}

const PREFS_CACHE_KEY = "aster_preferences_cache";
const UNCACHED_PREFERENCE_KEYS: readonly string[] = [
  "learned_category_senders",
  "watched_aliases",
];
const TEXT_SIZE_CACHE_KEY = "aster_text_size";
const MIGRATION_FLAGS_KEY = "aster_pref_migrations_done";

const uncached_require_encryption = new Map<string, boolean>();

export function forget_account_preferences_cache(account_id: string): void {
  uncached_require_encryption.delete(`${PREFS_CACHE_KEY}:${account_id}`);

  try {
    localStorage.removeItem(`${PREFS_CACHE_KEY}:${account_id}`);
    localStorage.removeItem(`${TEXT_SIZE_CACHE_KEY}:${account_id}`);
  } catch (caught) {
    ignore_error(
      "services/api/preferences:forget_account_preferences_cache",
      caught,
    );
  }
}

function tab_scoped_key(base: string): string {
  const id = get_tab_account_id() ?? read_tab_account_binding()?.id ?? null;

  return id ? `${base}:${id}` : base;
}

type MigrationFlag =
  | "migration_haptic_v1_done"
  | "migration_tracker_blocking_v2_done"
  | "migration_toast_position_v1_done"
  | "migration_viewer_toolbar_v1_done"
  | "migration_signature_placement_v1_done";

export const LEGACY_SKIN_TONE_STORAGE_KEY = "aster_emoji_skin_tone";

export function take_legacy_skin_tone(
  server: Record<string, unknown>,
): SkinTone | null {
  try {
    const stored = localStorage.getItem(LEGACY_SKIN_TONE_STORAGE_KEY);

    if (stored === null) return null;
    if (
      server.emoji_skin_tone !== undefined ||
      !is_skin_tone(stored) ||
      stored === "default"
    ) {
      localStorage.removeItem(LEGACY_SKIN_TONE_STORAGE_KEY);

      return null;
    }

    return stored;
  } catch {
    return null;
  }
}

function clear_legacy_skin_tone(): void {
  try {
    localStorage.removeItem(LEGACY_SKIN_TONE_STORAGE_KEY);
  } catch (caught) {
    ignore_error("services/api/preferences:clear_legacy_skin_tone", caught);
  }
}

function read_local_migration_flag(flag: MigrationFlag): boolean {
  try {
    const raw = localStorage.getItem(MIGRATION_FLAGS_KEY);

    if (!raw) return false;
    const parsed = JSON.parse(raw);

    return parsed?.[flag] === true;
  } catch {
    return false;
  }
}

function write_local_migration_flag(flag: MigrationFlag): void {
  try {
    const raw = localStorage.getItem(MIGRATION_FLAGS_KEY);
    const state = raw ? JSON.parse(raw) : {};

    state[flag] = true;
    localStorage.setItem(MIGRATION_FLAGS_KEY, JSON.stringify(state));
  } catch (caught) {
    ignore_error("services/api/preferences:write_local_migration_flag", caught);
  }
}

function strip_uncached_fields(
  prefs: Partial<UserPreferences> | Record<string, unknown>,
): Record<string, unknown> {
  const copy: Record<string, unknown> = { ...prefs };

  for (const key of UNCACHED_PREFERENCE_KEYS) delete copy[key];

  return copy;
}

export function without_learned_base(prefs: UserPreferences): UserPreferences {
  const copy = { ...prefs } as Partial<UserPreferences>;

  delete copy.learned_category_senders;
  delete copy.watched_aliases;

  return copy as UserPreferences;
}

export function cached_require_encryption(): boolean | null {
  const key = tab_scoped_key(PREFS_CACHE_KEY);
  const uncached = uncached_require_encryption.get(key);

  if (uncached !== undefined) return uncached;

  try {
    const cached = localStorage.getItem(key);

    if (!cached) return null;

    const parsed: unknown = JSON.parse(cached);
    const value = is_plain_object(parsed) ? parsed.require_encryption : null;

    return typeof value === "boolean" ? value : null;
  } catch (caught) {
    ignore_error("services/api/preferences:cached_require_encryption", caught);
  }

  return null;
}

async function resolve_require_encryption(): Promise<boolean | null> {
  const cached = cached_require_encryption();

  if (cached !== null) return cached;

  const account = preference_account();

  try {
    const response = await api_client.get<{ require_encryption?: unknown }>(
      "/settings/v1/encryption",
      { skip_cache: true },
    );
    const value = response.error ? null : response.data?.require_encryption;

    if (account !== preference_account()) return null;

    return typeof value === "boolean" ? value : null;
  } catch {
    return null;
  }
}

export function cache_preferences_locally(
  prefs: UserPreferences,
  settings_confirmed = true,
): void {
  if (device_traces_erased()) return;

  apply_loaded_error_report_preference(prefs.send_error_reports);

  const uncached = uncached_require_encryption.get(
    tab_scoped_key(PREFS_CACHE_KEY),
  );
  const require_encryption =
    settings_confirmed || uncached === undefined
      ? prefs.require_encryption === true
      : uncached;
  const is_known =
    settings_confirmed ||
    require_encryption ||
    cached_require_encryption() !== null;

  try {
    const cacheable = strip_uncached_fields(prefs);

    if (is_known) cacheable.require_encryption = require_encryption;
    else delete cacheable.require_encryption;

    const prefs_json = JSON.stringify(cacheable);
    const text_size_json = JSON.stringify({
      font_size_scale: prefs.font_size_scale,
      compact_mode: prefs.compact_mode === true,
    });
    const scoped_prefs_key = tab_scoped_key(PREFS_CACHE_KEY);

    localStorage.setItem(scoped_prefs_key, prefs_json);
    uncached_require_encryption.delete(scoped_prefs_key);
    localStorage.setItem(tab_scoped_key(TEXT_SIZE_CACHE_KEY), text_size_json);
    if (scoped_prefs_key !== PREFS_CACHE_KEY && tab_shares_session_cookies()) {
      localStorage.setItem(PREFS_CACHE_KEY, prefs_json);
      localStorage.setItem(TEXT_SIZE_CACHE_KEY, text_size_json);
    }
  } catch (caught) {
    if (is_known) {
      uncached_require_encryption.set(
        tab_scoped_key(PREFS_CACHE_KEY),
        require_encryption,
      );
    }
    ignore_error("services/api/preferences:cache_preferences_locally", caught);
  }
}

export function get_cached_text_size(): {
  font_size_scale?: unknown;
  compact_mode?: boolean;
} | null {
  try {
    const cached = localStorage.getItem(tab_scoped_key(TEXT_SIZE_CACHE_KEY));

    if (cached) {
      const parsed = JSON.parse(cached) as Record<string, unknown>;

      return {
        font_size_scale: parsed.font_size_scale,
        compact_mode: parsed.compact_mode === true,
      };
    }
  } catch (caught) {
    ignore_error("services/api/preferences:get_cached_text_size", caught);
  }

  return null;
}

export function clear_preferences_cache(): void {
  forget_error_report_grant();
  uncached_require_encryption.clear();

  try {
    localStorage.removeItem(PREFS_CACHE_KEY);
    localStorage.removeItem(tab_scoped_key(PREFS_CACHE_KEY));
  } catch (caught) {
    ignore_error("services/api/preferences:clear_preferences_cache", caught);
  }
}

export function get_cached_preferences(): UserPreferences | null {
  try {
    const cached = localStorage.getItem(tab_scoped_key(PREFS_CACHE_KEY));

    if (cached) {
      const parsed = JSON.parse(cached) as Record<string, unknown>;

      if (UNCACHED_PREFERENCE_KEYS.some((key) => key in parsed)) {
        const stripped = strip_uncached_fields(parsed);

        localStorage.setItem(
          tab_scoped_key(PREFS_CACHE_KEY),
          JSON.stringify(stripped),
        );

        return build_merged_preferences(stripped, null);
      }

      return build_merged_preferences(parsed, null);
    }
  } catch (caught) {
    ignore_error("services/api/preferences:get_cached_preferences", caught);
  }

  return null;
}

const SIDEBAR_CACHE_KEY = "aster_sidebar_state";

export function get_cached_sidebar_state(
  key: string,
  fallback = false,
): boolean {
  try {
    const cached = localStorage.getItem(SIDEBAR_CACHE_KEY);

    if (cached) {
      const parsed = JSON.parse(cached);

      if (typeof parsed[key] === "boolean") return parsed[key];
    }
  } catch (caught) {
    ignore_error("services/api/preferences:get_cached_sidebar_state", caught);
  }

  return fallback;
}

export function cache_sidebar_state(key: string, value: boolean): void {
  try {
    const cached = localStorage.getItem(SIDEBAR_CACHE_KEY);
    const state = cached ? JSON.parse(cached) : {};

    state[key] = value;
    localStorage.setItem(SIDEBAR_CACHE_KEY, JSON.stringify(state));
  } catch (caught) {
    ignore_error("services/api/preferences:cache_sidebar_state", caught);
  }
}

export function explicit_language_preference(
  code: LanguageCode,
): Pick<UserPreferences, "language" | "language_explicit"> {
  return { language: get_display_name(code), language_explicit: true };
}

function default_language_label(): string {
  if (typeof navigator === "undefined") return "English";

  try {
    return get_display_name(detect_browser_language());
  } catch {
    return "English";
  }
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  theme: "dark",
  language: default_language_label(),
  time_zone: "auto",
  date_format: locale_date_format(),
  time_format: locale_time_format(),
  calendar_auto_add_invitations: "when_responding",
  relative_dates: true,
  emoji_skin_tone: "default",
  compose_from_selected_alias: false,
  auto_save_drafts: true,
  auto_save_recent_recipients: true,
  density: "Comfortable",
  mail_list_density: "compact",
  show_profile_pictures: true,
  hide_sender_logos: false,
  show_email_preview: true,
  default_send_mode: "Send",
  undo_send_period: "10 seconds",
  undo_send_enabled: true,
  reply_include_quoted: true,
  reply_prefix_subject: true,
  compose_spellcheck: true,
  undo_send_seconds: 10,
  auto_advance: "Go to next message",
  smart_reply: true,
  desktop_notifications: false,
  sound: true,
  badge_count: true,
  push_notifications: true,
  notify_new_email: true,
  notify_replies: true,
  notify_mentions: true,
  toast_position: "bottom",
  toast_duration_ms: 2000,
  quiet_hours_enabled: false,
  quiet_hours_start: "22:00",
  quiet_hours_end: "07:00",
  two_factor_auth: true,
  show_read_receipts: false,
  review_prompt_web_done: false,
  review_prompt_android_done: false,
  send_read_receipts: false,
  block_external_images: false,
  encrypt_emails: false,
  attach_public_key: false,
  warn_external_recipients: true,
  auto_discover_keys: false,
  require_encryption: false,
  obscure_subject_when_encrypted: false,
  obscure_subject_user_set: false,
  show_encryption_indicators: true,
  publish_to_wkd: false,
  publish_to_keyservers: false,
  signature_mode: "auto",
  signature_placement: "above",
  default_signature_id: null,
  profile_color: "#3b82f6",
  email_view_mode: "split",
  settings_view_mode: "fullpage",
  close_popup_on_outside_click: false,
  open_popup_maximized: false,
  keyboard_shortcuts_enabled: true,
  confirm_before_delete: false,
  confirm_before_permanent_delete: true,
  confirm_before_archive: false,
  confirm_before_spam: false,
  confirm_before_quick_actions: true,
  mark_as_read_delay: "immediate",
  reading_pane_position: "right",
  default_reply_behavior: "reply",
  load_remote_images: "never",
  block_external_content: true,
  external_content_blocking_mode: "both",
  block_remote_images: true,
  block_remote_fonts: true,
  block_remote_css: true,
  block_tracking_pixels: true,
  show_tracking_protection: true,
  skip_draft_delete_confirmation: false,
  split_pane_width: 0,
  split_pane_ratio: 0,
  split_pane_height: 0,
  contacts_pane_width: 400,
  session_timeout_enabled: false,
  session_timeout_minutes: 30,
  forward_secrecy_enabled: false,
  key_rotation_hours: 168,
  key_history_limit: 0,
  accent_color: "#3b82f6",
  accent_color_hover: "#2563eb",
  color_theme: "default",
  custom_theme_seed: "#3b82f6",
  custom_theme_overrides: {},
  theme_sync_enabled_web: true,
  theme_web: "",
  color_theme_web: "",
  custom_theme_seed_web: "",
  font_choice: "default",
  email_font_choice: "match_app",
  writing_font_choice: "match_app",
  reduce_motion: false,
  compact_mode: false,
  font_size_scale: 15,
  high_contrast: false,
  reduce_transparency: false,
  link_underlines: false,
  hide_scrollbars: false,
  fill_all_icons: false,
  keep_empty_reading_pane: false,
  hide_recovery_email_reminder: false,
  dyslexia_font: false,
  text_spacing: false,
  color_vision_mode: "none",
  external_link_warning_dismissed: false,
  unsubscribe_confirm_dismissed: false,
  notification_banner_dismissed: false,
  account_security_banner_dismissed: false,
  two_factor_prompt_snoozed_until: 0,
  special_offer_seen: false,
  special_offer_dismissed: false,
  gift_button_dismissed: false,
  twin_address_banner_dismissed: false,
  new_domain_announcement_seen: false,
  locked_data_banner_dismissed: "",
  external_account_health_banner_dismissed: "",
  biometric_app_lock_enabled: false,
  biometric_send_enabled: false,
  biometric_settings_enabled: false,
  haptic_enabled: true,
  compose_mode: "rich_text",
  compose_font_size: "normal",
  compose_font_color: "",
  protected_folder_lock_mode: "session",
  mobile_toolbar_actions: ["mark_read", "trash", "archive", "star"],
  swipe_left_action: "archive",
  swipe_right_action: "toggle_read",
  sidebar_more_collapsed: false,
  sidebar_folders_collapsed: false,
  sidebar_labels_collapsed: false,
  sidebar_aliases_collapsed: true,
  sidebar_folders_show_all: false,
  sidebar_spam_unread_count: false,
  sidebar_label_unread_count: false,
  sidebar_labels_show_all: false,
  sidebar_aliases_show_all: false,
  sidebar_minimized: false,
  sidebar_width: 256,
  sidebar_section_order: [...DEFAULT_SIDEBAR_SECTION_ORDER],
  sidebar_hidden_items: [],
  sidebar_item_order: [],
  notification_banner_snooze_until: "",
  storage_format: "aster",
  force_dark_mode_emails: false,
  conversation_grouping: true,
  conversation_order: "asc",
  inbox_sort_order: "newest_first",
  inbox_sort_field: "date",
  inbox_categories_enabled: true,
  enabled_categories: [...DEFAULT_ENABLED_CATEGORIES],
  custom_categories: [],
  learn_from_category_moves: true,
  learned_category_senders: [],
  show_message_size: false,
  show_date_headers: false,
  inbox_continuous_scroll: false,
  show_alias_indicators: true,
  show_badges_in_signature: true,
  show_aster_branding: true,
  show_signature_separator: true,
  viewer_toolbar_mode: "advanced",
  search_encrypted_content: true,
  migration_haptic_v1_done: false,
  migration_tracker_blocking_v2_done: false,
  migration_toast_position_v1_done: false,
  migration_viewer_toolbar_v1_done: false,
  migration_signature_placement_v1_done: false,
  html_rendering_mode: "html",
  prefer_plain_text: false,
  low_network_mode: false,
  low_network_mode_user_set: false,
  show_side_panel: true,
  strip_exif_on_compose: true,
  send_error_reports: true,
  thread_count_position: "left",
  compose_window_mode: "default",
  reactions_enabled: true,
  show_reply_buttons: true,
  show_inbox_footer: true,
  purge_locked_folder_on_delete: false,
  family_setup_wizard_dismissed: false,
  translate_incoming: "off",
  translate_languages: [],
  translate_never_languages: [],
  muted_folder_tokens: [],
  kept_unsubscribe_senders: [],
  watched_aliases: [],
  trusted_image_domains: [],
  muted_notification_categories: [],
  inbox_page_size: DEFAULT_INBOX_PAGE_SIZE,
  iconic_sounds_enabled: false,
  notification_content: "full",
};

export function registration_preferences(): UserPreferences {
  return {
    ...DEFAULT_PREFERENCES,
    block_remote_images: false,
    load_remote_images: "always",
    external_content_blocking_mode: "trackers",
    migration_tracker_blocking_v2_done: true,
  };
}

type GetPreferencesViaHttpResult =
  UserPreferences | "not_found" | "decrypt_failed" | "unchanged" | null;

export function preferences_blob_marker(
  encrypted: string,
  nonce: string,
): string {
  return `${nonce}:${encrypted.length}:${encrypted}`;
}

async function get_preferences_via_http(
  vault: EncryptedVault,
  skip_cache = false,
  unchanged_marker?: string | null,
  on_marker?: (marker: string) => void,
): Promise<GetPreferencesViaHttpResult> {
  const account = preference_account();
  let response;

  try {
    response = await api_client.get<GetPreferencesApiResponse>(
      "/settings/v1/preferences",
      skip_cache ? { skip_cache: true } : undefined,
    );
  } catch {
    return null;
  }

  if (response.error || !response.data) {
    return null;
  }

  if (account !== preference_account()) return null;
  const { encrypted_preferences, preferences_nonce, preferences_version } =
    response.data;

  if (!encrypted_preferences || !preferences_nonce) {
    return may_initialize_preferences(account) ? "not_found" : null;
  }

  const marker = preferences_blob_marker(
    encrypted_preferences,
    preferences_nonce,
  );

  if (!account && unchanged_marker && unchanged_marker === marker) {
    return "unchanged";
  }

  try {
    const loaded = await decrypt_preferences(
      encrypted_preferences,
      preferences_nonce,
      vault,
      account,
      preferences_version,
    );

    if (
      !is_plain_object(loaded) ||
      account !== preference_account() ||
      !(await accept_preferences_snapshot(
        account,
        preferences_version,
        encrypted_preferences,
      ))
    )
      return null;
    if (account !== preference_account()) return null;
    if (unchanged_marker === marker) return "unchanged";
    on_marker?.(marker);

    return loaded;
  } catch {
    if (!may_initialize_preferences(account)) return null;

    return "decrypt_failed";
  }
}

async function save_preferences_via_http(
  preferences: UserPreferences,
  vault: EncryptedVault,
  mode: "save" | "register" = "save",
): Promise<string | null> {
  const account = preference_account();
  const payload = await prepare_preferences_payload(preferences, vault, mode);

  if (!payload || account !== preference_account()) return null;
  const { encrypted, nonce, expected_version } = payload;

  const response = await api_client.put<SavePreferencesApiResponse>(
    "/settings/v1/preferences",
    {
      encrypted_preferences: encrypted,
      preferences_nonce: nonce,
      expected_version,
    },
  );

  if (response.error || response.data?.success !== true) return null;

  if (
    account !== preference_account() ||
    (has_revision(base64_to_array(encrypted)) &&
      response.data.preferences_version !== (expected_version ?? 0) + 1) ||
    !(await accept_preferences_snapshot(
      account,
      response.data.preferences_version,
      encrypted,
    ))
  )
    return null;

  return preferences_blob_marker(encrypted, nonce);
}

const LEGACY_OLDEST_FIRST = "oldest";
const SUPPORTED_DATE_FORMATS = ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"];
const SWIPE_ACTION_IDS = [
  "archive",
  "delete",
  "toggle_read",
  "snooze",
  "star",
  "spam",
  "move_to_folder",
  "none",
];
const LEGACY_SWIPE_ACTIONS: Record<string, string> = {
  trash: "delete",
  mark_read: "toggle_read",
  mark_unread: "toggle_read",
  read: "toggle_read",
  unread: "toggle_read",
  move: "move_to_folder",
};

function normalize_swipe_action(raw: unknown, fallback: string): string {
  const id = typeof raw === "string" ? raw.trim().toLowerCase() : "";

  if (id === "") return fallback;
  if (LEGACY_SWIPE_ACTIONS[id]) return LEGACY_SWIPE_ACTIONS[id];

  return SWIPE_ACTION_IDS.includes(id) ? id : fallback;
}

const NULLABLE_PREFERENCE_KEYS = new Set<string>(["default_signature_id"]);

export function build_merged_preferences(
  server: Record<string, unknown>,
  cached: UserPreferences | null,
): UserPreferences {
  const cleaned = Object.fromEntries(
    Object.entries(server).filter(
      ([key, value]) =>
        value !== undefined &&
        (value !== null || NULLABLE_PREFERENCE_KEYS.has(key)),
    ),
  );
  const merged = {
    ...DEFAULT_PREFERENCES,
    ...(cached ?? {}),
    ...cleaned,
  } as UserPreferences;

  if (
    merged.theme !== "light" &&
    merged.theme !== "dark" &&
    merged.theme !== "system"
  ) {
    merged.theme = "dark";
  }

  if (server.block_external_content === undefined) {
    if (
      server.load_remote_images !== undefined &&
      merged.load_remote_images === "always" &&
      server.block_tracking_pixels === undefined
    ) {
      merged.block_external_content = false;
    } else {
      merged.block_external_content = true;
    }
  }

  if (server.external_content_blocking_mode === undefined) {
    if (!merged.block_external_content) {
      merged.external_content_blocking_mode = "trackers";
    } else if (merged.block_remote_images && merged.block_tracking_pixels) {
      merged.external_content_blocking_mode = "both";
    } else if (merged.block_remote_images) {
      merged.external_content_blocking_mode = "images";
    } else {
      merged.external_content_blocking_mode = "trackers";
    }
  }

  merged.custom_categories = sanitize_custom_categories(
    merged.custom_categories,
  );
  merged.learned_category_senders = sanitize_learned_senders(
    merged.learned_category_senders,
  );
  merged.learn_from_category_moves =
    typeof merged.learn_from_category_moves === "boolean"
      ? merged.learn_from_category_moves
      : true;
  merged.hide_scrollbars = merged.hide_scrollbars === true;
  merged.fill_all_icons = merged.fill_all_icons === true;
  merged.keep_empty_reading_pane = merged.keep_empty_reading_pane === true;
  merged.show_date_headers = merged.show_date_headers === true;
  merged.inbox_continuous_scroll = merged.inbox_continuous_scroll === true;
  merged.hide_recovery_email_reminder =
    merged.hide_recovery_email_reminder === true;
  merged.enabled_categories = Array.isArray(merged.enabled_categories)
    ? merged.enabled_categories.filter((c) => typeof c === "string")
    : [...DEFAULT_ENABLED_CATEGORIES];

  if (
    merged.translate_incoming !== "off" &&
    merged.translate_incoming !== "ask" &&
    merged.translate_incoming !== "always"
  ) {
    merged.translate_incoming = "off";
  }
  merged.translate_languages = Array.isArray(merged.translate_languages)
    ? merged.translate_languages.filter((c) => typeof c === "string")
    : [];
  merged.translate_never_languages = Array.isArray(
    merged.translate_never_languages,
  )
    ? merged.translate_never_languages.filter((c) => typeof c === "string")
    : [];
  merged.kept_unsubscribe_senders = sanitize_kept_senders(
    merged.kept_unsubscribe_senders,
  );
  merged.watched_aliases = sanitize_watched_aliases(merged.watched_aliases);
  merged.trusted_image_domains = sanitize_trusted_image_domains(
    merged.trusted_image_domains,
  );
  merged.muted_folder_tokens = Array.isArray(merged.muted_folder_tokens)
    ? merged.muted_folder_tokens.filter((c) => typeof c === "string")
    : [];
  merged.muted_notification_categories = Array.isArray(
    merged.muted_notification_categories,
  )
    ? merged.muted_notification_categories.filter(
        (c) => typeof c === "string" && c !== "primary",
      )
    : [];
  merged.mobile_toolbar_actions = Array.isArray(merged.mobile_toolbar_actions)
    ? merged.mobile_toolbar_actions.filter((c) => typeof c === "string")
    : [...DEFAULT_PREFERENCES.mobile_toolbar_actions];
  merged.inbox_page_size = clamp_inbox_page_size(merged.inbox_page_size);
  merged.sidebar_section_order = sanitize_sidebar_section_order(
    merged.sidebar_section_order,
  );
  merged.sidebar_hidden_items = sanitize_sidebar_hidden_items(
    merged.sidebar_hidden_items,
  );
  merged.sidebar_item_order = sanitize_sidebar_hidden_items(
    merged.sidebar_item_order,
  );
  merged.iconic_sounds_enabled = merged.iconic_sounds_enabled === true;
  merged.notification_content = sanitize_notification_content(
    merged.notification_content,
  );
  merged.sidebar_folders_show_all = merged.sidebar_folders_show_all === true;
  merged.sidebar_spam_unread_count = merged.sidebar_spam_unread_count === true;
  merged.sidebar_label_unread_count =
    merged.sidebar_label_unread_count === true;
  merged.sidebar_labels_show_all = merged.sidebar_labels_show_all === true;
  merged.sidebar_aliases_show_all = merged.sidebar_aliases_show_all === true;

  if (!INBOX_SORT_FIELDS.includes(merged.inbox_sort_field)) {
    merged.inbox_sort_field = DEFAULT_PREFERENCES.inbox_sort_field;
  }

  if (
    merged.inbox_sort_order !== "newest_first" &&
    merged.inbox_sort_order !== "oldest_first"
  ) {
    merged.inbox_sort_order =
      (merged.conversation_order as string) === LEGACY_OLDEST_FIRST
        ? "oldest_first"
        : DEFAULT_PREFERENCES.inbox_sort_order;
  }

  if (
    merged.conversation_order !== "asc" &&
    merged.conversation_order !== "desc"
  ) {
    merged.conversation_order = DEFAULT_PREFERENCES.conversation_order;
  }

  if (!SUPPORTED_DATE_FORMATS.includes(merged.date_format)) {
    merged.date_format = DEFAULT_PREFERENCES.date_format;
  }

  if (merged.time_format !== "12h" && merged.time_format !== "24h") {
    merged.time_format = DEFAULT_PREFERENCES.time_format;
  }

  if (
    merged.calendar_week_starts_on !== undefined &&
    !is_week_start_preference(merged.calendar_week_starts_on)
  ) {
    delete merged.calendar_week_starts_on;
  }

  merged.relative_dates = merged.relative_dates !== false;
  merged.emoji_skin_tone = normalize_skin_tone(merged.emoji_skin_tone);
  merged.compose_from_selected_alias =
    merged.compose_from_selected_alias === true;

  merged.swipe_left_action = normalize_swipe_action(
    merged.swipe_left_action,
    DEFAULT_PREFERENCES.swipe_left_action,
  );
  merged.swipe_right_action = normalize_swipe_action(
    merged.swipe_right_action,
    DEFAULT_PREFERENCES.swipe_right_action,
  );

  if (merged.obscure_subject_user_set !== true) {
    merged.obscure_subject_when_encrypted = false;
  }

  return merged;
}

export interface GetPreferencesResult {
  data: UserPreferences;
  loaded_from_server: boolean;
  server_blob_unusable?: boolean;
  preferences_locked?: boolean;
  unchanged?: boolean;
  blob_marker?: string | null;
}

export async function get_preferences(
  vault: EncryptedVault | null,
  skip_cache = false,
  unchanged_marker?: string | null,
): Promise<GetPreferencesResult> {
  if (!vault) {
    return { data: DEFAULT_PREFERENCES, loaded_from_server: false };
  }

  try {
    let blob_marker: string | null = null;
    const record_marker = (marker: string) => {
      blob_marker = marker;
    };
    let result = await get_preferences_via_http(
      vault,
      skip_cache,
      unchanged_marker,
      record_marker,
    );

    if (result === "unchanged") {
      return {
        data: DEFAULT_PREFERENCES,
        loaded_from_server: true,
        unchanged: true,
        blob_marker: unchanged_marker ?? null,
      };
    }

    if (result === "not_found") {
      const confirmation = await get_preferences_via_http(
        vault,
        true,
        null,
        record_marker,
      );

      if (confirmation === null || confirmation === "unchanged") {
        return { data: DEFAULT_PREFERENCES, loaded_from_server: false };
      }

      result = confirmation;
    }

    if (result === "not_found") {
      const require_encryption = await resolve_require_encryption();

      if (require_encryption === null) {
        return { data: DEFAULT_PREFERENCES, loaded_from_server: false };
      }

      const initial: UserPreferences = {
        ...DEFAULT_PREFERENCES,
        ...(get_cached_preferences() ?? {}),
        require_encryption,
        migration_haptic_v1_done: true,
        migration_tracker_blocking_v2_done: true,
        migration_toast_position_v1_done: true,
        migration_viewer_toolbar_v1_done: true,
        migration_signature_placement_v1_done: true,
      };

      write_local_migration_flag("migration_haptic_v1_done");
      write_local_migration_flag("migration_tracker_blocking_v2_done");
      write_local_migration_flag("migration_toast_position_v1_done");
      write_local_migration_flag("migration_viewer_toolbar_v1_done");
      write_local_migration_flag("migration_signature_placement_v1_done");

      return {
        data: initial,
        loaded_from_server: true,
        server_blob_unusable: true,
      };
    }

    if (result === "decrypt_failed") {
      const cached = get_cached_preferences();
      const require_encryption = await resolve_require_encryption();

      if (cached && require_encryption !== null) {
        const recovered: UserPreferences = {
          ...DEFAULT_PREFERENCES,
          ...cached,
          require_encryption,
          migration_haptic_v1_done: true,
          migration_tracker_blocking_v2_done: true,
          migration_toast_position_v1_done: true,
          migration_viewer_toolbar_v1_done: true,
          migration_signature_placement_v1_done: true,
        };

        return {
          data: recovered,
          loaded_from_server: true,
          server_blob_unusable: true,
          preferences_locked: true,
        };
      }

      if (require_encryption !== null) {
        uncached_require_encryption.set(
          tab_scoped_key(PREFS_CACHE_KEY),
          require_encryption,
        );
      }

      return {
        data: DEFAULT_PREFERENCES,
        loaded_from_server: false,
        preferences_locked: true,
      };
    }

    if (!result) {
      return { data: DEFAULT_PREFERENCES, loaded_from_server: false };
    }

    const preferences = result;

    let merged = build_merged_preferences(
      preferences as unknown as Record<string, unknown>,
      get_cached_preferences(),
    );

    let needs_migration_save = false;

    if (
      !merged.migration_haptic_v1_done &&
      !read_local_migration_flag("migration_haptic_v1_done")
    ) {
      merged.haptic_enabled = true;
      merged.migration_haptic_v1_done = true;
      write_local_migration_flag("migration_haptic_v1_done");
      needs_migration_save = true;
    } else if (!merged.migration_haptic_v1_done) {
      merged.migration_haptic_v1_done = true;
      needs_migration_save = true;
    }

    if (
      !merged.migration_tracker_blocking_v2_done &&
      !read_local_migration_flag("migration_tracker_blocking_v2_done")
    ) {
      merged.block_external_content = true;
      merged.external_content_blocking_mode = "both";
      merged.block_remote_images = true;
      merged.block_tracking_pixels = true;
      merged.block_remote_fonts = true;
      merged.block_remote_css = true;
      merged.load_remote_images = "never";
      merged.migration_tracker_blocking_v2_done = true;
      write_local_migration_flag("migration_tracker_blocking_v2_done");
      needs_migration_save = true;
    } else if (!merged.migration_tracker_blocking_v2_done) {
      merged.migration_tracker_blocking_v2_done = true;
      needs_migration_save = true;
    }

    if (
      !merged.migration_toast_position_v1_done &&
      !read_local_migration_flag("migration_toast_position_v1_done")
    ) {
      if (merged.toast_position === "bottom-right") {
        merged.toast_position = "bottom";
      }
      merged.migration_toast_position_v1_done = true;
      write_local_migration_flag("migration_toast_position_v1_done");
      needs_migration_save = true;
    } else if (!merged.migration_toast_position_v1_done) {
      merged.migration_toast_position_v1_done = true;
      needs_migration_save = true;
    }

    if (
      !merged.migration_viewer_toolbar_v1_done &&
      !read_local_migration_flag("migration_viewer_toolbar_v1_done")
    ) {
      merged.viewer_toolbar_mode = "advanced";
      merged.migration_viewer_toolbar_v1_done = true;
      write_local_migration_flag("migration_viewer_toolbar_v1_done");
      needs_migration_save = true;
    } else if (!merged.migration_viewer_toolbar_v1_done) {
      merged.migration_viewer_toolbar_v1_done = true;
      needs_migration_save = true;
    }

    if (
      !merged.migration_signature_placement_v1_done &&
      !read_local_migration_flag("migration_signature_placement_v1_done")
    ) {
      if (merged.signature_placement === "below") {
        merged.signature_placement = "above";
      }
      merged.migration_signature_placement_v1_done = true;
      write_local_migration_flag("migration_signature_placement_v1_done");
      needs_migration_save = true;
    } else if (!merged.migration_signature_placement_v1_done) {
      merged.migration_signature_placement_v1_done = true;
      needs_migration_save = true;
    }

    const legacy_skin_tone = take_legacy_skin_tone(
      preferences as unknown as Record<string, unknown>,
    );

    if (legacy_skin_tone) {
      merged.emoji_skin_tone = legacy_skin_tone;
      needs_migration_save = true;
    }

    if (needs_migration_save) {
      const saved_marker = await save_preferences_via_http(merged, vault).catch(
        () => null,
      );

      if (saved_marker && legacy_skin_tone) clear_legacy_skin_tone();

      blob_marker = saved_marker;

      if (!saved_marker) {
        save_preferences_via_http(merged, vault).catch((caught) =>
          ignore_error("services/api/preferences:get_preferences", caught),
        );
      }
    }

    return { data: merged, loaded_from_server: true, blob_marker };
  } catch {
    return { data: DEFAULT_PREFERENCES, loaded_from_server: false };
  }
}

export async function save_preferences(
  preferences: UserPreferences,
  vault: EncryptedVault,
  mode: "save" | "register" = "save",
): Promise<{ data: { success: boolean; blob_marker?: string | null } }> {
  try {
    const blob_marker = await save_preferences_via_http(
      preferences,
      vault,
      mode,
    );

    return { data: { success: blob_marker !== null, blob_marker } };
  } catch {
    return { data: { success: false } };
  }
}

function preference_values_equal(left: unknown, right: unknown): boolean {
  if (left === right) return true;

  if (left === null || right === null) return false;

  if (typeof left !== "object" || typeof right !== "object") return false;

  try {
    return JSON.stringify(left) === JSON.stringify(right);
  } catch {
    return false;
  }
}

export function preferences_equal(
  left: UserPreferences,
  right: UserPreferences,
): boolean {
  if (left === right) return true;

  const left_keys = Object.keys(left) as (keyof UserPreferences)[];

  if (left_keys.length !== Object.keys(right).length) return false;

  return left_keys.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(right, key) &&
      preference_values_equal(left[key], right[key]),
  );
}

export function reconcile_preferences(
  base: UserPreferences,
  current: UserPreferences,
  server: UserPreferences,
): UserPreferences {
  const reconciled = { ...server } as UserPreferences;

  for (const key of Object.keys(current) as (keyof UserPreferences)[]) {
    if (!preference_values_equal(current[key], base[key])) {
      (reconciled as unknown as Record<string, unknown>)[key] = current[
        key
      ] as unknown;
    }
  }

  if (
    base.learned_category_senders !== undefined ||
    current.learned_category_senders !== undefined ||
    server.learned_category_senders !== undefined
  ) {
    reconciled.learned_category_senders = reconcile_learned_senders(
      base.learned_category_senders,
      current.learned_category_senders,
      server.learned_category_senders,
    );
  }

  reconciled.trusted_image_domains = reconcile_trusted_image_domains(
    base.trusted_image_domains,
    current.trusted_image_domains,
    server.trusted_image_domains,
  );
  reconciled.watched_aliases = reconcile_watched_aliases(
    base.watched_aliases,
    current.watched_aliases,
    server.watched_aliases,
  );

  return reconciled;
}

export async function prepare_preferences_payload(
  preferences: UserPreferences,
  vault: EncryptedVault,
  mode: "save" | "register" = "save",
): Promise<{
  encrypted: string;
  nonce: string;
  expected_version?: number;
  account_id?: string;
} | null> {
  try {
    const account = preference_account();
    const bound = await revision_writes(account);
    const expected_version =
      mode === "register"
        ? 0
        : (accepted_preferences_version(account) ??
          (bound && may_initialize_preferences(account) ? 0 : undefined));
    const sealed = await encrypt_preferences(
      preferences,
      vault,
      account,
      expected_version,
      bound,
    );

    return account === preference_account()
      ? { ...sealed, expected_version, account_id: account ?? undefined }
      : null;
  } catch {
    return null;
  }
}

export {
  derive_dev_mode_key_raw,
  get_dev_mode,
  save_dev_mode,
  get_spam_settings,
  save_spam_settings,
} from "./preferences_dev_mode";
export type { SpamSettings } from "./preferences_dev_mode";
