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
import type { SentEncryptionScope } from "@/services/crypto/sent_encryption_evidence";
import type { SenderVerificationStatus } from "@/types/email";
import type { DecryptedThreadMessage } from "@/types/thread";

import { stronger_sender_identity } from "./sender_identity_carry";

import { has_readable_body } from "@/components/email/thread_message_merge";

interface HeaderFields {
  id: string;
  sender: string;
  sender_email: string;
  display_sender_name?: string;
  display_sender_email?: string;
  forwarding_service?: string;
  subject: string;
  e2e_verified?: boolean;
  e2e_sender_bound?: boolean;
  e2e_details_sealed?: boolean;
  sent_encryption_scope?: SentEncryptionScope;
  sender_verification?: SenderVerificationStatus;
  sender_identity?: "first_contact" | "unproven" | "unverified" | "mismatch";
}

export function displayed_header<T extends HeaderFields>(
  email: T,
  thread_messages: readonly DecryptedThreadMessage[],
): T {
  const shown = thread_messages.find((message) => message.id === email.id);

  if (
    !shown ||
    shown.payload_unavailable ||
    shown.is_sending ||
    shown.item_type === "draft" ||
    !has_readable_body(shown)
  ) {
    return email;
  }

  const sender = shown.sender_email
    ? {
        sender:
          shown.sender_name ||
          (shown.sender_email === email.sender_email
            ? email.sender
            : shown.sender_email),
        sender_email: shown.sender_email,
        display_sender_name: shown.display_sender_name,
        display_sender_email: shown.display_sender_email,
        forwarding_service: shown.forwarding_service,
      }
    : {};

  return {
    ...email,
    ...sender,
    subject: shown.subject || "",
    e2e_verified: !!shown.e2e_verified,
    e2e_sender_bound: !!shown.e2e_sender_bound,
    e2e_details_sealed: !!shown.e2e_details_sealed,
    sent_encryption_scope: shown.sent_encryption_scope,
    sender_verification:
      email.sender_verification === "invalid"
        ? "invalid"
        : shown.sender_verification,
    sender_identity: stronger_sender_identity(
      shown.sender_identity,
      email.sender_identity,
    ),
  };
}
