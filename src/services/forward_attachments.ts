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
import type { Attachment } from "@/components/compose/compose_shared";
import type { AttachmentMeta } from "@/services/crypto/attachment_crypto";
import type { MissingFiles } from "@/services/draft_send_options";

import { ignore_error } from "@/lib/ignore_error";
import { strip_angle_edges } from "@/lib/address_scans";
import { list_attachments } from "@/services/api/attachments";
import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
} from "@/services/crypto/attachment_crypto";
import {
  has_envelope_attachment_keys,
  has_sealed_attachment_manifest,
  is_opened_without_attachment_list,
  listed_attachment_rows,
} from "@/services/crypto/inbound_attachment_keys";
import { is_sent_file_list_checked } from "@/services/crypto/sent_file_list";
import { is_sent_file_row } from "@/services/crypto/sent_file_rows";
import {
  is_unkeyed_nonce,
  read_keyed_row_meta,
} from "@/services/crypto/imported_attachment";
import { array_to_base64 } from "@/services/crypto/envelope";
import {
  extract_cid_references,
  extract_cid_inline_filenames,
} from "@/lib/cid_resolver";
import { generate_attachment_id } from "@/components/compose/compose_shared_core";
import {
  get_max_attachment_size,
  get_max_total_attachments_size,
} from "@/services/attachment_limits";
import { format_bytes } from "@/lib/utils";
import {
  get_decrypted_mime_attachments,
  mime_attachment_bytes,
} from "@/services/decrypted_mime_attachments";
import { is_opened_pgp_wrapper } from "@/services/original_attachment_names";

export type ForwardDropReason = "undecryptable" | "unavailable" | "changed";

export interface LoadForwardAttachmentsOptions {
  body_html?: string;
  existing_bytes?: number;
  is_cancelled?: () => boolean;
  on_dropped?: (count: number, reason: ForwardDropReason) => void;
  on_missing?: (files?: MissingFiles) => void;
}

function normalize_reference(value: string): string {
  return strip_angle_edges(value).trim().toLowerCase();
}

export function without_quoted_inline_images(
  attachments: Attachment[],
  quoted_html: string,
): Attachment[] {
  const references = new Set(
    extract_cid_references(quoted_html).map(normalize_reference),
  );

  return attachments.filter(
    (attachment) =>
      !attachment.content_id ||
      !attachment.mime_type.startsWith("image/") ||
      !references.has(normalize_reference(attachment.content_id)),
  );
}

export function is_embedded_in_body(
  meta: { content_type: string; content_id?: string },
  data: ArrayBuffer | Uint8Array,
  body_html: string,
): boolean {
  if (!meta.content_id || !meta.content_type.startsWith("image/")) return false;
  if (data.byteLength === 0 || !body_html.includes(";base64,")) return false;

  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const needle = `;base64,${array_to_base64(bytes)}`;

  for (
    let at = body_html.indexOf(needle);
    at !== -1;
    at = body_html.indexOf(needle, at + 1)
  ) {
    if (!/[A-Za-z0-9+/=]/.test(body_html.charAt(at + needle.length))) {
      return true;
    }
  }

  return false;
}

function is_inline_source_attachment(
  meta: AttachmentMeta,
  inline_cids: Set<string>,
  inline_filenames: Set<string>,
): boolean {
  const content_id = meta.content_id
    ? normalize_reference(meta.content_id)
    : "";

  if (content_id && inline_cids.has(content_id)) return true;

  const filename = meta.filename ? normalize_reference(meta.filename) : "";

  if (
    !content_id &&
    filename &&
    inline_filenames.size > 0 &&
    meta.content_type.startsWith("image/") &&
    inline_filenames.has(filename)
  ) {
    return true;
  }

  return false;
}

function carry_decrypted_parts(
  parts: ReturnType<typeof get_decrypted_mime_attachments>,
  body_html: string,
  existing_bytes: number,
  {
    on_dropped,
    on_missing,
  }: Pick<LoadForwardAttachmentsOptions, "on_dropped" | "on_missing">,
): Attachment[] {
  const inline_cids = new Set(
    extract_cid_references(body_html).map(normalize_reference),
  );
  const inline_filenames = new Set(
    Array.from(extract_cid_inline_filenames(body_html)).map(
      normalize_reference,
    ),
  );
  const carried: Attachment[] = [];
  const missing_names: string[] = [];
  let running_total = existing_bytes;
  let unavailable = 0;

  for (const part of parts) {
    const as_meta = {
      filename: part.filename,
      content_type: part.content_type,
      content_id: part.content_id,
    } as AttachmentMeta;

    if (
      is_inline_source_attachment(as_meta, inline_cids, inline_filenames) ||
      is_embedded_in_body(as_meta, part.data, body_html)
    ) {
      continue;
    }

    const size = part.data.byteLength;

    if (
      size > get_max_attachment_size() ||
      running_total + size > get_max_total_attachments_size()
    ) {
      unavailable += 1;
      if (part.filename) missing_names.push(part.filename);
      continue;
    }

    running_total += size;
    carried.push({
      id: generate_attachment_id(),
      name: part.filename,
      size: format_bytes(size),
      size_bytes: size,
      mime_type: part.content_type,
      data: mime_attachment_bytes(part),
      content_id: part.content_id,
    });
  }

  if (unavailable > 0) {
    on_dropped?.(unavailable, "unavailable");
    on_missing?.({ names: missing_names, count: unavailable });
  }

  return carried;
}

async function open_imported_source(
  mail_item_id: string,
  rows: { data_nonce: string; encrypted_meta: string; meta_nonce: string }[],
): Promise<void> {
  if (
    is_opened_without_attachment_list(mail_item_id) ||
    has_sealed_attachment_manifest(mail_item_id) ||
    !rows.some(
      (row) =>
        is_unkeyed_nonce(row.data_nonce) ||
        (!has_envelope_attachment_keys(mail_item_id) &&
          read_keyed_row_meta(row.encrypted_meta, row.meta_nonce) !== null),
    )
  ) {
    return;
  }

  try {
    const { open_stored_message } = await import("./forward_as_attachment");

    await open_stored_message(mail_item_id);
  } catch (caught) {
    ignore_error("services/forward_attachments:open_source", caught);
  }
}

async function check_sent_file_list(mail_item_id: string): Promise<void> {
  if (is_sent_file_list_checked(mail_item_id)) return;

  try {
    const [{ get_mail_item }, { decrypt_mail_envelope }] = await Promise.all([
      import("@/services/api/mail"),
      import("@/components/email/shared/decrypt_envelope"),
    ]);
    const { data: item } = await get_mail_item(mail_item_id);

    if (!item?.encrypted_envelope) return;

    await decrypt_mail_envelope(
      item.encrypted_envelope,
      item.envelope_nonce,
      mail_item_id,
    );
  } catch (caught) {
    ignore_error("services/forward_attachments:check_sent_file_list", caught);
  }
}

export async function load_forward_attachments(
  mail_item_id: string,
  options: LoadForwardAttachmentsOptions = {},
): Promise<Attachment[]> {
  const {
    body_html = "",
    existing_bytes = 0,
    is_cancelled,
    on_dropped,
    on_missing,
  } = options;

  if (!mail_item_id) return [];

  const decrypted_parts = get_decrypted_mime_attachments(mail_item_id);

  if (decrypted_parts.length > 0) {
    return carry_decrypted_parts(
      decrypted_parts,
      body_html,
      existing_bytes,
      { on_dropped, on_missing },
    );
  }

  let response;

  try {
    response = await list_attachments(mail_item_id);
  } catch {
    on_dropped?.(1, "unavailable");
    on_missing?.();

    return [];
  }

  if (response.data?.attachments) {
    await open_imported_source(mail_item_id, response.data.attachments);

    if (response.data.attachments.length > 0) {
      await check_sent_file_list(mail_item_id);
    }
  }

  const items = response.data?.attachments
    ? listed_attachment_rows(response.data.attachments, mail_item_id)
    : undefined;

  if (response.error) {
    on_dropped?.(items?.length ?? 1, "unavailable");
    on_missing?.(
      items?.length ? { names: [], count: items.length } : undefined,
    );

    return [];
  }

  if (!items || items.length === 0) return [];
  if (is_cancelled?.()) return [];

  const inline_cids = new Set(
    extract_cid_references(body_html).map(normalize_reference),
  );
  const inline_filenames = new Set(
    Array.from(extract_cid_inline_filenames(body_html)).map(
      normalize_reference,
    ),
  );

  const meta_results = await Promise.allSettled(
    items.map(async (item) => ({
      item,
      meta: await decrypt_attachment_meta(
        item.encrypted_meta,
        item.meta_nonce,
        item.mail_item_id,
        item.seq_num,
      ),
    })),
  );

  const carried: Attachment[] = [];
  const missing_names: string[] = [];
  let running_total = existing_bytes;
  let dropped = 0;
  let unavailable = 0;
  let changed = 0;

  for (const result of meta_results) {
    if (is_cancelled?.()) return carried;

    if (result.status !== "fulfilled") {
      dropped += 1;
      continue;
    }

    const { item, meta } = result.value;

    if (!(await is_sent_file_row(mail_item_id, item, meta))) {
      changed += 1;
      if (meta.filename) missing_names.push(meta.filename);
      continue;
    }

    if (is_inline_source_attachment(meta, inline_cids, inline_filenames)) {
      continue;
    }

    try {
      const data = await decrypt_attachment_data(
        item.encrypted_data,
        item.data_nonce,
        meta.session_key,
        item.mail_item_id,
        item.seq_num,
        meta.data_version,
      );

      if (is_opened_pgp_wrapper(mail_item_id, meta, data)) continue;
      if (is_embedded_in_body(meta, data, body_html)) continue;

      if (data.byteLength > get_max_attachment_size()) {
        unavailable += 1;
        if (meta.filename) missing_names.push(meta.filename);
        continue;
      }

      if (running_total + data.byteLength > get_max_total_attachments_size()) {
        unavailable += 1;
        if (meta.filename) missing_names.push(meta.filename);
        continue;
      }

      running_total += data.byteLength;

      carried.push({
        id: generate_attachment_id(),
        name: meta.filename,
        size: format_bytes(data.byteLength),
        size_bytes: data.byteLength,
        mime_type: meta.content_type,
        data,
        content_id: meta.content_id,
      });
    } catch {
      dropped += 1;
      if (meta.filename) missing_names.push(meta.filename);
      continue;
    }
  }

  if (dropped > 0) on_dropped?.(dropped, "undecryptable");
  if (unavailable > 0) on_dropped?.(unavailable, "unavailable");
  if (changed > 0) on_dropped?.(changed, "changed");
  if (dropped + unavailable + changed > 0) {
    on_missing?.({
      names: missing_names,
      count: dropped + unavailable + changed,
    });
  }

  return carried;
}
