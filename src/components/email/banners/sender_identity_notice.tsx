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
import type { DecryptedThreadMessage } from "@/types/thread";

import { useSyncExternalStore } from "react";
import {
  InformationCircleIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  get_message_sender_identity,
  subscribe_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import {
  stronger_sender_identity,
  type SenderIdentityNoticeKind,
} from "@/components/email/shared/sender_identity_carry";

type NoticeMessage = Pick<DecryptedThreadMessage, "id" | "sender_identity">;

export { subscribe_message_sender_identity };

export function live_sender_identity_reader(
  message_id: string | null | undefined,
): () => string | null {
  return () => (message_id ? get_message_sender_identity(message_id) : null);
}

export function no_live_sender_identity(): null {
  return null;
}

export function sender_identity_notice_kind(
  carried: string | null | undefined,
  live: string | null | undefined,
): SenderIdentityNoticeKind | undefined {
  if (carried === "first_contact" && live === "verified") return undefined;

  return stronger_sender_identity(carried, live);
}

interface SenderIdentityNoticeProps {
  message: NoticeMessage;
  className?: string;
}

function use_sender_identity_kind(
  message: NoticeMessage,
): SenderIdentityNoticeKind | undefined {
  const live = useSyncExternalStore(
    subscribe_message_sender_identity,
    live_sender_identity_reader(message.id),
    no_live_sender_identity,
  );

  return sender_identity_notice_kind(message.sender_identity, live);
}

const MARK_TEXT = {
  first_contact: "mail.sender_identity_first_contact",
  unverified: "mail.sender_identity_unverified",
  mismatch: "mail.sender_identity_mismatch",
} as const;

interface SenderIdentityMarkProps {
  message: NoticeMessage;
  className?: string;
  show_mismatch?: boolean;
}

export function SenderIdentityMark({
  message,
  className = "",
  show_mismatch = false,
}: SenderIdentityMarkProps) {
  const { t } = use_i18n();
  const kind = use_sender_identity_kind(message);

  if (!kind || (kind === "mismatch" && !show_mismatch)) return null;

  const explanation = t(MARK_TEXT[kind]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label={explanation}
          className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors hover:text-txt-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 data-[state=open]:text-txt-primary ${className}`}
          data-sender-identity={kind}
          data-testid="message-sender-identity-mark"
          title={explanation}
          type="button"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <InformationCircleIcon aria-hidden="true" className="h-4 w-4" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-72 max-w-[calc(100vw-2rem)] p-3"
        collisionPadding={12}
        side="bottom"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
      >
        {kind === "first_contact" && (
          <p className="mb-1 text-[13px] font-semibold text-txt-primary">
            {t("mail.sender_identity_first_contact_title")}
          </p>
        )}
        <p
          className="text-[13px] leading-snug text-txt-secondary"
          role="status"
        >
          {explanation}
        </p>
      </PopoverContent>
    </Popover>
  );
}

export function SenderIdentityNotice({
  message,
  className = "mx-4 mt-2 mb-3",
}: SenderIdentityNoticeProps) {
  const { t } = use_i18n();
  const kind = use_sender_identity_kind(message);

  if (kind !== "mismatch") return null;

  return (
    <div
      className={`flex items-start gap-1.5 text-xs leading-5 ${className}`}
      data-sender-identity={kind}
      data-testid="message-sender-identity-notice"
      role="status"
    >
      <ShieldExclamationIcon
        aria-hidden="true"
        className="mt-[3px] h-3.5 w-3.5 flex-shrink-0"
        style={{ color: "var(--cat-amber-fg)" }}
      />
      <p className="min-w-0 flex-1 text-txt-secondary">
        {t("mail.sender_identity_mismatch")}
      </p>
    </div>
  );
}
