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
import { emit_refresh_requested } from "@/hooks/mail_events";
import { list_attachments, update_attachment_meta } from "./api/attachments";
import {
  get_mail_item,
  list_encrypted_mail_items,
  update_mail_item,
} from "./api/mail";
import {
  array_to_base64,
  base64_to_array,
  decrypt_envelope_with_bytes,
  encrypt_envelope_with_bytes,
} from "./crypto/envelope";
import { zero_uint8_array } from "./crypto/secure_memory";
import {
  encrypt_envelope_v2,
  envelope_sha256_hex,
  envelope_v2_write_key,
  wipe_envelope_v2_keys,
} from "./crypto/envelope_v2";
import { is_level2_admitted } from "./crypto/vault_level2";
import { get_vault_from_memory } from "./crypto/memory_key_store";
import { stored_envelope_write_binding } from "./crypto/stored_envelope_write";
import {
  is_attachment_meta_v2_nonce,
  seal_attachment_meta_v2,
} from "./crypto/attachment_meta_v2";
import { reseal_imported_attachments } from "./imported_attachment_meta";

export interface SentMailResealSummary {
  checked: number;
  rewritten: number;
  unreadable: number;
  failed: number;
  locked_attachments: number;
}

export interface SentMailResealOptions {
  on_progress?: (summary: SentMailResealSummary) => void;
  envelope_v2_key?: () => Uint8Array | null;
}

const SHA256_HEX_PATTERN = /^[0-9a-f]{64}$/;

function default_envelope_v2_key(): Uint8Array | null {
  if (!is_level2_admitted()) return null;

  return envelope_v2_write_key(get_vault_from_memory());
}

async function rekey_to_envelope_v2(
  item_id: string,
  current_envelope: string,
  decrypted: object,
  kek: Uint8Array,
): Promise<boolean> {
  let expected_envelope_sha256: string;

  try {
    expected_envelope_sha256 = await envelope_sha256_hex(current_envelope);
  } catch {
    return false;
  }

  if (!SHA256_HEX_PATTERN.test(expected_envelope_sha256)) return false;

  const { encrypted, nonce } = await encrypt_envelope_v2(
    decrypted,
    kek,
    stored_envelope_write_binding(item_id),
  );
  const response = await update_mail_item(item_id, {
    encrypted_envelope: encrypted,
    envelope_nonce: nonce,
    expected_envelope_sha256,
  });

  return !response.error && !!response.data;
}

const PAGE_SIZE = 100;
const LISTING_ATTEMPTS = 3;
const META_NONCE_LENGTH = 12;

interface ListedSentItem {
  id: string;
  encrypted_envelope?: string | null;
  envelope_nonce?: string | null;
  has_attachments?: boolean;
  attachment_count?: number;
  payload_unavailable?: boolean;
}

function is_inline_sentinel(nonce_b64: string): boolean {
  try {
    const nonce = base64_to_array(nonce_b64);

    return nonce.length === 1 && nonce[0] === 1;
  } catch {
    return false;
  }
}

async function list_sent_page(
  item_type: "sent" | "draft",
  cursor: string | undefined,
) {
  let last_error: unknown = null;

  for (let attempt = 0; attempt < LISTING_ATTEMPTS; attempt += 1) {
    try {
      const response = await list_encrypted_mail_items({
        item_type,
        limit: PAGE_SIZE,
        cursor,
        include_reactions: true,
      });

      if (response.data) return response.data;

      last_error = new Error(response.error ?? "sent mail listing failed");
    } catch (caught) {
      last_error = caught;
    }
  }

  throw last_error ?? new Error("sent mail listing failed");
}

async function reseal_attachment_meta(
  item_id: string,
  old_bytes: Uint8Array,
  new_bytes: Uint8Array,
  kek: Uint8Array | null,
): Promise<{ ok: boolean; resealed: number }> {
  const response = await list_attachments(item_id);
  const attachments = response.data?.attachments;

  if (!attachments) return { ok: false, resealed: 0 };

  let all_ok = true;
  let resealed = 0;

  for (const attachment of attachments) {
    if (!attachment.encrypted_meta) continue;
    if (is_attachment_meta_v2_nonce(attachment.meta_nonce)) continue;

    let meta: unknown;

    try {
      meta = await decrypt_envelope_with_bytes(
        attachment.encrypted_meta,
        old_bytes,
      );
    } catch {
      meta = null;
    }

    if (!meta) continue;

    try {
      const body = kek
        ? await seal_attachment_meta_v2(meta as object, kek)
        : {
            encrypted_meta: (
              await encrypt_envelope_with_bytes(meta as object, new_bytes)
            ).encrypted,
            meta_nonce: array_to_base64(
              crypto.getRandomValues(new Uint8Array(META_NONCE_LENGTH)),
            ),
          };
      const result = await update_attachment_meta(attachment.id, body);

      if (result.error || !result.data) all_ok = false;
      else resealed += 1;
    } catch {
      all_ok = false;
    }
  }

  return { ok: all_ok, resealed };
}

function may_have_attachments(item: ListedSentItem): boolean {
  return item.has_attachments === true || (item.attachment_count ?? 0) > 0;
}

async function reseal_converted_item_meta(
  item: ListedSentItem,
  old_bytes: Uint8Array,
  new_bytes: Uint8Array,
  kek: Uint8Array | null,
): Promise<"rewritten" | "skipped" | "failed"> {
  if (!may_have_attachments(item)) return "skipped";

  try {
    const meta = await reseal_attachment_meta(
      item.id,
      old_bytes,
      new_bytes,
      kek,
    );

    if (!meta.ok) return "failed";

    return meta.resealed > 0 ? "rewritten" : "skipped";
  } catch {
    return "failed";
  }
}

function listing_dropped_envelope(item: ListedSentItem): boolean {
  if (item.payload_unavailable === true) return true;
  if (item.encrypted_envelope) return false;

  return !!item.envelope_nonce && is_inline_sentinel(item.envelope_nonce);
}

async function load_full_item(
  item: ListedSentItem,
): Promise<ListedSentItem | null> {
  try {
    const response = await get_mail_item(item.id);
    const full = response.data;

    if (!full || full.payload_unavailable || !full.encrypted_envelope) {
      return null;
    }

    return {
      ...item,
      encrypted_envelope: full.encrypted_envelope,
      envelope_nonce: full.envelope_nonce ?? item.envelope_nonce,
      payload_unavailable: false,
    };
  } catch {
    return null;
  }
}

async function reseal_item(
  listed: ListedSentItem,
  old_bytes: Uint8Array,
  new_bytes: Uint8Array,
  kek: Uint8Array | null,
): Promise<"rewritten" | "skipped" | "unreadable" | "failed"> {
  let item = listed;

  if (listing_dropped_envelope(listed)) {
    const full = await load_full_item(listed);

    if (!full) return "failed";
    item = full;
  }

  if (!item.encrypted_envelope || !item.envelope_nonce) {
    return reseal_converted_item_meta(item, old_bytes, new_bytes, kek);
  }
  if (!is_inline_sentinel(item.envelope_nonce)) {
    return reseal_converted_item_meta(item, old_bytes, new_bytes, kek);
  }

  let decrypted: unknown;

  try {
    decrypted = await decrypt_envelope_with_bytes(
      item.encrypted_envelope,
      old_bytes,
    );
  } catch {
    decrypted = null;
  }

  if (!decrypted) {
    let opens_with_new: unknown;

    try {
      opens_with_new = await decrypt_envelope_with_bytes(
        item.encrypted_envelope,
        new_bytes,
      );
    } catch {
      opens_with_new = null;
    }

    return opens_with_new ? "skipped" : "unreadable";
  }

  try {
    if (kek) {
      const written = await rekey_to_envelope_v2(
        item.id,
        item.encrypted_envelope,
        decrypted as object,
        kek,
      );

      if (!written) return "failed";
    } else {
      const { encrypted, nonce } = await encrypt_envelope_with_bytes(
        decrypted as object,
        new_bytes,
      );
      const response = await update_mail_item(item.id, {
        encrypted_envelope: encrypted,
        envelope_nonce: nonce,
      });

      if (response.error || !response.data) return "failed";
    }
  } catch {
    return "failed";
  }

  if (may_have_attachments(item)) {
    try {
      const meta = await reseal_attachment_meta(
        item.id,
        old_bytes,
        new_bytes,
        kek,
      );

      if (!meta.ok) return "failed";
    } catch {
      return "failed";
    }
  }

  return "rewritten";
}

export async function reencrypt_all_sent_mail(
  old_passphrase: string,
  new_passphrase: string,
  options: SentMailResealOptions = {},
): Promise<SentMailResealSummary> {
  const old_bytes = new TextEncoder().encode(old_passphrase);
  const new_bytes = new TextEncoder().encode(new_passphrase);
  const kek = (options.envelope_v2_key ?? default_envelope_v2_key)();
  const summary: SentMailResealSummary = {
    checked: 0,
    rewritten: 0,
    unreadable: 0,
    failed: 0,
    locked_attachments: 0,
  };

  const item_types: ("sent" | "draft")[] = kek ? ["sent", "draft"] : ["sent"];

  try {
    for (const item_type of item_types) {
      let cursor: string | undefined;

      for (;;) {
        const page = await list_sent_page(item_type, cursor);
        const items = (page.items ?? []) as ListedSentItem[];

        if (items.length === 0) break;

        for (const item of items) {
          const outcome = await reseal_item(item, old_bytes, new_bytes, kek);

          summary.checked += 1;

          if (outcome === "rewritten") summary.rewritten += 1;
          else if (outcome === "unreadable") summary.unreadable += 1;
          else if (outcome === "failed") {
        summary.failed += 1;
        summary.locked_attachments += 1;
      }

          options.on_progress?.({ ...summary });
        }

        cursor = page.next_cursor ?? undefined;

        if (!cursor) break;
      }
    }

    await reseal_imported_attachments(old_bytes, new_bytes, kek, (outcome) => {
      if (outcome === "rewritten") summary.rewritten += 1;
      else if (outcome === "unreadable") summary.locked_attachments += 1;
      else if (outcome === "failed") {
        summary.failed += 1;
        summary.locked_attachments += 1;
      }

      options.on_progress?.({ ...summary });
    });
  } finally {
    zero_uint8_array(old_bytes);
    zero_uint8_array(new_bytes);
    if (kek) wipe_envelope_v2_keys([kek]);
  }

  return summary;
}

export function announce_sent_mail_resealed(
  summary: SentMailResealSummary | null,
): void {
  if (!summary || summary.rewritten <= 0) return;
  emit_refresh_requested();
}

export function locked_after_reseal(summary: SentMailResealSummary): number {
  return summary.unreadable + summary.locked_attachments;
}
