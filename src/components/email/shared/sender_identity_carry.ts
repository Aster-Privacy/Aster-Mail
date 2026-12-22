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

import {
  RATCHET_PENDING_SENTINEL,
  RATCHET_UNDECRYPTABLE_SENTINEL,
  is_ratchet_envelope,
  is_ratchet_verified_body,
} from "@/utils/email_crypto";
import {
  get_message_sender_identity,
  is_repeated_delivery,
  type SenderIdentityStatus,
} from "@/services/crypto/ratchet_verification_status";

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
    status === "unknown"
    ? status
    : undefined;
}

export function stronger_sender_identity(
  ...kinds: (SenderIdentityStatus | string | null | undefined)[]
): SenderIdentityNoticeKind | undefined {
  const notices = kinds.map(as_notice_kind);

  if (notices.includes("mismatch")) return "mismatch";

  if (notices.includes("unverified")) return "unverified";

  return notices.includes("unknown") ? "unknown" : undefined;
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

function untrusted_body_identity(
  recorded: SenderIdentityStatus | null,
  message_id: string | undefined,
): SenderIdentityNoticeKind {
  return !recorded || !message_id || is_repeated_delivery(message_id)
    ? "unverified"
    : "unknown";
}

export function carried_sender_identity(
  envelope: unknown,
  message_id: string | undefined,
  untrusted_ratchet_body: boolean,
): SenderIdentityNoticeKind | undefined {
  const recorded = message_id ? get_message_sender_identity(message_id) : null;

  return stronger_sender_identity(
    recorded,
    is_unbound_envelope(envelope) ? "unverified" : null,
    untrusted_ratchet_body
      ? untrusted_body_identity(recorded, message_id)
      : null,
  );
}

export function sender_identity_field(
  kind: SenderIdentityNoticeKind | undefined,
): Pick<DecryptedThreadMessage, "sender_identity"> {
  return kind ? { sender_identity: kind } : {};
}

export function invite_sender_proof(
  messages: readonly Pick<
    DecryptedThreadMessage,
    "id" | "sender_identity" | "sent_encryption_scope" | "e2e_sender_bound"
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
} {
  const entry = messages.find((message) => message.id === email.id);

  return {
    sender_identity: entry?.sender_identity,
    sent_encryption_scope: entry
      ? entry.sent_encryption_scope
      : email.sent_encryption_scope,
    e2e_sender_bound: (entry ?? email).e2e_sender_bound,
  };
}
