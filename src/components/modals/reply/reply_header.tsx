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
import type {
  InputsState,
  RecipientsAction,
  RecipientsState,
} from "@/components/compose/compose_shared";
import type { SenderOption } from "@/hooks/use_sender_aliases";
import type { RecipientLockScope } from "@/services/recipient_lock_state";
import type { DecryptedContact } from "@/types/contacts";

import { CloseIcon } from "@/components/common/icons";
import { RecipientField } from "@/components/compose/compose_shared";
import { SenderSelector } from "@/components/compose/sender_selector";
import { RecipientIdentityNotice } from "@/components/compose/recipient_identity_notice";
import {
  ReplySubjectRow,
  type ReplySubjectControls,
} from "@/components/compose/reply_subject_field";
import { build_chip_menu_props } from "@/components/compose/recipient_chip_actions";
import { use_i18n } from "@/lib/i18n/context";

interface ReplyHeaderProps {
  handle_drag_start: (e: React.MouseEvent) => void;
  is_minimized: boolean;
  set_is_minimized: (val: boolean) => void;
  is_expanded: boolean;
  set_is_expanded: (val: boolean) => void;
  handle_close: () => void;
  sender_options: SenderOption[];
  selected_sender: SenderOption | null;
  set_selected_sender: (val: SenderOption | null) => void;
  recipients: RecipientsState;
  dispatch_recipients: (action: RecipientsAction) => void;
  inputs: InputsState;
  set_inputs: React.Dispatch<React.SetStateAction<InputsState>>;
  show_cc: boolean;
  set_show_cc: (val: boolean) => void;
  show_bcc: boolean;
  set_show_bcc: (val: boolean) => void;
  contacts?: DecryptedContact[];
  subject: ReplySubjectControls;
  on_create_ghost?: () => void;
  is_creating_ghost?: boolean;
  ghost_expiry_days?: number;
  on_set_ghost_expiry?: (days: number) => void;
  ghost_error?: string | null;
  ghost_locked?: boolean;
  preferred_id?: string | null;
  on_set_preferred?: (id: string | null) => void;
  lock_scope?: RecipientLockScope;
  pgp_override?: boolean | null;
  on_toggle_pgp?: () => void;
  is_sending: boolean;
  lane_viewer?: string;
}

export function ReplyHeader({
  handle_drag_start,
  is_minimized,
  set_is_minimized,
  is_expanded,
  set_is_expanded,
  handle_close,
  sender_options,
  selected_sender,
  set_selected_sender,
  recipients,
  dispatch_recipients,
  inputs,
  set_inputs,
  show_cc,
  set_show_cc,
  show_bcc,
  set_show_bcc,
  contacts,
  subject,
  on_create_ghost,
  is_creating_ghost,
  ghost_expiry_days,
  on_set_ghost_expiry,
  ghost_error,
  ghost_locked,
  preferred_id,
  on_set_preferred,
  lock_scope,
  pgp_override,
  on_toggle_pgp,
  is_sending,
  lane_viewer,
}: ReplyHeaderProps) {
  const { t } = use_i18n();

  const reveal_reply_field = (target: "to" | "cc" | "bcc") => {
    if (target === "cc") set_show_cc(true);
    if (target === "bcc") set_show_bcc(true);
  };

  return (
    <>
      <div
        className="w-12 h-1.5 bg-[color-mix(in_srgb,var(--text-primary)_24%,transparent)] rounded-full mx-auto mt-2 mb-1 sm:hidden"
        style={{ opacity: 0.5 }}
      />
      <div
        className="flex items-center justify-between px-4 py-2 sm:py-3 border-b border-[var(--aster-floating-divider)] sm:cursor-move select-none"
        role="presentation"
        onMouseDown={handle_drag_start}
      >
        <h2 className="text-sm font-medium text-txt-primary">
          {t("common.reply_label")}
        </h2>
        <div
          className="flex items-center gap-1"
          role="presentation"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <button
            className="hidden sm:flex transition-colors duration-150 p-1.5 w-7 h-7 items-center justify-center rounded hover_bg text-txt-muted"
            data-compose-action="minimize"
            onClick={() => set_is_minimized(!is_minimized)}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M20 12H4" strokeLinecap="round" />
            </svg>
          </button>
          <button
            className="hidden sm:flex transition-colors duration-150 p-1.5 w-7 h-7 items-center justify-center rounded hover_bg text-txt-muted"
            onClick={() => {
              set_is_expanded(!is_expanded);
              set_is_minimized(false);
            }}
          >
            {is_expanded ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
          <button
            aria-label={t("common.close")}
            data-compose-action="close"
            className="transition-colors duration-150 p-1.5 w-7 h-7 flex items-center justify-center rounded hover_bg text-txt-muted"
            onClick={handle_close}
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!is_minimized && (
        <div className="pt-3 pb-1 flex-shrink-0">
          <div
            className="flex items-center gap-2 px-4 py-2 border-b border-[var(--aster-floating-divider)]"
            data-compose-from=""
          >
            <button
              tabIndex={-1}
              className="text-sm flex-shrink-0 text-txt-tertiary"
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
              ghost_error={ghost_error}
              ghost_expiry_days={ghost_expiry_days}
              ghost_locked={ghost_locked}
              is_creating_ghost={is_creating_ghost}
              on_create_ghost={on_create_ghost}
              on_select={set_selected_sender}
              on_set_ghost_expiry={on_set_ghost_expiry}
              on_set_preferred={on_set_preferred}
              options={sender_options}
              preferred_id={preferred_id}
              selected={selected_sender}
            />
          </div>
          <div className="px-4 py-2 border-b border-[var(--aster-floating-divider)]">
            <RecipientField
              lock_scope={lock_scope}
              pgp_override={pgp_override}
              on_toggle_pgp={on_toggle_pgp}
              sender_is_linked={selected_sender?.type === "external"}
              show_bcc={show_bcc}
              show_cc_bcc_buttons
              contacts={contacts}
              input_value={inputs.to}
              label={t("mail.to")}
              {...build_chip_menu_props(
                "to",
                dispatch_recipients,
                reveal_reply_field,
              )}
              on_add_recipient={(email) =>
                dispatch_recipients({ type: "ADD", field: "to", email })
              }
              on_input_change={(val) =>
                set_inputs((prev) => ({ ...prev, to: val }))
              }
              on_remove_last={() =>
                dispatch_recipients({ type: "REMOVE_LAST", field: "to" })
              }
              on_remove_recipient={(email) =>
                dispatch_recipients({ type: "REMOVE", field: "to", email })
              }
              on_show_cc={() => set_show_cc(true)}
              on_show_bcc={() => set_show_bcc(true)}
              recipients={recipients.to}
              all_recipients={[
                ...recipients.to,
                ...recipients.cc,
                ...recipients.bcc,
              ]}
              show_cc={show_cc}
            />
          </div>

          {show_cc && (
            <div className="px-4 py-2 border-b border-[var(--aster-floating-divider)]">
              <RecipientField
                lock_scope={lock_scope}
                pgp_override={pgp_override}
                on_toggle_pgp={on_toggle_pgp}
                sender_is_linked={selected_sender?.type === "external"}
                contacts={contacts}
                input_value={inputs.cc}
                label={t("mail.cc")}
                {...build_chip_menu_props(
                  "cc",
                  dispatch_recipients,
                  reveal_reply_field,
                )}
                on_add_recipient={(email) =>
                  dispatch_recipients({ type: "ADD", field: "cc", email })
                }
                on_close={() => {
                  dispatch_recipients({ type: "SET", field: "cc", emails: [] });
                  set_inputs((prev) => ({ ...prev, cc: "" }));
                  set_show_cc(false);
                }}
                on_input_change={(val) =>
                  set_inputs((prev) => ({ ...prev, cc: val }))
                }
                on_remove_last={() =>
                  dispatch_recipients({ type: "REMOVE_LAST", field: "cc" })
                }
                on_remove_recipient={(email) =>
                  dispatch_recipients({ type: "REMOVE", field: "cc", email })
                }
                recipients={recipients.cc}
                all_recipients={[
                  ...recipients.to,
                  ...recipients.cc,
                  ...recipients.bcc,
                ]}
              />
            </div>
          )}

          {show_bcc && (
            <div className="px-4 py-2 border-b border-[var(--aster-floating-divider)]">
              <RecipientField
                lock_scope={lock_scope}
                pgp_override={pgp_override}
                on_toggle_pgp={on_toggle_pgp}
                sender_is_linked={selected_sender?.type === "external"}
                contacts={contacts}
                input_value={inputs.bcc}
                label={t("mail.bcc")}
                {...build_chip_menu_props(
                  "bcc",
                  dispatch_recipients,
                  reveal_reply_field,
                )}
                on_add_recipient={(email) =>
                  dispatch_recipients({ type: "ADD", field: "bcc", email })
                }
                on_close={() => {
                  dispatch_recipients({
                    type: "SET",
                    field: "bcc",
                    emails: [],
                  });
                  set_inputs((prev) => ({ ...prev, bcc: "" }));
                  set_show_bcc(false);
                }}
                on_input_change={(val) =>
                  set_inputs((prev) => ({ ...prev, bcc: val }))
                }
                on_remove_last={() =>
                  dispatch_recipients({ type: "REMOVE_LAST", field: "bcc" })
                }
                on_remove_recipient={(email) =>
                  dispatch_recipients({ type: "REMOVE", field: "bcc", email })
                }
                recipients={recipients.bcc}
                all_recipients={[
                  ...recipients.to,
                  ...recipients.cc,
                  ...recipients.bcc,
                ]}
              />
            </div>
          )}

          <RecipientIdentityNotice
            class_name="px-4 py-2 border-b border-[var(--aster-floating-divider)]"
            is_sending={is_sending}
            lane_viewer={lane_viewer}
            recipients={[...recipients.to, ...recipients.cc, ...recipients.bcc]}
          />

          <ReplySubjectRow subject={subject} />
        </div>
      )}
    </>
  );
}
