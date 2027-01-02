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
import type { TranslationKey } from "@/lib/i18n";

import {
  get_attachment,
  type MailAttachment,
} from "@/services/api/attachments";
import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
  download_decrypted_attachment,
  AttachmentIntegrityError,
  AttachmentKeyUnavailableError,
} from "@/services/crypto/attachment_crypto";
import { is_sent_file_row } from "@/services/crypto/sent_file_rows";
import { is_unverified_attachment } from "@/services/crypto/unverified_attachment";

export class AttachmentTemporarilyUnavailableError extends Error {
  constructor() {
    super("attachment_temporarily_unavailable");
    this.name = "AttachmentTemporarilyUnavailableError";
  }
}

export function attachment_error_key(error: unknown): TranslationKey {
  if (error instanceof AttachmentTemporarilyUnavailableError) {
    return "common.attachment_temporarily_unavailable";
  }
  if (error instanceof AttachmentIntegrityError) {
    return "common.attachment_content_mismatch";
  }

  return error instanceof AttachmentKeyUnavailableError
    ? "common.attachment_locked"
    : "common.download_failed";
}

export async function fetch_attachment_for_download(
  attachment_id: string,
  mail_item_id: string,
  seq_num?: number,
): Promise<MailAttachment> {
  const response = await get_attachment(attachment_id, mail_item_id);
  const attachment = response.data;

  if (response.status === 503) {
    throw new AttachmentTemporarilyUnavailableError();
  }

  if (!attachment) {
    throw new Error("attachment_bytes_unavailable");
  }

  if (
    attachment.id !== attachment_id ||
    attachment.mail_item_id !== mail_item_id ||
    (seq_num !== undefined && attachment.seq_num !== seq_num)
  ) {
    throw new AttachmentIntegrityError("attachment record mismatch");
  }

  if (!attachment.encrypted_data) {
    throw new AttachmentTemporarilyUnavailableError();
  }

  return attachment;
}

export async function download_attachment_by_id(
  attachment_id: string,
  mail_item_id: string,
  envelope_source: string | undefined,
  confirm_changed_file: () => Promise<boolean>,
): Promise<{ is_unverified: boolean } | null> {
  const attachment = await fetch_attachment_for_download(
    attachment_id,
    mail_item_id,
  );
  const meta = await decrypt_attachment_meta(
    attachment.encrypted_meta,
    attachment.meta_nonce,
    attachment.mail_item_id,
    attachment.seq_num,
  );

  if (
    !(await is_sent_file_row(mail_item_id, attachment, meta)) &&
    !(await confirm_changed_file())
  ) {
    return null;
  }

  const data = await decrypt_attachment_data(
    attachment.encrypted_data,
    attachment.data_nonce,
    meta.session_key,
    attachment.mail_item_id,
    attachment.seq_num,
    meta.data_version,
  );

  await download_decrypted_attachment(data, meta.filename, meta.content_type);

  return {
    is_unverified: is_unverified_attachment(attachment, envelope_source),
  };
}
