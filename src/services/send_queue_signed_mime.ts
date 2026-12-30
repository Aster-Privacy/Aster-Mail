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

import { array_to_base64 } from "./crypto/base64";
import { is_internal_recipient } from "./recipient_classification";
import { sign_detached, sign_detached_with_keys } from "./crypto/key_manager";
import { resolve_external_signing_key } from "./crypto/external_pgp_key";
import {
  get_passphrase_from_memory,
  get_vault_from_memory,
} from "./crypto/memory_key_store";
import {
  build_protected_mime_entity,
  type ProtectedMimeAttachment,
} from "./pgp_protected_mime";
import { select_published_signing_key } from "./crypto/published_signing_key";
import { is_primary_address } from "./crypto/address_identity_entry";

import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";

export interface SignedMimePayload {
  signed_mime: string;
  signed_mime_signature: string;
  signed_mime_micalg: string;
}

export interface SignedMimeParams {
  subject: string;
  body: string;
  from: string;
  to: string[];
  cc: string[];
  bcc?: string[];
  attachments?: Attachment[];
  obscure_subject?: boolean;
  is_plain_text?: boolean;
}

const text_encoder = new TextEncoder();

export type SigningSkipReason =
  | "vault_identity_key_unavailable"
  | "vault_passphrase_unavailable"
  | "published_key_mismatch_unhealed"
  | "detached_signature_failed"
  | "sender_has_no_signing_key";

let last_signing_skip_reason: SigningSkipReason | undefined;

export function get_last_signing_skip_reason(): SigningSkipReason | undefined {
  return last_signing_skip_reason;
}

function report_signing_skipped(reason: SigningSkipReason): void {
  last_signing_skip_reason = reason;
  console.warn(`outbound pgp message left unsigned: ${reason}`);
}

const MAX_SIGNED_ATTACHMENT_BYTES = 11 * 1024 * 1024;

export function has_external_recipient(recipients: string[]): boolean {
  return recipients.some(
    (recipient) =>
      recipient.trim().length > 0 && !is_internal_recipient(recipient),
  );
}

export function should_attach_signed_mime(params: {
  recipients: string[];
  encrypt_emails?: boolean;
  require_encryption?: boolean;
  attachments?: Attachment[];
  secure_external?: boolean;
}): boolean {
  if (params.secure_external) return false;

  if (!has_external_recipient(params.recipients)) return false;

  const attachment_bytes = (params.attachments ?? []).reduce(
    (total, att) => total + (att.size_bytes ?? att.data.byteLength ?? 0),
    0,
  );

  if (attachment_bytes > MAX_SIGNED_ATTACHMENT_BYTES) return false;

  if (params.encrypt_emails === true || params.require_encryption === true) {
    return true;
  }

  return attachment_bytes === 0;
}

function sender_address(from: string): string {
  const bracketed = from.match(/<([^<>]+)>\s*$/);

  return (bracketed ? bracketed[1] : from).trim().toLowerCase();
}

export function is_primary_sender(
  from: string,
  primary_address: string | null | undefined,
): boolean {
  if (!primary_address?.trim()) return false;

  return is_primary_address(sender_address(from), primary_address);
}

function plus_tag(address: string): string {
  const normalized = address.trim().toLowerCase();
  const local = normalized.slice(0, Math.max(normalized.lastIndexOf("@"), 0));
  const plus = local.indexOf("+");

  return plus < 0 ? "" : local.slice(plus);
}

export function is_tagged_primary_sender(
  from: string,
  primary_address: string | null | undefined,
): boolean {
  if (!is_primary_sender(from, primary_address)) return false;

  return plus_tag(sender_address(from)) !== plus_tag(primary_address ?? "");
}

export async function alias_pgp_allowed(): Promise<boolean> {
  try {
    const { api_client } = await import("@/services/api/client");
    const response = await api_client.get<{ alias_pgp_enabled?: boolean }>(
      "/settings/v1/encryption",
    );

    if (response.error || !response.data) return false;

    return response.data.alias_pgp_enabled !== false;
  } catch {
    return false;
  }
}

async function resolve_primary_address(): Promise<string | null> {
  try {
    const { get_current_account } = await import("@/services/account_manager");
    const account = await get_current_account();

    return account?.user?.email ?? null;
  } catch {
    return null;
  }
}

async function sign_with_internal_key(
  mime_bytes: Uint8Array,
  vault: NonNullable<ReturnType<typeof get_vault_from_memory>>,
  passphrase: string,
): Promise<Awaited<ReturnType<typeof sign_detached>> | "unhealed"> {
  const armored_secret_key = await select_published_signing_key(vault);

  if (!armored_secret_key) return "unhealed";

  return sign_detached(mime_bytes, { armored_secret_key, passphrase });
}

export async function build_signed_mime_payload(
  params: SignedMimeParams,
): Promise<SignedMimePayload | undefined> {
  const all_recipients = [...params.to, ...params.cc, ...(params.bcc ?? [])];

  if (!has_external_recipient(all_recipients)) return undefined;

  const primary_address = await resolve_primary_address();

  if (!is_primary_sender(params.from, primary_address)) {
    last_signing_skip_reason = "sender_has_no_signing_key";

    return undefined;
  }

  if (
    is_tagged_primary_sender(params.from, primary_address) &&
    !(await alias_pgp_allowed())
  ) {
    last_signing_skip_reason = "sender_has_no_signing_key";

    return undefined;
  }

  const vault = get_vault_from_memory();
  const passphrase = get_passphrase_from_memory();

  if (!vault?.identity_key || !passphrase) {
    report_signing_skipped(
      vault?.identity_key
        ? "vault_passphrase_unavailable"
        : "vault_identity_key_unavailable",
    );

    return undefined;
  }

  const attachments: ProtectedMimeAttachment[] = (params.attachments ?? []).map(
    (att) => ({
      filename: att.name,
      content_type: att.mime_type,
      data_base64: array_to_base64(new Uint8Array(att.data)),
      content_id: att.content_id,
    }),
  );

  const mime = build_protected_mime_entity({
    subject: params.subject,
    body: params.is_plain_text
      ? outgoing_html_to_plain_text(params.body)
      : params.body,
    is_html: !params.is_plain_text,
    from: params.from,
    to: params.to,
    cc: params.cc,
    attachments,
    obscure_subject: params.obscure_subject === true,
  });

  const mime_bytes = text_encoder.encode(mime);
  const external_signing_key = await resolve_external_signing_key();
  let signed: Awaited<ReturnType<typeof sign_detached>> = null;

  if (external_signing_key) {
    signed = await sign_detached_with_keys(mime_bytes, [external_signing_key]);
  }

  if (!signed) {
    const internal = await sign_with_internal_key(mime_bytes, vault, passphrase);

    if (internal === "unhealed") {
      report_signing_skipped("published_key_mismatch_unhealed");

      return undefined;
    }

    signed = internal;
  }

  if (!signed) {
    report_signing_skipped("detached_signature_failed");

    return undefined;
  }

  last_signing_skip_reason = undefined;

  return {
    signed_mime: array_to_base64(mime_bytes),
    signed_mime_signature: signed.signature,
    signed_mime_micalg: signed.micalg,
  };
}
