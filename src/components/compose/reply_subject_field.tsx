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
import type { RefObject } from "react";

import { useId, useRef } from "react";
import { flushSync } from "react-dom";

import { COMPOSE_TEXT_BUTTON_CLASS } from "@/components/compose/compose_toolbar/shared";
import { use_compose_spellcheck } from "@/hooks/use_compose_spellcheck";
import { use_i18n } from "@/lib/i18n/context";
import { MAX_SUBJECT_LENGTH } from "@/lib/reply_subject";

const EDIT_BUTTON_CLASS = `${COMPOSE_TEXT_BUTTON_CLASS} flex-shrink-0 whitespace-nowrap`;
const POPUP_ROW_CLASS =
  "flex min-h-12 items-center gap-2 px-4 py-2 border-b border-[var(--aster-floating-divider)]";
const POPUP_LABEL_CLASS = "text-sm flex-shrink-0 text-txt-tertiary";

export interface ReplySubjectControls {
  value: string;
  is_changed: boolean;
  is_editing: boolean;
  is_sending: boolean;
  on_edit: () => void;
  on_change: (subject: string) => void;
  on_reset: () => void;
}

export function open_reply_subject(
  on_edit: () => void,
  input_ref: RefObject<HTMLInputElement>,
) {
  flushSync(on_edit);

  const input = input_ref.current;

  if (!input) return;

  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

export function EditSubjectButton({
  is_sending,
  on_click,
}: {
  is_sending: boolean;
  on_click: () => void;
}) {
  const { t } = use_i18n();

  return (
    <button
      className={EDIT_BUTTON_CLASS}
      data-compose-action="edit_subject"
      disabled={is_sending}
      type="button"
      onClick={on_click}
    >
      {t("mail.edit_subject")}
    </button>
  );
}

export function ReplySubjectInput({
  subject,
  input_ref,
  row_class_name,
  label_class_name,
}: {
  subject: ReplySubjectControls;
  input_ref: RefObject<HTMLInputElement>;
  row_class_name: string;
  label_class_name: string;
}) {
  const { t } = use_i18n();
  const spellcheck = use_compose_spellcheck();
  const input_id = useId();

  return (
    <div className={row_class_name}>
      <label className={label_class_name} htmlFor={input_id}>
        {t("mail.subject")}
      </label>
      <input
        ref={input_ref}
        data-compose-tab="subject"
        className="min-w-0 flex-1 bg-transparent border-none outline-none py-1.5 text-sm text-txt-primary"
        dir="auto"
        disabled={subject.is_sending}
        id={input_id}
        maxLength={MAX_SUBJECT_LENGTH}
        placeholder={t("mail.add_subject_placeholder")}
        spellCheck={spellcheck}
        type="text"
        value={subject.value}
        onChange={(e) => subject.on_change(e.target.value)}
      />
      {subject.is_changed && (
        <button
          aria-label={t("mail.reset_subject")}
          className={EDIT_BUTTON_CLASS}
          disabled={subject.is_sending}
          type="button"
          onClick={() => {
            subject.on_reset();
            input_ref.current?.focus();
          }}
        >
          {t("settings.reset")}
        </button>
      )}
    </div>
  );
}

export function ReplySubjectRow({
  subject,
}: {
  subject: ReplySubjectControls;
}) {
  const { t } = use_i18n();
  const input_ref = useRef<HTMLInputElement>(null);

  if (subject.is_editing) {
    return (
      <ReplySubjectInput
        input_ref={input_ref}
        label_class_name={POPUP_LABEL_CLASS}
        row_class_name={POPUP_ROW_CLASS}
        subject={subject}
      />
    );
  }

  return (
    <div className={POPUP_ROW_CLASS}>
      <span className={POPUP_LABEL_CLASS}>{t("mail.subject")}</span>
      <span
        className="min-w-0 flex-1 truncate text-sm text-txt-secondary"
        dir="auto"
      >
        {subject.value || t("mail.no_subject")}
      </span>
      <EditSubjectButton
        is_sending={subject.is_sending}
        on_click={() => open_reply_subject(subject.on_edit, input_ref)}
      />
    </div>
  );
}

export function build_reply_subject_controls(
  reply: {
    subject_value: string;
    subject_override: string | null;
    is_editing_subject: boolean;
    set_is_editing_subject: (is_editing: boolean) => void;
    set_edited_subject: (subject: string) => void;
    reset_subject: () => void;
  },
  is_sending: boolean,
): ReplySubjectControls {
  return {
    value: reply.subject_value,
    is_changed: reply.subject_override !== null,
    is_editing: reply.is_editing_subject,
    is_sending,
    on_edit: () => reply.set_is_editing_subject(true),
    on_change: reply.set_edited_subject,
    on_reset: reply.reset_subject,
  };
}
