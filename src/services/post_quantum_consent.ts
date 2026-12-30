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
import {
  confirm_internal_key_trust,
  confirm_unconfirmed_keys,
  type InternalKeyTrustResult,
} from "./key_trust_consent";
import { find_unregistered_aster_addresses } from "./recipient_existence";
import {
  check_post_quantum_status,
  type PostQuantumCoverage,
} from "./send_queue_encryption";
import {
  recipient_not_on_aster_message,
  type PostQuantumShortfall,
} from "./send_queue_types";
import { find_unconfirmed_recipients } from "./unconfirmed_recipient_keys";
import { read_unchecked_identity } from "./crypto/safety_number_standing";
import {
  issue_post_quantum_grant,
  type PostQuantumGrant,
} from "./crypto/post_quantum_grant";

import { get_active_translations } from "@/lib/i18n/translations";

export type PostQuantumPromptHandler = (
  recipients: string[],
  downgraded: string[],
  unverified: string[],
) => Promise<boolean>;

export type KeyCheckAnswer = "compared" | "send_once" | "cancel";

export type KeyCheckPromptHandler = (email: string) => Promise<KeyCheckAnswer>;

export interface PostQuantumConsent {
  proceed: boolean;
  post_quantum_grant?: PostQuantumGrant;
  blocked_by?: PostQuantumConsentBlock;
  declined_block?: PostQuantumConsentBlock;
  shortfall?: PostQuantumShortfall;
  message?: string;
}

export interface PostQuantumConsentOptions {
  has_attachments?: boolean;
}

export type PostQuantumConsentBlock =
  | "errors.recipient_key_untrusted"
  | "errors.recipient_key_unchecked"
  | "errors.recipient_key_unreadable"
  | "errors.recipient_key_unconfirmed"
  | "errors.key_trust_check_failed"
  | "errors.recipient_not_on_aster";

export function describe_consent_block(block: PostQuantumConsentBlock): string {
  const errors = get_active_translations().errors;

  if (block === "errors.recipient_key_untrusted") {
    return errors.recipient_key_untrusted;
  }

  if (block === "errors.recipient_key_unchecked") {
    return errors.recipient_key_unchecked;
  }

  if (block === "errors.recipient_key_unconfirmed") {
    return errors.recipient_key_unconfirmed;
  }

  return block === "errors.recipient_key_unreadable"
    ? errors.recipient_key_unreadable
    : errors.key_trust_check_failed;
}

let prompt_handler: PostQuantumPromptHandler | null = null;

export function set_post_quantum_prompt_handler(
  handler: PostQuantumPromptHandler | null,
): void {
  prompt_handler = handler;
}

export function can_ask_post_quantum_consent(): boolean {
  return prompt_handler !== null;
}

let key_check_handler: KeyCheckPromptHandler | null = null;

export function set_key_check_prompt_handler(
  handler: KeyCheckPromptHandler | null,
): void {
  key_check_handler = handler;
}

async function resolve_unchecked_keys(
  held: Record<string, string>,
): Promise<Record<string, string> | PostQuantumConsent> {
  const block = "errors.recipient_key_unchecked";
  const allowed: Record<string, string> = {};

  for (const [email, identity] of Object.entries(held)) {
    if (!key_check_handler) return { ...BLOCKED, blocked_by: block };

    const answer = await key_check_handler(email);

    if (answer === "send_once") {
      allowed[email] = identity;
      continue;
    }

    if (answer !== "compared" || (await read_unchecked_identity(email))) {
      return { ...BLOCKED, declined_block: block };
    }
  }

  return allowed;
}

export async function request_post_quantum_send_confirmation(
  recipients: string[],
  downgraded: string[] = [],
  unverified: string[] = [],
): Promise<boolean> {
  if (!prompt_handler) return false;

  return prompt_handler(recipients, downgraded, unverified);
}

const BLOCKED: PostQuantumConsent = { proceed: false };

function coverage_block(
  coverage: PostQuantumCoverage,
): PostQuantumConsentBlock | null {
  if (coverage.untrusted.length > 0) return "errors.recipient_key_untrusted";
  if (coverage.unreadable.length > 0) return "errors.recipient_key_unreadable";

  return null;
}

async function resolve_key_trust(
  recipients: string[],
  sender_email: string | undefined,
  coverage: PostQuantumCoverage,
): Promise<PostQuantumCoverage | PostQuantumConsent> {
  const block = coverage_block(coverage);

  if (!block) return coverage;

  const result = await confirm_internal_key_trust(
    coverage.untrusted,
    coverage.unreadable,
    sender_email,
  );

  return recheck_after_answer(recipients, sender_email, result, block);
}

async function recheck_after_answer(
  recipients: string[],
  sender_email: string | undefined,
  result: InternalKeyTrustResult,
  block: PostQuantumConsentBlock,
): Promise<PostQuantumCoverage | PostQuantumConsent> {
  if (result === "declined") return { ...BLOCKED, declined_block: block };
  if (result === "unavailable") return { ...BLOCKED, blocked_by: block };

  const rechecked = await check_post_quantum_status(recipients, sender_email);
  const still_blocked = coverage_block(rechecked);

  return still_blocked ? { ...BLOCKED, blocked_by: still_blocked } : rechecked;
}

async function resolve_attachment_keys(
  recipients: string[],
  sender_email: string | undefined,
  coverage: PostQuantumCoverage,
): Promise<PostQuantumCoverage | PostQuantumConsent> {
  const unconfirmed = await find_unconfirmed_recipients(
    recipients,
    sender_email ?? "",
  );

  if (unconfirmed.length === 0) return coverage;

  return recheck_after_answer(
    recipients,
    sender_email,
    await confirm_unconfirmed_keys(unconfirmed),
    "errors.recipient_key_unconfirmed",
  );
}

function is_consent(
  value: PostQuantumCoverage | PostQuantumConsent,
): value is PostQuantumConsent {
  return "proceed" in value;
}

function is_consent_block(
  value: Record<string, string> | PostQuantumConsent,
): value is PostQuantumConsent {
  return "proceed" in value;
}

export async function ensure_post_quantum_consent(
  recipients: string[],
  sender_email?: string,
  options: PostQuantumConsentOptions = {},
): Promise<PostQuantumConsent> {
  let missing: string[];
  let downgraded: string[];
  let unverified: string[];
  let identities: Record<string, string>;
  let allowed_keys: Record<string, string>;

  try {
    const initial = await check_post_quantum_status(recipients, sender_email);
    const trusted = await resolve_key_trust(recipients, sender_email, initial);

    if (is_consent(trusted)) return trusted;

    const coverage = options.has_attachments
      ? await resolve_attachment_keys(recipients, sender_email, trusted)
      : trusted;

    if (is_consent(coverage)) return coverage;

    const checked = await resolve_unchecked_keys(coverage.unchecked ?? {});

    if (is_consent_block(checked)) return checked;

    allowed_keys = checked;

    missing = coverage.missing;
    downgraded = coverage.downgraded;
    unverified = coverage.unverified;
    identities = coverage.identities ?? {};
  } catch {
    return { ...BLOCKED, blocked_by: "errors.key_trust_check_failed" };
  }

  if (missing.length === 0) {
    return Object.keys(allowed_keys).length === 0
      ? { proceed: true }
      : {
          proceed: true,
          post_quantum_grant: issue_post_quantum_grant([], {}, allowed_keys),
        };
  }

  const unregistered = await find_unregistered_aster_addresses(missing);

  if (unregistered.length > 0) {
    return {
      ...BLOCKED,
      blocked_by: "errors.recipient_not_on_aster",
      message: recipient_not_on_aster_message(unregistered),
    };
  }

  const allowed = await request_post_quantum_send_confirmation(
    missing,
    downgraded,
    unverified,
  );

  if (!allowed) {
    return { ...BLOCKED, shortfall: { missing, downgraded, unverified } };
  }

  return {
    proceed: true,
    post_quantum_grant: issue_post_quantum_grant(
      missing,
      identities,
      allowed_keys,
    ),
  };
}
