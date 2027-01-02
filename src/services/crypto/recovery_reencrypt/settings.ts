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
import type {} from "../key_manager";
import type { Signature } from "@/services/api/signatures";
import type { Template } from "@/services/api/templates";
import type { BlockedSenderResponse } from "@/services/api/blocked_senders";
import type { AllowedSenderResponse } from "@/services/api/allowed_senders";

import { base64_to_array } from "../base64";
import { open_resealed_or_legacy } from "../reseal_mark";

import { re_encrypt_collection } from "./key_helpers";

import {
  block_sender,
  bulk_unblock_senders_by_tokens,
  generate_sender_token as generate_blocked_token,
  parse_block_mode,
} from "@/services/api/blocked_senders";
import {
  allow_sender,
  bulk_remove_allowed_senders_by_tokens,
  generate_sender_token as generate_allowed_token,
} from "@/services/api/allowed_senders";
import {
  delete_all_recent_recipients,
  list_recent_recipients,
  save_recent_recipients,
} from "@/services/api/recent_recipients";
import { api_client } from "@/services/api/client";
export async function re_encrypt_signatures(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const resp = await api_client.get<{ signatures: Signature[]; total: number }>(
    "/mail/v1/signatures",
  );

  if (resp.error || !resp.data) return false;

  return re_encrypt_collection(
    resp.data.signatures,
    [
      ["encrypted_name", "name_nonce"],
      ["encrypted_content", "content_nonce"],
    ],
    old_aes,
    new_aes,
    (sig, patch) => api_client.put(`/mail/v1/signatures/${sig.id}`, patch),
  );
}

export async function re_encrypt_templates(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const resp = await api_client.get<{ templates: Template[]; total: number }>(
    "/mail/v1/templates",
  );

  if (resp.error || !resp.data) return false;

  return re_encrypt_collection(
    resp.data.templates,
    [
      ["encrypted_name", "name_nonce"],
      ["encrypted_category", "category_nonce"],
      ["encrypted_content", "content_nonce"],
    ],
    old_aes,
    new_aes,
    (t, patch) => api_client.put(`/mail/v1/templates/${t.id}`, patch),
  );
}

const ALLOWED_SENDERS_PAGE_SIZE = 500;

interface SenderRow {
  sender_token: string;
  encrypted_sender_data: string;
  sender_data_nonce: string;
  is_domain: boolean;
}

interface SenderText {
  email: string;
  name?: string;
}

async function open_sender(
  row: SenderRow,
  key: CryptoKey,
): Promise<SenderText | null> {
  try {
    const plaintext = await open_resealed_or_legacy(
      key,
      base64_to_array(row.sender_data_nonce),
      base64_to_array(row.encrypted_sender_data),
    );
    const parsed = JSON.parse(new TextDecoder().decode(plaintext));

    return typeof parsed.email === "string" ? parsed : null;
  } catch {
    return null;
  }
}

async function move_sender_rows<Row extends SenderRow>(
  rows: Row[],
  old_aes: CryptoKey,
  new_aes: CryptoKey,
  token_of: (email: string, is_domain: boolean) => Promise<string>,
  save: (row: Row, text: SenderText) => Promise<{ error?: string }>,
  remove: (tokens: string[]) => Promise<{ error?: string }>,
): Promise<boolean> {
  const current = new Set<string>();
  const waiting: Array<{ row: Row; text: SenderText }> = [];
  const moved: string[] = [];
  let ok = true;

  for (const row of rows) {
    const text = await open_sender(row, old_aes);

    if (text) {
      waiting.push({ row, text });
    } else if (await open_sender(row, new_aes)) {
      current.add(row.sender_token);
    } else {
      ok = false;
    }
  }

  for (const { row, text } of waiting) {
    try {
      const token = await token_of(text.email, row.is_domain);

      if (!current.has(token)) {
        const saved = await save(row, text);

        if (saved.error) {
          ok = false;
          continue;
        }

        current.add(token);
      }

      if (!current.has(row.sender_token)) moved.push(row.sender_token);
    } catch {
      ok = false;
    }
  }

  if (moved.length === 0) return ok;

  const removed = await remove(moved).catch(() => null);

  return ok && !!removed && !removed.error;
}

export async function re_encrypt_blocked_senders(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const resp = await api_client.get<{
    blocked_senders: BlockedSenderResponse[];
    total: number;
  }>("/contacts/v1/blocked_senders");

  if (resp.error || !resp.data) return false;

  const is_blocked = (row: BlockedSenderResponse): boolean =>
    parse_block_mode(row) === "block";
  const rows = resp.data.blocked_senders;

  return move_sender_rows(
    [...rows.filter(is_blocked), ...rows.filter((row) => !is_blocked(row))],
    old_aes,
    new_aes,
    generate_blocked_token,
    (row, text) =>
      block_sender(text.email, text.name, parse_block_mode(row), row.is_domain),
    bulk_unblock_senders_by_tokens,
  );
}

export async function re_encrypt_allowed_senders(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
): Promise<boolean> {
  const allowed_senders: AllowedSenderResponse[] = [];

  for (let offset = 0; ; offset += ALLOWED_SENDERS_PAGE_SIZE) {
    const page = await api_client.get<{
      allowed_senders: AllowedSenderResponse[];
      total: number;
    }>(
      `/contacts/v1/allowed_senders?limit=${ALLOWED_SENDERS_PAGE_SIZE}&offset=${offset}`,
    );

    if (page.error || !page.data) return false;

    allowed_senders.push(...page.data.allowed_senders);

    if (page.data.allowed_senders.length < ALLOWED_SENDERS_PAGE_SIZE) break;
  }

  return move_sender_rows(
    allowed_senders,
    old_aes,
    new_aes,
    generate_allowed_token,
    (row, text) => allow_sender(text.email, text.name, row.is_domain),
    bulk_remove_allowed_senders_by_tokens,
  );
}

export async function re_encrypt_recent_recipients(
  old_aes: CryptoKey,
): Promise<boolean> {
  const resp = await list_recent_recipients();

  if (resp.error || !resp.data) return false;

  if (resp.data.items.length === 0) return true;

  const emails: string[] = [];

  let ok = true;

  for (const r of resp.data.items) {
    try {
      const ct = base64_to_array(r.encrypted_email);
      const iv = base64_to_array(r.email_nonce);
      const pt = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        old_aes,
        ct,
      );

      emails.push(new TextDecoder().decode(pt));
    } catch {
      ok = false;
      continue;
    }
  }

  if (emails.length === 0) return ok;

  await delete_all_recent_recipients().catch(() => {
    ok = false;
  });
  await save_recent_recipients(emails).catch(() => {
    ok = false;
  });

  return ok;
}
