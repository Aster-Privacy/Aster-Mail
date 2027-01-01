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
import {
  decrypt_attachment_data,
  type AttachmentMeta,
} from "@/services/crypto/attachment_crypto";
import {
  is_off_sent_file_list,
  sent_file_hash_for,
} from "@/services/crypto/sent_file_list";

interface SentFileRow {
  mail_item_id: string;
  seq_num: number;
  encrypted_data: string;
  data_nonce: string;
}

export async function is_sent_file_row(
  mail_item_id: string,
  row: SentFileRow,
  meta: AttachmentMeta,
): Promise<boolean> {
  if (!is_off_sent_file_list(mail_item_id, row.seq_num, meta.session_key)) {
    return true;
  }

  const listed_hash = sent_file_hash_for(mail_item_id, row.seq_num, meta);

  if (!listed_hash) return false;

  try {
    const data = await decrypt_attachment_data(
      row.encrypted_data,
      row.data_nonce,
      meta.session_key,
      row.mail_item_id,
      row.seq_num,
      meta.data_version,
    );
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data));
    const hash = Array.from(digest, (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");

    return hash === listed_hash;
  } catch {
    return false;
  }
}
