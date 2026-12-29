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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { api_client, type ApiResponse, type ApiErrorCode } from "./client";
import { upload_timeout_ms } from "./upload_timeout";
import { draft_save_refused } from "@/services/compose_owner";
import {
  parse_draft_send_options,
  serialize_draft_content,
  type DraftSendOptions,
} from "@/services/draft_send_options";
import { is_session_failure, with_session_recovery } from "./session_recovery";

import { HASH_ALG } from "@/services/crypto/constants";
import {
  IdentityKeyMissingError,
  is_usable_identity_key,
  with_identity_key,
} from "@/services/crypto/identity_key_required";
import {
  account_data_write_key,
  retry_after_account_key_load,
} from "@/services/crypto/account_data_writer";
import { get_account_data_crypto_keys } from "@/services/crypto/legacy_keks";
import { is_server_known_encoded } from "@/services/crypto/server_known_keys";
import { decrypt_envelope_with_identity_key } from "@/services/crypto/envelope";
import { decrypt_envelope_with_session_passphrase } from "@/services/crypto/session_passphrase_envelope";
import { vault_identity_key_materials } from "@/services/crypto/identity_key_materials";
import {
  is_stored_envelope_sentinel,
  open_stored_envelope,
} from "@/services/crypto/stored_envelope_read";
import { get_active_translations } from "@/lib/i18n/translations";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import {
  begin_draft_write,
  end_draft_write,
  note_draft_activity,
} from "@/services/draft_activity";
import { with_opened_kind } from "@/services/draft_kind";
import { find_draft_replacement } from "@/services/draft_replacements";
import {
  forget_draft_options,
  note_draft_options_saved,
} from "@/services/draft_options_record";
import {
  emit_drafts_changed,
  emit_thread_draft_changed,
} from "@/hooks/mail_events";

export type DraftType = "new" | "reply" | "forward";

export interface DraftAttachmentData {
  id: string;
  name: string;
  size: string;
  size_bytes: number;
  mime_type: string;
  data_base64: string;
  content_id?: string;
}

export interface DraftContent extends DraftSendOptions {
  to_recipients: string[];
  cc_recipients: string[];
  bcc_recipients: string[];
  subject: string;
  message: string;
  from_email?: string;
  attachments?: DraftAttachmentData[];
  is_plain_text?: boolean;
}

export interface Draft {
  id: string;
  draft_type: DraftType;
  reply_to_id?: string;
  forward_from_id?: string;
  thread_token?: string;
  version: number;
  created_at: string;
  updated_at: string;
  expires_at: string;
}

export interface DraftWithContent extends Draft {
  content: DraftContent;
  is_undecryptable?: boolean;
}

interface DraftApiResponse {
  id: string;
  draft_type: string;
  encrypted_content: string;
  content_nonce: string;
  reply_to_id?: string;
  forward_from_id?: string;
  thread_token?: string;
  version: number;
  content_hash: string;
  size_bytes: number;
  has_attachments: boolean;
  attachment_count: number;
  created_at: string;
  updated_at: string;
  expires_at: string;
}

interface ListDraftsApiResponse {
  items: DraftApiResponse[];
  next_cursor?: string;
  has_more: boolean;
}

interface CreateDraftApiResponse {
  id: string;
  version: number;
  success: boolean;
}

interface UpdateDraftApiResponse {
  success: boolean;
  version: number;
  current_version?: number;
}

interface DeleteDraftApiResponse {
  success: boolean;
  deleted_count: number;
}

interface EncryptedDraftPayload {
  encrypted: string;
  nonce: string;
}

interface CreateDraftRequest {
  draft_type: DraftType;
  encrypted_content: string;
  content_nonce: string;
  content_hash: string;
  reply_to_id?: string;
  forward_from_id?: string;
  thread_token?: string;
  size_bytes: number;
  has_attachments: boolean;
  attachment_count: number;
}

interface UpdateDraftRequest {
  encrypted_content: string;
  content_nonce: string;
  content_hash: string;
  version: number;
  size_bytes: number;
  has_attachments: boolean;
  attachment_count: number;
}

export interface ListDraftsResult {
  drafts: Draft[];
  next_cursor?: string;
  has_more: boolean;
}

export interface DeleteDraftResult {
  success: boolean;
}

export class DraftEncryptionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DraftEncryptionError";
  }
}

export class DraftDecryptionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DraftDecryptionError";
  }
}

const DRAFT_KEY_VERSION = "astermail-draft-v2" as const;
const NONCE_LENGTH = 12;
const DRAFT_EXPIRATION_DAYS = 7;

function transform_api_response_to_draft(response: DraftApiResponse): Draft {
  return {
    id: response.id,
    draft_type: response.draft_type as DraftType,
    reply_to_id: response.reply_to_id,
    forward_from_id: response.forward_from_id,
    thread_token: response.thread_token,
    version: response.version,
    created_at: response.created_at,
    updated_at: response.updated_at,
    expires_at: response.expires_at,
  };
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function uint8_array_to_base64(array: Uint8Array): string {
  const len = array.length;
  const remainder = len % 3;
  const main_len = len - remainder;
  const parts: string[] = [];

  for (let i = 0; i < main_len; i += 3) {
    const triplet = (array[i] << 16) | (array[i + 1] << 8) | array[i + 2];

    parts.push(
      B64[(triplet >> 18) & 63] +
        B64[(triplet >> 12) & 63] +
        B64[(triplet >> 6) & 63] +
        B64[triplet & 63],
    );
  }

  if (remainder === 1) {
    const b = array[main_len];

    parts.push(B64[b >> 2] + B64[(b & 3) << 4] + "==");
  } else if (remainder === 2) {
    const b0 = array[main_len];
    const b1 = array[main_len + 1];

    parts.push(
      B64[b0 >> 2] +
        B64[((b0 & 3) << 4) | (b1 >> 4)] +
        B64[(b1 & 15) << 2] +
        "=",
    );
  }

  return parts.join("");
}

const B64_LOOKUP = new Uint8Array(128);

for (let i = 0; i < B64.length; i++) B64_LOOKUP[B64.charCodeAt(i)] = i;

function base64_to_uint8_array(base64: string): Uint8Array {
  let len = base64.length;

  while (len > 0 && base64[len - 1] === "=") len--;

  const out_len = (len * 3) >> 2;
  const bytes = new Uint8Array(out_len);
  let j = 0;

  for (let i = 0; i < len; i += 4) {
    const a = B64_LOOKUP[base64.charCodeAt(i)];
    const b = i + 1 < len ? B64_LOOKUP[base64.charCodeAt(i + 1)] : 0;
    const c = i + 2 < len ? B64_LOOKUP[base64.charCodeAt(i + 2)] : 0;
    const d = i + 3 < len ? B64_LOOKUP[base64.charCodeAt(i + 3)] : 0;
    const triplet = (a << 18) | (b << 12) | (c << 6) | d;

    if (j < out_len) bytes[j++] = (triplet >> 16) & 255;
    if (j < out_len) bytes[j++] = (triplet >> 8) & 255;
    if (j < out_len) bytes[j++] = triplet & 255;
  }

  return bytes;
}

function secure_clear_array(array: Uint8Array): void {
  const max_chunk = 65536;

  for (let i = 0; i < array.length; i += max_chunk) {
    const chunk = array.subarray(i, Math.min(i + max_chunk, array.length));

    crypto.getRandomValues(chunk);
  }
  array.fill(0);
}

async function derive_draft_encryption_key(
  vault: EncryptedVault,
): Promise<CryptoKey> {
  if (!is_usable_identity_key(vault.identity_key)) {
    throw new IdentityKeyMissingError();
  }

  const key_material = new TextEncoder().encode(
    vault.identity_key + DRAFT_KEY_VERSION,
  );

  let hash_buffer: ArrayBuffer;

  try {
    hash_buffer = await crypto.subtle.digest(HASH_ALG, key_material);
  } finally {
    secure_clear_array(key_material);
  }

  return crypto.subtle.importKey(
    "raw",
    hash_buffer,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

async function encrypt_content(
  content: DraftContent,
  vault: EncryptedVault,
): Promise<EncryptedDraftPayload> {
  const key =
    (await account_data_write_key(DRAFT_KEY_VERSION)) ??
    (await derive_draft_encryption_key(with_identity_key(vault)));
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));
  const plaintext = new TextEncoder().encode(
    JSON.stringify(serialize_draft_content(content)),
  );

  let ciphertext: ArrayBuffer;

  try {
    ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      plaintext,
    );
  } catch {
    throw new DraftEncryptionError(
      get_active_translations().errors.failed_encrypt_draft,
    );
  } finally {
    secure_clear_array(plaintext);
  }

  return {
    encrypted: uint8_array_to_base64(new Uint8Array(ciphertext)),
    nonce: uint8_array_to_base64(nonce),
  };
}

function to_address_list(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  const result: string[] = [];

  for (const entry of value) {
    if (typeof entry === "string") {
      const trimmed = entry.trim();

      if (trimmed) result.push(trimmed);
      continue;
    }
    if (entry && typeof entry === "object" && "email" in entry) {
      const email = String((entry as { email: unknown }).email ?? "").trim();

      if (email) result.push(email);
    }
  }

  return result;
}

function first_string(record: Record<string, unknown>, keys: string[]): string {
  for (const key of keys) {
    const value = record[key];

    if (typeof value === "string" && value) return value;
  }

  return "";
}

const DRAFT_CONTENT_KEYS = [
  "to_recipients",
  "to",
  "cc_recipients",
  "cc",
  "bcc_recipients",
  "bcc",
  "subject",
  "message",
  "body_html",
  "html_body",
  "body_text",
  "text_body",
  "from_email",
  "from",
  "attachments",
  "is_plain_text",
];

const KNOWN_DRAFT_KEYS: ReadonlySet<string> = new Set(DRAFT_CONTENT_KEYS);

function is_draft_record(parsed: unknown): parsed is Record<string, unknown> {
  return (
    !!parsed &&
    typeof parsed === "object" &&
    DRAFT_CONTENT_KEYS.some((key) => key in parsed)
  );
}

function are_draft_attachments_readable(attachments: unknown): boolean {
  if (attachments === undefined || attachments === null) return true;

  return (
    Array.isArray(attachments) &&
    attachments.every((entry) => typeof entry?.data_base64 === "string")
  );
}

export function normalize_draft_content(parsed: unknown): DraftContent {
  if (
    !is_draft_record(parsed) ||
    !are_draft_attachments_readable(parsed.attachments)
  ) {
    throw new DraftDecryptionError(
      get_active_translations().errors.failed_decrypt_draft,
    );
  }

  const record = parsed;
  const from_record = record.from as { email?: unknown } | undefined;
  const from_object_email =
    from_record && typeof from_record === "object"
      ? String(from_record.email ?? "")
      : "";
  const from_email =
    first_string(record, ["from_email"]) || from_object_email.trim();

  return {
    to_recipients: to_address_list(record.to_recipients ?? record.to),
    cc_recipients: to_address_list(record.cc_recipients ?? record.cc),
    bcc_recipients: to_address_list(record.bcc_recipients ?? record.bcc),
    subject: first_string(record, ["subject"]),
    message: first_string(record, [
      "message",
      "body_html",
      "html_body",
      "body_text",
      "text_body",
    ]),
    from_email: from_email || undefined,
    attachments: Array.isArray(record.attachments)
      ? (record.attachments as DraftAttachmentData[])
      : undefined,
    is_plain_text: record.is_plain_text === true ? true : undefined,
    ...parse_draft_send_options(record, KNOWN_DRAFT_KEYS),
  };
}

const DRAFT_ENVELOPE_NONCE_LENGTH = 12;
const OWN_KEYS_ONLY = { allow_legacy_keys: false };

async function open_own_draft_envelope(
  encrypted: string,
  nonce_bytes: Uint8Array,
  vault: EncryptedVault,
): Promise<unknown> {
  if (is_stored_envelope_sentinel(nonce_bytes)) {
    const own_vault =
      vault.data_kek && is_server_known_encoded(vault.data_kek, vault)
        ? { ...vault, data_kek: undefined }
        : vault;

    return open_stored_envelope<unknown>(
      encrypted,
      nonce_bytes,
      own_vault,
      null,
    );
  }

  if (nonce_bytes.length === 1 && nonce_bytes[0] === 1) {
    return decrypt_envelope_with_session_passphrase<unknown>(
      encrypted,
      OWN_KEYS_ONLY,
    );
  }

  if (nonce_bytes.length !== DRAFT_ENVELOPE_NONCE_LENGTH) return null;

  const encrypted_bytes = base64_to_uint8_array(encrypted);

  const identity_keys = vault_identity_key_materials(vault).filter(
    is_usable_identity_key,
  );

  for (const identity_key of identity_keys) {
    const opened = await decrypt_envelope_with_identity_key<unknown>(
      identity_key,
      encrypted_bytes,
      nonce_bytes,
      (plaintext) => JSON.parse(new TextDecoder().decode(plaintext)),
      OWN_KEYS_ONLY,
    );

    if (opened) return opened;
  }

  return null;
}

async function decrypt_content_with_envelope_keys(
  encrypted: string,
  nonce: string,
  vault: EncryptedVault,
): Promise<DraftContent | null> {
  try {
    const envelope = await open_own_draft_envelope(
      encrypted,
      base64_to_uint8_array(nonce),
      vault,
    );

    if (!envelope || typeof envelope !== "object") return null;

    return normalize_draft_content(envelope);
  } catch {
    return null;
  }
}

async function draft_keys_from_identity_texts(
  vault: EncryptedVault,
  identity_texts: readonly string[],
): Promise<CryptoKey[]> {
  const keys: CryptoKey[] = [];

  for (const identity_key of identity_texts) {
    if (identity_key === vault.identity_key) continue;
    if (!is_usable_identity_key(identity_key)) continue;

    keys.push(await derive_draft_encryption_key({ ...vault, identity_key }));
  }

  return keys;
}

async function decrypt_content_with_history_keys(
  encrypted: string,
  nonce: string,
  vault: EncryptedVault,
): Promise<DraftContent | null> {
  const nonce_bytes = base64_to_uint8_array(nonce);

  if (nonce_bytes.length !== DRAFT_ENVELOPE_NONCE_LENGTH) return null;

  try {
    const { recover_identity_texts_from_history } =
      await import("@/services/crypto/vault_key_recovery");
    const texts = await recover_identity_texts_from_history();
    const ciphertext = base64_to_uint8_array(encrypted);

    for (const key of await draft_keys_from_identity_texts(vault, texts)) {
      try {
        const plaintext = new Uint8Array(
          await crypto.subtle.decrypt(
            { name: "AES-GCM", iv: nonce_bytes },
            key,
            ciphertext,
          ),
        );

        try {
          return normalize_draft_content(
            JSON.parse(new TextDecoder().decode(plaintext)),
          );
        } finally {
          secure_clear_array(plaintext);
        }
      } catch {
        continue;
      }
    }

    if (texts.length === 0) return null;

    return await decrypt_content_with_envelope_keys(encrypted, nonce, {
      ...vault,
      legacy_identity_keys: [...(vault.legacy_identity_keys ?? []), ...texts],
    });
  } catch {
    return null;
  }
}

async function open_own_draft_ciphertext(
  key: CryptoKey | null,
  previous_keys: CryptoKey[],
  ciphertext: Uint8Array,
  nonce_bytes: Uint8Array,
): Promise<ArrayBuffer> {
  const candidates = [
    ...(key ? [key] : []),
    ...get_account_data_crypto_keys(DRAFT_KEY_VERSION),
    ...previous_keys,
  ];

  for (const candidate of candidates) {
    try {
      return await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: nonce_bytes },
        candidate,
        ciphertext,
      );
    } catch {
      continue;
    }
  }

  throw new DraftDecryptionError(
    get_active_translations().errors.failed_decrypt_draft,
  );
}

async function decrypt_content(
  encrypted: string,
  nonce: string,
  vault: EncryptedVault,
): Promise<DraftContent> {
  const key = is_usable_identity_key(vault.identity_key)
    ? await derive_draft_encryption_key(vault)
    : null;
  const ciphertext = base64_to_uint8_array(encrypted);
  const nonce_bytes = base64_to_uint8_array(nonce);

  let plaintext_buffer: ArrayBuffer;

  try {
    const previous_keys = await draft_keys_from_identity_texts(
      vault,
      vault_identity_key_materials(vault),
    );

    plaintext_buffer = await retry_after_account_key_load(() =>
      open_own_draft_ciphertext(key, previous_keys, ciphertext, nonce_bytes),
    );
  } catch {
    const fallback =
      (await decrypt_content_with_envelope_keys(encrypted, nonce, vault)) ??
      (await decrypt_content_with_history_keys(encrypted, nonce, vault));

    if (fallback) return fallback;

    throw new DraftDecryptionError(
      get_active_translations().errors.failed_decrypt_draft,
    );
  }

  const plaintext = new Uint8Array(plaintext_buffer);

  try {
    const decoded = new TextDecoder().decode(plaintext);

    return normalize_draft_content(JSON.parse(decoded));
  } finally {
    secure_clear_array(plaintext);
  }
}

async function compute_content_hash(content: string): Promise<string> {
  const data = new TextEncoder().encode(content);
  const hash_buffer = await crypto.subtle.digest(HASH_ALG, data);

  return uint8_array_to_base64(new Uint8Array(hash_buffer));
}

function calculate_draft_expiration(): string {
  const expiration_ms = DRAFT_EXPIRATION_DAYS * 24 * 60 * 60 * 1000;

  return new Date(Date.now() + expiration_ms).toISOString();
}

function build_list_drafts_params(
  limit: number,
  draft_type?: DraftType,
  cursor?: string,
): URLSearchParams {
  const params = new URLSearchParams({ limit: limit.toString() });

  if (cursor) {
    params.append("cursor", cursor);
  }

  if (draft_type) {
    params.append("draft_type", draft_type);
  }

  return params;
}

function create_error_response<T>(
  error: string | undefined,
  code: ApiErrorCode | undefined,
): ApiResponse<T> {
  return { error, code };
}

export async function list_drafts(
  limit: number = 20,
  draft_type?: DraftType,
): Promise<ApiResponse<ListDraftsResult>> {
  const params = build_list_drafts_params(limit, draft_type);

  const response = await api_client.get<ListDraftsApiResponse>(
    `/mail/v1/drafts?${params.toString()}`,
  );

  if (response.error || !response.data) {
    return create_error_response(response.error, response.code);
  }

  return {
    data: {
      drafts: response.data.items.map(transform_api_response_to_draft),
      next_cursor: response.data.next_cursor,
      has_more: response.data.has_more,
    },
  };
}

async function decrypt_list_item(
  item: DraftApiResponse,
  vault: EncryptedVault,
): Promise<DraftWithContent> {
  try {
    const content = await decrypt_content(
      item.encrypted_content,
      item.content_nonce,
      vault,
    );

    return {
      ...with_opened_kind(transform_api_response_to_draft(item), content),
      content,
    };
  } catch {
    return {
      ...transform_api_response_to_draft(item),
      is_undecryptable: true,
      content: {
        to_recipients: [],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "",
        message: "",
      },
    };
  }
}

export async function list_drafts_with_content(
  limit: number = 20,
  vault: EncryptedVault,
  draft_type?: DraftType,
  cursor?: string,
): Promise<
  ApiResponse<{
    drafts: DraftWithContent[];
    next_cursor?: string;
    has_more: boolean;
  }>
> {
  const params = build_list_drafts_params(limit, draft_type, cursor);

  const response = await api_client.get<ListDraftsApiResponse>(
    `/mail/v1/drafts?${params.toString()}`,
  );

  if (response.error || !response.data) {
    return create_error_response(response.error, response.code);
  }

  const drafts = await Promise.all(
    response.data.items.map((item) => decrypt_list_item(item, vault)),
  );

  return {
    data: {
      drafts,
      next_cursor: response.data.next_cursor,
      has_more: response.data.has_more,
    },
  };
}

const DRAFT_PAGE_SIZE = 100;
const DRAFT_MAX_PAGES = 100;

export async function list_all_drafts_with_content(
  vault: EncryptedVault,
  draft_type?: DraftType,
): Promise<
  ApiResponse<{
    drafts: DraftWithContent[];
    has_more: boolean;
  }>
> {
  const drafts: DraftWithContent[] = [];
  const seen = new Set<string>();
  let cursor: string | undefined;

  for (let page = 0; page < DRAFT_MAX_PAGES; page++) {
    const response = await list_drafts_with_content(
      DRAFT_PAGE_SIZE,
      vault,
      draft_type,
      cursor,
    );

    if (response.error || !response.data) {
      if (drafts.length === 0) {
        return create_error_response(response.error, response.code);
      }

      return { data: { drafts, has_more: true } };
    }

    for (const draft of response.data.drafts) {
      if (seen.has(draft.id)) continue;
      seen.add(draft.id);
      drafts.push(draft);
    }

    if (!response.data.has_more || !response.data.next_cursor) {
      return { data: { drafts, has_more: false } };
    }

    if (response.data.next_cursor === cursor) break;
    cursor = response.data.next_cursor;
  }

  return { data: { drafts, has_more: true } };
}

export async function get_draft(
  draft_id: string,
  vault: EncryptedVault,
  options?: { skip_cache?: boolean },
): Promise<ApiResponse<DraftWithContent | null>> {
  const response = await api_client.get<DraftApiResponse>(
    `/mail/v1/drafts/${draft_id}`,
    options,
  );

  if (response.error || !response.data) {
    return {
      data: null,
      error: response.error,
      code: response.code,
    };
  }

  try {
    const content = await decrypt_content(
      response.data.encrypted_content,
      response.data.content_nonce,
      vault,
    );

    return {
      data: {
        ...with_opened_kind(
          transform_api_response_to_draft(response.data),
          content,
        ),
        content,
      },
    };
  } catch (error) {
    const message =
      error instanceof DraftDecryptionError
        ? error.message
        : get_active_translations().errors.failed_decrypt_draft;

    return { data: null, error: message };
  }
}

function announce_draft_saved(draft: Draft, content: DraftContent): void {
  if (draft.thread_token) {
    emit_thread_draft_changed({
      thread_token: draft.thread_token,
      draft: { ...draft, content },
    });
  }

  emit_drafts_changed();
}

export type DraftSaveResponse = ApiResponse<Draft> & {
  owner_refused?: boolean;
};

function owner_refused_response(): DraftSaveResponse {
  return {
    error: get_active_translations().common.send_kept_as_draft,
    owner_refused: true,
  };
}

export async function create_draft(
  ...args: Parameters<typeof create_draft_unguarded>
): Promise<DraftSaveResponse> {
  const response = await create_draft_unguarded(...args);

  if (response.data?.id) note_draft_activity(response.data.id);
  if (response.data?.id && !response.error) {
    void note_draft_options_saved(response.data.id, args[0], args[6]);
  }

  return response;
}

export async function update_draft(
  ...args: Parameters<typeof update_draft_unguarded>
): Promise<DraftSaveResponse> {
  const draft_id = args[0];

  begin_draft_write(draft_id);

  try {
    const response = await update_draft_unguarded(...args);

    if (response.data && !response.error) {
      void note_draft_options_saved(draft_id, args[1], args[8]);
    }

    return response;
  } finally {
    end_draft_write(draft_id);
  }
}

async function create_draft_unguarded(
  content: DraftContent,
  vault: EncryptedVault,
  draft_type: DraftType = "new",
  reply_to_id?: string,
  forward_from_id?: string,
  thread_token?: string,
  owner_account_id?: string | null,
): Promise<DraftSaveResponse> {
  if (draft_save_refused(owner_account_id)) return owner_refused_response();

  let payload: EncryptedDraftPayload;

  try {
    payload = await encrypt_content(content, vault);
  } catch (error) {
    const message =
      error instanceof DraftEncryptionError
        ? error.message
        : get_active_translations().errors.failed_encrypt_draft;

    return { error: message };
  }

  const content_hash = await compute_content_hash(payload.encrypted);

  if (draft_save_refused(owner_account_id)) return owner_refused_response();

  const att_count = content.attachments?.length ?? 0;

  const request: CreateDraftRequest = {
    draft_type,
    encrypted_content: payload.encrypted,
    content_nonce: payload.nonce,
    content_hash,
    reply_to_id,
    forward_from_id,
    thread_token,
    size_bytes: payload.encrypted.length,
    has_attachments: att_count > 0,
    attachment_count: att_count,
  };

  const response = await with_session_recovery(
    () =>
      api_client.post<CreateDraftApiResponse>("/mail/v1/drafts", request, {
        timeout: upload_timeout_ms(payload.encrypted.length),
      }),
    () => !draft_save_refused(owner_account_id),
  );

  if (is_session_failure(response) && draft_save_refused(owner_account_id)) {
    return owner_refused_response();
  }

  if (response.error || !response.data) {
    return create_error_response(response.error, response.code);
  }

  invalidate_mail_stats();

  const now = new Date().toISOString();
  const created: Draft = {
    id: response.data.id,
    draft_type,
    reply_to_id,
    forward_from_id,
    thread_token,
    version: response.data.version,
    created_at: now,
    updated_at: now,
    expires_at: calculate_draft_expiration(),
  };

  announce_draft_saved(created, content);

  return { data: created };
}

async function update_draft_unguarded(
  draft_id: string,
  content: DraftContent,
  version: number,
  vault: EncryptedVault,
  draft_type: DraftType = "new",
  reply_to_id?: string,
  forward_from_id?: string,
  thread_token?: string,
  owner_account_id?: string | null,
): Promise<DraftSaveResponse> {
  if (draft_save_refused(owner_account_id)) return owner_refused_response();

  let payload: EncryptedDraftPayload;

  try {
    payload = await encrypt_content(content, vault);
  } catch (error) {
    const message =
      error instanceof DraftEncryptionError
        ? error.message
        : get_active_translations().errors.failed_encrypt_draft;

    return { error: message };
  }

  const content_hash = await compute_content_hash(payload.encrypted);

  if (draft_save_refused(owner_account_id)) return owner_refused_response();

  const update_att_count = content.attachments?.length ?? 0;

  const request: UpdateDraftRequest = {
    encrypted_content: payload.encrypted,
    content_nonce: payload.nonce,
    content_hash,
    version,
    size_bytes: payload.encrypted.length,
    has_attachments: update_att_count > 0,
    attachment_count: update_att_count,
  };

  const response = await with_session_recovery(
    () =>
      api_client.put<UpdateDraftApiResponse>(
        `/mail/v1/drafts/${draft_id}`,
        request,
        { timeout: upload_timeout_ms(payload.encrypted.length) },
      ),
    () => !draft_save_refused(owner_account_id),
  );

  if (is_session_failure(response) && draft_save_refused(owner_account_id)) {
    return owner_refused_response();
  }

  if (response.error) {
    return create_error_response(response.error, response.code);
  }

  if (!response.data?.success) {
    const current_version = response.data?.current_version;

    if (current_version !== undefined) {
      return {
        error: get_active_translations().errors.version_conflict,
        code: "CONFLICT",
        data: {
          id: draft_id,
          draft_type,
          reply_to_id,
          forward_from_id,
          thread_token,
          version: current_version,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          expires_at: calculate_draft_expiration(),
        },
      };
    }

    return {
      error: get_active_translations().errors.version_conflict,
      code: "CONFLICT",
    };
  }

  invalidate_mail_stats();

  const now = new Date().toISOString();
  const updated: Draft = {
    id: draft_id,
    draft_type,
    reply_to_id,
    forward_from_id,
    thread_token,
    version: response.data.version,
    created_at: now,
    updated_at: now,
    expires_at: calculate_draft_expiration(),
  };

  announce_draft_saved(updated, content);

  return { data: updated };
}

export async function delete_draft(
  draft_id: string,
): Promise<ApiResponse<DeleteDraftResult>> {
  const response = await api_client.delete<DeleteDraftApiResponse>(
    `/mail/v1/drafts/${draft_id}`,
  );

  if (response.code === "NOT_FOUND" || response.data?.success) {
    void forget_draft_options(draft_id);
  }

  if (response.error || !response.data) {
    return create_error_response(response.error, response.code);
  }

  invalidate_mail_stats();

  return { data: { success: response.data.success } };
}

export async function delete_thread_draft(
  draft_id: string,
  thread_token?: string,
): Promise<ApiResponse<DeleteDraftResult>> {
  const announce_removed = (): void => {
    if (thread_token) {
      emit_thread_draft_changed({ thread_token, draft: null });
    }

    emit_drafts_changed();
  };
  const by_id = await delete_draft(draft_id);

  if (by_id.data?.success) {
    announce_removed();

    return by_id;
  }
  if (by_id.code !== "NOT_FOUND") return by_id;

  const replacement_id = find_draft_replacement(draft_id);

  if (replacement_id) {
    const by_replacement = await delete_draft(replacement_id);

    if (!by_replacement.data?.success && by_replacement.code !== "NOT_FOUND") {
      return by_replacement;
    }
  } else if (!thread_token) {
    return { data: { success: true } };
  }

  announce_removed();

  return { data: { success: true } };
}

export async function get_draft_by_thread(
  thread_token: string,
  vault: EncryptedVault,
): Promise<ApiResponse<DraftWithContent | null>> {
  const response = await api_client.get<DraftApiResponse | null>(
    `/mail/v1/drafts/thread/${encodeURIComponent(thread_token)}`,
  );

  if (response.error) {
    return {
      data: null,
      error: response.error,
      code: response.code,
    };
  }

  if (!response.data) {
    return { data: null };
  }

  try {
    const content = await decrypt_content(
      response.data.encrypted_content,
      response.data.content_nonce,
      vault,
    );

    return {
      data: {
        ...with_opened_kind(
          transform_api_response_to_draft(response.data),
          content,
        ),
        content,
      },
    };
  } catch (error) {
    const message =
      error instanceof DraftDecryptionError
        ? error.message
        : get_active_translations().errors.failed_decrypt_draft;

    return { data: null, error: message };
  }
}
