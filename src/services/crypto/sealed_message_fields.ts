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
import type { SubjectBundle } from "@/utils/email_crypto";
import type { SealedAddress } from "@/utils/sealed_message_details";

import { register_sealed_attachment_manifest } from "./inbound_attachment_keys";
import { parse_ratchet_envelope } from "./ratchet_types";

interface ServedBodyFields {
  text_body?: string;
  body_html?: string;
  html_body?: string | null;
}

export interface SealedFieldTarget {
  subject: string;
  raw_headers?: { name: string; value: string }[];
  from?: { name: string; email: string };
  to?: SealedAddress[];
  cc?: SealedAddress[];
  sent_at?: string;
}

export function has_sealed_details(
  bundle: Pick<SubjectBundle, "details">,
  sealed: boolean,
): boolean {
  return sealed && bundle.details !== undefined;
}

function settle_sealed_details(
  envelope: SealedFieldTarget,
  bundle: Pick<SubjectBundle, "details">,
): void {
  const details = bundle.details;

  if (!details) return;

  if (envelope.from) {
    envelope.from = { ...envelope.from, name: details.from_name };
  }
  envelope.to = details.to.map((address) => ({ ...address }));
  envelope.cc = details.cc.map((address) => ({ ...address }));
  envelope.sent_at = details.sent_at;
}

export function sealed_timestamp(
  envelope: { sent_at?: string; imported_at?: string },
  details_sealed: boolean,
  served_timestamp: string,
): string {
  const owns_timestamp = details_sealed || !!envelope.imported_at;

  return owns_timestamp && envelope.sent_at
    ? envelope.sent_at
    : served_timestamp;
}

export function without_reply_to<Header extends { name: string }>(
  raw_headers: Header[] | undefined,
): Header[] | undefined {
  if (!Array.isArray(raw_headers)) return undefined;

  return raw_headers.filter(
    (header) =>
      typeof header?.name === "string" &&
      header.name.trim().toLowerCase() !== "reply-to",
  );
}

export function sealed_attachment_list(
  bundle: Pick<SubjectBundle, "attachment_manifest">,
): unknown[] | undefined {
  return Array.isArray(bundle.attachment_manifest)
    ? bundle.attachment_manifest
    : undefined;
}

export function settle_sealed_fields(
  envelope: SealedFieldTarget,
  bundle: SubjectBundle,
  sealed: boolean,
  mail_item_id?: string,
  opened_from_ratchet = false,
  ratchet_source?: string,
): boolean {
  const listed = register_sealed_attachment_manifest(
    mail_item_id,
    sealed || opened_from_ratchet ? sealed_attachment_list(bundle) : undefined,
    sealed,
    sealed || opened_from_ratchet ? ratchet_source : undefined,
  );

  if (!sealed) return listed;

  if (bundle.subject !== null) envelope.subject = bundle.subject;
  envelope.raw_headers = without_reply_to(envelope.raw_headers);
  settle_sealed_details(envelope, bundle);

  return listed;
}

export function settle_bundle_subject(
  envelope: ServedBodyFields & {
    subject: string;
    from?: { name: string; email: string };
    raw_headers?: { name: string; value: string }[];
    attachment_metadata?: Array<{ filename?: string; content_type?: string }>;
  },
  bundle: {
    subject: string | null;
    sealed?: boolean;
    details?: SubjectBundle["details"];
    decrypted_attachments?: Array<{ filename: string; content_type: string }>;
  },
): void {
  if (
    bundle.decrypted_attachments &&
    bundle.decrypted_attachments.length > 0 &&
    !envelope.attachment_metadata?.length
  ) {
    envelope.attachment_metadata = bundle.decrypted_attachments.map(
      ({ filename, content_type }) => ({ filename, content_type }),
    );
  }

  if (bundle.sealed === true) clear_served_body(envelope);

  if (bundle.sealed === true && envelope.raw_headers) {
    envelope.raw_headers = without_reply_to(envelope.raw_headers);
  }

  if (bundle.sealed === true && bundle.details && envelope.from) {
    envelope.from = { ...envelope.from, name: bundle.details.from_name };
  }

  if (bundle.subject === null) return;

  if (bundle.sealed === true || !envelope.subject) {
    envelope.subject = bundle.subject;
  }
}

export function sealed_html_source(
  envelope_html: string | undefined,
  sealed: boolean,
): string | undefined {
  return sealed ? undefined : envelope_html;
}

function clear_served_body(envelope: ServedBodyFields): void {
  envelope.text_body = undefined;
  envelope.body_html = undefined;
  envelope.html_body = undefined;
}

export function drop_sealed_server_body(
  envelope: ServedBodyFields & { body_text?: string },
): void {
  if (envelope.body_text && parse_ratchet_envelope(envelope.body_text)) {
    clear_served_body(envelope);
  }
}
