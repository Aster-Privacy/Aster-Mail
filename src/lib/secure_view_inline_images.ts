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

import { array_to_base64 } from "@/services/crypto/base64";
import {
  extract_cid_references,
  is_generated_inline_cid,
  replace_cid_reference,
  strip_unresolved_cid_references,
} from "@/lib/cid_resolver";
import { resolved_image_content_type } from "@/lib/image_content_type";

export interface SecureViewInlineAttachment {
  filename: string;
  content_type: string;
  data: Uint8Array;
  content_id?: string;
}

const MAX_INLINE_BYTES = 8 * 1024 * 1024;

function normalize_cid(cid: string): string {
  let value = cid.trim();

  if (value.startsWith("<") && value.endsWith(">")) {
    value = value.slice(1, -1);
  }

  if (value.includes("%")) {
    try {
      value = decodeURIComponent(value);
    } catch {
      return value.toLowerCase();
    }
  }

  return value.toLowerCase();
}

function without_extension(value: string): string {
  const dot = value.lastIndexOf(".");

  return dot > 0 ? value.slice(0, dot) : value;
}

function matches_attachment(cid: string, filename: string): boolean {
  const normalized_cid = normalize_cid(cid);
  const normalized_name = filename.trim().toLowerCase();

  if (!normalized_cid || !normalized_name) return false;
  if (normalized_cid === normalized_name) return true;

  return (
    without_extension(normalized_cid) === without_extension(normalized_name)
  );
}

function matches_content_id(cid: string, content_id?: string): boolean {
  if (!content_id) return false;

  const normalized_cid = normalize_cid(cid);

  return !!normalized_cid && normalized_cid === normalize_cid(content_id);
}

function image_content_type(
  attachment: SecureViewInlineAttachment,
): string | null {
  return (
    resolved_image_content_type({
      content_type: attachment.content_type,
      filename: attachment.filename,
      is_inline: true,
    }) || null
  );
}

function match_references<T extends SecureViewInlineAttachment>(
  references: string[],
  attachments: T[],
): Map<string, T> {
  const matches = new Map<string, T>();
  const unresolved: string[] = [];

  for (const cid of references) {
    const match =
      attachments.find((attachment) =>
        matches_content_id(cid, attachment.content_id),
      ) ??
      attachments.find((attachment) =>
        matches_attachment(cid, attachment.filename),
      );

    if (match) matches.set(cid, match);
    else if (is_generated_inline_cid(cid)) unresolved.push(cid);
  }

  const used = new Set(matches.values());
  const unlabeled = attachments.filter(
    (attachment) =>
      !attachment.content_id &&
      !used.has(attachment) &&
      image_content_type(attachment) !== null,
  );

  if (unresolved.length > 0 && unresolved.length === unlabeled.length) {
    unresolved.forEach((cid, index) => matches.set(cid, unlabeled[index]));
  }

  return matches;
}

function unique_references(html: string): string[] {
  const by_key = new Map<string, string>();

  for (const cid of extract_cid_references(html)) {
    const key = normalize_cid(cid);

    if (!by_key.has(key)) by_key.set(key, cid);
  }

  return [...by_key.values()];
}

export function resolve_secure_view_images<
  T extends SecureViewInlineAttachment,
>(html: string, attachments: T[]): { html: string; listed: T[] } {
  if (!html) return { html, listed: attachments };

  const references = unique_references(html);

  if (references.length === 0) return { html, listed: attachments };

  const matches = match_references(references, attachments);
  const shown = new Set<T>();
  let result = html;
  let budget = MAX_INLINE_BYTES;

  for (const cid of references) {
    const match = matches.get(cid);

    if (!match) continue;

    const content_type = image_content_type(match);

    if (!content_type) continue;
    if (match.data.length > budget) continue;

    budget -= match.data.length;
    shown.add(match);

    result = replace_cid_reference(
      result,
      cid,
      `data:${content_type};base64,${array_to_base64(match.data)}`,
    );
  }

  return {
    html: strip_unresolved_cid_references(result),
    listed: attachments.filter((attachment) => !shown.has(attachment)),
  };
}

export function inline_secure_view_images(
  html: string,
  attachments: SecureViewInlineAttachment[],
): string {
  return resolve_secure_view_images(html, attachments).html;
}
