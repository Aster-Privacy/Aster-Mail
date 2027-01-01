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
import { is_compose_image_drag } from "@/lib/compose_image_drag";
import type { DraftContent, DraftType } from "@/services/api/multi_drafts";

import { forwardRef, useState, useRef, useCallback, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  ArrowsPointingOutIcon,
  ArrowsPointingInIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { ChevronDownIcon } from "@heroicons/react/16/solid";

import { IslandIconButton } from "@aster/ui";

import { use_reply_modal } from "@/components/modals/hooks/use_reply_modal";
import { use_forward_modal } from "@/components/modals/hooks/use_forward_modal";
import { ReplyBody } from "@/components/modals/reply/reply_body";
import { ForwardBody } from "@/components/modals/forward/forward_body";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { use_should_reduce_motion } from "@/provider";
import { handle_composer_key } from "@/lib/composer_keys";
import { use_i18n } from "@/lib/i18n/context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { RecipientField } from "@/components/compose/compose_shared";
import { build_chip_menu_props } from "@/components/compose/recipient_chip_actions";
import {
  EditSubjectButton,
  ReplySubjectInput,
  build_reply_subject_controls,
  open_reply_subject,
} from "@/components/compose/reply_subject_field";
import { SenderSelector } from "@/components/compose/sender_selector";
import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import { use_mail_drop_attach } from "@/components/compose/use_forward_as_attachment";

export interface InlineReplyComposerProps {
  recipient_name: string;
  recipient_email: string;
  sender_name: string;
  sender_email: string;
  quote_sender_name?: string;
  quote_sender_email?: string;
  original_subject: string;
  original_body: string;
  original_timestamp: string;
  original_cc?: string[];
  original_to?: string[];
  reply_all?: boolean;
  thread_token?: string;
  original_email_id?: string;
  reply_target_id?: string;
  original_rfc_message_id?: string;
  is_external?: boolean;
  thread_ghost_email?: string;
  reply_from_address?: string;
  on_close: () => void;
  on_draft_saved?: (draft: {
    id: string;
    version: number;
    reply_to_id?: string;
    content: DraftContent;
  }) => void;
  existing_draft?: {
    id: string;
    version: number;
    reply_to_id?: string;
    draft_type?: DraftType;
    content: DraftContent;
  } | null;
  inline_mode?: "reply" | "reply_all" | "forward";
  on_set_inline_mode?: (mode: "reply" | "reply_all" | "forward") => void;
}

export const InlineReplyComposer = forwardRef<
  HTMLDivElement,
  InlineReplyComposerProps
>(function InlineReplyComposer(
  {
    recipient_name,
    recipient_email,
    sender_name,
    sender_email,
    quote_sender_name,
    quote_sender_email,
    original_subject,
    original_body,
    original_timestamp,
    original_cc,
    original_to,
    reply_all: _reply_all = false,
    thread_token,
    original_email_id,
    reply_target_id,
    original_rfc_message_id,
    is_external = false,
    thread_ghost_email,
    reply_from_address,
    on_close,
    on_draft_saved,
    existing_draft,
    inline_mode = "reply",
    on_set_inline_mode,
  },
  ref,
) {
  const { t } = use_i18n();
  const attach_dropped_mail = use_mail_drop_attach();
  const reduce_motion = use_should_reduce_motion();
  const [is_fullscreen, set_is_fullscreen] = useState(false);
  const saved_scroll_ref = useRef<number>(0);
  const scroll_container_ref = useRef<HTMLElement | null>(null);
  const composer_el_ref = useRef<HTMLDivElement | null>(null);

  const get_scroll_container = useCallback(
    (el: HTMLElement | null): HTMLElement | null => {
      let node = el?.parentElement;

      while (node) {
        const style = getComputedStyle(node);

        if (
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight
        ) {
          return node;
        }
        node = node.parentElement;
      }

      return null;
    },
    [],
  );

  const toggle_fullscreen = useCallback(() => {
    if (!is_fullscreen) {
      const container = get_scroll_container(composer_el_ref.current);

      scroll_container_ref.current = container;
      saved_scroll_ref.current = container
        ? container.scrollTop
        : window.scrollY;
      set_is_fullscreen(true);
    } else {
      set_is_fullscreen(false);
      requestAnimationFrame(() => {
        const container = scroll_container_ref.current;

        if (container) {
          container.scrollTop = saved_scroll_ref.current;
        } else {
          window.scrollTo(0, saved_scroll_ref.current);
        }
      });
    }
  }, [is_fullscreen, get_scroll_container]);

  useEffect(() => {
    const reveal = () => {
      const composer = composer_el_ref.current;

      if (!composer) return;

      composer.scrollIntoView({ block: "end", behavior: "smooth" });
    };
    const frame = requestAnimationFrame(reveal);
    const settle = window.setTimeout(reveal, 280);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, []);

  const is_reply_mode = inline_mode === "reply" || inline_mode === "reply_all";

  const reply_modal = use_reply_modal({
    is_open: is_reply_mode,
    on_close,
    recipient_name,
    recipient_email,
    quote_sender_name,
    quote_sender_email,
    original_subject,
    original_body,
    original_timestamp,
    original_cc,
    original_to,
    reply_all: inline_mode === "reply_all",
    thread_token,
    original_email_id,
    reply_target_id,
    original_rfc_message_id,
    is_external,
    thread_ghost_email,
    reply_from_address,
    on_draft_saved,
    existing_draft,
  });

  const reply_subject_ref = useRef<HTMLInputElement>(null);
  const reply_subject = build_reply_subject_controls(
    reply_modal,
    reply_modal.is_sending || reply_modal.is_scheduling,
  );

  const reply_all_recipients = [
    ...reply_modal.recipients.to,
    ...reply_modal.recipients.cc,
    ...reply_modal.recipients.bcc,
  ];

  const forward_modal = use_forward_modal({
    is_open: inline_mode === "forward",
    on_close,
    sender_name,
    sender_email,
    email_subject: original_subject,
    email_body: original_body,
    email_timestamp: original_timestamp,
    is_external,
    original_mail_id: original_email_id,
    reply_target_id,
  });

  const [mode_after_discard, set_mode_after_discard] = useState<
    "reply" | "reply_all" | null
  >(null);

  const leave_forward_for = (mode: "reply" | "reply_all") => {
    if (inline_mode === "forward" && forward_modal.has_unsaved_content()) {
      set_mode_after_discard(mode);
      forward_modal.request_discard();

      return;
    }

    on_set_inline_mode?.(mode);
  };

  const cancel_forward_discard = () => {
    set_mode_after_discard(null);
    forward_modal.cancel_discard();
  };

  const confirm_forward_discard = () => {
    if (!mode_after_discard) {
      forward_modal.confirm_discard();

      return;
    }

    cancel_forward_discard();
    on_set_inline_mode?.(mode_after_discard);
  };

  const reveal_reply_field = (target: "to" | "cc" | "bcc") => {
    if (target === "cc") reply_modal.set_show_cc(true);
    if (target === "bcc") reply_modal.set_show_bcc(true);
  };

  const reveal_forward_field = (target: "to" | "cc" | "bcc") => {
    if (target === "to") return;
    forward_modal.set_visibility((prev) => ({ ...prev, [target]: true }));
  };

  const forward_all_recipients = [
    ...forward_modal.recipients.to,
    ...forward_modal.recipients.cc,
    ...forward_modal.recipients.bcc,
  ];

  const mode_label =
    inline_mode === "reply"
      ? t("mail.reply")
      : inline_mode === "reply_all"
        ? t("mail.reply_all")
        : t("mail.forward");
  const field_row_class = "flex min-h-9 items-center gap-2";
  const field_label_class =
    "flex h-9 w-12 flex-shrink-0 items-center py-0 text-start text-sm text-txt-muted";
  const field_chip_class =
    "h-7 py-0 border-transparent bg-[color-mix(in_srgb,var(--text-primary)_7%,transparent)]";

  const render_forward_extra_field = (field: "cc" | "bcc") => (
    <div className="py-0.5">
      <RecipientField
        lock_scope={forward_modal.lock_scope}
        sender_is_linked={forward_modal.selected_sender?.type === "external"}
        all_recipients={forward_all_recipients}
        chip_class_name={field_chip_class}
        class_name="items-start"
        input_class_name="min-w-[80px]"
        list_class_name="min-h-9"
        label_class_name={field_label_class}
        contacts={forward_modal.contacts}
        input_value={forward_modal.inputs[field]}
        label={t(field === "cc" ? "mail.cc" : "mail.bcc")}
        {...build_chip_menu_props(
          field,
          forward_modal.dispatch_recipients,
          reveal_forward_field,
        )}
        on_add_recipient={(email) =>
          forward_modal.dispatch_recipients({ type: "ADD", field, email })
        }
        on_close={() => {
          forward_modal.dispatch_recipients({
            type: "SET",
            field,
            emails: [],
          });
          forward_modal.set_inputs((prev) => ({ ...prev, [field]: "" }));
          forward_modal.set_visibility((prev) => ({ ...prev, [field]: false }));
        }}
        on_input_change={(val) =>
          forward_modal.set_inputs((prev) => ({ ...prev, [field]: val }))
        }
        on_remove_last={() =>
          forward_modal.dispatch_recipients({ type: "REMOVE_LAST", field })
        }
        on_remove_recipient={(email) =>
          forward_modal.dispatch_recipients({ type: "REMOVE", field, email })
        }
        recipients={forward_modal.recipients[field]}
      />
    </div>
  );

  const reply_icon_path = "M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3";
  const forward_icon_path = "M15 15L21 9m0 0l-6-6M21 9H9a6 6 0 000 12h3";
  const reply_all_extra_path = "M13 15L7 9m0 0l6-6";

  const render_mode_icon = (
    mode: "reply" | "reply_all" | "forward",
    class_name: string,
  ) => {
    if (mode === "forward") {
      return (
        <svg
          className={class_name}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            d={forward_icon_path}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    return (
      <svg
        className={class_name}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <path
          d={reply_icon_path}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {mode === "reply_all" && (
          <path
            d={reply_all_extra_path}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    );
  };

  const header = (
    <div className="flex items-center justify-between px-4 py-2 flex-shrink-0 border-b border-[var(--aster-floating-divider)] select-none">
      <div
        className="flex items-center gap-2 text-sm text-txt-secondary min-w-0 select-none"
        data-compose-mode-header=""
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="flex items-center gap-1 p-1.5 rounded-full hover:bg-surf-hover transition-colors"
              type="button"
            >
              {render_mode_icon(
                inline_mode,
                "w-4 h-4 flex-shrink-0 text-txt-muted",
              )}
              <ChevronDownIcon className="w-4 h-4 text-txt-secondary" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-40">
            <DropdownMenuItem onClick={() => leave_forward_for("reply")}>
              {render_mode_icon("reply", "w-4 h-4 me-2")}
              {t("mail.reply")}
            </DropdownMenuItem>
            {(original_to?.length ?? 0) + (original_cc?.length ?? 0) >= 2 && (
              <DropdownMenuItem onClick={() => leave_forward_for("reply_all")}>
                {render_mode_icon("reply_all", "w-4 h-4 me-2")}
                {t("mail.reply_all")}
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onClick={() => on_set_inline_mode?.("forward")}>
              {render_mode_icon("forward", "w-4 h-4 me-2")}
              {t("mail.forward")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        {is_reply_mode && (
          <>
            <ProfileAvatar
              use_domain_logo
              email={recipient_email}
              name={recipient_name}
              size="xs"
            />
            <span className="truncate">
              {mode_label}: {recipient_email}
            </span>
          </>
        )}
        {inline_mode === "forward" && (
          <span className="truncate">
            {mode_label}: {original_subject}
          </span>
        )}
      </div>
      <div className="flex items-center gap-0.5 flex-shrink-0">
        {is_reply_mode && !reply_subject.is_editing && (
          <EditSubjectButton
            is_sending={reply_subject.is_sending}
            on_click={() =>
              open_reply_subject(reply_subject.on_edit, reply_subject_ref)
            }
          />
        )}
        <IslandIconButton
          label={
            is_fullscreen
              ? t("mail.exit_fullscreen")
              : t("mail.enter_fullscreen")
          }
          title={
            is_fullscreen
              ? t("mail.exit_fullscreen")
              : t("mail.enter_fullscreen")
          }
          onClick={toggle_fullscreen}
        >
          {is_fullscreen ? (
            <ArrowsPointingInIcon className="w-4 h-4" />
          ) : (
            <ArrowsPointingOutIcon className="w-4 h-4" />
          )}
        </IslandIconButton>
        <span className="contents" data-compose-action="close">
          <IslandIconButton
            label={t("common.close")}
            title={t("common.close")}
            onClick={
              inline_mode === "forward" ? forward_modal.handle_close : on_close
            }
          >
            <XMarkIcon className="w-5 h-5" />
          </IslandIconButton>
        </span>
      </div>
    </div>
  );

  const reply_sender_field = is_reply_mode ? (
    <div className="px-4 py-1 flex-shrink-0 relative z-20 border-b border-[var(--aster-floating-divider)]">
      <div className={field_row_class} data-compose-from="">
        <button
          tabIndex={-1}
          className={field_label_class}
          type="button"
          onClick={(e) =>
            e.currentTarget.parentElement
              ?.querySelector<HTMLButtonElement>("button[aria-haspopup]")
              ?.click()
          }
        >
          {t("mail.from")}
        </button>
        <SenderSelector
          on_select={reply_modal.set_selected_sender}
          on_set_preferred={reply_modal.handle_set_preferred}
          options={reply_modal.sender_options}
          preferred_id={reply_modal.preferred_sender_id}
          selected={reply_modal.selected_sender}
        />
      </div>
      <div className="py-0.5">
        <RecipientField
          lock_scope={reply_modal.lock_scope}
          on_toggle_pgp={reply_modal.toggle_pgp}
          pgp_override={reply_modal.pgp_override}
          sender_is_linked={reply_modal.selected_sender?.type === "external"}
          show_bcc={reply_modal.show_bcc}
          show_cc_bcc_buttons
          all_recipients={reply_all_recipients}
          chip_class_name={field_chip_class}
          class_name="items-start"
          input_class_name="min-w-[80px]"
          list_class_name="min-h-9"
          label_class_name={field_label_class}
          contacts={reply_modal.contacts}
          input_value={reply_modal.inputs.to}
          label={t("mail.to")}
          {...build_chip_menu_props(
            "to",
            reply_modal.dispatch_recipients,
            reveal_reply_field,
          )}
          on_add_recipient={(email) =>
            reply_modal.dispatch_recipients({ type: "ADD", field: "to", email })
          }
          on_input_change={(val) =>
            reply_modal.set_inputs((prev) => ({ ...prev, to: val }))
          }
          on_remove_last={() =>
            reply_modal.dispatch_recipients({
              type: "REMOVE_LAST",
              field: "to",
            })
          }
          on_remove_recipient={(email) =>
            reply_modal.dispatch_recipients({
              type: "REMOVE",
              field: "to",
              email,
            })
          }
          on_show_cc={() => reply_modal.set_show_cc(true)}
          on_show_bcc={() => reply_modal.set_show_bcc(true)}
          recipients={reply_modal.recipients.to}
          show_cc={reply_modal.show_cc}
        />
      </div>
      {reply_modal.show_cc && (
        <div className="py-0.5">
          <RecipientField
            lock_scope={reply_modal.lock_scope}
            on_toggle_pgp={reply_modal.toggle_pgp}
            pgp_override={reply_modal.pgp_override}
            sender_is_linked={reply_modal.selected_sender?.type === "external"}
            all_recipients={reply_all_recipients}
            chip_class_name={field_chip_class}
            class_name="items-start"
            input_class_name="min-w-[80px]"
            list_class_name="min-h-9"
            label_class_name={field_label_class}
            contacts={reply_modal.contacts}
            input_value={reply_modal.inputs.cc}
            label={t("mail.cc")}
            {...build_chip_menu_props(
              "cc",
              reply_modal.dispatch_recipients,
              reveal_reply_field,
            )}
            on_add_recipient={(email) =>
              reply_modal.dispatch_recipients({
                type: "ADD",
                field: "cc",
                email,
              })
            }
            on_close={() => {
              reply_modal.dispatch_recipients({
                type: "SET",
                field: "cc",
                emails: [],
              });
              reply_modal.set_inputs((prev) => ({ ...prev, cc: "" }));
              reply_modal.set_show_cc(false);
            }}
            on_input_change={(val) =>
              reply_modal.set_inputs((prev) => ({ ...prev, cc: val }))
            }
            on_remove_last={() =>
              reply_modal.dispatch_recipients({
                type: "REMOVE_LAST",
                field: "cc",
              })
            }
            on_remove_recipient={(email) =>
              reply_modal.dispatch_recipients({
                type: "REMOVE",
                field: "cc",
                email,
              })
            }
            recipients={reply_modal.recipients.cc}
          />
        </div>
      )}
      {reply_modal.show_bcc && (
        <div className="py-0.5">
          <RecipientField
            lock_scope={reply_modal.lock_scope}
            on_toggle_pgp={reply_modal.toggle_pgp}
            pgp_override={reply_modal.pgp_override}
            sender_is_linked={reply_modal.selected_sender?.type === "external"}
            all_recipients={reply_all_recipients}
            chip_class_name={field_chip_class}
            class_name="items-start"
            input_class_name="min-w-[80px]"
            list_class_name="min-h-9"
            label_class_name={field_label_class}
            contacts={reply_modal.contacts}
            input_value={reply_modal.inputs.bcc}
            label={t("mail.bcc")}
            {...build_chip_menu_props(
              "bcc",
              reply_modal.dispatch_recipients,
              reveal_reply_field,
            )}
            on_add_recipient={(email) =>
              reply_modal.dispatch_recipients({
                type: "ADD",
                field: "bcc",
                email,
              })
            }
            on_close={() => {
              reply_modal.dispatch_recipients({
                type: "SET",
                field: "bcc",
                emails: [],
              });
              reply_modal.set_inputs((prev) => ({ ...prev, bcc: "" }));
              reply_modal.set_show_bcc(false);
            }}
            on_input_change={(val) =>
              reply_modal.set_inputs((prev) => ({ ...prev, bcc: val }))
            }
            on_remove_last={() =>
              reply_modal.dispatch_recipients({
                type: "REMOVE_LAST",
                field: "bcc",
              })
            }
            on_remove_recipient={(email) =>
              reply_modal.dispatch_recipients({
                type: "REMOVE",
                field: "bcc",
                email,
              })
            }
            recipients={reply_modal.recipients.bcc}
          />
        </div>
      )}
      <RecipientIdentityNotice
        class_name="py-1.5"
        is_sending={reply_modal.is_sending || reply_modal.is_scheduling}
        lane_viewer={reply_modal.lane_viewer}
        recipients={reply_all_recipients}
      />
      {reply_subject.is_editing && (
        <ReplySubjectInput
          input_ref={reply_subject_ref}
          label_class_name="flex h-9 min-w-12 flex-shrink-0 items-center text-sm text-txt-muted"
          row_class_name={field_row_class}
          subject={reply_subject}
        />
      )}
    </div>
  ) : null;

  const forward_fields =
    inline_mode === "forward" ? (
      <div className="px-4 py-1 min-h-0 overflow-y-auto relative z-20 border-b border-[var(--aster-floating-divider)]">
        <div className={field_row_class} data-compose-from="">
          <button
            tabIndex={-1}
            className={field_label_class}
            type="button"
            onClick={(e) =>
              e.currentTarget.parentElement
                ?.querySelector<HTMLButtonElement>("button[aria-haspopup]")
                ?.click()
            }
          >
            {t("mail.from")}
          </button>
          <SenderSelector
            on_select={forward_modal.set_selected_sender}
            on_set_preferred={forward_modal.handle_set_preferred}
            options={forward_modal.sender_options}
            preferred_id={forward_modal.preferred_sender_id}
            selected={forward_modal.selected_sender}
          />
        </div>
        <div className="py-0.5">
          <RecipientField
            lock_scope={forward_modal.lock_scope}
            sender_is_linked={
              forward_modal.selected_sender?.type === "external"
            }
            auto_focus
            show_cc_bcc_buttons
            all_recipients={forward_all_recipients}
            chip_class_name={field_chip_class}
            class_name="items-start"
            input_class_name="min-w-[80px]"
            list_class_name="min-h-9"
            contacts={forward_modal.contacts}
            label_class_name={field_label_class}
            input_value={forward_modal.inputs.to}
            label={t("mail.to")}
            {...build_chip_menu_props(
              "to",
              forward_modal.dispatch_recipients,
              reveal_forward_field,
            )}
            on_add_recipient={(email) => {
              forward_modal.dispatch_recipients({
                type: "ADD",
                field: "to",
                email,
              });
            }}
            on_input_change={(val) =>
              forward_modal.set_inputs((prev) => ({ ...prev, to: val }))
            }
            on_remove_last={() => {
              forward_modal.dispatch_recipients({
                type: "REMOVE_LAST",
                field: "to",
              });
            }}
            on_remove_recipient={(email) => {
              forward_modal.dispatch_recipients({
                type: "REMOVE",
                field: "to",
                email,
              });
            }}
            on_show_bcc={() =>
              forward_modal.set_visibility((prev) => ({ ...prev, bcc: true }))
            }
            on_show_cc={() =>
              forward_modal.set_visibility((prev) => ({ ...prev, cc: true }))
            }
            recipients={forward_modal.recipients.to}
            show_bcc={forward_modal.visibility.bcc}
            show_cc={forward_modal.visibility.cc}
          />
        </div>
        {forward_modal.visibility.cc && render_forward_extra_field("cc")}
        {forward_modal.visibility.bcc && render_forward_extra_field("bcc")}
        <RecipientIdentityNotice
          class_name="py-1.5"
          is_sending={forward_modal.is_sending || forward_modal.is_scheduling}
          lane_viewer={forward_modal.lane_viewer}
          recipients={forward_all_recipients}
        />
      </div>
    ) : null;

  const body = is_reply_mode ? (
    <ReplyBody
      active_formats={reply_modal.active_formats}
      attachment_error={reply_modal.attachment_error}
      is_draft_unconfirmed={reply_modal.is_draft_unconfirmed}
      attachments={reply_modal.attachments}
      attachments_scroll_ref={reply_modal.attachments_scroll_ref}
      build_quoted_content={reply_modal.build_quoted_content}
      can_send={reply_modal.can_send}
      draft_id={reply_modal.draft_id}
      draft_status={reply_modal.draft_status}
      editor={reply_modal.editor}
      error_message={reply_modal.error_message}
      exec_format_command={reply_modal.exec_format_command}
      expires_at={reply_modal.expires_at}
      expiry_password={reply_modal.expiry_password}
      file_input_ref={reply_modal.file_input_ref}
      from_mismatch={reply_modal.from_mismatch}
      handle_delete_draft={reply_modal.handle_delete_draft}
      handle_file_select={reply_modal.handle_file_select}
      handle_scheduled_send={reply_modal.handle_scheduled_send}
      handle_send={reply_modal.handle_send}
      handle_template_select={reply_modal.handle_template_select}
      include_quoted={reply_modal.include_quoted}
      inline_quoted_text={reply_modal.inline_quoted_text}
      is_mac={reply_modal.is_mac}
      is_minimized={false}
      is_plain_text_mode={reply_modal.is_plain_text_mode}
      is_scheduling={reply_modal.is_scheduling}
      is_sending={reply_modal.is_sending}
      is_valid={reply_modal.is_valid}
      last_saved_time={reply_modal.last_saved_time}
      message_content={reply_modal.reply_message}
      message_editor_ref={reply_modal.message_editor_ref}
      original_body={reply_modal.original_body}
      priority={reply_modal.priority}
      confirm_quote={reply_modal.confirm_quote}
      quote_inlined={reply_modal.quote_inlined}
      quote_needs_confirmation={reply_modal.quote_needs_confirmation}
      quote_unavailable={reply_modal.quote_unavailable}
      quote_withheld={reply_modal.quote_withheld}
      reduce_motion={reduce_motion}
      handle_files_drop={reply_modal.handle_files_drop}
      remove_attachment={reply_modal.remove_attachment}
      scheduled_time={reply_modal.scheduled_time}
      selected_sender={reply_modal.selected_sender}
      set_attachment_error={reply_modal.set_attachment_error}
      set_error_message={reply_modal.set_error_message}
      set_expires_at={reply_modal.set_expires_at}
      set_expiry_password={reply_modal.set_expiry_password}
      set_include_quoted={reply_modal.set_include_quoted}
      set_priority={reply_modal.set_priority}
      attach_public_key={reply_modal.attach_public_key}
      public_key_available={reply_modal.public_key_available}
      toggle_attach_public_key={reply_modal.toggle_attach_public_key}
      set_scheduled_time={reply_modal.set_scheduled_time}
      set_show_delete_confirm={reply_modal.set_show_delete_confirm}
      set_show_quoted={reply_modal.set_show_quoted}
      show_delete_confirm={reply_modal.show_delete_confirm}
      show_quoted={reply_modal.show_quoted}
      t={reply_modal.t}
      toggle_plain_text_mode={reply_modal.toggle_plain_text_mode}
      trigger_file_select={reply_modal.trigger_file_select}
    />
  ) : (
    <ForwardBody
      active_formats={forward_modal.active_formats}
      attachment_error={forward_modal.attachment_error}
      attachments={forward_modal.attachments}
      attachments_scroll_ref={forward_modal.attachments_scroll_ref}
      can_send={forward_modal.can_send}
      draft_status={forward_modal.draft_status}
      editor={forward_modal.editor}
      error_message={forward_modal.error_message}
      exec_format_command={forward_modal.exec_format_command}
      expires_at={forward_modal.expires_at}
      expiry_password={forward_modal.expiry_password}
      file_input_ref={forward_modal.file_input_ref}
      forward_content_ref={forward_modal.forward_content_ref}
      on_forward_content_change={forward_modal.update_forward_content}
      handle_file_select={forward_modal.handle_file_select}
      handle_forward={forward_modal.handle_forward}
      handle_scheduled_send={forward_modal.handle_scheduled_send}
      handle_template_select={forward_modal.handle_template_select}
      is_forward_visible={forward_modal.is_forward_visible}
      is_loading_attachments={forward_modal.is_loading_attachments}
      is_minimized={false}
      is_plain_text_mode={forward_modal.is_plain_text_mode}
      is_scheduling={forward_modal.is_scheduling}
      is_sending={forward_modal.is_sending}
      last_saved_time={forward_modal.last_saved_time}
      message_content={forward_modal.forward_message}
      message_editor_ref={forward_modal.message_editor_ref}
      on_discard={forward_modal.handle_close}
      priority={forward_modal.priority}
      recipients_count={forward_modal.recipients.to.length}
      reduce_motion={reduce_motion}
      handle_files_drop={forward_modal.handle_files_drop}
      remove_attachment={forward_modal.remove_attachment}
      scheduled_time={forward_modal.scheduled_time}
      selected_sender={forward_modal.selected_sender}
      set_attachment_error={forward_modal.set_attachment_error}
      set_error_message={forward_modal.set_error_message}
      set_expires_at={forward_modal.set_expires_at}
      set_expiry_password={forward_modal.set_expiry_password}
      set_is_forward_visible={forward_modal.set_is_forward_visible}
      set_priority={forward_modal.set_priority}
      attach_public_key={forward_modal.attach_public_key}
      public_key_available={forward_modal.public_key_available}
      toggle_attach_public_key={forward_modal.toggle_attach_public_key}
      set_scheduled_time={forward_modal.set_scheduled_time}
      confirm_quote={forward_modal.confirm_quote}
      include_quote={forward_modal.include_quote}
      quote_needs_confirmation={forward_modal.quote_needs_confirmation}
      quote_unavailable={forward_modal.quote_unavailable}
      quote_withheld={forward_modal.quote_withheld}
      source_email_id={original_email_id}
      t={forward_modal.t}
      toggle_plain_text_mode={forward_modal.toggle_plain_text_mode}
      trigger_file_select={forward_modal.trigger_file_select}
      withheld_attachment_names={forward_modal.withheld_attachment_names}
    />
  );

  const discard_dialog =
    inline_mode === "forward" ? (
      <ConfirmModal
        hide_dont_ask
        confirm_text={t("mail.discard")}
        confirm_variant="destructive"
        description={t("common.unsaved_changes_body")}
        dont_ask={false}
        on_cancel={cancel_forward_discard}
        on_confirm={confirm_forward_discard}
        on_dont_ask_change={() => {}}
        show={forward_modal.is_discard_open}
        title={t("common.unsaved_changes_title")}
      />
    ) : null;

  const set_refs = useCallback(
    (node: HTMLDivElement | null) => {
      composer_el_ref.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [ref],
  );

  if (is_fullscreen) {
    return createPortal(
      <>
        <div
          className="fixed inset-0 z-40 aster_scrim"
          onClick={toggle_fullscreen}
        />
        <div
          className="aster_floating aster_dialog_surface fixed inset-4 sm:inset-8 md:inset-12 z-50 flex flex-col overflow-hidden"
          data-compose-root=""
          data-inline-reply-composer=""
          data-popup-outside-ignore=""
          onKeyDown={handle_composer_key}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onDrop={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (is_compose_image_drag(e.dataTransfer)) return;
            const files = Array.from(e.dataTransfer?.files || []);
            const drop_handler = is_reply_mode
              ? reply_modal.handle_files_drop
              : forward_modal.handle_files_drop;

            if (files.length > 0) {
              drop_handler(files);
            } else {
              attach_dropped_mail(e.dataTransfer, drop_handler);
            }
          }}
        >
          {header}
          {reply_sender_field}
          {forward_fields}
          {body}
        </div>
        {discard_dialog}
      </>,
      document.body,
    );
  }

  const composer = (
    <div
      ref={set_refs}
      className="overflow-hidden [&_[contenteditable]]:!min-h-[120px]"
      data-compose-root=""
      data-inline-reply-composer=""
      onKeyDown={handle_composer_key}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (is_compose_image_drag(e.dataTransfer)) return;
        const files = Array.from(e.dataTransfer?.files || []);
        const drop_handler = is_reply_mode
          ? reply_modal.handle_files_drop
          : forward_modal.handle_files_drop;

        if (files.length > 0) {
          drop_handler(files);
        } else {
          attach_dropped_mail(e.dataTransfer, drop_handler);
        }
      }}
    >
      {header}
      {reply_sender_field}
      {forward_fields}
      {body}
    </div>
  );

  return (
    <>
      {composer}
      {discard_dialog}
    </>
  );
});
