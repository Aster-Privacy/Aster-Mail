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
import { create_request_to_wire, type CreateRuleRequest } from "./mail_rules";

import { get_active_translations } from "@/lib/i18n/translations";
import { SIEVE_LIMITS, utf8_length } from "@/lib/sieve/types";
import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import { get_storage_write_crypto_key } from "@/services/crypto/storage_write_key";

const SCRIPT_ENDPOINT = "/mail/v1/mail-rules/script";
const SCRIPT_FORMAT = "aster.sieve";
const SCRIPT_FORMAT_VERSION = 1;
const NONCE_BYTES = 12;
const MAX_ENCRYPTED_BYTES = 131072;

export interface RuleScriptText {
  source: string;
  folders: Record<string, string>;
}

export interface SealedRuleScript {
  encrypted_source: string;
  source_nonce: string;
}

export interface StoredRuleScript extends SealedRuleScript {
  revision: string;
  enabled: boolean;
  updated_at: string;
}

export interface SaveRuleScriptRequest extends SealedRuleScript {
  base_revision: string | null;
  enabled: boolean;
  rules: CreateRuleRequest[];
}

export class RuleScriptTooLarge extends Error {}

export async function seal_rule_script(
  text: RuleScriptText,
): Promise<SealedRuleScript> {
  const key = await get_storage_write_crypto_key();

  if (!key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_BYTES));
  const encrypted = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      key,
      new TextEncoder().encode(
        JSON.stringify({
          format: SCRIPT_FORMAT,
          version: SCRIPT_FORMAT_VERSION,
          source: text.source,
          folders: Object.entries(text.folders),
        }),
      ),
    ),
  );

  if (encrypted.length > MAX_ENCRYPTED_BYTES) throw new RuleScriptTooLarge();

  return {
    encrypted_source: array_to_base64(encrypted),
    source_nonce: array_to_base64(nonce),
  };
}

function read_script_text(raw: string): RuleScriptText | null {
  const parsed = JSON.parse(raw) as {
    format?: unknown;
    version?: unknown;
    source?: unknown;
    folders?: unknown;
  } | null;

  if (
    parsed?.format !== SCRIPT_FORMAT ||
    parsed.version !== SCRIPT_FORMAT_VERSION ||
    typeof parsed.source !== "string" ||
    !Array.isArray(parsed.folders)
  ) {
    return null;
  }
  const folders: Record<string, string> = Object.create(null);

  for (const entry of parsed.folders) {
    if (
      Array.isArray(entry) &&
      typeof entry[0] === "string" &&
      typeof entry[1] === "string"
    ) {
      folders[entry[0]] = entry[1];
    }
  }

  return { source: parsed.source, folders };
}

export async function open_rule_script(
  sealed: SealedRuleScript,
): Promise<RuleScriptText | null> {
  try {
    const key = await get_storage_write_crypto_key();

    if (!key) return null;
    const opened = await decrypt_aes_gcm_with_fallback(
      key,
      base64_to_array(sealed.encrypted_source),
      base64_to_array(sealed.source_nonce),
    );

    return read_script_text(new TextDecoder().decode(opened));
  } catch {
    return null;
  }
}

export async function get_rule_script(): Promise<
  ApiResponse<{ script: StoredRuleScript | null }>
> {
  return api_client.get<{ script: StoredRuleScript | null }>(SCRIPT_ENDPOINT, {
    cache_ttl: 0,
  });
}

export async function save_rule_script(
  request: SaveRuleScriptRequest,
): Promise<ApiResponse<{ revision?: string }>> {
  const body = {
    ...request,
    rules: request.rules.map(create_request_to_wire),
  };

  if (utf8_length(JSON.stringify(body)) > SIEVE_LIMITS.body_bytes) {
    throw new RuleScriptTooLarge();
  }

  return api_client.put<{ revision?: string }>(SCRIPT_ENDPOINT, body);
}

export async function delete_rule_script(
  base_revision: string,
): Promise<ApiResponse<{ status?: string }>> {
  return api_client.delete<{ status?: string }>(
    `${SCRIPT_ENDPOINT}?base_revision=${encodeURIComponent(base_revision)}`,
  );
}
