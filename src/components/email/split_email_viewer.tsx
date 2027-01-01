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
import {
  message_chip_tip,
  type MessageChipKind,
} from "@/components/email/message_chip_tip";
import type { ExternalContentReport } from "@/lib/html_sanitizer";

import { OpenSpamTag } from "@/components/email/open_spam_tag";
import { quotable_source } from "@/lib/html_text";
import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { ArrowsPointingOutIcon } from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Tooltip } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { OfflineCopyNotice } from "@/components/email/failed_open_pending_replies";
import { displayed_header } from "@/components/email/shared/displayed_header";
import { EncryptionInfoDropdown } from "@/components/common/encryption_info_dropdown";
import { SafetyNumberNotice } from "@/components/common/safety_number/safety_number_notice";
import { TrackingProtectionShield } from "@/components/email/tracking_protection_shield";
import {
  EmailTag,
  hex_to_variant,
  type TagIconName,
} from "@/components/ui/email_tag";
import { use_tags } from "@/hooks/use_tags";
import { use_remote_content_grants } from "@/hooks/use_remote_content_grants";
import { CONTENT_READY_FALLBACK_MS } from "@/components/email/sandboxed_email_renderer";
import { EmailOpenSkeleton } from "@/components/email/viewer_shared/email_open_skeleton";
import { use_preferences } from "@/contexts/preferences_context";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import {
  has_system_origin,
  is_system_email,
  is_spam_reportable,
} from "@/lib/utils";
import {
  use_email_viewer,
  type ReplyData,
  type ForwardData,
} from "@/components/email/use_email_viewer";
import { use_viewer_keyboard_actions } from "@/components/email/hooks/use_viewer_keyboard_actions";
import {
  ViewerToolbarActions,
  ViewerThreadContent,
  ViewerErrorState,
  get_external_content_mode,
} from "@/components/email/viewer_shared";
import { use_steady_open } from "@/components/email/viewer_shared/use_steady_open";
import { use_spam_confirm } from "@/components/email/use_spam_confirm";
import { use_block_sender_confirm } from "@/components/email/use_block_sender_confirm";
import {
  reportable_message,
  use_phishing_reported,
} from "@/components/email/viewer_shared/report_phishing";
import { set_forward_mail_id } from "@/services/forward_store";
import { remember_forward_from_message } from "@/components/email/delivery_reply_address";
import { use_message_labels } from "@/components/email/hooks/use_message_labels";
import { get_label_hints } from "@/stores/label_hints_store";
import { execute_unsubscribe } from "@/utils/unsubscribe_detector";
import { show_unsubscribe_toast } from "@/utils/unsubscribe_toast";
import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import {
  persist_unsubscribe,
  use_unsubscribed_senders,
} from "@/hooks/use_unsubscribed_senders";

export type SplitReplyData = ReplyData;
export type SplitForwardData = ForwardData;

import type { LocalEmailData } from "@/components/email/email_viewer_types";

import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";

interface SplitEmailViewerProps {
  email_id: string;
  local_email?: LocalEmailData;
  on_close: () => void;
  on_expand?: () => void;
  on_advance?: () => boolean;
  snoozed_until?: string;
  on_reply?: (data: SplitReplyData) => void;
  on_forward?: (data: SplitForwardData) => void;
  on_navigate_prev?: () => void;
  on_navigate_next?: () => void;
  can_go_prev?: boolean;
  can_go_next?: boolean;
  current_index?: number;
  total_count?: number;
  grouped_email_ids?: string[];
  folders?: { id: string; name: string; color: string; depth?: number }[];
  on_folder_toggle?: (folder_id: string) => void;
  on_move_out_of_bin?: () => void;
  on_snooze?: () => void;
  handles_keyboard_actions?: boolean;
  handles_unlisted_keyboard_actions?: boolean;
  label_hints?: {
    token: string;
    name: string;
    color?: string;
    icon?: string;
    show_icon?: boolean;
    kind?: MessageChipKind;
  }[];
}

export function SplitEmailViewer({
  email_id,
  local_email,
  on_close,
  on_expand,
  on_advance,
  snoozed_until: _snoozed_until,
  on_reply,
  on_forward,
  on_navigate_prev,
  on_navigate_next,
  can_go_prev = false,
  can_go_next = false,
  current_index,
  total_count,
  grouped_email_ids,
  folders,
  on_folder_toggle,
  on_move_out_of_bin,
  on_snooze,
  handles_keyboard_actions = false,
  handles_unlisted_keyboard_actions = false,
  label_hints,
}: SplitEmailViewerProps): React.ReactElement {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const { is_unsubscribed, mark_unsubscribed } = use_unsubscribed_senders();
  const { get_tag_by_token } = use_tags();
  const { request_spam, spam_confirm_dialog } = use_spam_confirm();
  const { request_block_sender, block_sender_dialog } =
    use_block_sender_confirm();
  const viewer = use_email_viewer({
    email_id,
    local_email,
    on_dismiss: on_close,
    on_advance,
    on_reply,
    on_forward,
    use_refresh_listener: !local_email,
    grouped_email_ids,
    keep_open_on_unread: true,
  });
  const {
    labels,
    tokens: label_tokens,
    is_hint_visible,
  } = use_message_labels({
    email_id,
    mail_item: viewer.mail_item,
    grouped_email_ids,
    label_hints,
  });
  const phishing_target = reportable_message(
    viewer.thread_messages,
    email_id,
    viewer.current_user_email,
  );
  const phishing_target_reported = use_phishing_reported(phishing_target?.id);

  use_viewer_keyboard_actions({
    enabled: handles_keyboard_actions,
    handles_unlisted: handles_unlisted_keyboard_actions,
    email_id,
    viewer,
    request_spam,
    on_snooze,
  });

  const label_chips = useMemo(() => {
    const seen = new Set<string>();
    const from_item: {
      token: string;
      name: string;
      color?: string;
      icon?: string;
      show_icon: boolean;
      kind: MessageChipKind;
    }[] = [];

    for (const f of viewer.mail_item?.labels ?? []) {
      if (f.name && !seen.has(f.token)) {
        seen.add(f.token);
        from_item.push({
          token: f.token,
          name: f.name,
          color: f.color as string | undefined,
          icon: f.icon,
          show_icon: true,
          kind: "folder",
        });
      }
    }
    for (const f of viewer.mail_item?.folders ?? []) {
      if (f.name && !seen.has(f.token)) {
        seen.add(f.token);
        from_item.push({
          token: f.token,
          name: f.name,
          color: (f.color as string | undefined) || "#3b82f6",
          icon: f.icon || "folder",
          show_icon: true,
          kind: "folder",
        });
      }
    }
    for (const token of label_tokens) {
      const tag = get_tag_by_token(token);

      if (tag?.name && !seen.has(token)) {
        seen.add(token);
        from_item.push({
          token,
          name: tag.name,
          color: tag.color,
          icon: tag.icon,
          show_icon: true,
          kind: "label",
        });
      }
    }
    const resolved =
      from_item.length === 0
        ? (label_hints?.length
            ? label_hints
            : get_label_hints(email_id)
          ).filter(is_hint_visible)
        : [
            ...from_item,
            ...(label_hints ?? []).filter(
              (hint) => !seen.has(hint.token) && is_hint_visible(hint),
            ),
          ];

    if (viewer.email && is_system_email(viewer.email)) {
      return [
        {
          token: "__system__",
          name: t("common.system"),
          color: "#3b82f6",
          icon: "info",
          show_icon: true,
          kind: "system" as const,
        },
        ...resolved,
      ];
    }

    return resolved;
  }, [
    viewer.mail_item?.labels,
    viewer.mail_item?.folders,
    label_tokens,
    is_hint_visible,
    label_hints,
    get_tag_by_token,
    viewer.email,
    email_id,
    t,
  ]);

  const [content_ready, set_content_ready] = useState(false);
  const content_ready_email_ref = useRef(email_id);

  if (content_ready_email_ref.current !== email_id) {
    content_ready_email_ref.current = email_id;
    if (content_ready) set_content_ready(false);
  }

  useEffect(() => {
    const mark_ready = () => set_content_ready(true);
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;

      if (detail && detail !== email_id) return;

      mark_ready();
    };

    window.addEventListener("astermail:iframe-ready", handler);
    const fallback_timer = window.setTimeout(
      mark_ready,
      CONTENT_READY_FALLBACK_MS,
    );

    return () => {
      window.removeEventListener("astermail:iframe-ready", handler);
      window.clearTimeout(fallback_timer);
    };
  }, [email_id]);

  const prev_email_id_ref = useRef(email_id);
  const [external_content_state, set_external_content_state] = useState<{
    mode: "blocked" | "loaded" | "dismissed";
    report: ExternalContentReport | null;
  }>(() => {
    const cached = get_external_content_mode(email_id);

    return { mode: cached || "blocked", report: null };
  });
  const { remote_content_grants, grant_remote_content } =
    use_remote_content_grants(email_id);

  if (prev_email_id_ref.current !== email_id) {
    prev_email_id_ref.current = email_id;
    const cached = get_external_content_mode(email_id);

    set_external_content_state({ mode: cached || "blocked", report: null });
  }

  const handle_external_content_detected = useCallback(
    (report: ExternalContentReport) => {
      if (report.blocked_count > 0) {
        set_external_content_state((prev) => {
          if (prev.mode === "loaded") return prev;
          const merged_report: ExternalContentReport = prev.report
            ? {
                has_remote_images:
                  prev.report.has_remote_images || report.has_remote_images,
                has_remote_fonts:
                  prev.report.has_remote_fonts || report.has_remote_fonts,
                has_remote_css:
                  prev.report.has_remote_css || report.has_remote_css,
                has_tracking_pixels:
                  prev.report.has_tracking_pixels || report.has_tracking_pixels,
                blocked_count: prev.report.blocked_count + report.blocked_count,
                blocked_items: [
                  ...(prev.report.blocked_items || []),
                  ...(report.blocked_items || []),
                ],
                cleaned_links: [
                  ...(prev.report.cleaned_links || []),
                  ...(report.cleaned_links || []),
                ],
              }
            : report;

          return { mode: "blocked", report: merged_report };
        });
      }
    },
    [],
  );

  const handle_unsubscribe = useCallback(async (): Promise<
    "success" | "manual"
  > => {
    const email = viewer.email;

    if (!email?.unsubscribe_info?.has_unsubscribe) return "success";
    if (is_system_email(email)) return "success";

    const info = email.unsubscribe_info;

    try {
      const result = await execute_unsubscribe(
        info,
        build_unsubscribe_delivery(viewer.mail_item, email),
      );

      const record = () =>
        persist_unsubscribe(email.sender_email, email.sender || "", {
          unsubscribe_link: info.unsubscribe_link,
          list_unsubscribe_header: info.list_unsubscribe_header,
        });

      show_unsubscribe_toast({
        outcome: result,
        info,
        t,
        on_page_opened: record,
      });

      if (result === "api") {
        mark_unsubscribed(email.sender_email);
        record();

        return "success";
      }

      return "manual";
    } catch {
      show_unsubscribe_toast({ outcome: "error", info, t });

      return "manual";
    }
  }, [viewer.email, viewer.mail_item, t, mark_unsubscribed]);

  const external_content_mode =
    external_content_state.mode === "loaded" ? "always" : undefined;

  useEffect(() => {
    if (viewer.email?.thread_token) {
      const cached = get_external_content_mode(email_id);

      if (cached === "loaded") {
        set_external_content_state((prev) =>
          prev.mode === "loaded" ? prev : { mode: "loaded", report: null },
        );
      }
    }
  }, [email_id, viewer.email?.thread_token]);

  useEffect(() => {
    const handle_keyboard_forward = () => {
      if (!on_forward || !viewer.email) return;
      const delivered_messages = viewer.thread_messages.filter(
        (message) => !message.is_sending,
      );
      const last_msg =
        delivered_messages.length > 0
          ? delivered_messages[delivered_messages.length - 1]
          : null;

      if (last_msg) {
        set_forward_mail_id(last_msg.id);
        remember_forward_from_message(
          last_msg,
          last_msg.id === viewer.mail_item?.id
            ? viewer.mail_item?.routing_token
            : undefined,
        );
        on_forward({
          sender_name: last_msg.sender_name,
          sender_email: last_msg.sender_email,
          sender_avatar: "",
          email_subject: last_msg.subject,
          email_body: quotable_source(last_msg),
          email_timestamp: new Date(last_msg.timestamp).toLocaleString(
            app_locale(),
            { timeZone: get_display_time_zone() },
          ),
          original_mail_id: last_msg.id,
        });
      }
    };

    window.addEventListener(
      "astermail:keyboard-forward",
      handle_keyboard_forward,
    );

    return () => {
      window.removeEventListener(
        "astermail:keyboard-forward",
        handle_keyboard_forward,
      );
    };
  }, [
    viewer.thread_messages,
    viewer.email,
    viewer.mail_item?.id,
    viewer.mail_item?.routing_token,
    on_reply,
    on_forward,
    preferences.default_reply_behavior,
  ]);

  const email = viewer.is_content_current ? viewer.email : null;
  const header_email = email
    ? displayed_header(email, viewer.thread_messages)
    : email;

  const show_content_skeleton =
    (!content_ready || viewer.is_loading || !email) && !viewer.error;

  const steady = use_steady_open(
    !!email && !viewer.is_loading,
    email ? (
      <ViewerToolbarActions
        labels={labels}
        show_nav
        show_read_toggle
        button_px={36}
        button_size="h-9 w-9"
        can_go_next={can_go_next}
        can_go_prev={can_go_prev}
        current_index={current_index}
        dropdown_align="start"
        email={email}
        folders={folders}
        icon_size="w-5 h-5"
        is_archive_loading={viewer.is_archive_loading}
        is_archived={email.is_archived === true}
        is_pin_loading={viewer.is_pin_loading}
        is_pinned={viewer.is_pinned}
        is_read={viewer.is_read}
        is_spam={viewer.mail_item?.is_spam === true}
        is_spam_loading={viewer.is_spam_loading}
        is_trash_loading={viewer.is_trash_loading}
        mail_item={viewer.mail_item}
        on_archive={viewer.handle_archive}
        on_block_sender_on_alias={
          viewer.show_block_sender_on_alias
            ? viewer.handle_block_sender_on_alias
            : undefined
        }
        on_folder_toggle={on_folder_toggle}
        on_move_out_of_bin={on_move_out_of_bin}
        on_navigate_next={on_navigate_next}
        on_navigate_prev={on_navigate_prev}
        on_not_spam={viewer.handle_not_spam}
        on_report_phishing={
          phishing_target
            ? () =>
                request_spam(
                  () =>
                    viewer.handle_per_message_report_phishing(phishing_target),
                  phishing_target.is_spam === true,
                )
            : undefined
        }
        is_phishing_reported={phishing_target_reported}
        on_pin_toggle={viewer.handle_pin_toggle}
        on_print={viewer.handle_print}
        on_read_toggle={viewer.handle_read_toggle}
        on_snooze={on_snooze}
        on_spam={
          viewer.mail_item?.item_type === "sent" ||
          !is_spam_reportable(viewer.mail_item ?? {})
            ? undefined
            : () => request_spam(viewer.handle_spam)
        }
        on_trash={viewer.handle_trash}
        on_unarchive={viewer.handle_unarchive}
        on_unsubscribe={viewer.handle_unsubscribe}
        show_block_sender_on_alias={viewer.show_block_sender_on_alias}
        show_pin={false}
        thread_expand_state={viewer.thread_expand_state}
        thread_list_ref={viewer.thread_list_ref}
        thread_messages={viewer.thread_messages}
        total_count={total_count}
      />
    ) : null,
  );

  if (viewer.error || (!viewer.email && !viewer.is_loading)) {
    return (
      <div className="flex flex-col h-full bg-surf-primary">
        <div className="flex items-center justify-between px-4 py-3 border-b border-edge-primary">
          <span className="text-sm font-medium text-txt-primary">
            {t("common.error_label")}
          </span>
          <Tooltip tip={t("common.close")}>
            <button
              aria-label={t("common.close")}
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary"
              type="button"
              onClick={on_close}
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </Tooltip>
        </div>
        <ViewerErrorState
          decrypt_failed={viewer.decrypt_failed}
          message_created_at={viewer.decrypt_failed_created_at}
          payload_unavailable={viewer.payload_unavailable}
          email_id={email_id}
          error={viewer.error}
          on_dismiss={on_close}
          on_retry={viewer.retry_load}
        />
      </div>
    );
  }

  const viewer_content = (
    <div className="flex flex-col h-full bg-surf-primary" data-reading-pane="">
      <div
        ref={steady.toolbar_ref}
        className="flex items-center gap-1 px-2 @md:px-3 box-content min-h-[52px] border-b border-edge-primary flex-shrink-0"
      >
        {steady.toolbar ?? (
          <div className="flex items-center gap-1 flex-shrink-0"></div>
        )}

        <div data-toolbar-persist data-toolbar-space className="flex-1" />

        {on_expand && (
          <Tooltip tip={t("mail.open_full_view")}>
            <button
              aria-label={t("mail.open_full_view")}
              data-toolbar-persist
              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary"
              onClick={on_expand}
            >
              <ArrowsPointingOutIcon className="w-5 h-5" />
            </button>
          </Tooltip>
        )}

        <Tooltip tip={t("common.close")}>
          <button
            aria-label={t("common.close")}
            data-toolbar-persist
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-[color-mix(in_srgb,var(--text-primary)_8%,transparent)] hover:text-txt-primary"
            type="button"
            onClick={on_close}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </Tooltip>
      </div>
      {viewer.is_offline_copy && <OfflineCopyNotice />}

      <div className="relative flex-1 min-h-0">
        {show_content_skeleton && (
          <EmailOpenSkeleton
            is_message_shown={steady.is_message_uncovered}
            reveal_delay_ms={steady.skeleton_delay_ms}
            variant="split"
          />
        )}
        <div
          className="isolate h-full overflow-y-auto viewer_scroll"
          data-key-scroll="message"
        >
          {email && header_email && (
            <div className="w-full py-2 @md:py-3">
              <div className="px-3 @md:px-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 mb-3">
                <h1 className="text-lg @md:text-xl @2xl:text-2xl font-bold leading-[1.3] text-txt-primary break-words">
                  <span
                    className="inline-flex items-center gap-1 me-1.5"
                    style={{ verticalAlign: "-0.15em" }}
                  >
                    <EncryptionInfoDropdown
                      e2e_verified={!!header_email.e2e_verified}
                      sender_bound={!!header_email.e2e_sender_bound}
                      details_sealed={!!header_email.e2e_details_sealed}
                      sent_encryption_scope={header_email.sent_encryption_scope}
                      has_pq_protection={viewer.has_pq_protection}
                      has_recipient_key={viewer.has_recipient_key}
                      is_external={viewer.is_external}
                      is_received={viewer.mail_item?.item_type === "received"}
                      system_origin={has_system_origin(header_email)}
                      sender_verification={header_email.sender_verification}
                      size={18}
                    />
                    <SafetyNumberNotice
                      email={header_email.sender_email}
                      name={header_email.sender}
                    />
                    {external_content_state.report && (
                      <TrackingProtectionShield
                        report={external_content_state.report}
                        size={18}
                      />
                    )}
                  </span>
                  {header_email.subject || t("mail.no_subject")}
                </h1>
                {viewer.mail_item?.is_spam === true && (
                  <OpenSpamTag
                    dmarc_result={viewer.mail_item.dmarc_result}
                    raw_headers={header_email.raw_headers}
                  />
                )}
                {label_chips.map((chip) => (
                  <EmailTag
                    key={chip.token}
                    className="mail_label_open flex-shrink-0 select-none"
                    custom_color={chip.color}
                    icon={(chip.icon as TagIconName) || "folder"}
                    label={chip.name}
                    show_icon={chip.show_icon}
                    tip={message_chip_tip(t, chip.kind, chip.name)}
                    variant={
                      chip.color ? hex_to_variant(chip.color) : "neutral"
                    }
                  />
                ))}
              </div>

              <ViewerThreadContent
                conversation_size={viewer.conversation_size}
                current_user_email={viewer.current_user_email}
                email={email}
                external_content_mode={external_content_mode}
                remote_content_grants={remote_content_grants}
                on_archive={viewer.handle_per_message_archive}
                on_draft_saved={viewer.handle_draft_saved}
                on_edit_thread_draft={viewer.handle_edit_thread_draft}
                on_external_content_detected={handle_external_content_detected}
                on_forward={viewer.handle_per_message_forward}
                on_load_external_content={grant_remote_content}
                has_older_messages={viewer.has_older_messages}
                is_loading_older={viewer.is_loading_older}
                on_load_older={viewer.load_older_messages}
                on_manual_unsubscribed={() => {
                  if (!email) return;
                  persist_unsubscribe(email.sender_email, email.sender || "", {
                    unsubscribe_link: email.unsubscribe_info?.unsubscribe_link,
                    list_unsubscribe_header:
                      email.unsubscribe_info?.list_unsubscribe_header,
                  });
                }}
                on_not_spam={
                  viewer.mail_item?.is_spam
                    ? viewer.handle_per_message_not_spam
                    : undefined
                }
                on_spam={
                  viewer.mail_item?.is_spam
                    ? undefined
                    : (msg) =>
                        request_spam(() => viewer.handle_per_message_spam(msg))
                }
                on_print={viewer.handle_per_message_print}
                on_reply={viewer.handle_per_message_reply}
                on_reply_all={viewer.handle_per_message_reply_all}
                on_block_sender={request_block_sender}
                on_report_phishing={(msg) =>
                  request_spam(
                    () => viewer.handle_per_message_report_phishing(msg),
                    msg.is_spam === true,
                  )
                }
                on_thread_draft_deleted={viewer.handle_thread_draft_deleted}
                on_thread_expand_state_change={
                  viewer.handle_thread_expand_state_change
                }
                on_toggle_message_read={viewer.handle_toggle_message_read}
                on_trash={viewer.handle_per_message_trash}
                on_unsubscribe={
                  email.unsubscribe_info?.has_unsubscribe &&
                  !is_system_email(email) &&
                  !is_unsubscribed(email.sender_email)
                    ? handle_unsubscribe
                    : undefined
                }
                on_view_source={viewer.handle_per_message_view_source}
                pending_thread_count={viewer.pending_thread_count}
                size_bytes={viewer.mail_item?.metadata?.size_bytes}
                thread_draft={viewer.thread_draft}
                thread_list_ref={viewer.thread_list_ref}
                thread_messages={viewer.thread_messages}
                thread_sanitized={viewer.thread_sanitized}
                unsubscribe_sender={email.sender_email}
                unsubscribe_url={email.unsubscribe_info?.unsubscribe_link}
              />
            </div>
          )}
        </div>
      </div>
      {spam_confirm_dialog}
      {block_sender_dialog}
      {viewer.permanent_delete_dialog}
    </div>
  );

  return (
    <SenderLogoBoundary allowed={sender_logo_auth_ok(viewer.mail_item)}>
      {viewer_content}
    </SenderLogoBoundary>
  );
}
