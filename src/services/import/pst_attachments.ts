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
import type { ParsedAttachment, ParsedEmail } from "./types";
import type {
  PstAttachmentData,
  PstEmbeddedMessage,
  PstMessageNode,
} from "./pst_library";
import type { ExportAttachment } from "@/utils/export";

import {
  MAX_IMPORT_ATTACHMENT_BYTES,
  MAX_IMPORT_ATTACHMENTS_PER_EMAIL,
  MAX_IMPORT_ATTACHMENTS_TOTAL_BYTES,
} from "./mime_utils";
import { PstReader } from "./pst_library";

import { sanitize_download_filename } from "@/lib/attachment_utils";
import {
  EML_MIME_TYPE,
  eml_filename_for,
} from "@/services/forward_as_attachment";
import { serialize_envelope_to_bytes } from "@/utils/export";

const MAX_NAME_LENGTH = 255;
const MAX_EXTENSION_LENGTH = 16;
const FALLBACK_NAME = "attachment";
const FALLBACK_MIME_TYPE = "application/octet-stream";
const MIME_TYPE =
  /^[a-z0-9][a-z0-9!#$&^_.+-]{0,126}\/[a-z0-9][a-z0-9!#$&^_.+-]{0,126}$/i;

const LIMITS = {
  max_bytes: MAX_IMPORT_ATTACHMENT_BYTES,
  max_total_bytes: MAX_IMPORT_ATTACHMENTS_TOTAL_BYTES,
  max_count: MAX_IMPORT_ATTACHMENTS_PER_EMAIL,
};

const descriptors = new WeakMap<ParsedEmail, number>();

export function remember_pst_descriptor(
  email: ParsedEmail,
  descriptor_id: number | undefined,
): void {
  if (descriptor_id !== undefined) descriptors.set(email, descriptor_id);
}

function limit_name(name: string): string {
  const chars = Array.from(name);

  if (chars.length <= MAX_NAME_LENGTH) return name;

  const dot = chars.lastIndexOf(".");
  const extension =
    dot > 0 && chars.length - dot <= MAX_EXTENSION_LENGTH
      ? chars.slice(dot)
      : [];

  return [
    ...chars.slice(0, MAX_NAME_LENGTH - extension.length),
    ...extension,
  ].join("");
}

export function pst_attachment_name(raw_name: string): string {
  const base = raw_name.split(/[\\/]/).pop() ?? "";
  const cleaned = base.trim() ? sanitize_download_filename(base) : "";

  return /[^.\s]/.test(cleaned) ? limit_name(cleaned) : FALLBACK_NAME;
}

function attachment_details(data: PstAttachmentData) {
  const is_message = data.mime_type === EML_MIME_TYPE;
  const content_id = data.content_id
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .trim()
    .replace(/^<|>$/g, "");

  return {
    filename: is_message
      ? eml_filename_for(data.name.replace(/\.(eml|msg)$/i, ""))
      : pst_attachment_name(data.name),
    content_type: MIME_TYPE.test(data.mime_type)
      ? data.mime_type.toLowerCase()
      : FALLBACK_MIME_TYPE,
    ...(content_id ? { content_id, is_inline: true } : {}),
  };
}

function named_addresses(value: string | undefined) {
  return (value ?? "")
    .split(";")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) =>
      entry.includes("@")
        ? { name: "", email: entry }
        : { name: entry, email: "" },
    );
}

async function serialize_embedded(
  reader: PstReader,
  embedded: PstEmbeddedMessage,
): Promise<Uint8Array> {
  const { message } = embedded;
  const envelope = reader.step(() => {
    const date = message.clientSubmitTime || message.messageDeliveryTime;
    const sender = message.senderEmailAddress ?? "";
    const message_id = (message.internetMessageId ?? "").replace(/[<>\s]/g, "");

    return {
      subject: message.subject ?? "",
      body_text: message.body ?? "",
      body_html: message.bodyHTML || undefined,
      from: {
        name: message.senderName ?? "",
        email: sender.includes("@") ? sender : "",
      },
      to: named_addresses(message.displayTo),
      cc: named_addresses(message.displayCC),
      bcc: [],
      sent_at:
        date && !isNaN(date.getTime())
          ? date.toISOString()
          : new Date(0).toISOString(),
      raw_headers: message_id
        ? [{ name: "message-id", value: message_id }]
        : [],
    };
  });
  const attachments: ExportAttachment[] = [];

  for (const data of embedded.attachments) {
    const loaded = await load_attachment(reader, data);

    if (loaded.content.length === 0) continue;
    attachments.push({
      filename: loaded.filename,
      mime_type: loaded.content_type,
      size: loaded.size,
      is_inline: loaded.is_inline,
      content_id: loaded.content_id,
      open: () => loaded.content,
    });
  }

  return serialize_envelope_to_bytes(envelope, attachments, {
    generate_message_id_if_missing: true,
  });
}

async function load_attachment(
  reader: PstReader,
  data: PstAttachmentData,
): Promise<ParsedAttachment> {
  let content = data.content ?? new Uint8Array(0);

  if (data.embedded) {
    try {
      const bytes = await serialize_embedded(reader, data.embedded);

      if (bytes.length <= MAX_IMPORT_ATTACHMENT_BYTES) content = bytes;
    } catch {
      content = new Uint8Array(0);
    }
  }

  return {
    ...attachment_details(data),
    content,
    size: content.length || data.size,
  };
}

export function pst_attachment_metadata(
  reader: PstReader,
  message: PstMessageNode,
): ParsedAttachment[] {
  return reader.list_attachments(message).map((data) => ({
    ...attachment_details(data),
    content: new Uint8Array(0),
    size: data.size,
  }));
}

export async function open_pst_attachments(
  file: File,
): Promise<(email: ParsedEmail) => Promise<ParsedEmail>> {
  const reader = await PstReader.open(await file.arrayBuffer());

  return async (email) => {
    const descriptor_id = descriptors.get(email);

    if (descriptor_id === undefined) return email;

    try {
      const found = reader.load_attachments(descriptor_id, LIMITS);
      const attachments: ParsedAttachment[] = [];
      let remaining = MAX_IMPORT_ATTACHMENTS_TOTAL_BYTES;

      for (const data of found) {
        const loaded = await load_attachment(reader, data);

        if (loaded.content.length > remaining) {
          loaded.content = new Uint8Array(0);
        }
        remaining -= loaded.content.length;
        attachments.push(loaded);
      }

      return { ...email, attachments };
    } catch {
      return email;
    }
  };
}
