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

import {
  encrypt_envelope_with_bytes,
  array_to_base64,
  base64_to_array,
  NONCE_LENGTH,
} from "./envelope";
import { decrypt_envelope_with_bytes } from "./envelope";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
} from "./memory_key_store";
import {
  encrypt_message_multi,
  decrypt_message_with_any_key,
} from "./key_manager";
import { zero_uint8_array } from "./secure_memory";
import { seal_sent_envelope } from "./sent_copy_seal";
import { get_external_decryption_keys } from "./external_pgp_key";
import {
  is_attachment_meta_v2_nonce,
  open_attachment_meta_kek_text,
  open_attachment_meta_v2,
  seal_attachment_meta_v2,
} from "./attachment_meta_v2";
import { envelope_v2_write_key, wipe_envelope_v2_keys } from "./envelope_v2";
import { is_level2_admitted } from "./vault_level2";
import {
  is_unkeyed_nonce,
  read_imported_data,
  read_imported_meta,
  read_keyed_row_meta,
} from "./imported_attachment";
import { note_row_file_key } from "./sent_file_list";

import { effective_content_type } from "@/lib/image_content_type";
import { trigger_download } from "@/utils/download_blob";
import { save_mac_attachment } from "@/native/desktop_download_folder";
import {
  attachment_keys_version,
  get_attachment_key,
  get_attachment_entry,
  get_unconfirmed_attachment_entry,
  has_envelope_attachment_keys,
  is_opened_without_attachment_list,
  type InboundAttachmentEntry,
} from "@/services/crypto/inbound_attachment_keys";
import { decrypt_legacy_ios_mail_envelope } from "@/services/crypto/legacy_ios_envelope";
import { get_account_key_capabilities } from "@/services/api/account_key";

export interface EncryptedAttachmentForSend {
  encrypted_data: string;
  data_nonce: string;
  sender_encrypted_meta: string;
  sender_meta_nonce: string;
  recipient_encrypted_meta?: string;
  recipient_metas?: Record<string, string>;
  internal_encrypted_data?: string;
  internal_data_nonce?: string;
  size_bytes: number;
}

export interface ExternalAttachmentForSend {
  data: string;
  filename: string;
  content_type: string;
  size_bytes: number;
  content_id?: string;
  is_inline?: boolean;
}

export type AttachmentDataVersion = 1 | 2 | "unlisted" | "listed";

export interface AttachmentMeta {
  data_version?: AttachmentDataVersion;
  filename: string;
  content_type: string;
  session_key: string;
  content_id?: string;
  is_inline?: boolean;
  size_bytes?: number;
}

export interface ResolvedAttachmentMeta {
  data_version?: AttachmentDataVersion;
  filename: string | null;
  content_type: string | null;
  session_key: string;
  content_id?: string;
  is_inline?: boolean;
  size_bytes: number;
  is_placeholder: boolean;
}

export interface ResolveAttachmentMetaInput {
  encrypted_meta: string;
  meta_nonce?: string;
  mail_item_id?: string;
  seq_num?: number;
  size_bytes?: number;
}

export const DEFAULT_ATTACHMENT_CONTENT_TYPE = "application/octet-stream";

function attachment_data_aad(seq: number): Uint8Array {
  return new TextEncoder().encode(`aster-attachment-v2|att=${seq}|part=data`);
}

export async function encrypt_data_with_session_key(
  data: ArrayBuffer,
  session_key: CryptoKey,
  seq: number,
): Promise<{ encrypted: ArrayBuffer; nonce: Uint8Array }> {
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));

  const encrypted = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      additionalData: attachment_data_aad(seq),
    },
    session_key,
    data,
  );

  return { encrypted, nonce };
}

async function own_key_seal_when_enabled(
  count: number,
): Promise<{ identity_key: string; passphrase: string } | null> {
  if (count === 0) return null;

  const identity_key = get_vault_from_memory()?.identity_key;
  const passphrase = get_passphrase_from_memory();

  if (!identity_key || !passphrase) return null;

  const capabilities = await get_account_key_capabilities();

  if (!capabilities.format_writes) return null;

  return { identity_key, passphrase };
}

export interface SealedAttachmentManifestEntry {
  seq: number;
  key: string;
  size: number;
  sha256: string;
  filename: string;
  content_type: string;
  content_id?: string;
  is_inline: boolean;
}

export interface SealedAttachmentPlan {
  session_keys: Uint8Array[];
  manifest: SealedAttachmentManifestEntry[];
}

export class AttachmentIntegrityError extends Error {}

async function sha256_hex(data: ArrayBuffer): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", data));

  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

async function derive_sent_file_key(
  seed: Uint8Array,
  seq: number,
  sha256: string,
): Promise<Uint8Array> {
  const material = await crypto.subtle.importKey("raw", seed, "HKDF", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: new Uint8Array(32),
      info: new TextEncoder().encode(
        `aster-sent-file-v1|att=${seq}|sha256=${sha256}`,
      ),
    },
    material,
    256,
  );

  return new Uint8Array(bits);
}

function read_sent_file_seed(encoded: string | undefined): Uint8Array | null {
  if (!encoded) return null;

  try {
    const seed = base64_to_array(encoded);

    return seed.length === 32 ? seed : null;
  } catch {
    return null;
  }
}

export async function plan_sealed_attachments(
  attachments: Attachment[],
  sent_file_seed?: string,
): Promise<SealedAttachmentPlan> {
  const seed = read_sent_file_seed(sent_file_seed);
  const session_keys: Uint8Array[] = [];
  const manifest: SealedAttachmentManifestEntry[] = [];

  for (const [seq, attachment] of attachments.entries()) {
    const sha256 = await sha256_hex(attachment.data);
    const raw_key = seed
      ? await derive_sent_file_key(seed, seq, sha256)
      : crypto.getRandomValues(new Uint8Array(32));

    session_keys.push(raw_key);
    manifest.push({
      seq,
      key: array_to_base64(raw_key),
      size: attachment.data.byteLength,
      sha256,
      filename: attachment.name,
      content_type: attachment.mime_type || DEFAULT_ATTACHMENT_CONTENT_TYPE,
      ...(attachment.content_id ? { content_id: attachment.content_id } : {}),
      is_inline: attachment.is_inline === true,
    });
  }

  if (seed) zero_uint8_array(seed);

  return { session_keys, manifest };
}

export function wipe_sealed_attachment_plan(plan: SealedAttachmentPlan): void {
  for (const key of plan.session_keys) zero_uint8_array(key);
}

async function encrypt_outside_copy(
  attachment: Attachment,
  meta: AttachmentMeta,
  seq: number,
): Promise<{ encrypted_data: string; data_nonce: string; plain_meta: string }> {
  const outside_raw_key = crypto.getRandomValues(new Uint8Array(32));

  try {
    const outside_key = await crypto.subtle.importKey(
      "raw",
      outside_raw_key,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt"],
    );
    const { encrypted, nonce } = await encrypt_data_with_session_key(
      attachment.data,
      outside_key,
      seq,
    );
    const outside_meta: AttachmentMeta = {
      ...meta,
      session_key: array_to_base64(outside_raw_key),
    };

    return {
      encrypted_data: array_to_base64(new Uint8Array(encrypted)),
      data_nonce: array_to_base64(nonce),
      plain_meta: array_to_base64(
        new TextEncoder().encode(JSON.stringify(outside_meta)),
      ),
    };
  } finally {
    zero_uint8_array(outside_raw_key);
  }
}

export async function encrypt_attachments_for_send(
  attachments: Attachment[],
  recipient_public_keys?: string[],
  require_recipient_encryption = false,
  private_recipient_keys: Record<string, string[]> = {},
  sealed_copy_recipients: string[] | null = null,
  session_keys: Uint8Array[] | null = null,
): Promise<EncryptedAttachmentForSend[]> {
  if (session_keys && session_keys.length !== attachments.length) {
    throw new Error("attachment key plan does not match the attachments");
  }

  const has_recipient_keys = !!(
    recipient_public_keys && recipient_public_keys.length > 0
  );
  const split_outside_copy = sealed_copy_recipients !== null;
  const needs_shared_keys = split_outside_copy
    ? sealed_copy_recipients.length > 0
    : require_recipient_encryption;

  if (needs_shared_keys && !has_recipient_keys) {
    throw new Error(
      "recipient encryption keys unavailable for encrypted attachment",
    );
  }

  const passphrase_bytes = get_passphrase_bytes();

  if (!passphrase_bytes) {
    throw new Error("Passphrase not available");
  }

  const results: EncryptedAttachmentForSend[] = [];
  const meta_kek = is_level2_admitted()
    ? envelope_v2_write_key(get_vault_from_memory())
    : null;

  try {
    const own_seal = await own_key_seal_when_enabled(attachments.length);
    const separate_outside_copy =
      split_outside_copy &&
      attachments.length > 0 &&
      (await get_account_key_capabilities()).split_attachment_copies;
    let seq = 0;

    for (const attachment of attachments) {
      const raw_key = session_keys
        ? session_keys[seq].slice()
        : crypto.getRandomValues(new Uint8Array(32));

      const session_key = await crypto.subtle.importKey(
        "raw",
        raw_key,
        { name: "AES-GCM", length: 256 },
        true,
        ["encrypt", "decrypt"],
      );

      const { encrypted, nonce } = await encrypt_data_with_session_key(
        attachment.data,
        session_key,
        seq,
      );

      const meta: AttachmentMeta = {
        data_version: 2,
        filename: attachment.name,
        content_type: attachment.mime_type,
        session_key: array_to_base64(raw_key),
        content_id: attachment.content_id,
        is_inline: attachment.is_inline,
      };

      zero_uint8_array(raw_key);

      const sealed_meta = own_seal
        ? await seal_sent_envelope(
            meta,
            own_seal.identity_key,
            own_seal.passphrase,
          )
        : null;

      const v2_meta =
        !sealed_meta && meta_kek
          ? await seal_attachment_meta_v2(meta, meta_kek)
          : null;

      const sender_meta = sealed_meta
        ? { encrypted: sealed_meta.encrypted_envelope }
        : v2_meta
          ? { encrypted: v2_meta.encrypted_meta }
          : await encrypt_envelope_with_bytes(meta, passphrase_bytes);

      const meta_nonce_placeholder = sealed_meta
        ? new Uint8Array(NONCE_LENGTH)
        : v2_meta
          ? base64_to_array(v2_meta.meta_nonce)
          : crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));

      const plain_meta = array_to_base64(
        new TextEncoder().encode(JSON.stringify(meta)),
      );
      const sealed_shared_meta =
        recipient_public_keys && recipient_public_keys.length > 0
          ? array_to_base64(
              new TextEncoder().encode(
                await encrypt_message_multi(
                  JSON.stringify(meta),
                  recipient_public_keys,
                ),
              ),
            )
          : undefined;

      const outside_copy = separate_outside_copy
        ? await encrypt_outside_copy(attachment, meta, seq)
        : null;

      const recipient_encrypted_meta = outside_copy
        ? outside_copy.plain_meta
        : split_outside_copy
          ? plain_meta
          : (sealed_shared_meta ?? plain_meta);

      const recipient_metas: Record<string, string> = {};

      if (sealed_copy_recipients && sealed_shared_meta) {
        for (const recipient of sealed_copy_recipients) {
          recipient_metas[recipient] = sealed_shared_meta;
        }
      }

      for (const [recipient, keys] of Object.entries(private_recipient_keys)) {
        if (keys.length === 0) {
          throw new Error(
            "recipient encryption keys unavailable for encrypted attachment",
          );
        }
        recipient_metas[recipient] = array_to_base64(
          new TextEncoder().encode(
            await encrypt_message_multi(JSON.stringify(meta), keys),
          ),
        );
      }

      const internal_data = array_to_base64(new Uint8Array(encrypted));
      const internal_nonce = array_to_base64(nonce);

      results.push({
        encrypted_data: outside_copy
          ? outside_copy.encrypted_data
          : internal_data,
        data_nonce: outside_copy ? outside_copy.data_nonce : internal_nonce,
        sender_encrypted_meta: sender_meta.encrypted,
        sender_meta_nonce: array_to_base64(meta_nonce_placeholder),
        recipient_encrypted_meta,
        ...(Object.keys(recipient_metas).length > 0 ? { recipient_metas } : {}),
        ...(outside_copy
          ? {
              internal_encrypted_data: internal_data,
              internal_data_nonce: internal_nonce,
            }
          : {}),
        size_bytes: attachment.size_bytes,
      });

      seq += 1;
    }

    return results;
  } finally {
    zero_uint8_array(passphrase_bytes);
    if (meta_kek) wipe_envelope_v2_keys([meta_kek]);
  }
}

export function prepare_external_attachments(
  attachments: Attachment[],
): ExternalAttachmentForSend[] {
  return attachments.map((att) => ({
    data: array_to_base64(new Uint8Array(att.data)),
    filename: att.name,
    content_type: att.mime_type,
    size_bytes: att.size_bytes,
    content_id: att.content_id,
    is_inline: att.is_inline,
  }));
}

export class AttachmentKeyUnavailableError extends Error {}

export function is_sealed_meta_nonce(meta_nonce?: string): boolean {
  if (!meta_nonce) return false;

  let nonce: Uint8Array;

  try {
    nonce = base64_to_array(meta_nonce);
  } catch {
    return false;
  }

  return nonce.length > 0 && nonce.some((byte) => byte !== 0);
}

const SESSION_KEY_LENGTH = 32;

async function decrypt_sealed_attachment_meta(
  encrypted_meta: string,
  meta_nonce: string,
  session_key_b64: string,
): Promise<AttachmentMeta> {
  const key_bytes = base64_to_array(session_key_b64);
  const nonce = base64_to_array(meta_nonce);
  const ciphertext = base64_to_array(encrypted_meta);

  if (
    key_bytes.length !== SESSION_KEY_LENGTH ||
    nonce.length !== NONCE_LENGTH
  ) {
    zero_uint8_array(key_bytes);
    throw new Error("sealed attachment metadata has malformed key material");
  }

  const session_key = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  zero_uint8_array(key_bytes);

  const plaintext = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      additionalData: new Uint8Array(0),
    },
    session_key,
    ciphertext,
  );

  const parsed = JSON.parse(new TextDecoder().decode(plaintext));

  if (!parsed || typeof parsed.filename !== "string") {
    throw new Error("sealed attachment metadata is malformed");
  }

  return {
    filename: parsed.filename,
    content_type:
      typeof parsed.content_type === "string" && parsed.content_type.length > 0
        ? parsed.content_type
        : DEFAULT_ATTACHMENT_CONTENT_TYPE,
    session_key: session_key_b64,
    content_id:
      typeof parsed.content_id === "string" ? parsed.content_id : undefined,
  };
}

const VAULT_UNAVAILABLE = "vault unavailable for attachment metadata";

const UNREADABLE_ROW_TTL_MS = 60_000;
const UNREADABLE_ROW_LIMIT = 2000;

const unreadable_rows = new Map<string, { version: number; at: number }>();

function monotonic_now(): number {
  return typeof performance !== "undefined" &&
    typeof performance.now === "function"
    ? performance.now()
    : Date.now();
}

export function clear_unreadable_attachment_rows(): void {
  unreadable_rows.clear();
}

async function open_unmarked_v2_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
): Promise<AttachmentMeta | null> {
  if (is_attachment_meta_v2_nonce(meta_nonce)) return null;

  const text = await open_attachment_meta_kek_text(
    encrypted_meta,
    meta_nonce,
    get_vault_from_memory(),
  );

  if (text === null) return null;

  try {
    const opened = JSON.parse(text) as AttachmentMeta | null;

    return opened && typeof opened.filename === "string" ? opened : null;
  } catch {
    return null;
  }
}

async function read_row_attachment_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
  entry: InboundAttachmentEntry | null,
  row_key: string | null,
  mail_item_id: string | undefined,
): Promise<AttachmentMeta | null> {
  if (!encrypted_meta) return null;

  if (is_attachment_meta_v2_nonce(meta_nonce)) {
    const opened = await open_attachment_meta_v2<AttachmentMeta>(
      encrypted_meta,
      get_vault_from_memory(),
    );

    if (opened && typeof opened.filename === "string") return opened;
  }

  if (is_sealed_meta_nonce(meta_nonce) && entry?.key) {
    const sealed = await decrypt_sealed_attachment_meta(
      encrypted_meta,
      meta_nonce as string,
      entry.key,
    ).catch(() => null);

    if (sealed) return sealed;
  }

  const imported = entry?.key
    ? null
    : read_imported_meta(encrypted_meta, meta_nonce);

  if (imported) return imported;

  if (
    !entry &&
    row_key &&
    mail_item_id !== undefined &&
    is_opened_without_attachment_list(mail_item_id)
  ) {
    const keyed_row = read_keyed_row_meta(encrypted_meta, meta_nonce);

    if (keyed_row) return { ...keyed_row, data_version: "unlisted" };
  }

  const keys_version = attachment_keys_version(mail_item_id);
  const cached = row_key ? unreadable_rows.get(row_key) : undefined;

  if (row_key && cached) {
    if (
      cached.version === keys_version &&
      monotonic_now() - cached.at < UNREADABLE_ROW_TTL_MS
    ) {
      return null;
    }

    unreadable_rows.delete(row_key);
  }

  try {
    const client_authored = await decrypt_client_authored_meta(encrypted_meta);

    if (client_authored) return client_authored;

    const mobile_authored = await decrypt_mobile_authored_meta(
      encrypted_meta,
      meta_nonce,
    );

    if (mobile_authored) return mobile_authored;

    return await open_unmarked_v2_meta(encrypted_meta, meta_nonce);
  } catch (error) {
    const mobile_authored = await decrypt_mobile_authored_meta(
      encrypted_meta,
      meta_nonce,
    ).catch(() => null);

    if (mobile_authored) return mobile_authored;

    const unmarked_v2 = await open_unmarked_v2_meta(encrypted_meta, meta_nonce);

    if (unmarked_v2) return unmarked_v2;

    const transient =
      error instanceof Error && error.message === VAULT_UNAVAILABLE;

    if (row_key && !transient) {
      if (unreadable_rows.size >= UNREADABLE_ROW_LIMIT) unreadable_rows.clear();

      unreadable_rows.set(row_key, {
        version: keys_version,
        at: monotonic_now(),
      });
    }

    return null;
  }
}

const text_or_empty = (value: unknown): string =>
  typeof value === "string" ? value : "";

const is_byte_count = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

function checked_row_meta(row_meta: AttachmentMeta | null) {
  if (typeof row_meta !== "object" || row_meta === null) return null;

  const { content_id, is_inline, size_bytes } = row_meta;

  return {
    data_version: row_meta.data_version,
    filename: text_or_empty(row_meta.filename),
    content_type: text_or_empty(row_meta.content_type),
    session_key: text_or_empty(row_meta.session_key),
    content_id: typeof content_id === "string" ? content_id : undefined,
    is_inline: typeof is_inline === "boolean" ? is_inline : undefined,
    size_bytes: is_byte_count(size_bytes) ? size_bytes : undefined,
  };
}

function resolved_data_version(
  row_meta: AttachmentMeta | null,
): AttachmentDataVersion {
  if (row_meta?.data_version === "unlisted") return "unlisted";

  return row_meta && row_meta.data_version === undefined ? 1 : 2;
}

function listed_attachment_meta(
  entry: InboundAttachmentEntry,
  row_size: number | undefined,
): ResolvedAttachmentMeta {
  const filename = entry.filename ?? null;

  return {
    filename,
    content_type:
      filename === null
        ? null
        : effective_content_type(
            entry.content_type ?? DEFAULT_ATTACHMENT_CONTENT_TYPE,
            filename,
          ),
    session_key: entry.key,
    content_id: entry.content_id,
    is_inline: entry.is_inline,
    size_bytes: entry.size ?? row_size ?? 0,
    is_placeholder: filename === null,
  };
}

export async function resolve_attachment_meta(
  input: ResolveAttachmentMetaInput,
): Promise<ResolvedAttachmentMeta> {
  const { mail_item_id, seq_num } = input;
  const keyed = mail_item_id !== undefined && seq_num !== undefined;
  const entry = keyed ? get_attachment_entry(mail_item_id, seq_num) : null;
  const row_key = keyed ? `${mail_item_id}:${seq_num}` : null;

  if (keyed && !entry && has_envelope_attachment_keys(mail_item_id)) {
    return {
      filename: null,
      content_type: null,
      session_key: "",
      size_bytes: input.size_bytes ?? 0,
      is_placeholder: true,
    };
  }

  if (entry?.sealed) return listed_attachment_meta(entry, input.size_bytes);

  const row_meta = checked_row_meta(
    await read_row_attachment_meta(
      input.encrypted_meta,
      input.meta_nonce,
      entry,
      row_key,
      mail_item_id,
    ),
  );

  if (keyed) {
    note_row_file_key(mail_item_id, seq_num, row_meta?.session_key ?? "");

    const listed =
      !entry && row_meta?.session_key === ""
        ? get_unconfirmed_attachment_entry(mail_item_id, seq_num)
        : null;

    if (listed) {
      return {
        ...listed_attachment_meta(listed, input.size_bytes),
        data_version: "listed",
      };
    }
  }

  const filename = entry?.filename || row_meta?.filename || null;
  const resolved_content_type = entry?.content_type ?? row_meta?.content_type;
  const content_type =
    resolved_content_type && resolved_content_type.length > 0
      ? resolved_content_type
      : filename !== null
        ? DEFAULT_ATTACHMENT_CONTENT_TYPE
        : null;

  return {
    filename,
    content_type:
      content_type === null
        ? null
        : effective_content_type(content_type, filename),
    session_key: entry?.key || row_meta?.session_key || "",
    data_version: resolved_data_version(row_meta),
    content_id: entry?.content_id ?? row_meta?.content_id,
    is_inline: row_meta?.is_inline,
    size_bytes: entry?.size ?? row_meta?.size_bytes ?? input.size_bytes ?? 0,
    is_placeholder: filename === null,
  };
}

export async function decrypt_attachment_meta(
  encrypted_meta: string,
  meta_nonce?: string,
  mail_item_id?: string,
  seq_num?: number,
): Promise<AttachmentMeta> {
  const resolved = await resolve_attachment_meta({
    encrypted_meta,
    meta_nonce,
    mail_item_id,
    seq_num,
  });

  if (resolved.filename === null || resolved.content_type === null) {
    throw new AttachmentKeyUnavailableError("attachment metadata unavailable");
  }

  return {
    filename: resolved.filename,
    content_type: resolved.content_type,
    session_key: resolved.session_key,
    data_version: resolved.data_version,
    content_id: resolved.content_id,
    is_inline: resolved.is_inline,
    size_bytes: resolved.size_bytes,
  };
}

const MAX_DECOMPRESSED_METADATA_SIZE = 1024 * 1024;

async function decrypt_client_authored_meta(
  encrypted_meta: string,
): Promise<AttachmentMeta> {
  const meta_bytes = base64_to_array(encrypted_meta);
  const meta_text = new TextDecoder().decode(meta_bytes);

  if (meta_text.startsWith("-----BEGIN PGP MESSAGE-----")) {
    const vault = get_vault_from_memory();
    const passphrase_bytes = get_passphrase_bytes();

    if (!vault?.identity_key || !passphrase_bytes) {
      throw new Error(VAULT_UNAVAILABLE);
    }

    try {
      const passphrase_string = new TextDecoder().decode(passphrase_bytes);
      const decrypted = await decrypt_message_with_any_key(
        meta_text,
        [vault.identity_key, ...(vault.previous_keys ?? [])],
        passphrase_string,
        get_external_decryption_keys(),
        { maxDecompressedMessageSize: MAX_DECOMPRESSED_METADATA_SIZE },
      );

      return JSON.parse(decrypted) as AttachmentMeta;
    } finally {
      passphrase_bytes.fill(0);
    }
  }

  const passphrase_bytes = get_passphrase_bytes();

  if (!passphrase_bytes) {
    throw new Error(VAULT_UNAVAILABLE);
  }

  try {
    const result = await decrypt_envelope_with_bytes(
      encrypted_meta,
      passphrase_bytes,
    );

    return result as AttachmentMeta;
  } finally {
    zero_uint8_array(passphrase_bytes);
  }
}

async function decrypt_mobile_authored_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
): Promise<AttachmentMeta | null> {
  if (!is_sealed_meta_nonce(meta_nonce)) return null;

  const plaintext = await decrypt_legacy_ios_mail_envelope(
    base64_to_array(encrypted_meta),
    base64_to_array(meta_nonce as string),
  );

  if (!plaintext) return null;

  const parsed = JSON.parse(new TextDecoder().decode(plaintext));

  if (
    !parsed ||
    typeof parsed.filename !== "string" ||
    typeof parsed.session_key !== "string"
  ) {
    return null;
  }

  return {
    filename: parsed.filename,
    content_type:
      typeof parsed.content_type === "string" && parsed.content_type.length > 0
        ? parsed.content_type
        : DEFAULT_ATTACHMENT_CONTENT_TYPE,
    session_key: parsed.session_key,
    data_version: parsed.data_version,
    content_id:
      typeof parsed.content_id === "string" ? parsed.content_id : undefined,
    is_inline: parsed.is_inline === true ? true : undefined,
  };
}

export async function decrypt_attachment_data(
  encrypted_data_b64: string,
  data_nonce_b64: string,
  session_key_b64: string,
  mail_item_id?: string,
  seq_num?: number,
  data_version?: AttachmentDataVersion,
): Promise<ArrayBuffer> {
  if (
    mail_item_id !== undefined &&
    seq_num !== undefined &&
    has_envelope_attachment_keys(mail_item_id)
  ) {
    return decrypt_listed_attachment_data(
      encrypted_data_b64,
      data_nonce_b64,
      get_attachment_entry(mail_item_id, seq_num),
      seq_num,
      is_opened_without_attachment_list(mail_item_id),
    );
  }

  if (data_version === "listed") {
    const listed =
      mail_item_id !== undefined && seq_num !== undefined
        ? get_unconfirmed_attachment_entry(mail_item_id, seq_num)
        : null;

    return decrypt_listed_attachment_data(
      encrypted_data_b64,
      data_nonce_b64,
      listed?.key === session_key_b64 ? listed : null,
      seq_num ?? -1,
      false,
    );
  }

  const is_unlisted = data_version === "unlisted";

  if (
    is_unlisted &&
    (mail_item_id === undefined ||
      seq_num === undefined ||
      !is_opened_without_attachment_list(mail_item_id))
  ) {
    throw new AttachmentKeyUnavailableError(
      "attachment key is not available for this message",
    );
  }

  const allows_unbound = is_unlisted || data_version === 1;
  const resolved_key =
    session_key_b64 && session_key_b64.length > 0
      ? session_key_b64
      : mail_item_id !== undefined && seq_num !== undefined
        ? get_attachment_key(mail_item_id, seq_num)
        : "";

  if (!resolved_key || resolved_key.length === 0) {
    if (
      mail_item_id !== undefined &&
      seq_num !== undefined &&
      is_unkeyed_nonce(data_nonce_b64) &&
      is_opened_without_attachment_list(mail_item_id)
    ) {
      return read_imported_data(encrypted_data_b64);
    }

    throw new AttachmentKeyUnavailableError(
      "attachment decryption key unavailable; refusing to return ciphertext",
    );
  }

  const key_bytes = base64_to_array(resolved_key);

  const encrypted_data = base64_to_array(encrypted_data_b64);
  const nonce = base64_to_array(data_nonce_b64);

  const session_key = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  zero_uint8_array(key_bytes);

  if (seq_num !== undefined) {
    try {
      return refuse_empty(
        await crypto.subtle.decrypt(
          {
            name: "AES-GCM",
            iv: nonce,
            additionalData: attachment_data_aad(seq_num),
          },
          session_key,
          encrypted_data,
        ),
        is_unlisted,
      );
    } catch (error) {
      if (!allows_unbound) throw error;
    }
  } else if (!allows_unbound) {
    throw new AttachmentIntegrityError("attachment sequence is missing");
  }

  return refuse_empty(
    await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: nonce },
      session_key,
      encrypted_data,
    ),
    is_unlisted,
  );
}

function refuse_empty(data: ArrayBuffer, is_unlisted: boolean): ArrayBuffer {
  if (is_unlisted && data.byteLength === 0) {
    throw new AttachmentIntegrityError("attachment payload is empty");
  }

  return data;
}

async function decrypt_listed_attachment_data(
  encrypted_data_b64: string,
  data_nonce_b64: string,
  entry: InboundAttachmentEntry | null,
  seq_num: number,
  opened_without_list: boolean,
): Promise<ArrayBuffer> {
  if (!entry || entry.key.length === 0) {
    throw new AttachmentKeyUnavailableError(
      "attachment is not listed in the message envelope",
    );
  }

  const key_bytes = base64_to_array(entry.key);
  const encrypted_data = base64_to_array(encrypted_data_b64);
  const nonce = base64_to_array(data_nonce_b64);

  const session_key = await crypto.subtle.importKey(
    "raw",
    key_bytes,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );

  zero_uint8_array(key_bytes);

  const plaintext = await crypto.subtle
    .decrypt(
      {
        name: "AES-GCM",
        iv: nonce,
        additionalData: attachment_data_aad(seq_num),
      },
      session_key,
      encrypted_data,
    )
    .catch((caught: unknown) => {
      if (entry.sealed && entry.sha256 === undefined) throw caught;

      return crypto.subtle.decrypt(
        { name: "AES-GCM", iv: nonce },
        session_key,
        encrypted_data,
      );
    })
    .catch((caught: unknown) => {
      if (!entry.sealed) {
        if (opened_without_list && is_unkeyed_nonce(data_nonce_b64)) {
          return read_imported_data(encrypted_data_b64);
        }

        throw caught;
      }

      throw new AttachmentIntegrityError(
        "attachment does not open with the sealed message key",
      );
    });

  if (entry.size !== undefined && plaintext.byteLength !== entry.size) {
    if (entry.sealed) {
      throw new AttachmentIntegrityError(
        "attachment size differs from the sealed message",
      );
    }

    throw new Error("attachment size differs from the message envelope");
  }

  if (entry.sealed && entry.sha256 !== undefined) {
    if ((await sha256_hex(plaintext)) !== entry.sha256) {
      throw new AttachmentIntegrityError(
        "attachment content differs from the sealed message",
      );
    }
  }

  return plaintext;
}

export async function download_decrypted_attachment(
  data: ArrayBuffer,
  filename: string,
  content_type: string,
): Promise<void> {
  if (await save_mac_attachment(data, filename)) return;
  trigger_download(new Blob([data], { type: content_type }), filename);
}
