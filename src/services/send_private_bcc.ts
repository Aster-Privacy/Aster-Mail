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
import type { Attachment } from "@/components/compose/compose_shared";

import {
  encrypt_for_recipients,
  seal_body_for_self,
} from "./send_queue_body_encryption";
import { canonical_address_form } from "./crypto/address_identity_entry";
import { fetch_internal_public_keys } from "./send_queue_recipients";
import { is_internal_recipient } from "./recipient_classification";
import {
  create_error,
  recipient_keys_unavailable_error,
  type EncryptionResult,
} from "./send_queue_types";
import {
  encrypt_attachments_for_send,
  type EncryptedAttachmentForSend,
} from "./crypto/attachment_crypto";

import { derive_own_public_key } from "@/utils/email_crypto";
import { get_active_translations } from "@/lib/i18n/translations";

export interface PrivateBccEncryption extends EncryptionResult {
  recipient_bodies?: Record<string, string>;
}

export interface PrivateBccRecipients {
  to: string[];
  cc?: string[];
  bcc?: string[];
}

function unique_lower(addresses: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const address of addresses) {
    const key = address.trim().toLowerCase();

    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(address.trim());
  }

  return result;
}

export function hidden_internal_bcc(
  recipients: PrivateBccRecipients,
): string[] {
  const visible = new Set(
    [...recipients.to, ...(recipients.cc ?? [])].map((r) =>
      r.trim().toLowerCase(),
    ),
  );

  return unique_lower(recipients.bcc ?? []).filter(
    (r) => is_internal_recipient(r) && !visible.has(r.toLowerCase()),
  );
}

export const SELF_COPY_REQUIRED_CODE = "SELF_COPY_REQUIRED";

export class SelfCopyRequiredError extends Error {
  addresses: string[];

  constructor(addresses: string[]) {
    super(SELF_COPY_REQUIRED_CODE);
    this.addresses = addresses;
  }
}

export function parse_self_copy_addresses(
  message: string | undefined,
): string[] {
  return (message ?? "")
    .split(/[\s,]+/)
    .map((part) => part.trim())
    .filter((part) => /^[^@\s]+@[^@\s]+$/.test(part));
}

const learned_own_forms = new Set<string>();

export function remember_own_addresses(addresses: string[]): number {
  let added = 0;

  for (const address of addresses) {
    const form = canonical_address_form(address);

    if (form && !learned_own_forms.has(form)) {
      learned_own_forms.add(form);
      added += 1;
    }
  }

  return added;
}

export function reset_learned_own_addresses(): void {
  learned_own_forms.clear();
}

export async function own_address_forms(
  sender_email: string,
): Promise<Set<string>> {
  const forms = new Set<string>(learned_own_forms);
  const sender_form = canonical_address_form(sender_email);

  if (sender_form) forms.add(sender_form);

  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);
  const primary_form = canonical_address_form(account?.user?.email ?? "");

  if (primary_form) forms.add(primary_form);

  return forms;
}

export function own_internal_recipients(
  recipients: PrivateBccRecipients,
  own_forms: Set<string>,
): string[] {
  const all = [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ];

  return unique_lower(all).filter((r) => {
    const form = canonical_address_form(r);

    return is_internal_recipient(r) && form !== "" && own_forms.has(form);
  });
}

function shared_targets(
  recipients: PrivateBccRecipients,
  own_forms: Set<string> = new Set(),
): string[] {
  const hidden = new Set(
    hidden_internal_bcc(recipients).map((r) => r.toLowerCase()),
  );

  return [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ].filter(
    (r) =>
      !hidden.has(r.trim().toLowerCase()) &&
      !(is_internal_recipient(r) && own_forms.has(canonical_address_form(r))),
  );
}

export async function encrypt_with_private_bcc(
  body: string,
  recipients: PrivateBccRecipients,
  sender_email: string,
  allow_non_post_quantum = false,
): Promise<PrivateBccEncryption> {
  const hidden = hidden_internal_bcc(recipients);
  const all = [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ];

  const own_forms = await own_address_forms(sender_email);
  const own_recipients = own_internal_recipients(recipients, own_forms);

  if (hidden.length === 0 && own_recipients.length === 0) {
    return encrypt_for_recipients(
      body,
      all,
      sender_email,
      allow_non_post_quantum,
    );
  }

  const own_lower = new Set(own_recipients.map((r) => r.toLowerCase()));
  const targets = shared_targets(recipients, own_forms);
  const has_external = targets.some((r) => !is_internal_recipient(r));
  const shared_internal = targets.filter(is_internal_recipient);

  const shared =
    shared_internal.length === 0 && own_recipients.length > 0
      ? {
          encrypted_body: await seal_body_for_self(body, sender_email),
          is_encrypted: true,
        }
      : await encrypt_for_recipients(
          body,
          shared_internal.length > 0 ? shared_internal : [sender_email],
          sender_email,
          allow_non_post_quantum,
        );

  const recipient_bodies: Record<string, string> = {};

  for (const recipient of unique_lower([...hidden, ...own_recipients])) {
    if (own_lower.has(recipient.toLowerCase())) {
      recipient_bodies[recipient] = await seal_body_for_self(
        body,
        sender_email,
      );
      continue;
    }

    const own = await encrypt_for_recipients(
      body,
      [recipient],
      sender_email,
      allow_non_post_quantum,
    );

    if (!own.is_encrypted) {
      throw create_error(
        "encryption_failed",
        get_active_translations().errors.failed_encrypt_envelope,
      );
    }
    recipient_bodies[recipient] = own.encrypted_body;
  }

  if (!shared.is_encrypted) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.failed_encrypt_envelope,
    );
  }

  return has_external
    ? {
        encrypted_body: body,
        is_encrypted: false,
        internal_encrypted_body: shared.encrypted_body,
        recipient_bodies,
      }
    : {
        encrypted_body: shared.encrypted_body,
        is_encrypted: true,
        recipient_bodies,
      };
}

export async function encrypt_attachments_with_private_bcc(
  attachments: Attachment[],
  recipients: PrivateBccRecipients,
  internal_copy_is_encrypted: boolean,
  seal_shared_meta: boolean = false,
  session_keys: Uint8Array[] | null = null,
): Promise<EncryptedAttachmentForSend[]> {
  const hidden = hidden_internal_bcc(recipients);
  const targets = shared_targets(recipients);
  const has_external = targets.some((r) => !is_internal_recipient(r));
  const shared_internal = unique_lower(targets.filter(is_internal_recipient));

  if (seal_shared_meta) {
    let sealing_keys = await fetch_internal_public_keys(shared_internal);

    if (sealing_keys.length === 0) {
      const own_key = await derive_own_public_key();

      sealing_keys = own_key ? [own_key] : [];
    }

    if (sealing_keys.length === 0) {
      throw recipient_keys_unavailable_error(shared_internal);
    }

    const sealed_private_keys: Record<string, string[]> = {};

    for (const recipient of hidden) {
      sealed_private_keys[recipient] = await fetch_internal_public_keys([
        recipient,
      ]);
    }

    return encrypt_attachments_for_send(
      attachments,
      sealing_keys,
      true,
      sealed_private_keys,
      null,
      session_keys,
    );
  }

  const split_outside_copy = internal_copy_is_encrypted && has_external;
  let shared_keys = await fetch_internal_public_keys(
    split_outside_copy ? shared_internal : targets,
  );

  if (shared_keys.length === 0 && hidden.length > 0 && !split_outside_copy) {
    const own_key = await derive_own_public_key();

    shared_keys = own_key ? [own_key] : [];
  }

  if (
    internal_copy_is_encrypted &&
    shared_keys.length === 0 &&
    (!split_outside_copy || shared_internal.length > 0)
  ) {
    throw recipient_keys_unavailable_error(
      shared_internal.length > 0 ? shared_internal : targets,
    );
  }

  const private_keys: Record<string, string[]> = {};

  for (const recipient of hidden) {
    private_keys[recipient] = await fetch_internal_public_keys([recipient]);
  }

  return encrypt_attachments_for_send(
    attachments,
    shared_keys.length > 0 ? shared_keys : undefined,
    internal_copy_is_encrypted && !split_outside_copy,
    private_keys,
    split_outside_copy ? shared_internal : null,
    session_keys,
  );
}
