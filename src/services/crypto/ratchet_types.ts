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
import { type RecoveryLaneData } from "./ratchet_recovery_lane";

export interface RatchetRecipientData {
  ephemeral_key?: string;
  header: {
    dh_public: string;
    previous_chain_length: number;
    message_number: number;
    v?: number;
    sb?: string;
  };
  ciphertext: string;
  nonce: string;
  kc?: string;
  pq_ciphertext?: string;
  pq_key_id?: number;
  x3dh_v?: number;
  opk_id?: number;
  spk_id?: string;
  ifp?: string;
  recovery?: RecoveryLaneData;
}

export class RecoveryLaneUnavailableError extends Error {
  constructor(recipient_email: string) {
    super(`recovery lane unavailable for ${recipient_email}`);
    this.name = "RecoveryLaneUnavailableError";
  }
}

export class LaneKeyRecordRefusedError extends Error {
  constructor(identity_public: string) {
    super(`lane key record refused for ${identity_public}`);
    this.name = "LaneKeyRecordRefusedError";
  }
}

export class RecipientKeyUntrustedError extends Error {
  readonly recipient_email: string;

  constructor(recipient_email: string) {
    super(`recipient key untrusted for ${recipient_email}`);
    this.name = "RecipientKeyUntrustedError";
    this.recipient_email = recipient_email;
  }
}

export class RecipientKeyUncheckedError extends RecipientKeyUntrustedError {
  constructor(recipient_email: string) {
    super(recipient_email);
    this.name = "RecipientKeyUncheckedError";
  }
}

export class KeyPinUnavailableError extends Error {
  constructor(pin_id: string) {
    super(`key pin unavailable for ${pin_id}`);
    this.name = "KeyPinUnavailableError";
  }
}

export class RecipientPinUnreadableError extends KeyPinUnavailableError {
  constructor(pin_id: string) {
    super(pin_id);
    this.name = "RecipientPinUnreadableError";
  }
}

export class RecipientVerificationUnreadableError extends RecipientPinUnreadableError {
  constructor(pin_id: string) {
    super(pin_id);
    this.name = "RecipientVerificationUnreadableError";
  }
}

export class PublishedEntryMissingError extends KeyPinUnavailableError {
  constructor(pin_id: string) {
    super(pin_id);
    this.name = "PublishedEntryMissingError";
  }
}

export interface RatchetEnvelope {
  type: "double_ratchet_v1" | "double_ratchet_v2";
  sender_identity_key: string;
  recipients: Record<string, RatchetRecipientData>;
}

export function build_ratchet_envelope(
  sender_identity_public: string,
  recipients: Record<string, RatchetRecipientData>,
): string {
  const envelope: RatchetEnvelope = {
    type: "double_ratchet_v2",
    sender_identity_key: sender_identity_public,
    recipients,
  };

  return JSON.stringify(envelope);
}

export function parse_ratchet_envelope(body: string): RatchetEnvelope | null {
  if (!body.startsWith("{")) return null;

  try {
    const parsed = JSON.parse(body);

    if (
      parsed.type !== "double_ratchet_v1" &&
      parsed.type !== "double_ratchet_v2"
    ) {
      return null;
    }
    if (!parsed.sender_identity_key || !parsed.recipients) return null;

    return parsed as RatchetEnvelope;
  } catch {
    return null;
  }
}

export function is_ratchet_body_text(body: string | null | undefined): boolean {
  if (!body) return false;

  return (
    parse_ratchet_envelope(body) !== null ||
    body.includes('"type":"double_ratchet')
  );
}

export function is_post_quantum_recipient_data(
  data: RatchetRecipientData | null | undefined,
): boolean {
  return Boolean(data?.pq_ciphertext) && data?.pq_key_id !== undefined;
}

const authenticated_post_quantum = new WeakSet<RatchetRecipientData>();

const authenticated_post_quantum_replies = new WeakSet<RatchetRecipientData>();

export function mark_authenticated_post_quantum(
  data: RatchetRecipientData,
): void {
  authenticated_post_quantum.add(data);
}

export function mark_authenticated_post_quantum_reply(
  data: RatchetRecipientData,
): void {
  authenticated_post_quantum_replies.add(data);
}

const owner_pending_post_quantum = new WeakSet<RatchetRecipientData>();

export function mark_post_quantum_owner_pending(
  data: RatchetRecipientData,
): void {
  owner_pending_post_quantum.add(data);
}

export function is_post_quantum_owner_pending_recipient_data(
  data: RatchetRecipientData | null | undefined,
): boolean {
  return !!data && owner_pending_post_quantum.has(data);
}

export function is_authenticated_post_quantum_recipient_data(
  data: RatchetRecipientData | null | undefined,
): boolean {
  if (!data) return false;
  if (authenticated_post_quantum_replies.has(data)) return true;

  return (
    is_post_quantum_recipient_data(data) && authenticated_post_quantum.has(data)
  );
}
