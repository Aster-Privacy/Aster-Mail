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
import { api_client, type ApiResponse } from "./client";
import { with_folder_unlock } from "./folder_unlock_retry";
import { upload_timeout_ms } from "./upload_timeout";

import {
  resolve_item_unlock_token,
  resolve_items_unlock_token,
} from "@/services/folder_context";
import { rows_of_message } from "@/lib/attachment_row_owner";

export interface MailAttachment {
  id: string;
  mail_item_id: string;
  encrypted_data: string;
  data_nonce: string;
  encrypted_meta: string;
  meta_nonce: string;
  size_bytes: number;
  seq_num: number;
  created_at: string;
}

export interface CreateAttachmentRequest {
  encrypted_data: string;
  data_nonce: string;
  encrypted_meta: string;
  meta_nonce: string;
  size_bytes?: number;
  seq_num?: number;
}

export interface AttachmentsListResponse {
  attachments: MailAttachment[];
  total: number;
}

export async function list_attachments(
  mail_id: string,
): Promise<ApiResponse<AttachmentsListResponse>> {
  const response = await with_folder_unlock<AttachmentsListResponse>(
    resolve_item_unlock_token(mail_id),
    (unlock_token) =>
      api_client.get<AttachmentsListResponse>(
        `/mail/v1/attachments/by-mail/${mail_id}`,
        unlock_token ? { folder_unlock_token: unlock_token } : undefined,
      ),
  );

  if (!response.data?.attachments) return response;

  return {
    ...response,
    data: {
      ...response.data,
      attachments: rows_of_message(response.data.attachments, mail_id),
    },
  };
}

export async function get_attachment(
  attachment_id: string,
  mail_item_id?: string,
): Promise<ApiResponse<MailAttachment>> {
  return with_folder_unlock<MailAttachment>(
    resolve_item_unlock_token(mail_item_id),
    (unlock_token) =>
      api_client.get<MailAttachment>(
        `/mail/v1/attachments/${attachment_id}`,
        unlock_token ? { folder_unlock_token: unlock_token } : undefined,
      ),
  );
}

export async function create_attachment(
  mail_id: string,
  data: CreateAttachmentRequest,
): Promise<ApiResponse<MailAttachment>> {
  return api_client.post<MailAttachment>(
    `/mail/v1/attachments/by-mail/${mail_id}`,
    data,
    { timeout: upload_timeout_ms(data.encrypted_data.length) },
  );
}

export async function update_attachment_meta(
  attachment_id: string,
  data: { encrypted_meta: string; meta_nonce: string },
): Promise<ApiResponse<{ status: string }>> {
  return api_client.put<{ status: string }>(
    `/mail/v1/attachments/${attachment_id}/meta`,
    data,
  );
}

export async function delete_attachment(
  attachment_id: string,
): Promise<ApiResponse<{ status: string }>> {
  return api_client.delete<{ status: string }>(
    `/mail/v1/attachments/${attachment_id}`,
  );
}

export interface AttachmentMetaItem {
  id: string;
  mail_item_id: string;
  encrypted_meta: string;
  meta_nonce: string;
  size_bytes: number;
  seq_num: number;
}

export interface BatchAttachmentMetaResponse {
  items: Record<string, AttachmentMetaItem[]>;
}

export interface ImportedPasswordMetaPage {
  attachments: AttachmentMetaItem[];
  next_cursor: string | null;
}

export async function list_imported_password_meta(
  after?: string,
  limit?: number,
): Promise<ApiResponse<ImportedPasswordMetaPage>> {
  const params = new URLSearchParams();

  if (after) params.set("after", after);
  if (limit !== undefined) params.set("limit", String(limit));

  const query = params.toString();

  return api_client.get<ImportedPasswordMetaPage>(
    `/mail/v1/attachments/imported/password-meta${query ? `?${query}` : ""}`,
  );
}

export const MAX_ATTACHMENT_META_BATCH = 50;

async function post_attachment_meta_batch(
  mail_ids: string[],
): Promise<ApiResponse<BatchAttachmentMetaResponse>> {
  const response = await with_folder_unlock<BatchAttachmentMetaResponse>(
    resolve_items_unlock_token(mail_ids),
    (unlock_token) =>
      api_client.post<BatchAttachmentMetaResponse>(
        "/mail/v1/attachments/meta/batch",
        { mail_ids },
        unlock_token ? { folder_unlock_token: unlock_token } : undefined,
      ),
  );

  if (!response.data?.items) return response;

  return {
    ...response,
    data: {
      ...response.data,
      items: Object.fromEntries(
        Object.entries(response.data.items).map(([mail_id, rows]) => [
          mail_id,
          rows_of_message(rows, mail_id),
        ]),
      ),
    },
  };
}

export async function batch_attachment_meta(
  mail_ids: string[],
): Promise<ApiResponse<BatchAttachmentMetaResponse>> {
  if (mail_ids.length <= MAX_ATTACHMENT_META_BATCH) {
    return post_attachment_meta_batch(mail_ids);
  }

  const unique_ids = Array.from(new Set(mail_ids));
  const items: Record<string, AttachmentMetaItem[]> = {};

  for (
    let offset = 0;
    offset < unique_ids.length;
    offset += MAX_ATTACHMENT_META_BATCH
  ) {
    const response = await post_attachment_meta_batch(
      unique_ids.slice(offset, offset + MAX_ATTACHMENT_META_BATCH),
    );

    if (!response.data) return response;

    Object.assign(items, response.data.items);
  }

  return { data: { items } };
}
