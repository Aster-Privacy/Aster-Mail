//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import {
  capture_sent_state,
  moves_out_of_sent,
  restore_sent_state,
  sent_move_scope,
} from "@/services/sent_moves";
import type { MessageChipKind } from "@/components/email/message_chip_tip";
import type {
  ReplyData,
  DraftClickData,
  ScheduledClickData,
} from "@/components/email/email_inbox";
import type { TranslationKey } from "@/lib/i18n";
import type { InboxEmailFolder } from "@/types/email";
import type { LocalEmailData } from "@/components/email/email_viewer_types";
import type { CachedSubscription } from "@/services/subscription_cache";
import type { SettingsSection } from "@/components/settings/settings_content";
import type { UndoSendEvent } from "@/hooks/use_undo_send";
import type { OpenedMailRow } from "@/services/user_opened_mail";

import {
  startTransition,
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { UNDO_SEND_PREVIEW_ID } from "@/components/email/email_viewer_types";
import { clear_pending_send_attachments } from "@/services/pending_send_attachments";
import { attachments_to_draft_data } from "@/components/compose/compose_draft_helpers";
import { use_compose_manager } from "@/components/compose/compose_manager";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_auto_advance } from "@/components/email/hooks/use_auto_advance";
import { use_metadata_migration } from "@/hooks/use_metadata_migration";
import { KEYBOARD_LABELS_EVENT } from "@/constants/keyboard_shortcuts";
import { announce_undo_send_consumer } from "@/hooks/use_undo_send";
import { undone_send_fields } from "@/components/toast/undone_send_draft";
import { use_background_subscription_scan } from "@/hooks/use_background_subscription_scan";
import { use_account_data_conversion } from "@/hooks/use_account_data_conversion";
import { use_mail_rule_local_apply } from "@/hooks/use_mail_rule_local_apply";
import { use_device_recovery } from "@/hooks/use_device_recovery";
import { use_subscriptions } from "@/hooks/use_subscriptions";
import { use_document_title } from "@/hooks/use_document_title";
import { use_keyboard_shortcuts } from "@/hooks/use_keyboard_shortcuts";
import { use_key_rotation } from "@/hooks/use_key_rotation";
import {
  lock_all_folders,
  lock_folder_left_behind,
} from "@/hooks/use_protected_folder";
import {
  MAIL_EVENTS,
  emit_folders_changed,
  emit_mail_items_removed,
  emit_mail_item_updated,
  emit_mail_soft_refresh,
  emit_mail_stats_stale,
  type MailRemoteItemsRemovedEventDetail,
} from "@/hooks/mail_events";
import { use_show_mobile_ui } from "@/hooks/use_platform";
import { adjust_stats_inbox } from "@/hooks/use_mail_stats";
import { stale_all_view_caches } from "@/hooks/email_list_cache";
import {
  batched_bulk_add_folder,
  batched_bulk_remove_folder,
} from "@/services/api/mail";
import {
  batched_bulk_add_tag,
  batched_bulk_remove_tag,
} from "@/services/api/tags";
import {
  remove_ids as remove_category_index_ids,
  reindex_ids as reindex_category_ids,
} from "@/services/category_index";
import { show_action_toast } from "@/components/toast/action_toast";
import { show_toast } from "@/components/toast/simple_toast";
import { scheduled_to_draft } from "@/components/scheduled/scheduled_to_draft";
import type { ScheduledEmailWithContent } from "@/services/api/scheduled";
import { set_forward_mail_id } from "@/services/forward_store";
import { read_last_settings_section } from "@/lib/settings_section_store";
import { ignore_error } from "@/lib/ignore_error";
import {
  type MailtoDraft,
  escape_mailto_body,
  parse_mailto_link,
} from "@/lib/mailto_link";
import { subscribe_mailto_drafts } from "@/native/desktop_mailto_bridge";
import { subscribe_notification_opens } from "@/native/desktop_notification_bridge";
import { open_message_in_view_mode } from "@/components/toast/toast_action_router";
import { on_user_opened_mail } from "@/services/user_opened_mail";
import {
  email_id_from_hash,
  resolve_welcome_auto_open,
} from "@/lib/stale_open_email";
import {
  FORWARD_AS_ATTACHMENT_EVENT,
  type ForwardAsAttachmentDetail,
} from "@/services/forward_as_attachment";
import {
  build_alias_view,
  parse_alias_direction,
} from "@/hooks/email_list_helpers/alias_view";
import { OAUTH_EXTERNAL_LIMIT_REASON } from "@/lib/external_account_modes";
import {
  take_pending_compose,
  type pending_compose_detail,
} from "@/lib/pending_compose";
import { show_plan_limit_upgrade } from "@/stores/upgrade_store";
import {
  request_more_rows,
  use_more_rows_available,
  use_pending_next,
} from "@/components/email/inbox/use_pending_next";

export interface ForwardData {
  sender_name: string;
  sender_email: string;
  sender_avatar: string;
  email_subject: string;
  email_body: string;
  email_timestamp: string;
  is_external?: boolean;
  original_mail_id?: string;
}

function mail_history_depth(state: unknown): number {
  return (state as { mail_depth?: number } | null)?.mail_depth ?? 1;
}

function next_mail_state(
  location: { hash: string; state: unknown },
  id: string,
) {
  const base = (location.state as Record<string, unknown> | null) ?? {};

  if (!location.hash.startsWith("#")) return { ...base, mail_depth: 1 };

  const depth = mail_history_depth(location.state);

  return {
    ...base,
    mail_depth: location.hash === `#${id}` ? depth : depth + 1,
  };
}

export function use_index_page_state() {
  const {
    instances: compose_instances,
    open_compose: open_compose_instance,
    close_compose,
    toggle_minimize,
    has_instances: has_compose_instances,
  } = use_compose_manager();
  const [is_reply_open, set_is_reply_open] = useState(false);
  const [is_forward_open, set_is_forward_open] = useState(false);
  const [reply_data, set_reply_data] = useState<ReplyData | null>(null);
  const [forward_data, set_forward_data] = useState<ForwardData | null>(null);
  const [edit_draft, set_edit_draft] = useState<DraftClickData | null>(null);
  const [is_mobile_sidebar_open, set_is_mobile_sidebar_open] = useState(false);
  const [popup_email_id, set_popup_email_id] = useState<string | null>(null);
  const [popup_scheduled, set_popup_scheduled] =
    useState<ScheduledClickData | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [search_params, set_search_params] = useSearchParams();
  const is_mobile = use_show_mobile_ui();
  const { vault, current_account_id } = use_auth();
  const { preferences } = use_preferences();
  const last_loaded_account = useRef<string | null>(null);
  const skipping_hash_effect = useRef(false);
  const email_is_open = useRef(false);
  const popup_email_id_ref = useRef<string | null>(null);
  const split_email_id_ref = useRef<string | null>(null);

  use_metadata_migration();
  use_background_subscription_scan();
  use_account_data_conversion();
  use_mail_rule_local_apply();
  use_device_recovery();

  const { unsubscribe: unsubscribe_sender } = use_subscriptions();

  const {
    show_modal: show_rotation_modal,
    key_age_hours,
    key_fingerprint,
    removed_key_count: rotation_removed_key_count,
    perform_rotation,
    close_modal: close_rotation_modal,
  } = use_key_rotation();

  const { t } = use_i18n();

  const is_settings_route = location.pathname.startsWith("/settings");

  const open_settings = useCallback(
    (section?: SettingsSection) => {
      set_popup_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      const params = new URLSearchParams(location.search);

      ["oauth", "crypto", "provider", "reason"].forEach((key) =>
        params.delete(key),
      );
      const query = params.toString();
      const from = location.pathname.startsWith("/settings")
        ? undefined
        : location.pathname + (query ? `?${query}` : "");

      const target = section ?? read_last_settings_section();

      navigate(target ? `/settings/${target}` : "/settings", {
        state: from ? { from } : (location.state ?? undefined),
      });
    },
    [navigate, location.pathname, location.search, location.state],
  );

  const close_settings = useCallback(() => {
    const from = (location.state as { from?: string } | null)?.from;

    navigate(from && !from.startsWith("/settings") ? from : "/");
  }, [navigate, location.state]);

  const open_settings_ref = useRef(open_settings);

  useEffect(() => {
    open_settings_ref.current = open_settings;
  }, [open_settings]);

  const [checkout_success, set_checkout_success] = useState<{
    plan: string;
    billing: string;
  } | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("aster_checkout_success");

    if (raw) {
      sessionStorage.removeItem("aster_checkout_success");
      try {
        const data = JSON.parse(raw);

        if (data.plan) {
          set_checkout_success(data);
          import("@/services/api/billing").then(({ activate_subscription }) => {
            activate_subscription().catch((caught) =>
              ignore_error("pages/use_index_page_state:from", caught),
            );
          });
        }
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    const oauth_status = search_params.get("oauth");

    if (!oauth_status) return;

    const provider = search_params.get("provider") || "";
    const raw_reason = search_params.get("reason") || "";

    // When running in an OAuth popup, relay the result to the opener and close.
    if (window.opener && typeof window.opener.postMessage === "function") {
      try {
        window.opener.postMessage(
          {
            type: "oauth_callback",
            status: oauth_status,
            provider,
            reason: raw_reason,
          },
          window.location.origin,
        );
      } catch {
        /* cross-origin opener - ignore */
      }
      window.close();

      return;
    }

    // Fallback: full-page redirect path (popup was blocked or Tauri).
    if (oauth_status === "success") {
      const provider_label =
        provider === "google"
          ? "Gmail"
          : provider === "microsoft"
            ? "Outlook"
            : provider === "yahoo"
              ? "Yahoo"
              : provider;

      show_toast(
        t("settings.oauth_import_success", { provider: provider_label }),
        "success",
      );
      open_settings("import");
      // Dispatch after a tick so ImportSection has time to mount.
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("astermail:oauth-completed", {
            detail: { provider },
          }),
        );
      }, 600);

      return;
    } else if (
      oauth_status === "error" &&
      raw_reason === OAUTH_EXTERNAL_LIMIT_REASON
    ) {
      show_plan_limit_upgrade({ resource: "external accounts" });
    } else if (oauth_status === "error") {
      const reason_key_map: Record<string, string> = {
        provider_denied: "settings.oauth_reason_provider_denied",
        missing_code: "settings.oauth_reason_missing_code",
        missing_state: "settings.oauth_reason_missing_state",
        internal_error: "settings.oauth_reason_internal_error",
        invalid_provider: "settings.oauth_reason_invalid_provider",
        provider_not_configured:
          "settings.oauth_reason_provider_not_configured",
        token_exchange_failed: "settings.oauth_reason_token_exchange_failed",
        encryption_error: "settings.oauth_reason_encryption_error",
        account_creation_failed:
          "settings.oauth_reason_account_creation_failed",
        email_not_found: "settings.oauth_reason_email_not_found",
        invalid_state: "settings.oauth_reason_session_expired",
        expired_state: "settings.oauth_reason_session_expired",
      };
      const reason_i18n_key =
        reason_key_map[raw_reason] || "settings.oauth_reason_unknown";
      const reason = t(reason_i18n_key as TranslationKey);

      show_toast(t("settings.oauth_import_error", { reason }), "error");
    }

    set_search_params({}, { replace: true });
  }, [search_params, set_search_params, t, open_settings]);

  useEffect(() => {
    const crypto_status = search_params.get("crypto");

    if (crypto_status === "success" || crypto_status === "cancelled") {
      open_settings("billing");
    }
  }, [search_params, open_settings]);

  const toggle_mobile_sidebar = useCallback(() => {
    set_is_mobile_sidebar_open((prev) => !prev);
  }, []);

  const close_hash_entry = useCallback(() => {
    const history_index = (window.history.state as { idx?: number } | null)
      ?.idx;

    if (typeof history_index === "number" && history_index > 0) {
      navigate(-Math.min(mail_history_depth(location.state), history_index));

      return;
    }

    navigate(`${location.pathname}${location.search}`, { replace: true });
  }, [navigate, location.pathname, location.search, location.state]);

  const open_compose = useCallback(
    (initial_to?: string) => {
      if (
        !is_mobile &&
        popup_email_id_ref.current &&
        location.hash.startsWith("#")
      ) {
        close_hash_entry();
      }
      set_popup_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      open_compose_instance(undefined, initial_to);
    },
    [is_mobile, location.hash, close_hash_entry, open_compose_instance],
  );

  const handle_reply = useCallback(
    (data: ReplyData) => {
      if (
        !is_mobile &&
        popup_email_id_ref.current &&
        location.hash.startsWith("#")
      ) {
        close_hash_entry();
      }
      set_popup_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_reply_data(data);
      set_is_reply_open(true);
    },
    [is_mobile, location.hash, close_hash_entry],
  );

  const handle_draft_click = useCallback(
    (data: DraftClickData) => {
      if (
        !is_mobile &&
        popup_email_id_ref.current &&
        location.hash.startsWith("#")
      ) {
        close_hash_entry();
      }
      set_popup_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_edit_draft({ ...data });
    },
    [is_mobile, location.hash, close_hash_entry],
  );

  const handle_scheduled_edit = useCallback(
    async (
      email: ScheduledEmailWithContent,
      owner_account_id?: string | null,
    ) => {
      if (!vault) return;

      const result = await scheduled_to_draft(
        email,
        vault,
        owner_account_id ?? null,
      );

      if ("error" in result) {
        show_toast(result.error || t("common.something_went_wrong"), "error");

        return;
      }

      handle_draft_click(result.data);
    },
    [vault, handle_draft_click, t],
  );

  const handle_draft_cleared = useCallback(() => {
    set_edit_draft(null);
  }, []);

  const [split_email_id, set_split_email_id] = useState<string | null>(null);
  const [split_scheduled_data, set_split_scheduled_data] =
    useState<ScheduledClickData | null>(null);
  const [preview_local_email, set_preview_local_email] =
    useState<LocalEmailData | null>(null);
  const had_preview_local_email_ref = useRef(false);

  useEffect(() => {
    if (preview_local_email) {
      had_preview_local_email_ref.current = true;

      return;
    }
    if (!had_preview_local_email_ref.current) return;

    had_preview_local_email_ref.current = false;
    clear_pending_send_attachments(UNDO_SEND_PREVIEW_ID);
  }, [preview_local_email]);

  const [visible_email_ids, set_visible_email_ids] = useState<string[]>([]);
  const [email_snooze_map, set_email_snooze_map] = useState<
    Record<string, string | undefined>
  >({});
  const [email_grouped_ids_map, set_email_grouped_ids_map] = useState<
    Record<string, string[] | undefined>
  >({});
  const [email_label_hints_map, set_email_label_hints_map] = useState<
    Record<
      string,
      | {
          token: string;
          name: string;
          color?: string;
          icon?: string;
          show_icon?: boolean;
          kind?: MessageChipKind;
        }[]
      | undefined
    >
  >({});

  const [is_search_open, set_is_search_open] = useState(false);
  const [search_nonce, set_search_nonce] = useState(0);
  const [active_search_query, set_active_search_query] = useState<
    string | null
  >(null);
  const [sender_subscription, set_sender_subscription] =
    useState<CachedSubscription | null>(null);
  const [is_command_palette_open, set_is_command_palette_open] =
    useState(false);
  const [is_shortcuts_open, set_is_shortcuts_open] = useState(false);
  const [focused_email_index, set_focused_email_index] = useState(-1);
  const [initial_search_query, set_initial_search_query] = useState<
    string | undefined
  >(undefined);

  const [email_subject_map, set_email_subject_map] = useState<
    Record<string, string>
  >({});

  const handle_email_list_change = useCallback(
    (
      ids: string[],
      snooze_info?: Record<string, string | undefined>,
      grouped_ids_map?: Record<string, string[] | undefined>,
      subject_map?: Record<string, string>,
      label_hints_map?: Record<
        string,
        | {
            token: string;
            name: string;
            color?: string;
            icon?: string;
            show_icon?: boolean;
            kind?: MessageChipKind;
          }[]
        | undefined
      >,
    ) => {
      set_visible_email_ids(ids);
      if (snooze_info) {
        set_email_snooze_map(snooze_info);
      }
      if (grouped_ids_map) {
        set_email_grouped_ids_map(grouped_ids_map);
      }
      if (subject_map) {
        set_email_subject_map(subject_map);
      }
      if (label_hints_map) {
        set_email_label_hints_map(label_hints_map);
      }
    },
    [],
  );

  const current_email_index = useMemo(() => {
    const active_id = popup_email_id || split_email_id;

    if (!active_id || visible_email_ids.length === 0) return -1;

    return visible_email_ids.indexOf(active_id);
  }, [popup_email_id, split_email_id, visible_email_ids]);

  const more_rows = use_more_rows_available();
  const defer_next = use_pending_next(visible_email_ids, location.pathname);
  const can_go_prev = current_email_index > 0;
  const can_go_next =
    current_email_index !== -1 &&
    (current_email_index < visible_email_ids.length - 1 || more_rows);

  const handle_navigate_prev = useCallback(() => {
    if (can_go_prev) {
      const prev_id = visible_email_ids[current_email_index - 1];

      if (popup_email_id) {
        set_popup_email_id(prev_id);
      } else if (split_email_id) {
        set_split_email_id(prev_id);
      }
      if (!is_mobile) {
        navigate(`${location.pathname}${location.search}#${prev_id}`, {
          replace: true,
        });
      }
    }
  }, [
    can_go_prev,
    current_email_index,
    visible_email_ids,
    popup_email_id,
    split_email_id,
    is_mobile,
    location,
    navigate,
  ]);

  const go_to_message = useCallback(
    (next_id: string) => {
      if (popup_email_id) {
        set_popup_email_id(next_id);
      } else if (split_email_id) {
        set_split_email_id(next_id);
      }
      if (!is_mobile) {
        navigate(`${location.pathname}${location.search}#${next_id}`, {
          replace: true,
        });
      }
    },
    [popup_email_id, split_email_id, is_mobile, location, navigate],
  );

  const handle_navigate_next = useCallback(() => {
    if (current_email_index === -1) return;
    if (current_email_index < visible_email_ids.length - 1) {
      go_to_message(visible_email_ids[current_email_index + 1]);

      return;
    }

    const last_id = visible_email_ids[visible_email_ids.length - 1];

    if (last_id && request_more_rows()) defer_next(last_id, go_to_message);
  }, [current_email_index, visible_email_ids, go_to_message, defer_next]);

  const advance_navigate_to = useCallback(
    (id: string) => {
      set_preview_local_email(null);
      if (popup_email_id) {
        set_popup_email_id(id);
      } else {
        set_split_email_id(id);
      }
      if (!is_mobile) {
        navigate(`${location.pathname}${location.search}#${id}`, {
          replace: true,
          state: location.state,
        });
      }
    },
    [popup_email_id, is_mobile, location, navigate],
  );

  const handle_auto_advance = use_auto_advance({
    email_ids: visible_email_ids,
    current_index: current_email_index,
    navigate_to: advance_navigate_to,
  });

  const use_popup_mode =
    preferences.email_view_mode === "popup" ||
    (preferences.email_view_mode === "split" &&
      preferences.reading_pane_position === "hidden");

  const handle_navigate_to = useCallback(
    (id: string) => {
      set_preview_local_email(null);
      if (use_popup_mode) {
        set_popup_email_id(id);
      } else {
        set_split_email_id(id);
      }
      if (!is_mobile) {
        navigate(`${location.pathname}${location.search}#${id}`, {
          replace: location.hash === `#${id}`,
          state: next_mail_state(location, id),
        });
      }
    },
    [use_popup_mode, is_mobile, location, navigate],
  );

  const has_auto_opened_welcome = useRef(false);

  useEffect(() => {
    if (has_auto_opened_welcome.current) return;
    const should_open = localStorage.getItem("show_onboarding") === "true";

    if (!should_open) return;
    if (location.hash.startsWith("#")) return;

    const welcome = resolve_welcome_auto_open(email_subject_map);

    if (welcome.kind === "wait") return;

    has_auto_opened_welcome.current = true;
    localStorage.removeItem("show_onboarding");

    if (welcome.kind !== "open") return;

    set_preview_local_email(null);
    if (use_popup_mode) {
      set_popup_email_id(welcome.email_id);
    } else {
      set_split_email_id(welcome.email_id);
    }
  }, [email_subject_map, location.hash, use_popup_mode]);

  const handle_email_click = useCallback(
    (id: string) => {
      set_edit_draft(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_preview_local_email(null);
      const reopened =
        (id === split_email_id || id === popup_email_id) &&
        preferences.mark_as_read_delay !== "never";

      on_user_opened_mail(id, {
        delay: reopened ? "immediate" : preferences.mark_as_read_delay,
        conversation_grouping: preferences.conversation_grouping,
      });
      const index = visible_email_ids.indexOf(id);

      if (index !== -1) {
        set_focused_email_index(index);
      }
      if (is_mobile) {
        navigate(`/email/${id}`);
      } else if (use_popup_mode) {
        set_split_email_id(null);
        set_popup_email_id(id);
        navigate(`${location.pathname}${location.search}#${id}`, {
          replace: location.hash === `#${id}`,
          state: next_mail_state(location, id),
        });
      } else {
        set_popup_email_id(null);
        set_split_email_id(id);
        navigate(`${location.pathname}${location.search}#${id}`, {
          replace: location.hash === `#${id}`,
          state: next_mail_state(location, id),
        });
      }
    },
    [
      is_mobile,
      use_popup_mode,
      visible_email_ids,
      split_email_id,
      popup_email_id,
      navigate,
      location,
      preferences.mark_as_read_delay,
      preferences.conversation_grouping,
    ],
  );

  useEffect(() => {
    email_is_open.current = !!(popup_email_id || split_email_id);
    popup_email_id_ref.current = popup_email_id;
    split_email_id_ref.current = split_email_id;
  }, [popup_email_id, split_email_id]);

  useEffect(() => {
    if (is_mobile) return;
    if (skipping_hash_effect.current) {
      skipping_hash_effect.current = false;

      return;
    }
    if (!location.hash && email_is_open.current) {
      set_popup_email_id(null);
      set_split_email_id(null);
      set_preview_local_email(null);
      email_is_open.current = false;

      return;
    }
    const hash_id = email_id_from_hash(location.hash);

    if (!hash_id) return;
    const open_id = use_popup_mode
      ? popup_email_id_ref.current
      : split_email_id_ref.current;

    if (open_id === hash_id) return;
    set_preview_local_email(null);
    if (use_popup_mode) {
      set_popup_email_id(hash_id);
    } else {
      set_split_email_id(hash_id);
    }
    email_is_open.current = true;
  }, [location.hash, is_mobile, use_popup_mode]);

  const close_desktop_email_view = useCallback(() => {
    set_popup_email_id(null);
    set_split_email_id(null);
    set_preview_local_email(null);
    if (!is_mobile && location.hash.startsWith("#")) {
      skipping_hash_effect.current = true;
      close_hash_entry();
    }
  }, [is_mobile, location.hash, close_hash_entry]);

  const handle_split_close = useCallback(() => {
    close_desktop_email_view();
  }, [close_desktop_email_view]);

  const handle_popup_close = useCallback(() => {
    close_desktop_email_view();
  }, [close_desktop_email_view]);

  useEffect(() => {
    const handler = (e: Event) => {
      const data = (e as CustomEvent<LocalEmailData>).detail;

      set_preview_local_email(data);
      set_edit_draft(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);

      if (use_popup_mode) {
        set_split_email_id(null);
        set_popup_email_id("undo-send-preview");
      } else {
        set_popup_email_id(null);
        set_split_email_id("undo-send-preview");
      }
    };

    window.addEventListener("astermail:undo-send-preview", handler);

    return () =>
      window.removeEventListener("astermail:undo-send-preview", handler);
  }, [use_popup_mode]);

  const handle_forward = useCallback(
    (data: ForwardData) => {
      if (
        !is_mobile &&
        popup_email_id_ref.current &&
        location.hash.startsWith("#")
      ) {
        close_hash_entry();
      }
      set_forward_mail_id(data.original_mail_id);
      set_popup_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_forward_data(data);
      set_is_forward_open(true);
    },
    [is_mobile, location.hash, close_hash_entry],
  );

  const handle_scheduled_click = useCallback(
    (data: ScheduledClickData) => {
      if (
        !is_mobile &&
        email_is_open.current &&
        location.hash.startsWith("#")
      ) {
        close_hash_entry();
      }
      set_popup_email_id(null);
      set_split_email_id(null);
      if (use_popup_mode) {
        set_popup_scheduled(data);
      } else if (preferences.email_view_mode === "split") {
        set_split_scheduled_data(data);
      } else {
        set_popup_scheduled(data);
      }
    },
    [
      is_mobile,
      location.hash,
      close_hash_entry,
      use_popup_mode,
      preferences.email_view_mode,
    ],
  );

  const handle_scheduled_popup_close = useCallback(() => {
    set_popup_scheduled(null);
  }, []);

  const handle_split_scheduled_close = useCallback(() => {
    set_split_scheduled_data(null);
  }, []);

  const handle_sidebar_nav_click = useCallback(() => {
    set_popup_email_id(null);
    set_popup_scheduled(null);
    set_split_email_id(null);
    set_split_scheduled_data(null);
    set_active_search_query(null);
    set_sender_subscription(null);
  }, []);

  const handle_header_view_change = useCallback(
    (route: string) => {
      startTransition(() => {
        set_popup_email_id(null);
        set_popup_scheduled(null);
        set_split_email_id(null);
        set_split_scheduled_data(null);
        set_active_search_query(null);
        set_sender_subscription(null);
        navigate(route);
      });
    },
    [navigate],
  );

  const has_restored_from_hash = useRef(false);

  useEffect(() => {
    if (
      vault &&
      current_account_id &&
      last_loaded_account.current !== current_account_id
    ) {
      const switched_account = last_loaded_account.current !== null;

      last_loaded_account.current = current_account_id;
      set_popup_email_id(null);
      set_split_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      if (switched_account && !is_mobile && location.hash.startsWith("#")) {
        skipping_hash_effect.current = true;
        navigate(`${location.pathname}${location.search}`, { replace: true });
      }
    }
  }, [vault, current_account_id, is_mobile, location, navigate]);

  useEffect(() => {
    if (has_restored_from_hash.current) return;
    if (!vault || !current_account_id) return;
    if (is_mobile) return;

    const hash_id = email_id_from_hash(location.hash);

    if (!hash_id) return;

    has_restored_from_hash.current = true;

    if (use_popup_mode) {
      set_popup_email_id(hash_id);
    } else {
      set_split_email_id(hash_id);
    }
  }, [vault, current_account_id, is_mobile, location.hash, use_popup_mode]);

  useEffect(() => {
    if (use_popup_mode) {
      if (split_scheduled_data) {
        set_popup_scheduled(split_scheduled_data);
        set_split_scheduled_data(null);
      }
      if (split_email_id) {
        set_popup_email_id(split_email_id);
        set_split_email_id(null);
      }

      return;
    }
    if (popup_scheduled) {
      set_split_scheduled_data(popup_scheduled);
      set_popup_scheduled(null);
    }
    if (popup_email_id) {
      set_split_email_id(popup_email_id);
      set_popup_email_id(null);
    }
  }, [
    use_popup_mode,
    popup_email_id,
    split_email_id,
    popup_scheduled,
    split_scheduled_data,
  ]);

  const get_current_view = () => {
    const path = location.pathname;

    if (path === "/all") return "all";
    if (path === "/starred") return "starred";
    if (path === "/sent") return "sent";
    if (path === "/drafts") return "drafts";
    if (path === "/scheduled") return "scheduled";
    if (path === "/snoozed") return "snoozed";
    if (path === "/archive") return "archive";
    if (path === "/spam") return "spam";
    if (path === "/trash") return "trash";
    if (path.startsWith("/folder/")) {
      const folder_token = decodeURIComponent(path.replace("/folder/", ""));

      return `folder-${folder_token}`;
    }
    if (path.startsWith("/tag/")) {
      const tag_token = decodeURIComponent(path.replace("/tag/", ""));

      return `tag-${tag_token}`;
    }
    if (path.startsWith("/alias/")) {
      const direction = parse_alias_direction(
        new URLSearchParams(location.search).get("direction"),
      );

      return build_alias_view(
        decodeURIComponent(path.replace("/alias/", "")),
        direction,
      );
    }

    return "inbox";
  };

  const current_view = get_current_view();
  const [shown_route, set_shown_route] = useState({
    pathname: location.pathname,
    view: current_view,
  });

  if (
    shown_route.pathname !== location.pathname ||
    shown_route.view !== current_view
  ) {
    const linked_id = is_mobile ? null : email_id_from_hash(location.hash);
    const nav_state = location.state as { search_query?: string } | null;

    set_shown_route({ pathname: location.pathname, view: current_view });
    set_popup_email_id(use_popup_mode ? linked_id : null);
    set_split_email_id(use_popup_mode ? null : linked_id);
    set_popup_scheduled(null);
    set_split_scheduled_data(null);
    set_preview_local_email(null);
    if (shown_route.view !== current_view) {
      set_focused_email_index(-1);
      if (!nav_state?.search_query) set_active_search_query(null);
    }
  }

  useEffect(() => {
    const handle_remote_removed = (event: Event) => {
      const detail = (event as CustomEvent<MailRemoteItemsRemovedEventDetail>)
        .detail;

      if (!detail?.ids?.length) return;

      const open_id = split_email_id ?? popup_email_id;

      if (!open_id || !detail.ids.includes(open_id)) return;

      const still_listed =
        (detail.action === "trash" && current_view === "trash") ||
        ((detail.action === "spam" || detail.action === "mark_spam") &&
          current_view === "spam") ||
        (detail.action === "archive" && current_view !== "inbox");

      if (still_listed) return;

      close_desktop_email_view();
    };

    window.addEventListener(
      MAIL_EVENTS.MAIL_REMOTE_ITEMS_REMOVED,
      handle_remote_removed,
    );

    return () => {
      window.removeEventListener(
        MAIL_EVENTS.MAIL_REMOTE_ITEMS_REMOVED,
        handle_remote_removed,
      );
    };
  }, [split_email_id, popup_email_id, current_view, close_desktop_email_view]);

  const handle_drop_to_folder = useCallback(
    async (
      email_ids: string[],
      folder_token: string,
      folder_name: string,
      previous_folders: InboxEmailFolder[] = [],
    ) => {
      if (email_ids.length === 0) {
        show_toast(t("common.already_in_folder", { folder: folder_name }));

        return;
      }
      const leaves_sent = moves_out_of_sent(current_view);
      const is_protected_view =
        (current_view === "sent" && !leaves_sent) ||
        current_view === "drafts" ||
        current_view === "scheduled" ||
        current_view === "trash" ||
        current_view === "spam";

      if (is_protected_view) {
        show_toast(t("common.cannot_move_from_view"), "error");

        return;
      }

      const is_inbox_like_view =
        current_view === "inbox" ||
        current_view === "" ||
        current_view === "all" ||
        current_view === "starred" ||
        current_view === "snoozed";
      const is_source_folder_view =
        current_view === "archive" ||
        (current_view.startsWith("folder-") &&
          current_view.replace("folder-", "") !== folder_token);

      if (is_inbox_like_view || is_source_folder_view || leaves_sent) {
        emit_mail_items_removed({ ids: email_ids });
      }

      const scope = {
        include_thread: preferences.conversation_grouping !== false,
      };
      const sent_state = capture_sent_state(email_ids, current_view);
      const sent_scope = sent_move_scope(current_view);
      const result = await batched_bulk_add_folder(email_ids, folder_token, {
        ...scope,
        ...sent_scope,
      });
      const moved_ids = email_ids.filter(
        (id) => !result.failed_ids.includes(id),
      );

      if (moved_ids.length === 0) {
        if (is_inbox_like_view || is_source_folder_view || leaves_sent) {
          emit_mail_soft_refresh();
        }
        show_toast(t("common.failed_to_update_emails"), "error");

        return;
      }

      if (result.failed_ids.length > 0) {
        emit_mail_soft_refresh();
      }

      const partially_moved = result.failed_ids.length > 0;

      const left_inbox = current_view === "inbox" || current_view === "";

      if (is_inbox_like_view) {
        if (left_inbox) {
          adjust_stats_inbox(-moved_ids.length);
        }
        stale_all_view_caches();
        remove_category_index_ids(moved_ids);
      }

      const new_folders = [{ folder_token, name: folder_name }];

      for (const id of moved_ids) {
        emit_mail_item_updated({ id, folders: new_folders, ...sent_scope });
      }

      emit_mail_stats_stale();

      show_action_toast({
        message: partially_moved
          ? t("common.bulk_action_partially_applied", {
              count: moved_ids.length,
              total: email_ids.length,
            })
          : moved_ids.length === 1
            ? t("common.moved_to_folder", { folder: folder_name })
            : t("common.conversations_moved_to_folder", {
                count: moved_ids.length,
                folder: folder_name,
              }),
        action_type: "folder",
        email_ids: moved_ids,
        on_undo: async () => {
          const undo_result = await batched_bulk_remove_folder(
            moved_ids,
            folder_token,
            scope,
          );

          if (undo_result.failed_ids.length === moved_ids.length) {
            throw new Error("undo folder move failed");
          }
          const restored_folders = previous_folders.filter(
            (f) => f.folder_token !== folder_token,
          );

          let undo_incomplete = undo_result.failed_ids.length > 0;

          for (const previous of restored_folders) {
            const restore_results = await restore_sent_state(
              sent_state,
              moved_ids,
              (ids, restore) =>
                batched_bulk_add_folder(ids, previous.folder_token, {
                  ...scope,
                  ...restore,
                }),
            );

            if (restore_results.some((r) => r.failed_ids.length > 0)) {
              undo_incomplete = true;
            }
          }
          for (const id of moved_ids) {
            emit_mail_item_updated({ id, folders: restored_folders });
          }
          if (is_inbox_like_view) {
            if (left_inbox) {
              adjust_stats_inbox(moved_ids.length);
            }
            stale_all_view_caches();
          }
          reindex_category_ids(moved_ids);
          emit_mail_stats_stale();
          emit_mail_soft_refresh();
          if (undo_incomplete) {
            throw new Error("undo folder move incomplete");
          }
        },
      });
    },
    [t, current_view, preferences.conversation_grouping],
  );

  const handle_drop_to_tag = useCallback(
    async (email_ids: string[], tag_token: string, tag_name: string) => {
      if (email_ids.length === 0) {
        show_toast(t("common.already_has_label", { label: tag_name }));

        return;
      }
      const result = await batched_bulk_add_tag(email_ids, tag_token);
      const tagged_ids = email_ids.filter(
        (id) => !result.failed_ids.includes(id),
      );

      if (tagged_ids.length === 0) {
        show_toast(t("common.failed_to_update_emails"), "error");

        return;
      }
      emit_mail_soft_refresh();
      show_action_toast({
        message: t("common.conversations_added_label", {
          count: tagged_ids.length,
          label: tag_name,
        }),
        action_type: "tag",
        email_ids: tagged_ids,
        on_undo: async () => {
          const undo_result = await batched_bulk_remove_tag(
            tagged_ids,
            tag_token,
          );

          emit_mail_soft_refresh();
          if (undo_result.failed_ids.length > 0) {
            throw new Error("undo label failed");
          }
        },
      });
    },
    [t],
  );

  use_document_title({ view: current_view });

  const open_mailto_draft = useCallback(
    (draft: MailtoDraft) => {
      open_compose_instance({
        id: "",
        version: 0,
        draft_type: "new",
        to_recipients: draft.to,
        cc_recipients: draft.cc,
        bcc_recipients: draft.bcc,
        subject: draft.subject,
        message: escape_mailto_body(draft.body),
        updated_at: new Date().toISOString(),
      });
    },
    [open_compose_instance],
  );

  useEffect(() => {
    const to_param = search_params.get("to");
    const is_compose_path = location.pathname === "/compose";

    if (!is_compose_path && !(to_param && /^\s*mailto:/i.test(to_param))) {
      return;
    }

    if (!to_param) {
      open_compose_instance();
      navigate("/", { replace: true });

      return;
    }

    const mailto_draft = /^\s*mailto:/i.test(to_param)
      ? parse_mailto_link(to_param)
      : null;

    if (mailto_draft) {
      open_mailto_draft(mailto_draft);
    } else {
      open_compose_instance(null, to_param);
    }
    navigate(is_compose_path ? "/" : location.pathname, { replace: true });
  }, [
    location.pathname,
    search_params,
    open_compose_instance,
    open_mailto_draft,
    navigate,
  ]);

  useEffect(
    () =>
      subscribe_mailto_drafts((draft) => {
        close_settings();
        open_mailto_draft(draft);
      }),
    [close_settings, open_mailto_draft],
  );

  useEffect(
    () =>
      subscribe_notification_opens((email_id) => {
        close_settings();
        open_message_in_view_mode(email_id, "inbox");
      }),
    [close_settings],
  );

  useEffect(() => {
    if (is_mobile) return;

    const handle_undo_send = (e: Event) => {
      const {
        pending,
        payload,
        restore_key,
        restore_owner,
        report_open,
        consume,
      } = (e as CustomEvent<UndoSendEvent>).detail;

      if (!pending) return;

      if (!payload && pending.is_restored) {
        consume?.();
        show_toast(t("common.scheduled_email_cancelled"));

        return;
      }

      const attachments = payload?.attachments?.length
        ? attachments_to_draft_data(payload.attachments)
        : undefined;

      const result = open_compose_instance({
        id: payload?.draft_id ?? "",
        version: payload?.draft_version ?? 0,
        draft_type: payload?.draft_type ?? "new",
        reply_to_id: payload?.reply_to_id,
        rfc_message_id: payload?.rfc_message_id,
        forward_from_id: payload?.forward_from_id,
        expires_at: payload?.expires_at,
        expiry_password: payload?.expiry_password,
        ...undone_send_fields(payload),
        thread_token: payload?.thread_token ?? pending.thread_token,
        to_recipients: payload?.to ?? pending.to ?? [],
        cc_recipients: payload?.cc ?? pending.cc ?? [],
        bcc_recipients: payload?.bcc ?? pending.bcc ?? [],
        subject: payload?.subject ?? pending.subject ?? "",
        message: payload?.body ?? pending.body ?? "",
        from_email: payload?.sender_email ?? pending.sender_email,
        updated_at: new Date().toISOString(),
        attachments,
        is_restored_send: payload?.restore_verbatim,
        is_plain_text: payload?.is_plain_text,
        restore_key,
        restore_owner,
      });

      report_open?.(result);
    };

    window.addEventListener("astermail:undo-send", handle_undo_send);
    announce_undo_send_consumer();

    return () =>
      window.removeEventListener("astermail:undo-send", handle_undo_send);
  }, [is_mobile, open_compose_instance, t]);

  useEffect(() => {
    const handle_forward_as_attachment = (e: Event) => {
      const detail = (e as CustomEvent<ForwardAsAttachmentDetail>).detail;

      if (!detail?.files?.length) return;
      close_settings();
      open_compose_instance(null, undefined, undefined, {
        initial_attachments: detail.files,
        initial_subject: detail.subject,
      });
    };

    window.addEventListener(
      FORWARD_AS_ATTACHMENT_EVENT,
      handle_forward_as_attachment,
    );

    return () =>
      window.removeEventListener(
        FORWARD_AS_ATTACHMENT_EVENT,
        handle_forward_as_attachment,
      );
  }, [close_settings, open_compose_instance]);

  useEffect(() => {
    const open_prefilled = (detail: pending_compose_detail) => {
      open_compose_instance({
        id: "",
        version: 0,
        draft_type: "new",
        to_recipients: detail.to,
        cc_recipients: detail.cc ?? [],
        bcc_recipients: detail.bcc ?? [],
        subject: detail.subject,
        message: detail.body,
        updated_at: new Date().toISOString(),
      });
    };

    const handle_prefilled_compose = (e: Event) => {
      open_prefilled((e as CustomEvent).detail as pending_compose_detail);
    };

    window.addEventListener(
      "aster:open-compose-prefilled",
      handle_prefilled_compose,
    );

    const pending = take_pending_compose();

    if (pending) open_prefilled(pending);

    return () =>
      window.removeEventListener(
        "aster:open-compose-prefilled",
        handle_prefilled_compose,
      );
  }, [open_compose_instance]);

  useEffect(() => {
    const nav_state = location.state as {
      search_query?: string;
      from_sender?: boolean;
    } | null;

    if (nav_state?.search_query) {
      const query = nav_state.search_query;

      set_popup_email_id(null);
      set_split_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      if (!nav_state.from_sender) {
        set_sender_subscription(null);
      }
      set_active_search_query(query);
    }
  }, [location.state, location.pathname]);

  useEffect(() => {
    const handle_search_closed = () => set_is_search_open(false);

    window.addEventListener("aster:search-closed", handle_search_closed);

    return () => {
      window.removeEventListener("aster:search-closed", handle_search_closed);
    };
  }, []);

  useEffect(() => {
    const handle_open_search_with_query = (e: Event) => {
      const custom_event = e as CustomEvent<{ query?: string }>;
      const query = (custom_event.detail?.query || "").trim();

      if (!query) {
        set_initial_search_query("");
        set_is_search_open(true);

        return;
      }

      set_is_search_open(false);
      set_initial_search_query(undefined);
      set_sender_subscription(null);
      set_popup_email_id(null);
      set_split_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_active_search_query(query);
    };

    const handle_internal_link = (e: Event) => {
      const custom_event = e as CustomEvent<{ path: string }>;
      const path = custom_event.detail?.path || "";

      if (path.startsWith("settings")) {
        const section = path.split("/")[1] as SettingsSection | undefined;

        open_settings_ref.current(section);
      }
    };

    const handle_open_compose_ghost = () => {
      close_settings();
      open_compose_instance(null, undefined, true);
    };

    window.addEventListener(
      "astermail:open-search-with-query",
      handle_open_search_with_query,
    );
    window.addEventListener("aster-internal-link", handle_internal_link);
    window.addEventListener(
      "astermail:open-compose-ghost",
      handle_open_compose_ghost,
    );

    return () => {
      window.removeEventListener(
        "astermail:open-search-with-query",
        handle_open_search_with_query,
      );
      window.removeEventListener("aster-internal-link", handle_internal_link);
      window.removeEventListener(
        "astermail:open-compose-ghost",
        handle_open_compose_ghost,
      );
    };
  }, [close_settings, open_compose_instance]);

  const handle_initial_query_consumed = useCallback(() => {
    set_initial_search_query(undefined);
  }, []);

  const handle_search_submit = useCallback((query: string) => {
    set_is_search_open(false);
    set_sender_subscription(null);
    if (query.trim().length === 0) {
      set_active_search_query(null);

      return;
    }
    set_active_search_query(query);
    set_search_nonce((prev) => prev + 1);
    set_popup_email_id(null);
    set_split_email_id(null);
    set_popup_scheduled(null);
    set_split_scheduled_data(null);
  }, []);

  const handle_sender_search = useCallback(
    (query: string, subscription: CachedSubscription) => {
      set_popup_email_id(null);
      set_split_email_id(null);
      set_popup_scheduled(null);
      set_split_scheduled_data(null);
      set_active_search_query(query);
      set_sender_subscription(subscription);
      navigate("/", { state: { search_query: query, from_sender: true } });
    },
    [navigate],
  );

  const handle_close_search_results = useCallback(() => {
    const was_from_subscriptions = !!sender_subscription;

    set_active_search_query(null);
    set_sender_subscription(null);

    if (was_from_subscriptions) {
      set_search_params({});
      navigate("/subscriptions");

      return;
    }
    if (location.search) {
      navigate({
        pathname: location.pathname,
        search: "",
        hash: location.hash,
      });
    }
  }, [set_search_params, sender_subscription, navigate, location]);

  const handle_search_result_click = useCallback(
    (id: string, row?: OpenedMailRow) => {
      on_user_opened_mail(id, {
        delay: preferences.mark_as_read_delay,
        conversation_grouping: preferences.conversation_grouping,
        row,
      });
      if (is_mobile) {
        navigate(`/email/${id}`);

        return;
      }
      if (use_popup_mode) {
        set_split_email_id(null);
        set_popup_email_id(id);
      } else {
        set_popup_email_id(null);
        set_split_email_id(id);
      }
      navigate(`${location.pathname}${location.search}#${id}`, {
        replace: location.hash.startsWith("#"),
      });
    },
    [
      is_mobile,
      use_popup_mode,
      navigate,
      location,
      preferences.mark_as_read_delay,
      preferences.conversation_grouping,
    ],
  );

  const handle_search_split_close = useCallback(() => {
    close_desktop_email_view();
  }, [close_desktop_email_view]);

  const is_input_modal_open = useMemo(() => {
    return (
      is_settings_route ||
      has_compose_instances ||
      is_reply_open ||
      is_forward_open ||
      is_search_open ||
      is_command_palette_open ||
      is_shortcuts_open
    );
  }, [
    is_settings_route,
    has_compose_instances,
    is_reply_open,
    is_forward_open,
    is_search_open,
    is_command_palette_open,
    is_shortcuts_open,
  ]);

  const has_viewed_email = !!(popup_email_id || split_email_id);
  const has_focused_email =
    focused_email_index >= 0 && focused_email_index < visible_email_ids.length;

  const focus_anchor_ref = useRef<string | null>(null);
  const visible_email_ids_ref = useRef(visible_email_ids);

  visible_email_ids_ref.current = visible_email_ids;
  const focused_index_ref = useRef(focused_email_index);

  focused_index_ref.current = focused_email_index;

  useEffect(() => {
    focus_anchor_ref.current =
      focused_email_index >= 0
        ? (visible_email_ids_ref.current[focused_email_index] ?? null)
        : null;
  }, [focused_email_index]);

  useEffect(() => {
    const anchor = focus_anchor_ref.current;

    if (!anchor) return;
    const anchored_index = visible_email_ids.indexOf(anchor);

    if (anchored_index !== -1) {
      set_focused_email_index(anchored_index);
    } else {
      const fallback_index = Math.min(
        focused_index_ref.current,
        visible_email_ids.length - 1,
      );

      focus_anchor_ref.current =
        fallback_index >= 0 ? visible_email_ids[fallback_index] : null;
    }
  }, [visible_email_ids]);

  const focused_email_id = has_focused_email
    ? visible_email_ids[focused_email_index]
    : null;

  const handle_keyboard_next = useCallback(() => {
    const last_id = visible_email_ids[visible_email_ids.length - 1];

    if (has_viewed_email) {
      handle_navigate_next();
    } else if (visible_email_ids.length > 0) {
      if (
        focused_index_ref.current === visible_email_ids.length - 1 &&
        request_more_rows()
      ) {
        defer_next(last_id, (next_id) => {
          const index = visible_email_ids_ref.current.indexOf(next_id);

          if (index !== -1) set_focused_email_index(index);
        });
      }
      set_focused_email_index((prev) => {
        if (prev < 0) return 0;

        return Math.min(prev + 1, visible_email_ids.length - 1);
      });
    }
  }, [has_viewed_email, handle_navigate_next, visible_email_ids, defer_next]);

  const handle_keyboard_prev = useCallback(() => {
    if (has_viewed_email) {
      handle_navigate_prev();
    } else if (visible_email_ids.length > 0) {
      set_focused_email_index((prev) => {
        if (prev < 0) return 0;

        return Math.max(prev - 1, 0);
      });
    }
  }, [has_viewed_email, handle_navigate_prev, visible_email_ids.length]);

  const handle_keyboard_open = useCallback(() => {
    if (has_viewed_email) return;

    if (focused_email_id) {
      handle_email_click(focused_email_id);
    } else if (visible_email_ids.length > 0) {
      set_focused_email_index(0);
      handle_email_click(visible_email_ids[0]);
    }
  }, [
    focused_email_id,
    has_viewed_email,
    handle_email_click,
    visible_email_ids,
  ]);

  const handle_keyboard_close = useCallback(() => {
    if (popup_email_id || split_email_id) {
      close_desktop_email_view();
    } else if (popup_scheduled) {
      set_popup_scheduled(null);
    } else if (split_scheduled_data) {
      set_split_scheduled_data(null);
    }
  }, [
    popup_email_id,
    split_email_id,
    popup_scheduled,
    split_scheduled_data,
    close_desktop_email_view,
  ]);

  const handle_keyboard_reply = useCallback(() => {
    if (!has_viewed_email) return;
    window.dispatchEvent(new CustomEvent("astermail:keyboard-reply"));
  }, [has_viewed_email]);

  const handle_keyboard_reply_all = useCallback(() => {
    if (!has_viewed_email) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-reply", {
        detail: { reply_all: true },
      }),
    );
  }, [has_viewed_email]);

  const handle_keyboard_forward = useCallback(() => {
    if (!has_viewed_email) return;
    window.dispatchEvent(new CustomEvent("astermail:keyboard-forward"));
  }, [has_viewed_email]);

  const get_target_email_id = useCallback((): string | null => {
    if (popup_email_id) return popup_email_id;
    if (split_email_id) return split_email_id;
    if (focused_email_id) return focused_email_id;

    return null;
  }, [popup_email_id, split_email_id, focused_email_id]);

  const handle_keyboard_archive = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-archive", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_delete = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-delete", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_spam = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-spam", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_star = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-star", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_mark_read = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-mark-read", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_mark_unread = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-mark-unread", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_snooze = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-snooze", { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_labels = useCallback(() => {
    const id = get_target_email_id();

    if (!id) return;
    window.dispatchEvent(
      new CustomEvent(KEYBOARD_LABELS_EVENT, { detail: { id } }),
    );
  }, [get_target_email_id]);

  const handle_keyboard_select = useCallback(() => {
    if (!focused_email_id) return;
    window.dispatchEvent(
      new CustomEvent("astermail:keyboard-select", {
        detail: { id: focused_email_id },
      }),
    );
  }, [focused_email_id]);

  const handle_keyboard_go = useCallback(
    (route: string) => {
      handle_header_view_change(route);
    },
    [handle_header_view_change],
  );

  use_keyboard_shortcuts({
    enabled: preferences.keyboard_shortcuts_enabled !== false,
    is_any_modal_open: is_input_modal_open,
    has_focused_email: has_focused_email || has_viewed_email,
    has_viewed_email,
    handlers: {
      on_next_email: handle_keyboard_next,
      on_prev_email: handle_keyboard_prev,
      on_open_email: handle_keyboard_open,
      on_close_viewer: handle_keyboard_close,
      on_compose: open_compose,
      on_reply: handle_keyboard_reply,
      on_reply_all: handle_keyboard_reply_all,
      on_forward: handle_keyboard_forward,
      on_archive: handle_keyboard_archive,
      on_delete: handle_keyboard_delete,
      on_spam: handle_keyboard_spam,
      on_toggle_star: handle_keyboard_star,
      on_mark_read: handle_keyboard_mark_read,
      on_mark_unread: handle_keyboard_mark_unread,
      on_snooze: handle_keyboard_snooze,
      on_labels: handle_keyboard_labels,
      on_select_email: handle_keyboard_select,
      on_go_inbox: () => handle_keyboard_go("/"),
      on_go_starred: () => handle_keyboard_go("/starred"),
      on_go_sent: () => handle_keyboard_go("/sent"),
      on_go_drafts: () => handle_keyboard_go("/drafts"),
      on_go_all: () => handle_keyboard_go("/all"),
      on_search: () => {
        set_is_search_open(true);
        window.dispatchEvent(new CustomEvent("aster:focus-search"));
      },
      on_command_palette: () => set_is_command_palette_open((open) => !open),
      on_show_shortcuts: () => set_is_shortcuts_open(true),
      on_lock_folders: () => {
        if (lock_all_folders() > 0) {
          show_toast(t("common.folders_locked_notice"), "success");
        }
      },
    },
  });

  const previous_view = useRef(current_view);

  useEffect(() => {
    const left_view = previous_view.current;

    previous_view.current = current_view;

    if (
      preferences.protected_folder_lock_mode === "on_leave" &&
      lock_folder_left_behind(left_view, current_view)
    ) {
      emit_folders_changed();
    }
  }, [current_view, preferences.protected_folder_lock_mode]);

  useEffect(() => {
    if (
      focused_email_index >= 0 &&
      focused_email_index >= visible_email_ids.length
    ) {
      set_focused_email_index(
        visible_email_ids.length > 0 ? visible_email_ids.length - 1 : -1,
      );
    }
  }, [visible_email_ids.length, focused_email_index]);

  return {
    is_settings_route,
    open_settings,
    close_settings,
    compose_instances,
    open_compose_instance,
    close_compose,
    toggle_minimize,
    is_reply_open,
    set_is_reply_open,
    is_forward_open,
    set_is_forward_open,
    reply_data,
    set_reply_data,
    forward_data,
    set_forward_data,
    edit_draft,
    is_mobile_sidebar_open,
    popup_email_id,
    set_popup_email_id,
    popup_scheduled,
    set_popup_scheduled,
    location,
    preferences,
    current_account_id,
    checkout_success,
    set_checkout_success,
    toggle_mobile_sidebar,
    handle_drop_to_folder,
    handle_drop_to_tag,
    open_compose,
    handle_reply,
    handle_draft_click,
    handle_scheduled_edit,
    handle_draft_cleared,
    split_email_id,
    set_split_email_id,
    preview_local_email,
    split_scheduled_data,
    set_split_scheduled_data,
    visible_email_ids,
    email_snooze_map,
    email_grouped_ids_map,
    email_label_hints_map,
    is_search_open,
    set_is_search_open,
    active_search_query,
    sender_subscription,
    set_sender_subscription,
    is_command_palette_open,
    set_is_command_palette_open,
    is_shortcuts_open,
    set_is_shortcuts_open,
    focused_email_id,
    initial_search_query,
    handle_email_list_change,
    current_email_index,
    can_go_prev,
    can_go_next,
    handle_navigate_prev,
    handle_navigate_next,
    use_popup_mode,
    handle_navigate_to,
    handle_auto_advance,
    handle_email_click,
    handle_split_close,
    handle_popup_close,
    handle_forward,
    handle_scheduled_click,
    handle_scheduled_popup_close,
    handle_split_scheduled_close,
    handle_sidebar_nav_click,
    handle_header_view_change,
    current_view,
    handle_initial_query_consumed,
    handle_search_submit,
    search_nonce,
    handle_sender_search,
    handle_close_search_results,
    handle_search_result_click,
    handle_search_split_close,
    show_rotation_modal,
    key_age_hours,
    key_fingerprint,
    rotation_removed_key_count,
    perform_rotation,
    close_rotation_modal,
    unsubscribe_sender,
    email_subject_map,
  };
}
