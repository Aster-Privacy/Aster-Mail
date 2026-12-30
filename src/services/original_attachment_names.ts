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
import type { MailAttachment } from "@/services/api/attachments";

import { ignore_error } from "@/lib/ignore_error";
import { is_pgp_mime_placeholder } from "@/lib/pgp_mime_placeholders";
import { list_attachments } from "@/services/api/attachments";
import {
  decrypt_attachment_data,
  decrypt_attachment_meta,
} from "@/services/crypto/attachment_crypto";
import { listed_attachment_rows } from "@/services/crypto/inbound_attachment_keys";
import { get_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";
import { is_pgp_wrapper } from "@/services/export/merge_attachments";
import { quote_basis_for } from "@/services/quote_basis_store";

export function is_opened_pgp_wrapper(
  mail_item_id: string,
  meta: { filename: string; content_type: string },
  data: ArrayBuffer,
): boolean {
  return (
    quote_basis_for(mail_item_id).kind === "pgp" &&
    is_pgp_wrapper({
      filename: meta.filename,
      mime_type: meta.content_type,
      size: data.byteLength,
      open: () => new Uint8Array(data),
    })
  );
}

async function original_attachment_name(
  row: MailAttachment,
  mail_item_id: string,
): Promise<string> {
  const meta = await decrypt_attachment_meta(
    row.encrypted_meta,
    row.meta_nonce,
    row.mail_item_id,
    row.seq_num,
  );

  if (
    quote_basis_for(mail_item_id).kind !== "pgp" ||
    !is_pgp_mime_placeholder({ ...meta, size_bytes: row.size_bytes })
  ) {
    return meta.filename;
  }

  const data = await decrypt_attachment_data(
    row.encrypted_data,
    row.data_nonce,
    meta.session_key,
    row.mail_item_id,
    row.seq_num,
    meta.data_version,
  ).catch(() => null);

  return data && is_opened_pgp_wrapper(mail_item_id, meta, data)
    ? ""
    : meta.filename;
}

export async function list_original_attachment_names(
  mail_item_id: string,
): Promise<string[]> {
  try {
    const response = await list_attachments(mail_item_id);

    if (response.error || !response.data?.attachments?.length) return [];

    const names = await Promise.allSettled(
      listed_attachment_rows(response.data.attachments, mail_item_id).map(
        (row) => original_attachment_name(row, mail_item_id),
      ),
    );

    return names.flatMap((name) =>
      name.status === "fulfilled" && name.value ? [name.value] : [],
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
