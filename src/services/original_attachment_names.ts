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
import { ignore_error } from "@/lib/ignore_error";
import { list_attachments } from "@/services/api/attachments";
import { decrypt_attachment_meta } from "@/services/crypto/attachment_crypto";
import { listed_attachment_rows } from "@/services/crypto/inbound_attachment_keys";
import { get_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";

export async function list_original_attachment_names(
  mail_item_id: string,
): Promise<string[]> {
  try {
    const response = await list_attachments(mail_item_id);

    if (response.error || !response.data?.attachments?.length) return [];

    const metas = await Promise.allSettled(
      listed_attachment_rows(response.data.attachments, mail_item_id).map(
        (row) =>
          decrypt_attachment_meta(
            row.encrypted_meta,
            row.meta_nonce,
            row.mail_item_id,
            row.seq_num,
          ),
      ),
    );

    return metas.flatMap((meta) =>
      meta.status === "fulfilled" && meta.value.filename
        ? [meta.value.filename]
        : [],
    );
  } catch (caught) {
    ignore_error("services/original_attachment_names:list", caught);

    return [];
  }
}

export async function list_forwarded_attachment_names(
  mail_item_id: string,
): Promise<string[]> {
  const parts = get_decrypted_mime_attachments(mail_item_id);

  if (parts.length > 0) {
    return parts.map((part) => part.filename).filter(Boolean);
  }

  return list_original_attachment_names(mail_item_id);
}
