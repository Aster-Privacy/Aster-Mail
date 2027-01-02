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
import { effective_content_type } from "@/lib/image_content_type";
import { has_sealed_attachment_manifest } from "@/services/crypto/inbound_attachment_keys";
import { on_vault_cleared } from "@/services/crypto/memory_key_store";
import { sent_copy_encryption_scope } from "@/services/crypto/sent_encryption_evidence";

const MAX_TRACKED = 10000;

const DEFAULT_CONTENT_TYPE = "application/octet-stream";

interface ListedFile {
  key: string;
  sha256?: string;
  filename?: string;
  content_type?: string;
}

const listed_keys = new Map<string, Map<number, ListedFile>>();

const row_keys = new Map<string, Map<number, string>>();

const checked_messages = new Set<string>();

let vault_listener_armed = false;

export function clear_sent_file_lists(): void {
  listed_keys.clear();
  row_keys.clear();
  checked_messages.clear();
}

function arm_vault_listener(): void {
  if (vault_listener_armed) return;
  vault_listener_armed = true;
  on_vault_cleared((event) => {
    if (event?.same_owner) return;
    clear_sent_file_lists();
  });
}

function remember<T>(
  store: Map<string, Map<number, T>>,
  mail_item_id: string,
  keys: Map<number, T>,
): void {
  store.delete(mail_item_id);
  store.set(mail_item_id, keys);

  while (store.size > MAX_TRACKED) {
    const oldest = store.keys().next();

    if (oldest.done) return;

    store.delete(oldest.value);
  }
}

function text_or_undefined(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function read_list(value: unknown): Map<number, ListedFile> | null {
  if (!Array.isArray(value)) return null;

  const keys = new Map<number, ListedFile>();

  for (const raw of value) {
    const entry = raw as Record<string, unknown> | null;

    if (typeof entry?.seq !== "number" || typeof entry.key !== "string") {
      return null;
    }
    keys.set(entry.seq, {
      key: entry.key,
      sha256: text_or_undefined(entry.sha256)?.toLowerCase(),
      filename: text_or_undefined(entry.filename),
      content_type: text_or_undefined(entry.content_type),
    });
  }

  return keys;
}

function note_checked(mail_item_id: string): void {
  arm_vault_listener();
  checked_messages.delete(mail_item_id);
  checked_messages.add(mail_item_id);

  while (checked_messages.size > MAX_TRACKED) {
    const oldest = checked_messages.values().next();

    if (oldest.done) return;

    checked_messages.delete(oldest.value);
  }
}

export function is_sent_file_list_checked(mail_item_id: string): boolean {
  return checked_messages.has(mail_item_id);
}

export function record_sent_file_list(
  mail_item_id: string | undefined,
  envelope: unknown,
): void {
  if (!mail_item_id) return;

  note_checked(mail_item_id);

  if (!sent_copy_encryption_scope(envelope)) return;

  const keys = read_list(
    (envelope as { attachment_manifest?: unknown }).attachment_manifest,
  );

  if (!keys) {
    listed_keys.delete(mail_item_id);

    return;
  }

  arm_vault_listener();
  remember(listed_keys, mail_item_id, keys);
}

export function note_row_file_key(
  mail_item_id: string,
  seq: number,
  key: string,
): void {
  const keys = row_keys.get(mail_item_id) ?? new Map<number, string>();

  arm_vault_listener();
  keys.set(seq, key);
  remember(row_keys, mail_item_id, keys);
}

export function are_rows_on_sent_file_list(
  mail_item_id: string,
  seqs: number[],
): boolean {
  const listed = listed_keys.get(mail_item_id);
  const rows = row_keys.get(mail_item_id);

  if (!listed || !rows || !seqs.length) return false;

  return seqs.every((seq) => {
    const key = listed.get(seq)?.key;

    return !!key && rows.get(seq) === key;
  });
}

export function has_sent_file_list(mail_item_id: string): boolean {
  return (
    listed_keys.has(mail_item_id) &&
    !has_sealed_attachment_manifest(mail_item_id)
  );
}

export function is_off_sent_file_list(
  mail_item_id: string,
  seq: number,
  key: string,
): boolean {
  return (
    has_sent_file_list(mail_item_id) &&
    listed_keys.get(mail_item_id)?.get(seq)?.key !== key
  );
}

function read_type(file: { filename?: string; content_type?: string }): string {
  return effective_content_type(
    file.content_type || DEFAULT_CONTENT_TYPE,
    file.filename ?? null,
  );
}

export function sent_file_hash_for(
  mail_item_id: string,
  seq: number,
  file: { filename?: string; content_type?: string },
): string | null {
  const listed = listed_keys.get(mail_item_id)?.get(seq);

  if (!listed?.sha256 || listed.filename !== file.filename) return null;
  if (read_type(listed) !== read_type(file)) return null;

  return listed.sha256;
}
