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
import type { ExternalKeyInfo } from "./api/keys";

import { discover_external_keys_batch } from "./api/keys";
import { get_cached_preferences } from "./api/preferences";
import { array_to_base64, base64_to_array } from "./crypto/base64";
import { with_aes_kw_fallback } from "./crypto/webcrypto_aes_kw";
import {
  check_owner_key_pin,
  find_saved_recipient_key,
  lookup_saved_key,
  owner_key_fingerprint,
} from "./crypto/ratchet_identity_pin";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
} from "./crypto/ratchet_types";
import {
  build_protected_mime_entity,
  type ProtectedMimeAttachment,
} from "./pgp_protected_mime";
import { build_signed_mime_payload } from "./send_queue_signed_mime";
import { assert_owner_key_confirmed } from "./send_queue_recipients";
import { create_error } from "./send_queue_types";
import { is_listed_pgp_recipient } from "./recipient_lock_state";
import {
  external_key_trust,
  key_names_address,
  will_encrypt_opportunistically,
} from "./opportunistic_key_trust";

import { outgoing_html_to_plain_text } from "@/lib/outgoing_plain_text";
import { trim_end_while } from "@/lib/linear_trim";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { get_active_translations } from "@/lib/i18n/translations";

export const CLIENT_COPY_PLACEHOLDER_BODY = " ";

const MAX_COPY_ATTACHMENT_BYTES = 11 * 1024 * 1024;
const BASE_COPY_BYTES = 10 * 1024 * 1024;
const MAX_COPY_BYTES = 48 * 1024 * 1024;
const MAX_TOTAL_COPY_BYTES = 80 * 1024 * 1024;

export interface ClientPgpCopyParams {
  outside_recipients: string[];
  force_pgp?: boolean;
  pgp_recipients?: string[];
  require_encryption?: boolean;
  encrypt_by_default?: boolean;
  obscure_subject?: boolean;
  subject: string;
  body: string;
  from: string;
  to: string[];
  cc: string[];
  bcc: string[];
  attachments: Attachment[];
  is_plain_text?: boolean;
}

export type EncryptionDecision = "encrypt" | "server" | "plain";

export function resolve_encrypt_by_default(
  setting: boolean | undefined,
  info?: ExternalKeyInfo,
): boolean {
  if (typeof setting === "boolean") return setting;

  const last_known = get_cached_preferences()?.encrypt_emails;

  if (typeof last_known === "boolean") return last_known;

  return info?.will_encrypt === true;
}

export function decide_recipient_encryption(
  info: ExternalKeyInfo | undefined,
  params: Pick<
    ClientPgpCopyParams,
    "force_pgp" | "require_encryption" | "encrypt_by_default"
  >,
  listed = false,
): EncryptionDecision {
  const found = Boolean(info?.found && info.public_key);
  const explicit =
    listed || params.force_pgp === true || params.require_encryption === true;

  if (explicit) return found ? "encrypt" : "server";

  if (params.force_pgp === false) return "plain";

  if (!found) return "plain";

  return will_encrypt_opportunistically(
    info,
    resolve_encrypt_by_default(params.encrypt_by_default, info),
  )
    ? "encrypt"
    : "plain";
}

function attachment_bytes(attachments: Attachment[]): number {
  return attachments.reduce(
    (total, att) => total + (att.size_bytes ?? att.data.byteLength ?? 0),
    0,
  );
}

export const CLIENT_COPY_ATTACHMENT_LIMIT_MB =
  MAX_COPY_ATTACHMENT_BYTES / (1024 * 1024);

export function client_copy_attachments_too_large(
  attachments: Attachment[],
): boolean {
  return attachment_bytes(attachments) > MAX_COPY_ATTACHMENT_BYTES;
}

function unique_recipients(recipients: string[]): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];

  for (const recipient of recipients) {
    const trimmed = recipient.trim();
    const key = trimmed.toLowerCase();

    if (trimmed.length === 0 || seen.has(key)) continue;
    seen.add(key);
    unique.push(trimmed);
  }

  return unique;
}

function is_line_feed(code: number): boolean {
  return code === 0x0a;
}

function to_crlf_lines(text: string): string {
  const normalized = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  return trim_end_while(normalized, is_line_feed).replace(/\n/g, "\r\n");
}

function random_boundary_token(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export function build_signed_mime_entity(
  mime: Uint8Array,
  signature: string,
  micalg: string,
): Uint8Array {
  const boundary = `--=_astermail_signed_${random_boundary_token()}`;
  const encoder = new TextEncoder();
  const head = encoder.encode(
    `Content-Type: multipart/signed; micalg="${micalg}"; protocol="application/pgp-signature"; boundary="${boundary}"\r\n\r\n--${boundary}\r\n`,
  );
  const tail = encoder.encode(
    `\r\n--${boundary}\r\n` +
      'Content-Type: application/pgp-signature; name="signature.asc"\r\n' +
      "Content-Description: OpenPGP digital signature\r\n" +
      'Content-Disposition: attachment; filename="signature.asc"\r\n\r\n' +
      to_crlf_lines(signature.trim()) +
      `\r\n--${boundary}--\r\n`,
  );
  const out = new Uint8Array(head.length + mime.length + tail.length);

  out.set(head, 0);
  out.set(mime, head.length);
  out.set(tail, head.length + mime.length);

  return out;
}

async function build_inner_entity(
  params: ClientPgpCopyParams,
): Promise<Uint8Array> {
  const signed = await build_signed_mime_payload({
    subject: params.subject,
    body: params.body,
    from: params.from,
    to: params.to,
    cc: params.cc,
    bcc: params.bcc,
    attachments: params.attachments,
    obscure_subject: params.obscure_subject === true,
    is_plain_text: params.is_plain_text,
  });

  if (signed) {
    return build_signed_mime_entity(
      base64_to_array(signed.signed_mime),
      signed.signed_mime_signature,
      signed.signed_mime_micalg,
    );
  }

  const attachments: ProtectedMimeAttachment[] = params.attachments.map(
    (att) => ({
      filename: att.name,
      content_type: att.mime_type,
      data_base64: array_to_base64(new Uint8Array(att.data)),
      content_id: att.content_id,
    }),
  );

  return new TextEncoder().encode(
    build_protected_mime_entity({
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
    }),
  );
}

async function encrypt_entity_for(
  entity: Uint8Array,
  armored_public_key: string,
): Promise<string | undefined> {
  const openpgp = await load_openpgp();

  try {
    const public_key = await openpgp.readKey({
      armoredKey: armored_public_key,
    });

    await public_key.getEncryptionKey();

    const encrypted = await with_aes_kw_fallback(async () =>
      openpgp.encrypt({
        message: await openpgp.createMessage({ binary: entity }),
        encryptionKeys: public_key,
        format: "armored",
      }),
    );

    return typeof encrypted === "string" ? encrypted : String(encrypted);
  } catch {
    return undefined;
  }
}

async function matches_saved_key(
  pin_id: string,
  public_key: string,
): Promise<boolean> {
  const saved = await lookup_saved_key(pin_id);

  if (saved === "unreadable") {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unreadable,
    );
  }

  if (!saved) return true;
  if (saved.conflict || !saved.owner) return false;

  const delivered = await owner_key_fingerprint(public_key).catch(() => null);

  return delivered === saved.fingerprint;
}

async function assert_key_unchanged(
  recipient: string,
  public_key: string,
): Promise<void> {
  const pin_id = recipient.trim().toLowerCase();

  if (!(await matches_saved_key(pin_id, public_key))) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_untrusted,
    );
  }

  const status = await check_owner_key_pin(pin_id, public_key).catch(
    (caught) => {
      if (!(caught instanceof KeyPinUnavailableError)) throw caught;

      const errors = get_active_translations().errors;

      throw create_error(
        "encryption_failed",
        caught instanceof RecipientPinUnreadableError
          ? errors.recipient_key_unreadable
          : errors.key_trust_check_failed,
      );
    },
  );

  if (status !== "changed") {
    await assert_owner_key_confirmed(recipient);

    return;
  }

  throw create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_key_untrusted,
  );
}

export async function build_client_pgp_copies(
  params: ClientPgpCopyParams,
): Promise<Record<string, string> | undefined> {
  const recipients = unique_recipients(params.outside_recipients);

  if (recipients.length === 0) return undefined;

  return build_copies_for(recipients, params);
}

function copy_failure(
  explicit: boolean,
  listed: boolean,
  too_large: boolean,
): undefined {
  if (too_large ? listed : explicit) {
    const errors = get_active_translations().errors;

    throw create_error(
      "encryption_failed",
      too_large
        ? errors.pgp_attachments_too_large.replace(
            "{{size}}",
            `${CLIENT_COPY_ATTACHMENT_LIMIT_MB} MB`,
          )
        : errors.failed_pgp_encrypt,
    );
  }

  return undefined;
}

async function opportunistic_key_saved(
  recipient: string,
  public_key: string,
): Promise<boolean> {
  if (!(await key_names_address(public_key, recipient))) return false;

  return (await external_key_trust(recipient, public_key)) === "pinned";
}

function trust_error(
  key: "key_trust_check_failed" | "recipient_key_untrusted",
) {
  return create_error(
    "encryption_failed",
    get_active_translations().errors[key],
  );
}

function single_answer(
  entries: ExternalKeyInfo[],
): ExternalKeyInfo | undefined {
  const [first, ...rest] = entries;

  if (!first) return undefined;

  const agreed = rest.every(
    (entry) =>
      entry.found === first.found && entry.public_key === first.public_key,
  );

  return agreed ? first : undefined;
}

async function has_saved_pin(address: string): Promise<boolean> {
  const saved = await find_saved_recipient_key(address).catch(() => null);

  return !!saved && !saved.unreadable && !saved.accepted_missing;
}

async function any_saved_pin(recipients: string[]): Promise<boolean> {
  for (const recipient of recipients) {
    if (await has_saved_pin(recipient.trim().toLowerCase())) return true;
  }

  return false;
}

async function saved_pin_key(
  recipient: string,
  entries: ExternalKeyInfo[],
  params: ClientPgpCopyParams,
): Promise<string | null> {
  if (params.force_pgp === false) return null;

  const address = recipient.trim().toLowerCase();

  if (!(await has_saved_pin(address))) return null;

  const delivered = entries.map((entry) =>
    entry.found && entry.public_key ? entry.public_key : null,
  );

  if (delivered.length === 0 || delivered.some((key) => key === null)) {
    throw trust_error("key_trust_check_failed");
  }

  const keys = delivered as string[];
  const trust = await Promise.all(
    keys.map((key) => external_key_trust(address, key)),
  );

  if (trust.includes("changed")) throw trust_error("recipient_key_untrusted");
  if (trust.includes("unpinned")) return null;
  if (!trust.every((state) => state === "pinned")) {
    throw trust_error("key_trust_check_failed");
  }
  if (!(await key_names_address(keys[0], address))) {
    throw trust_error("key_trust_check_failed");
  }

  return keys[0];
}

async function build_copies_for(
  recipients: string[],
  params: ClientPgpCopyParams,
): Promise<Record<string, string> | undefined> {
  if (
    params.force_pgp === false &&
    params.require_encryption !== true &&
    (params.pgp_recipients?.length ?? 0) === 0
  ) {
    return undefined;
  }

  const listed = recipients.some((recipient) =>
    is_listed_pgp_recipient(params.pgp_recipients, recipient),
  );
  const explicit =
    listed || params.force_pgp === true || params.require_encryption === true;
  const total_attachment_bytes = attachment_bytes(params.attachments);

  if (total_attachment_bytes > MAX_COPY_ATTACHMENT_BYTES) {
    return copy_failure(
      explicit,
      listed ||
        params.require_encryption === true ||
        (await any_saved_pin(recipients)),
      true,
    );
  }

  let discovered: ExternalKeyInfo[] | undefined;

  try {
    const response = await discover_external_keys_batch(
      recipients.map((r) => r.toLowerCase()),
    );

    discovered = response.error ? undefined : response.data;
  } catch {
    discovered = undefined;
  }

  if (!discovered) {
    for (const recipient of recipients) {
      await saved_pin_key(recipient, [], params);
    }

    return copy_failure(explicit, listed, false);
  }

  const by_address = new Map<string, ExternalKeyInfo[]>();

  for (const info of discovered) {
    const address = info.email.trim().toLowerCase();

    by_address.set(address, [...(by_address.get(address) ?? []), info]);
  }

  const keys: { recipient: string; public_key: string }[] = [];
  let dropped = false;

  for (const recipient of recipients) {
    const entries = by_address.get(recipient.trim().toLowerCase()) ?? [];
    const info = single_answer(entries);

    const decision = decide_recipient_encryption(
      info,
      params,
      is_listed_pgp_recipient(params.pgp_recipients, recipient),
    );

    if (decision === "server") {
      throw create_error(
        "encryption_failed",
        get_active_translations().errors.failed_pgp_encrypt,
      );
    }
    if (
      decision === "encrypt" &&
      (explicit ||
        (await opportunistic_key_saved(recipient, info!.public_key!)))
    ) {
      keys.push({ recipient, public_key: info!.public_key! });
      continue;
    }

    const pinned_key = await saved_pin_key(recipient, entries, params);

    if (pinned_key) {
      keys.push({ recipient, public_key: pinned_key });
      continue;
    }
    dropped = true;
  }

  if (dropped) {
    if (await any_saved_pin(recipients)) {
      throw trust_error("key_trust_check_failed");
    }

    return copy_failure(listed, listed, false);
  }

  for (const { recipient, public_key } of keys) {
    await assert_key_unchanged(recipient, public_key);
  }

  const entity = await build_inner_entity(params);
  const per_copy_limit = Math.min(
    MAX_COPY_BYTES,
    BASE_COPY_BYTES + 2 * total_attachment_bytes,
  );
  const copies: Record<string, string> = {};
  let total_bytes = 0;

  for (const { recipient, public_key } of keys) {
    const armored = await encrypt_entity_for(entity, public_key);

    if (!armored || !armored.includes("-----BEGIN PGP MESSAGE-----")) {
      return copy_failure(true, listed, false);
    }
    if (
      armored.length > per_copy_limit ||
      total_bytes + armored.length > MAX_TOTAL_COPY_BYTES
    ) {
      return copy_failure(
        explicit,
        listed || (await any_saved_pin(recipients)),
        true,
      );
    }
    total_bytes += armored.length;
    copies[recipient] = armored;
  }

  return copies;
}
