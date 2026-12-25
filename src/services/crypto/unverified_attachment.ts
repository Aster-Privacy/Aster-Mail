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
  has_sealed_attachment_manifest,
  is_list_of_envelope,
} from "./inbound_attachment_keys";
import {
  is_unkeyed_nonce,
  read_imported_meta,
  read_keyed_row_meta,
} from "./imported_attachment";

export interface AttachmentStorageInfo {
  mail_item_id: string;
  data_nonce?: string;
  encrypted_meta?: string;
  meta_nonce?: string;
}

export function is_unverified_attachment(
  att: AttachmentStorageInfo,
  envelope_source: string | undefined,
): boolean {
  if (has_sealed_attachment_manifest(att.mail_item_id)) {
    return !is_list_of_envelope(att.mail_item_id, envelope_source);
  }

  const encrypted_meta = att.encrypted_meta ?? "";

  if (read_keyed_row_meta(encrypted_meta, att.meta_nonce)) return true;
  if (att.data_nonce) return is_unkeyed_nonce(att.data_nonce);

  return read_imported_meta(encrypted_meta, att.meta_nonce) !== null;
}
