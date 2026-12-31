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
import { useEffect, useState, useSyncExternalStore } from "react";
import { ClipboardDocumentIcon } from "@heroicons/react/24/solid";

import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { analyze_email_content } from "@/lib/phishing_analyzer";
import {
  get_sender_trust_context,
  subscribe_sender_trust_context,
} from "@/lib/sender_trust_store";
import { cn } from "@/lib/utils";
import {
  mark_copied_code_read,
  type CopiedCodeMessage,
} from "@/services/copied_code_read";
import { copy_text } from "@/utils/copy_text";

const CODE_PATTERN = /^[A-Za-z0-9]{4,8}$/;

interface VerificationCodeCardProps {
  code: string | null | undefined;
  email_id: string | undefined;
  body_text: string | undefined;
  body_html: string | undefined;
  sender_email: string | undefined;
  sender_name: string | undefined;
  is_spam?: boolean;
  read_target: CopiedCodeMessage;
  className?: string;
}

function read_own_addresses(): string[] {
  return get_sender_trust_context().own_addresses;
}

function use_safe_code({
  code,
  email_id,
  body_text,
  body_html,
  sender_email,
  sender_name,
  is_spam,
}: Omit<VerificationCodeCardProps, "className" | "read_target">):
  string | null {
  const own_addresses = useSyncExternalStore(
    subscribe_sender_trust_context,
    read_own_addresses,
    read_own_addresses,
  );
  const is_own_message = own_addresses.includes(
    (sender_email ?? "").trim().toLowerCase(),
  );
  const candidate =
    !is_spam && !is_own_message && code && CODE_PATTERN.test(code) && email_id
      ? code
      : null;
  const [cleared, set_cleared] = useState<string | null>(null);
  const key = candidate ? `${email_id}:${candidate}` : null;

  useEffect(() => {
    if (!key) return;
    let cancelled = false;

    analyze_email_content(
      body_html ?? "",
      body_text ?? "",
      sender_name ?? "",
      sender_email ?? "",
      true,
    )
      .then((result) => {
        if (!cancelled && result.level === "safe") set_cleared(key);
      })
      .catch(() => {
        if (!cancelled) set_cleared(null);
      });

    return () => {
      cancelled = true;
    };
  }, [key, body_html, body_text, sender_name, sender_email]);

  return key !== null && cleared === key ? candidate : null;
}

export function VerificationCodeCard({
  className,
  read_target,
  ...source
}: VerificationCodeCardProps) {
  const { t } = use_i18n();
  const code = use_safe_code(source);

  if (!code) return null;

  const handle_copy = async () => {
    if (!(await copy_text(code))) {
      show_toast(t("common.failed_to_copy"), "error");

      return;
    }
    show_toast(t("mail.code_copied"), "success");
    void mark_copied_code_read(read_target, t);
  };

  return (
    <section
      aria-label={t("mail.code_card_title")}
      className={cn(
        "aster_island flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4",
        className,
      )}
      data-testid="verification_code_card"
    >
      <div
        className="min-w-min flex-1 basis-0"
        data-testid="verification_code_text"
      >
        <p className="text-sm font-medium leading-5 text-txt-secondary">
          {t("mail.code_card_title")}
        </p>
        <p
          className="mt-1 select-all text-[28px] font-semibold leading-8 tracking-[0.12em] tabular-nums text-txt-primary [font-variant-ligatures:none]"
          data-testid="verification_code_value"
          dir="ltr"
          translate="no"
        >
          {code}
        </p>
        <p className="mt-1 text-xs leading-4 text-txt-muted">
          {t("mail.code_card_caption")}
        </p>
      </div>
      <button
        aria-label={t("mail.copy_code_value", { code })}
        className="aster_pill aster_pill_tonal aster_pill_sm shrink-0"
        data-testid="verification_code_copy"
        type="button"
        onClick={() => void handle_copy()}
      >
        <ClipboardDocumentIcon aria-hidden="true" className="h-4 w-4" />
        {t("mail.copy_code")}
      </button>
    </section>
  );
}
