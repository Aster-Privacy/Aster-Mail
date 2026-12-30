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
import type { received_reply_source } from "@/components/email/delivery_reply_address";
import type { plain_quote_proof } from "@/services/quote_basis_store";
import type { DecryptedThreadMessage } from "@/types/thread";

import {
  RATCHET_PENDING_SENTINEL,
  RATCHET_UNDECRYPTABLE_SENTINEL,
  is_ratchet_envelope,
  is_ratchet_verified_body,
} from "@/utils/email_crypto";
import {
  get_message_sender_identity,
  is_end_to_end_ratchet_plaintext,
  type SenderIdentityStatus,
} from "@/services/crypto/ratchet_verification_status";
import { is_unreadable_body } from "@/utils/undecryptable_body";

export type SenderIdentityNoticeKind = NonNullable<
  DecryptedThreadMessage["sender_identity"]
>;

const UNBOUND_ENVELOPE_FIELD = "sender_identity_unbound";

export function settle_envelope_binding<Envelope>(
  envelope: Envelope,
  unbound: boolean,
): Envelope {
  if (envelope && typeof envelope === "object") {
    const fields = envelope as Record<string, unknown>;

    delete fields[UNBOUND_ENVELOPE_FIELD];
    if (unbound) fields[UNBOUND_ENVELOPE_FIELD] = true;
  }

  return envelope;
}

export function is_unbound_envelope(envelope: unknown): boolean {
  return (
    !!envelope &&
    typeof envelope === "object" &&
    (envelope as Record<string, unknown>)[UNBOUND_ENVELOPE_FIELD] === true
  );
}

export function as_notice_kind(
  status: SenderIdentityStatus | string | null | undefined,
): SenderIdentityNoticeKind | undefined {
  return status === "mismatch" ||
    status === "unverified" ||
    status === "unproven" ||
    status === "first_contact"
    ? status
    : undefined;
}

export function stronger_sender_identity(
  ...kinds: (SenderIdentityStatus | string | null | undefined)[]
): SenderIdentityNoticeKind | undefined {
  const notices = kinds.map(as_notice_kind);

  if (notices.includes("mismatch")) return "mismatch";
  if (notices.includes("unverified")) return "unverified";
  if (notices.includes("unproven")) return "unproven";

  return notices.includes("first_contact") ? "first_contact" : undefined;
}

export function is_untrusted_ratchet_body(
  raw_body: string | null | undefined,
  decrypted_body: string | null | undefined,
  message_id: string | undefined,
): boolean {
  return (
    is_ratchet_envelope(raw_body) &&
    !!decrypted_body &&
    decrypted_body !== RATCHET_UNDECRYPTABLE_SENTINEL &&
    decrypted_body !== RATCHET_PENDING_SENTINEL &&
    !is_ratchet_envelope(decrypted_body) &&
    !is_ratchet_verified_body(raw_body, decrypted_body, message_id)
  );
}

export function carried_sender_identity(
  envelope: unknown,
  message_id: string | undefined,
  untrusted_ratchet_body: boolean,
): SenderIdentityNoticeKind | undefined {
  const recorded = message_id ? get_message_sender_identity(message_id) : null;
  const doubted_body =
    untrusted_ratchet_body &&
    recorded !== "first_contact" &&
    recorded !== "unproven";

  return stronger_sender_identity(
    recorded,
    is_unbound_envelope(envelope) || doubted_body ? "unverified" : null,
  );
}

export function plain_proof_for(
  envelope: unknown,
  message_id: string | undefined,
  raw_body: string | null | undefined,
  opened_body: string | null | undefined,
): plain_quote_proof {
  if (!is_ratchet_envelope(raw_body)) return "open";
  if (is_unreadable_body(opened_body) || opened_body === raw_body) {
    return "unread";
  }
  if (!is_end_to_end_ratchet_plaintext(opened_body, message_id)) {
    return "unauthenticated";
  }

  const identity = carried_sender_identity(
    envelope,
    message_id,
    is_untrusted_ratchet_body(raw_body, opened_body, message_id),
  );

  return identity === "unverified" ||
    identity === "unproven" ||
    identity === "mismatch"
    ? "unauthenticated"
    : "open";
}

export function sender_identity_field(
  kind: SenderIdentityNoticeKind | undefined,
): Pick<DecryptedThreadMessage, "sender_identity"> {
  return kind ? { sender_identity: kind } : {};
}

export function invite_sender_proof(
  messages: readonly Pick<
    DecryptedThreadMessage,
    | "id"
    | "sender_identity"
    | "sent_encryption_scope"
    | "e2e_sender_bound"
    | "routing_token"
    | "raw_headers"
    | "to_recipients"
    | "cc_recipients"
  >[],
  email: {
    id: string;
    sent_encryption_scope?: string;
    e2e_sender_bound?: boolean;
  },
): {
  sender_identity?: string;
  sent_encryption_scope?: string;
  e2e_sender_bound?: boolean;
  delivery?: received_reply_source;
} {
  const entry = messages.find((message) => message.id === email.id);

  return {
    sender_identity: entry?.sender_identity,
    sent_encryption_scope: entry
      ? entry.sent_encryption_scope
      : email.sent_encryption_scope,
    e2e_sender_bound: (entry ?? email).e2e_sender_bound,
    delivery: entry && {
      routing_token: entry.routing_token,
      raw_headers: entry.raw_headers,
      to_emails: entry.to_recipients?.map((recipient) => recipient.email),
      cc_emails: entry.cc_recipients?.map((recipient) => recipient.email),
    },
  };
}
