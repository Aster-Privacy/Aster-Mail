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
} from "@heroicons/react/24/outline";

import { use_i18n } from "@/lib/i18n/context";
import {
  get_message_sender_identity,
  subscribe_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import {
  stronger_sender_identity,
  type SenderIdentityNoticeKind,
} from "@/components/email/shared/sender_identity_carry";

type NoticeMessage = Pick<
  DecryptedThreadMessage,
  "id" | "item_type" | "system_origin" | "sender_identity"
>;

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
  return stronger_sender_identity(carried, live);
}

interface SenderIdentityNoticeProps {
  message: NoticeMessage;
  className?: string;
}

export function SenderIdentityNotice({
  message,
  className = "mx-4 mt-2 mb-3",
}: SenderIdentityNoticeProps) {
  const { t } = use_i18n();
  const live = useSyncExternalStore(
    subscribe_message_sender_identity,
    live_sender_identity_reader(message.id),
    no_live_sender_identity,
  );
  const kind = sender_identity_notice_kind(message.sender_identity, live);

  if (!kind || message.item_type !== "received" || message.system_origin) {
    return null;
  }

  const mismatch = kind === "mismatch";
  const Icon = mismatch ? ShieldExclamationIcon : InformationCircleIcon;

  return (
    <div
      className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${
        mismatch ? "" : "border-edge-secondary bg-surf-secondary"
      } ${className}`}
      data-sender-identity={kind}
      data-testid="message-sender-identity-notice"
      role="status"
      style={
        mismatch
          ? {
              backgroundColor: "var(--cat-amber-soft)",
              borderColor: "var(--cat-amber-border)",
            }
          : undefined
      }
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 h-4 w-4 flex-shrink-0 ${mismatch ? "" : "text-txt-muted"}`}
        style={mismatch ? { color: "var(--cat-amber-fg)" } : undefined}
      />
      <p className="min-w-0 flex-1 text-[13px] leading-snug text-txt-secondary">
        {t(
          mismatch
            ? "mail.sender_identity_mismatch"
            : "mail.sender_identity_unverified",
        )}
      </p>
    </div>
  );
}
