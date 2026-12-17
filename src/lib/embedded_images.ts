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
const IMG_TAG_START = /<img\b/gi;
const EMBEDDED_SOURCE =
  /(?:^|[\s"'/])src\s*=\s*(?:["']\s*)?(?:data:image\/(?!svg\+xml)[a-z0-9.+-]+;base64,|cid:)/i;

export function count_embedded_images(html: string | null | undefined): number {
  if (!html) return 0;

  let count = 0;

  IMG_TAG_START.lastIndex = 0;

  for (
    let match = IMG_TAG_START.exec(html);
    match;
    match = IMG_TAG_START.exec(html)
  ) {
    const tag_end = html.indexOf(">", match.index);
    const tag = html.slice(
      match.index + match[0].length,
      tag_end === -1 ? html.length : tag_end,
    );

    if (EMBEDDED_SOURCE.test(tag)) count += 1;

    if (tag_end === -1) break;

    IMG_TAG_START.lastIndex = tag_end + 1;
  }

  return count;
}

export function has_embedded_images(html: string | null | undefined): boolean {
  return count_embedded_images(html) > 0;
}

export interface AttachmentSignalEnvelope {
  attachment_metadata?: readonly unknown[] | null;
  body_html?: string | null;
  html_body?: string | null;
}

export function envelope_shows_attachment(
  flagged: boolean | null | undefined,
  envelope: AttachmentSignalEnvelope | null | undefined,
): boolean {
  if (flagged) return true;
  if ((envelope?.attachment_metadata?.length ?? 0) > 0) return true;

  return has_embedded_images(envelope?.body_html || envelope?.html_body);
}
