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
import { HASH_ALG } from "@/services/crypto/constants";
import type {} from "../key_manager";
import { api_client } from "@/services/api/client";
import type {} from "@/services/api/signatures";
import type {} from "@/services/api/templates";
import type {} from "@/services/api/blocked_senders";
import type {} from "@/services/api/allowed_senders";
import { list_contacts } from "@/services/api/contacts";

import { array_to_base64, base64_to_array } from "../base64";
import { open_resealed_or_legacy } from "../reseal_mark";

import { move_field } from "./key_helpers";

const MAX_ATTACHMENTS = 20;
const MAX_ATTACHMENT_BYTES = 50 * 1024 * 1024;

interface SealedMeta {
  id: string;
  encrypted_meta: string;
  meta_nonce: string;
  size_bytes: number;
}

interface SealedFile extends SealedMeta {
  encrypted_data: string;
  data_nonce: string;
}

type FileMove =
  | { state: "moved"; body: Omit<SealedFile, "id"> }
  | { state: "current" }
  | { state: "unreadable" };

async function move_file(
  file: SealedFile,
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<FileMove> {
  const [data, meta] = await Promise.all([
    move_field(file.encrypted_data, file.data_nonce, old_aes, new_aes),
    move_field(file.encrypted_meta, file.meta_nonce, old_aes, new_aes),
  ]);

  if (data.state === "unreadable" || meta.state === "unreadable") {
    return { state: "unreadable" };
  }
  if (data.state === "current" && meta.state === "current") {
    return { state: "current" };
  }

  return {
    state: "moved",
    body: {
      encrypted_data:
        data.state === "moved" ? data.encrypted : file.encrypted_data,
      data_nonce: data.state === "moved" ? data.nonce : file.data_nonce,
      encrypted_meta:
        meta.state === "moved" ? meta.encrypted : file.encrypted_meta,
      meta_nonce: meta.state === "moved" ? meta.nonce : file.meta_nonce,
      size_bytes: file.size_bytes,
    },
  };
}

async function same_text(
  key: CryptoKey,
  first: [encrypted: string, nonce: string],
  second: [encrypted: string, nonce: string],
): Promise<boolean> {
  try {
    const [left, right] = await Promise.all(
      [first, second].map(async ([encrypted, nonce]) =>
        new Uint8Array(
          await open_resealed_or_legacy(
            key,
            base64_to_array(nonce),
            base64_to_array(encrypted),
          ),
        ),
      ),
    );

    return (
      left.length === right.length &&
      left.every((byte, index) => byte === right[index])
    );
  } catch {
    return false;
  }
}

async function find_same_details(
  listed: SealedMeta[],
  used: Set<string>,
  moving: SealedMeta,
  meta: [encrypted: string, nonce: string],
  new_aes: CryptoKey,
): Promise<SealedMeta[]> {
  const found: SealedMeta[] = [];

  for (const other of listed) {
    if (other.id === moving.id || used.has(other.id)) continue;
    if (other.size_bytes !== moving.size_bytes) continue;

    const same_meta = await same_text(
      new_aes,
      [other.encrypted_meta, other.meta_nonce],
      meta,
    );

    if (same_meta) found.push(other);
  }

  return found;
}

async function find_stored_copy(
  base: string,
  candidates: SealedMeta[],
  body: Omit<SealedFile, "id">,
  new_aes: CryptoKey,
): Promise<string | null> {
  for (const other of candidates) {
    const resp = await api_client.get<SealedFile>(`${base}/${other.id}`);

    if (resp.error || !resp.data) throw new Error("attachment unavailable");

    const same_data = await same_text(
      new_aes,
      [resp.data.encrypted_data, resp.data.data_nonce],
      [body.encrypted_data, body.data_nonce],
    );

    if (same_data) return other.id;
  }

  return null;
}

async function move_contact_photo(
  contact_id: string,
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const path = `/contacts/v1/${contact_id}/photo`;
  const resp = await api_client.get<SealedFile>(path);

  if (resp.error || !resp.data) return resp.status === 404;

  const moved = await move_file(resp.data, old_aes, new_aes);

  if (moved.state !== "moved") return moved.state === "current";

  const saved = await api_client.post(path, moved.body);

  return !saved.error;
}

async function move_contact_attachments(
  contact_id: string,
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const base = `/contacts/v1/${contact_id}/attachments`;
  const list = await api_client.get<{ items: SealedMeta[]; total: number }>(
    base,
  );

  if (list.error || !list.data) return list.status === 404;

  const listed = list.data.items;
  const used = new Set<string>();
  let count = listed.length;
  let bytes = listed.reduce((sum, item) => sum + item.size_bytes, 0);
  let ok = true;

  for (const item of listed) {
    try {
      const meta = await move_field(
        item.encrypted_meta,
        item.meta_nonce,
        old_aes,
        new_aes,
      );

      if (meta.state === "current") continue;
      if (meta.state === "unreadable") {
        ok = false;
        continue;
      }

      const candidates = await find_same_details(
        listed,
        used,
        item,
        [meta.encrypted, meta.nonce],
        new_aes,
      );
      const has_room =
        count < MAX_ATTACHMENTS &&
        bytes + item.size_bytes <= MAX_ATTACHMENT_BYTES;

      if (!has_room && candidates.length === 0) {
        ok = false;
        continue;
      }

      const resp = await api_client.get<SealedFile>(`${base}/${item.id}`);

      if (resp.error || !resp.data) {
        ok = false;
        continue;
      }

      const moved = await move_file(resp.data, old_aes, new_aes);

      if (moved.state !== "moved") {
        if (moved.state === "unreadable") ok = false;
        continue;
      }

      const copy = await find_stored_copy(
        base,
        candidates,
        moved.body,
        new_aes,
      );

      if (copy) {
        used.add(copy);
      } else {
        if (!has_room) {
          ok = false;
          continue;
        }

        const saved = await api_client.post(base, moved.body);

        if (saved.error) {
          ok = false;
          continue;
        }

        count += 1;
        bytes += item.size_bytes;
      }

      const removed = await api_client.delete(`${base}/${item.id}`);

      if (removed.error && removed.status !== 404) {
        ok = false;
        continue;
      }

      count -= 1;
      bytes -= item.size_bytes;
    } catch {
      ok = false;
    }
  }

  return ok;
}

async function for_each_contact(
  move: (contact_id: string) => Promise<boolean>,
): Promise<boolean> {
  let cursor: string | undefined;
  let ok = true;

  while (true) {
    const resp = await list_contacts(
      cursor ? { limit: 100, cursor } : { limit: 100 },
    );

    if (resp.error || !resp.data) return false;

    for (const contact of resp.data.items) {
      if (!(await move(contact.id).catch(() => false))) ok = false;
    }

    if (!resp.data.has_more || !resp.data.next_cursor) return ok;

    cursor = resp.data.next_cursor;
  }
}

export async function re_encrypt_contact_field_values(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  let cursor: string | undefined;
  let ok = true;

  while (true) {
    const contacts_resp = await list_contacts(
      cursor ? { limit: 100, cursor } : { limit: 100 },
    );

    if (contacts_resp.error || !contacts_resp.data) return false;

    for (const contact of contacts_resp.data.items) {
      try {
        const fv_resp = await api_client.get<{
          items: Array<{
            id: string;
            field_definition_id: string;
            encrypted_value: string;
            value_nonce: string;
          }>;
        }>(`/contacts/v1/${contact.id}/fields`);

        if (fv_resp.error || !fv_resp.data) {
          ok = false;
          continue;
        }

        for (const fv of fv_resp.data.items) {
          try {
            const moved = await move_field(
              fv.encrypted_value,
              fv.value_nonce,
              old_aes,
              new_aes,
            );

            if (moved.state === "current") continue;

            if (moved.state === "unreadable") {
              ok = false;
              continue;
            }

            const saved = await api_client.put(
              `/contacts/v1/${contact.id}/fields/${fv.field_definition_id}`,
              { encrypted_value: moved.encrypted, value_nonce: moved.nonce },
            );

            if (saved.error) ok = false;
          } catch {
            ok = false;
            continue;
          }
        }
      } catch {
        ok = false;
        continue;
      }
    }

    if (!contacts_resp.data.has_more || !contacts_resp.data.next_cursor) break;

    cursor = contacts_resp.data.next_cursor;
  }

  return ok;
}

export async function re_encrypt_contact_photos(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  return for_each_contact((contact_id) =>
    move_contact_photo(contact_id, old_aes, new_aes),
  );
}

export async function re_encrypt_contact_attachments(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  return for_each_contact((contact_id) =>
    move_contact_attachments(contact_id, old_aes, new_aes),
  );
}

export async function re_encrypt_contact_sync_sources(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const resp = await api_client.get<{
    items: Array<{
      id: string;
      source_type: string;
      encrypted_config: string;
      config_nonce: string;
    }>;
  }>("/contacts/v1/sync/sources");

  if (resp.error || !resp.data) return false;

  if (resp.data.items.length === 0) return true;

  const decrypted: Array<{ source_type: string; config_pt: ArrayBuffer }> = [];

  let ok = true;

  for (const source of resp.data.items) {
    try {
      const ct = base64_to_array(source.encrypted_config);
      const iv = base64_to_array(source.config_nonce);
      const config_pt = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        old_aes,
        ct,
      );

      decrypted.push({ source_type: source.source_type, config_pt });
    } catch {
      ok = false;
      continue;
    }
  }

  if (decrypted.length === 0) return ok;

  for (const source of resp.data.items) {
    await api_client
      .delete(`/contacts/v1/sync/sources/${source.id}`)
      .catch(() => {
        ok = false;
      });
  }

  for (const item of decrypted) {
    try {
      const new_iv = crypto.getRandomValues(new Uint8Array(12));
      const new_ct = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: new_iv },
        new_aes,
        item.config_pt,
      );

      await api_client.post("/contacts/v1/sync/sources", {
        source_type: item.source_type,
        encrypted_config: array_to_base64(new Uint8Array(new_ct)),
        config_nonce: array_to_base64(new_iv),
      });
    } catch {
      ok = false;
      continue;
    }
  }

  return ok;
}

export async function re_encrypt_drafts(
  old_identity_key: string,
  new_identity_key: string,
): Promise<boolean> {
  if (old_identity_key === new_identity_key) return true;

  const DRAFT_KEY_SUFFIX = "astermail-draft-v2";

  async function derive_draft_aes(
    identity_key: string,
    usages: KeyUsage[],
  ): Promise<CryptoKey> {
    const material = new TextEncoder().encode(identity_key + DRAFT_KEY_SUFFIX);
    const hash = await crypto.subtle.digest(HASH_ALG, material);

    return crypto.subtle.importKey(
      "raw",
      hash,
      { name: "AES-GCM", length: 256 },
      false,
      usages,
    );
  }

  const [old_key, new_key] = await Promise.all([
    derive_draft_aes(old_identity_key, ["decrypt"]),
    derive_draft_aes(new_identity_key, ["encrypt", "decrypt"]),
  ]);

  let cursor: string | undefined;
  let ok = true;

  while (true) {
    const resp = await api_client.get<{
      items: Array<{
        id: string;
        encrypted_content: string;
        content_nonce: string;
        version: number;
        size_bytes: number;
        has_attachments: boolean;
        attachment_count: number;
      }>;
      next_cursor?: string;
      has_more: boolean;
    }>(
      `/mail/v1/drafts?limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ""}`,
    );

    if (resp.error || !resp.data) {
      ok = false;
      break;
    }

    for (const draft of resp.data.items) {
      try {
        const moved = await move_field(
          draft.encrypted_content,
          draft.content_nonce,
          old_key,
          new_key,
        );

        if (moved.state !== "moved") continue;

        const { encrypted, nonce } = moved;
        const hash_buf = await crypto.subtle.digest(
          HASH_ALG,
          new TextEncoder().encode(encrypted),
        );

        const saved = await api_client.put(`/mail/v1/drafts/${draft.id}`, {
          encrypted_content: encrypted,
          content_nonce: nonce,
          content_hash: array_to_base64(new Uint8Array(hash_buf)),
          version: draft.version,
          size_bytes: encrypted.length,
          has_attachments: draft.has_attachments,
          attachment_count: draft.attachment_count,
        });

        if (saved.error) ok = false;
      } catch {
        ok = false;
        continue;
      }
    }

    cursor = resp.data.next_cursor;
    if (!resp.data.has_more || !cursor) break;
  }

  return ok;
}
