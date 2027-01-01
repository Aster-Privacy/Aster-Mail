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

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { OpenSpamTag } from "@/components/email/open_spam_tag";
import { StarIcon } from "@/components/icons/theme_icons";
import { StarIcon as StarSolidIcon } from "@heroicons/react/24/solid";

import { Island, PillButton } from "@aster/ui";

import { MobileThreadMessage } from "./mobile_thread_message";
import {
  MobileUnsubscribeBanner,
  MobileExternalContentBanner,
} from "./mobile_detail_banners";
import { MobileToolbar } from "./mobile_detail_toolbar";
import {
  MobileActionMenuSheet,
  MobileViewSourceSheet,
  MobileSnoozeSheet,
  MobileToolbarCustomizerSheet,
  MobileMessageDetailsSheet,
} from "./mobile_detail_sheets";
import { MobileTranslateSheet } from "./mobile_translate_sheet";
import { swipe_nav_state } from "./mobile_mail_detail_swipe";
import { use_mobile_mail_detail } from "./use_mobile_mail_detail";

import { build_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import { MobileHeader } from "@/components/mobile/mobile_header";
import { displayed_header } from "@/components/email/shared/displayed_header";
import { invite_sender_proof } from "@/components/email/shared/sender_identity_carry";
import { CalendarInviteCard } from "@/components/email/banners/calendar_invite_card";
import { VerificationCodeCard } from "@/components/email/banners/verification_code_card";
import { copied_code_message_from_reader } from "@/services/copied_code_read";
import { use_email_extraction } from "@/components/email/hooks/use_email_extraction";
import { Skeleton } from "@/components/ui/skeleton";
import { open_block_sender_dialog } from "@/components/modals/block_sender_dialog_host";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { is_unsolicited_conversation } from "@/lib/alias_sender_match";
import { safe_sender_name } from "@/lib/sender_trust_store";
import { has_remote_content_grant } from "@/lib/remote_content_grants";
import { allows_remote_image_grant } from "@/lib/remote_content_policy";
import { open_settings_target, SETTINGS_ANCHORS } from "@/lib/settings_links";
import { SenderLogoBoundary } from "@/contexts/sender_logo_context";
import {
  can_move_to_category,
  mail_item_move_item,
  move_items_to_category,
} from "@/components/email/inbox/category_move";
import { use_category_tab_options } from "@/components/email/inbox/category_move_menu";
import { MobileCategorySheet } from "@/components/mobile/mobile_category_sheet";
import { MobileLabelSheet } from "@/components/mobile/mobile_label_sheet";
import { MobileLabelChips } from "@/components/mobile/mobile_label_chips";
import { open_create_tag_modal } from "@/components/tags/create_tag_modal_host";
import { use_message_labels } from "@/components/email/hooks/use_message_labels";
import { tags_from_tokens } from "@/components/search/search_results_page/selection_membership";
import { use_tags } from "@/hooks/use_tags";
import { displayed_category } from "@/services/effective_category";
import {
  can_report_phishing,
  use_phishing_reported,
} from "@/components/email/viewer_shared/report_phishing";
import { same_address_ignoring_dots } from "@/utils/address_dots";
import { use_trust_image_domain } from "@/hooks/use_image_domain_trust";
import { has_sender_identity_doubt, is_spam_reportable } from "@/lib/utils";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";
import { use_can_translate } from "@/components/email/translation_request_store";

function open_image_loading_settings() {
  open_settings_target({
    section: "security",
    anchor: SETTINGS_ANCHORS.images,
  });
}

function MobilePendingMessageRow() {
  return (
    <Island aria-hidden="true" className="overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        <Skeleton className="block h-8 w-8 shrink-0 !rounded-full" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center text-[14px]">
            <Skeleton className="block h-3.5 w-full max-w-[140px] !rounded-[var(--aster-radius-item)]" />
            &nbsp;
          </div>
          <div className="flex items-center text-[13px]">
            <Skeleton className="block h-3 w-full max-w-[60%] !rounded-[var(--aster-radius-item)]" />
            &nbsp;
          </div>
        </div>
        <div className="h-9 w-9 shrink-0" />
      </div>
    </Island>
  );
}

function MobileMailDetail() {
  const trust_image_domain = use_trust_image_domain();
  const {
    detail,
    format_email_detail,
    reduce_motion,
    t,
    preferences,
    update_preference,
    request_spam,
    spam_confirm_dialog,
    is_starred,
    is_pinned,
    expanded_ids,
    menu_message,
    set_menu_message,
    menu_source,
    set_menu_source,
    view_source_message,
    set_view_source_message,
    pending_external_content_report,
    record_external_content_report,
    offered_image_domains,
    record_image_domain_offer,
    remote_content_grants,
    lockdown_active,
    show_toolbar_customizer,
    set_show_toolbar_customizer,
    subject_expanded,
    set_subject_expanded,
    show_snooze_sheet,
    set_show_snooze_sheet,
    set_snooze_target_id,
    details_message,
    set_details_message,
    first_unread_ref,
    opened_message_ref,
    scroll_ref,
    display_messages,
    live_menu_message,
    pending_thread_count,
    pending_row_count,
    first_unread_id,
    handle_back,
    handle_toggle_expand,
    handle_toggle_star,
    handle_toggle_pin,
    is_archived,
    is_trashed,
    handle_archive,
    handle_delete,
    show_delete_confirm,
    set_show_delete_confirm,
    confirm_permanent_delete,
    handle_spam,
    handle_not_spam,
    handle_print,
    dispatch_compose,
    is_dark_mode_message,
    is_dark_mode_opted_out,
    handle_toggle_dark_mode,
    handle_toggle_all_dark_mode,
    handle_view_source,
    menu_plain_view,
    handle_toggle_plain_view,
    handle_translate,
    handle_report_phishing,
    handle_menu_archive,
    handle_menu_trash,
    handle_menu_reply,
    handle_menu_reply_all,
    handle_menu_forward,
    handle_copy_message_id,
    handle_snooze,
    handle_unsnooze,
    handle_load_external_content,
    handle_touch_start,
    handle_touch_move,
    handle_touch_end,
    get_last_message,
  } = use_mobile_mail_detail();
  const [show_category_sheet, set_show_category_sheet] = useState(false);
  const [show_label_sheet, set_show_label_sheet] = useState(false);
  const { state: tags_state } = use_tags();
  const { labels, tokens: label_tokens } = use_message_labels({
    email_id: detail.email?.id,
    mail_item: detail.mail_item,
  });
  const labels_ref = useRef(labels);

  labels_ref.current = labels;

  const label_chips = useMemo(
    () =>
      tags_from_tokens(
        label_tokens,
        new Map(tags_state.tags.map((tag) => [tag.tag_token, tag])),
      ),
    [label_tokens, tags_state.tags],
  );
  const [translate_id, set_translate_id] = useState<string | null>(null);
  const category_options = use_category_tab_options();
  const category_item =
    preferences.inbox_categories_enabled !== false &&
    category_options.length > 1 &&
    detail.mail_item &&
    can_move_to_category(detail.mail_item)
      ? detail.mail_item
      : null;
  const snoozed_item =
    detail.mail_item?.snoozed_until &&
    Date.parse(detail.mail_item.snoozed_until) > Date.now()
      ? detail.mail_item
      : null;
  const open_mail_reportable = is_spam_reportable({
    system_origin:
      detail.mail_item?.system_origin ?? detail.email?.system_origin,
    is_external: detail.mail_item?.is_external ?? detail.email?.is_external,
    sender_identity: detail.email?.sender_identity,
  });
  const can_toggle_spam = !!detail.mail_item?.is_spam || open_mail_reportable;
  const menu_is_reportable =
    !!live_menu_message &&
    is_spam_reportable(live_menu_message) &&
    can_report_phishing(
      live_menu_message.item_type,
      same_address_ignoring_dots(
        live_menu_message.sender_email,
        detail.current_user_email ?? "",
      ),
    );
  const menu_is_translatable = use_can_translate(live_menu_message?.id ?? "");
  const menu_is_reported = use_phishing_reported(live_menu_message?.id);
  const code_extraction = use_email_extraction(
    detail.email
      ? {
          email_id: detail.email.id,
          subject: detail.email.subject ?? "",
          body_text: detail.email.body ?? "",
          body_html: detail.email.html_content,
          from_email: detail.email.sender_email ?? "",
          from_name: detail.email.sender ?? "",
        }
      : null,
  );

  if (detail.error) {
    return (
      <div className="flex h-full flex-col">
        <MobileHeader on_back={handle_back} title="" />
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8">
          <p className="text-center text-[15px] text-[var(--text-muted)]">
            {detail.error}
          </p>
          <PillButton
            size="sm"
            type="button"
            onClick={() => {
              void detail.fetch_email();
            }}
          >
            {detail.t("common.retry")}
          </PillButton>
        </div>
      </div>
    );
  }

  if (detail.is_loading || !detail.email) {
    return (
      <div className="flex h-full flex-col">
        <MobileHeader on_back={handle_back} title="" />
        <div className="flex-1 space-y-4 px-4 pt-4">
          <div className="flex items-start gap-3">
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4 rounded" />
              <Skeleton className="h-3 w-1/2 rounded" />
            </div>
          </div>
          <div className="space-y-3 pt-4">
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-5/6 rounded" />
            <Skeleton className="h-4 w-4/6 rounded" />
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-3/4 rounded" />
            <Skeleton className="h-4 w-2/3 rounded" />
          </div>
        </div>
      </div>
    );
  }

  const email = detail.email;
  const header_email = displayed_header(email, detail.thread_messages);
  const starred = is_starred ?? email.is_starred;
  const pinned = is_pinned ?? email.is_pinned ?? false;
  const thread_count = display_messages.length + pending_thread_count;
  const is_desc = preferences.conversation_order === "desc";
  const is_unsolicited = is_unsolicited_conversation(
    display_messages,
    detail.conversation_size,
    preferences.conversation_grouping,
  );
  const image_grant_allowed = allows_remote_image_grant(preferences);
  const pending_rows = Array.from({ length: pending_row_count }, (_, idx) => (
    <MobilePendingMessageRow key={`pending_${idx}`} />
  ));

  const entrance_x =
    swipe_nav_state.direction === "right"
      ? -60
      : swipe_nav_state.direction === "left"
        ? 60
        : 0;
  const had_swipe = !!swipe_nav_state.direction;

  if (swipe_nav_state.direction) swipe_nav_state.direction = null;

  const detail_content = (
    <motion.div
      key={detail.email_id}
      animate={{ opacity: 1, x: 0 }}
      className="flex h-full flex-col"
      data-reading-pane=""
      initial={reduce_motion ? false : { opacity: 0, x: entrance_x }}
      transition={
        reduce_motion
          ? { duration: 0 }
          : {
              duration: had_swipe ? 0.12 : 0.15,
              ease: had_swipe ? [0.2, 0.9, 0.3, 1] : "easeOut",
            }
      }
    >
      <MobileHeader
        on_back={handle_back}
        right_actions={
          <div className="flex items-center gap-1">
            <button
              aria-label={t(starred ? "mail.unstar" : "mail.star")}
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={handle_toggle_star}
            >
              {starred ? (
                <StarSolidIcon className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              ) : (
                <StarIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        }
        title=""
      />

      <div
        ref={scroll_ref}
        className="flex-1 overflow-y-auto"
        onTouchEnd={handle_touch_end}
        onTouchMove={handle_touch_move}
        onTouchStart={handle_touch_start}
      >
        <div className="px-4 pt-2 pb-1" dir="auto">
          <button
            aria-expanded={subject_expanded}
            className={`text-[18px] font-semibold leading-snug text-[var(--text-primary)] text-start w-full ${subject_expanded ? "" : "truncate"}`}
            type="button"
            onClick={() => set_subject_expanded((prev) => !prev)}
          >
            {header_email.subject || t("mail.no_subject")}
          </button>
          <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
            {thread_count}{" "}
            {thread_count === 1
              ? t("mail.message_label")
              : t("mail.messages_label")}
          </p>
          {detail.mail_item?.is_spam === true && (
            <div className="mt-1.5 flex">
              <OpenSpamTag
                dmarc_result={detail.mail_item.dmarc_result}
                raw_headers={header_email.raw_headers}
              />
            </div>
          )}
          <MobileLabelChips show_all className="mt-1.5" tags={label_chips} />
        </div>

        <VerificationCodeCard
          body_html={email.html_content}
          body_text={email.body}
          className="mx-3 mt-1 mb-3"
          code={code_extraction?.verification_code}
          email_id={email.id}
          is_spam={!!detail.mail_item?.is_spam}
          read_target={copied_code_message_from_reader({
            id: email.id,
            is_read: email.is_read,
            thread_token: detail.mail_item?.thread_token,
            thread_messages: detail.thread_messages,
            pending_count: pending_thread_count,
          })}
          sender_email={email.sender_email}
          sender_name={email.sender}
        />

        {email.unsubscribe_info?.has_unsubscribe && (
          <MobileUnsubscribeBanner
            delivery={build_unsubscribe_delivery(detail.mail_item, email)}
            email={email}
            t={detail.t}
          />
        )}

        <CalendarInviteCard
          attachments={email.attachments}
          body={email.body}
          className="mx-3 mt-1 mb-3"
          email_id={email.id}
          has_attachment={email.has_attachment}
          html_content={email.html_content}
          sender_email={email.sender_email}
          {...invite_sender_proof(display_messages, email)}
        />

        <div className="mx-3 mt-1 mb-6 flex flex-col gap-2">
          {!is_desc && pending_rows}
          {(preferences.conversation_order === "desc"
            ? [...display_messages].reverse()
            : display_messages
          ).map((msg) => (
            <Island
              key={msg.id}
              ref={
                msg.id === first_unread_id || msg.id === detail.email_id
                  ? (el: HTMLDivElement | null) => {
                      if (msg.id === first_unread_id) {
                        first_unread_ref.current = el;
                      }
                      if (msg.id === detail.email_id) {
                        opened_message_ref.current = el;
                      }
                    }
                  : undefined
              }
              className="overflow-hidden"
            >
              {!lockdown_active &&
                expanded_ids.has(msg.id) &&
                pending_external_content_report(msg.id) && (
                  <MobileExternalContentBanner
                    image_domain={offered_image_domains.get(msg.id)}
                    on_load={
                      image_grant_allowed
                        ? () => handle_load_external_content(msg.id)
                        : undefined
                    }
                    on_open_settings={open_image_loading_settings}
                    on_trust_image_domain={trust_image_domain}
                    report={pending_external_content_report(msg.id)!}
                    t={detail.t}
                  />
                )}
              <MobileThreadMessage
                disable_auto_dark_mode={is_dark_mode_opted_out(msg.id)}
                force_dark_mode={is_dark_mode_message(msg.id)}
                format_detail={format_email_detail}
                is_expanded={expanded_ids.has(msg.id)}
                is_unsolicited={is_unsolicited}
                is_own_message={
                  (msg.item_type === "sent" || msg.is_external === false) &&
                  !has_sender_identity_doubt(msg) &&
                  msg.sender_email.toLowerCase() ===
                    detail.current_user_email?.toLowerCase()
                }
                load_remote_content={
                  image_grant_allowed &&
                  has_remote_content_grant(remote_content_grants, msg.id)
                }
                message={msg}
                on_external_content_detected={record_external_content_report}
                on_image_domain_offered={record_image_domain_offer}
                on_forward={(m) => dispatch_compose(m, "forward")}
                on_open_menu={(msg) => {
                  set_menu_source("message");
                  set_menu_message(msg);
                }}
                on_reply={(m) => dispatch_compose(m, "reply")}
                on_toggle={() => handle_toggle_expand(msg)}
                t={detail.t}
              />
            </Island>
          ))}
          {is_desc && pending_rows}
        </div>
      </div>

      <MobileToolbar
        actions={preferences.mobile_toolbar_actions}
        is_archived={is_archived}
        is_read={email.is_read}
        is_spam={!!detail.mail_item?.is_spam}
        is_starred={starred}
        is_trashed={is_trashed}
        on_archive={handle_archive}
        on_delete={handle_delete}
        on_mark_read={() => {
          if (detail.email) detail.handle_toggle_message_read(detail.email.id);
        }}
        on_more={() => {
          const msg = get_last_message();

          if (msg) {
            set_menu_source("toolbar");
            set_menu_message(msg);
          }
        }}
        on_print={() => {
          const msg = get_last_message();

          if (msg) detail.handle_per_message_print(msg);
        }}
        on_spam={
          can_toggle_spam
            ? () => {
                if (detail.mail_item?.is_spam) {
                  handle_not_spam();

                  return;
                }
                request_spam(handle_spam);
              }
            : undefined
        }
        on_star={handle_toggle_star}
      />

      <MobileActionMenuSheet
        format_detail={format_email_detail}
        is_all_dark={
          display_messages.length > 0 &&
          display_messages.every((m) => is_dark_mode_message(m.id))
        }
        is_archived={is_archived}
        is_message_dark={
          !!menu_message && is_dark_mode_message(menu_message.id)
        }
        is_pinned={pinned}
        is_spam={!!detail.mail_item?.is_spam}
        is_starred={starred}
        menu_message={live_menu_message}
        menu_source={menu_source}
        on_archive={is_archived ? handle_archive : handle_menu_archive}
        on_block={() => {
          if (menu_message) {
            void open_block_sender_dialog({
              email: menu_message.sender_email,
              name:
                safe_sender_name(
                  menu_message.sender_name,
                  menu_message.sender_email,
                ) || menu_message.sender_email,
              system_origin: menu_message.system_origin,
              is_external: menu_message.is_external,
            });
          }
          set_menu_message(null);
        }}
        on_close={() => set_menu_message(null)}
        on_copy_id={handle_copy_message_id}
        on_customize_toolbar={() => {
          set_menu_message(null);
          set_show_toolbar_customizer(true);
        }}
        on_forward={handle_menu_forward}
        on_message_details={() => {
          const msg = menu_message;

          set_menu_message(null);
          setTimeout(() => set_details_message(msg), 100);
        }}
        on_labels={
          labels
            ? () => {
                set_menu_message(null);
                set_show_label_sheet(true);
              }
            : undefined
        }
        on_move_to_category={
          category_item
            ? () => {
                set_menu_message(null);
                set_show_category_sheet(true);
              }
            : undefined
        }
        on_not_spam={() => {
          handle_not_spam();
          set_menu_message(null);
        }}
        on_print={handle_print}
        on_reply={handle_menu_reply}
        on_reply_all={handle_menu_reply_all}
        can_report={menu_is_reportable}
        is_phishing_reported={menu_is_reported}
        on_report_phishing={handle_report_phishing}
        on_snooze={() => {
          set_snooze_target_id(menu_message?.id || null);
          set_menu_message(null);
          set_show_snooze_sheet(true);
        }}
        on_unsnooze={
          snoozed_item ? () => void handle_unsnooze(snoozed_item.id) : undefined
        }
        on_spam={
          open_mail_reportable &&
          (!live_menu_message || is_spam_reportable(live_menu_message))
            ? () => {
                request_spam(handle_spam);
                set_menu_message(null);
              }
            : undefined
        }
        on_toggle_all_dark_mode={handle_toggle_all_dark_mode}
        on_toggle_dark_mode={handle_toggle_dark_mode}
        on_toggle_pin={handle_toggle_pin}
        on_toggle_plain_view={handle_toggle_plain_view}
        on_toggle_read={() => {
          if (live_menu_message) {
            detail.handle_toggle_message_read(
              live_menu_message.id,
              !live_menu_message.is_read,
            );
          }
          set_menu_message(null);
        }}
        on_toggle_star={handle_toggle_star}
        on_translate={
          menu_is_translatable
            ? () => {
                set_translate_id(live_menu_message?.id ?? null);
                set_menu_message(null);
              }
            : undefined
        }
        on_trash={handle_menu_trash}
        on_view_source={handle_view_source}
        plain_view={menu_plain_view}
        t={detail.t}
      />

      <MobileViewSourceSheet
        message={view_source_message}
        on_close={() => set_view_source_message(null)}
        t={detail.t}
      />

      <MobileMessageDetailsSheet
        message={details_message}
        on_close={() => set_details_message(null)}
        size_bytes={detail.mail_item?.metadata?.size_bytes}
        t={detail.t}
      />

      <MobileLabelSheet
        assigned_tokens={label_tokens}
        is_open={show_label_sheet && !!labels}
        tags={tags_state.tags}
        on_close={() => set_show_label_sheet(false)}
        on_create={() => {
          set_show_label_sheet(false);
          const email_id = labels?.email_id;

          open_create_tag_modal((tag) => {
            const latest = labels_ref.current;

            if (latest && latest.email_id === email_id) {
              void latest.toggle(tag.tag_token, true);
            }
          });
        }}
        on_toggle={(tag_token, is_adding) =>
          void labels?.toggle(tag_token, is_adding)
        }
      />

      <MobileCategorySheet
        current={category_item ? displayed_category(category_item) : null}
        is_open={show_category_sheet && !!category_item}
        on_close={() => set_show_category_sheet(false)}
        on_select={(category) => {
          if (!category_item) return;
          void move_items_to_category(
            [
              mail_item_move_item(
                category_item,
                detail.email?.sender_email,
                display_messages.find(
                  (message) => message.id === category_item.id,
                )?.sender_verification,
              ),
            ],
            category,
            { t: detail.t, custom_categories: preferences.custom_categories },
          );
        }}
      />

      <MobileTranslateSheet
        is_open={translate_id !== null}
        on_close={() => set_translate_id(null)}
        on_select={(language) => {
          if (translate_id) handle_translate(translate_id, language);
          set_translate_id(null);
        }}
      />

      <MobileSnoozeSheet
        is_open={show_snooze_sheet}
        on_close={() => set_show_snooze_sheet(false)}
        on_snooze={handle_snooze}
      />

      <MobileToolbarCustomizerSheet
        is_open={show_toolbar_customizer}
        on_close={() => set_show_toolbar_customizer(false)}
        preferences_toolbar_actions={preferences.mobile_toolbar_actions}
        t={detail.t}
        update_preference={update_preference}
      />

      <ConfirmationModal
        cancel_text={detail.t("common.cancel")}
        confirm_text={detail.t("mail.delete_permanently")}
        is_open={show_delete_confirm}
        message={detail.t("mail.delete_email_confirmation")}
        on_cancel={() => set_show_delete_confirm(false)}
        on_confirm={confirm_permanent_delete}
        title={detail.t("mail.delete_permanently_question")}
        variant="danger"
      />
      {spam_confirm_dialog}
    </motion.div>
  );

  return (
    <SenderLogoBoundary allowed={sender_logo_auth_ok(detail.mail_item)}>
      {detail_content}
    </SenderLogoBoundary>
  );
}

export default MobileMailDetail;
