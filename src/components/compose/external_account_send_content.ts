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
import type { Attachment } from "@/components/compose/compose_shared_core";

import { extract_inline_images } from "@/components/compose/compose_shared_core";
import {
  prepare_external_attachments,
  type ExternalAttachmentForSend,
} from "@/services/crypto/attachment_crypto";
import { format_bytes } from "@/lib/utils";

export interface ExternalAccountSendContent {
  body: string;
  attachments: ExternalAttachmentForSend[] | undefined;
}

export function prepare_external_account_send(
  body: string,
  attachments: Attachment[] = [],
  plain_text = false,
): ExternalAccountSendContent {
  const { processed_html, images } = plain_text
    ? { processed_html: body, images: [] }
    : extract_inline_images(body);

  const inline_attachments: Attachment[] = images.map((img) => ({
    id: img.id,
    name: img.filename,
    size: format_bytes(img.data.byteLength),
    size_bytes: img.data.byteLength,
    mime_type: img.mime_type,
    data: img.data,
    content_id: img.cid,
    is_inline: true,
  }));

  const all_attachments = [...attachments, ...inline_attachments];

  return {
    body: images.length > 0 ? processed_html : body,
    attachments:
      all_attachments.length > 0
        ? prepare_external_attachments(all_attachments)
        : undefined,
  };
}
