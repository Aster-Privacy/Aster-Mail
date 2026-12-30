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
import type { ExportAttachment } from "@/utils/export";
import type { MimeAttachmentPart } from "@/utils/mime_attachment_parts";

import { is_pgp_mime_placeholder } from "@/lib/pgp_mime_placeholders";

const WRAPPER_CHECK_BYTES = 1024;

function attachment_key(name: string, size: number): string {
  return `${name.toLowerCase()}\u0000${size}`;
}

function same_bytes(a: Uint8Array, b: Uint8Array): boolean {
  return a.length === b.length && a.every((byte, index) => byte === b[index]);
}

function is_same_file(
  known: ExportAttachment,
  part: MimeAttachmentPart,
): boolean {
  if (part.content_id && part.content_id !== known.content_id) return false;

  const opened = known.open();

  return opened instanceof Uint8Array && same_bytes(opened, part.data);
}

export function is_pgp_wrapper(
  attachment: Pick<
    ExportAttachment,
    "filename" | "mime_type" | "size" | "open"
  >,
): boolean {
  const content_type = attachment.mime_type.trim().toLowerCase();

  if (
    !is_pgp_mime_placeholder({
      filename: attachment.filename,
      content_type,
      size_bytes: attachment.size ?? 0,
    })
  ) {
    return false;
  }

  if (content_type === "application/pgp-encrypted") return true;

  const opened = attachment.open();

  if (!(opened instanceof Uint8Array)) return false;

  const text = new TextDecoder()
    .decode(opened.subarray(0, WRAPPER_CHECK_BYTES))
    .trim();

  return attachment.filename.trim().toLowerCase() === "version.txt"
    ? /^version:[ \t]*1$/i.test(text)
    : text.startsWith("-----BEGIN PGP MESSAGE-----");
}

export function merge_eml_attachments(
  stored: ExportAttachment[],
  mime_parts: MimeAttachmentPart[],
): ExportAttachment[] {
  if (mime_parts.length === 0) return [...stored];

  const result = stored.filter((a) => !is_pgp_wrapper(a));
  const known = new Map<string, ExportAttachment[]>();

  const remember = (attachment: ExportAttachment) => {
    const key = attachment_key(attachment.filename, attachment.size ?? -1);

    known.set(key, [...(known.get(key) ?? []), attachment]);
  };

  result.forEach(remember);

  for (const part of mime_parts) {
    const key = attachment_key(part.filename, part.data.byteLength);

    if (known.get(key)?.some((a) => is_same_file(a, part))) continue;

    const attachment: ExportAttachment = {
      filename: part.filename,
      mime_type: part.content_type || "application/octet-stream",
      size: part.data.byteLength,
      is_inline: part.is_inline || !!part.content_id,
      content_id: part.content_id,
      open: () => part.data,
    };

    remember(attachment);
    result.push(attachment);
  }

  return result;
}
