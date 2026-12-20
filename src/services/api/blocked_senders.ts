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
import { BULK_REQUEST_LIMIT, send_in_chunks } from "./chunked_request";
import {
  array_to_base64,
  base64_to_array,
  normalize_email,
} from "./sender_utils";

import { user_facing_error } from "@/utils/user_facing_error";
import { get_active_translations } from "@/lib/i18n/translations";
import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import { get_vault_account_epoch } from "@/services/crypto/memory_key_store";
import {
  is_unblockable_target,
  normalize_block_target,
  sha256_hex,
  type BlockTarget,
} from "@/services/blocking/block_target";
import {
  get_storage_write_crypto_key,
  get_storage_write_hmac_key,
  sign_with_storage_lookup_keys,
  verify_with_storage_lookup_keys,
} from "@/services/crypto/storage_write_key";

export const BLOCKED_SENDERS_CHANGED_EVENT =
  "astermail:blocked-senders-changed";

function announce_blocked_senders_changed(): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent(BLOCKED_SENDERS_CHANGED_EVENT));
}

const BLOCKED_SENDERS_HMAC_INFO = "blocked-senders-hmac-v1";

async function get_hmac_key(): Promise<CryptoKey> {
  const hmac_key = await get_storage_write_hmac_key(BLOCKED_SENDERS_HMAC_INFO);

  if (!hmac_key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  return hmac_key;
}

async function get_blocked_senders_encryption_key(): Promise<CryptoKey> {
  const key = await get_storage_write_crypto_key();

  if (!key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  return key;
}

export type BlockMode = "block" | "spam";

export const DEFAULT_BLOCK_MODE: BlockMode = "block";

export function parse_block_mode(source: {
  mode?: unknown;
  action?: unknown;
}): BlockMode {
  if (source.mode === "block" || source.mode === "spam") return source.mode;

  return source.action === "delete" ? "block" : "spam";
}

export function block_mode_to_action(mode: BlockMode): "delete" | "spam" {
  return mode === "block" ? "delete" : "spam";
}

export function stricter_block_mode(modes: BlockMode[]): BlockMode | null {
  if (modes.length === 0) return null;

  return modes.includes("block") ? "block" : "spam";
}

function legacy_normalized(email: string, is_domain: boolean): string {
  return is_domain ? email.toLowerCase().trim() : normalize_email(email);
}

function canonical_normalized(email: string, is_domain: boolean): string {
  const target = normalize_block_target(
    is_domain && !email.trim().startsWith("@") ? `@${email.trim()}` : email,
  );

  if (target && target.is_domain === is_domain) return target.value;

  return legacy_normalized(email, is_domain);
}

function token_input_for(normalized: string, is_domain: boolean): Uint8Array {
  const prefix = is_domain ? "domain:" : "";

  return new TextEncoder().encode(prefix + normalized);
}

function sender_token_input(email: string, is_domain: boolean): Uint8Array {
  return token_input_for(canonical_normalized(email, is_domain), is_domain);
}

export async function generate_sender_token(
  email: string,
  is_domain: boolean = false,
): Promise<string> {
  const hmac_key = await get_hmac_key();
  const hash = await crypto.subtle.sign(
    "HMAC",
    hmac_key,
    sender_token_input(email, is_domain),
  );

  return array_to_base64(new Uint8Array(hash));
}

export async function generate_sender_lookup_tokens(
  email: string,
  is_domain: boolean = false,
): Promise<string[]> {
  const canonical = canonical_normalized(email, is_domain);
  const legacy = legacy_normalized(email, is_domain);
  const inputs = canonical === legacy ? [canonical] : [canonical, legacy];
  const signed = await Promise.all(
    inputs.map((normalized) =>
      sign_with_storage_lookup_keys(
        BLOCKED_SENDERS_HMAC_INFO,
        token_input_for(normalized, is_domain),
      ),
    ),
  );
  const tokens = Array.from(new Set(signed.flat()));

  if (tokens.length === 0) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  return tokens;
}

async function generate_integrity_hash(
  encrypted_data: string,
  nonce: string,
): Promise<string> {
  const hmac_key = await get_hmac_key();
  const encoder = new TextEncoder();
  const combined = `${encrypted_data}:${nonce}:blocked-senders-v1`;
  const data = encoder.encode(combined);
  const hash = await crypto.subtle.sign("HMAC", hmac_key, data);

  return array_to_base64(new Uint8Array(hash));
}

async function verify_integrity_hash(
  encrypted_data: string,
  nonce: string,
  hash: string,
): Promise<boolean> {
  const encoder = new TextEncoder();
  const combined = `${encrypted_data}:${nonce}:blocked-senders-v1`;
  const data = encoder.encode(combined);
  const expected_hash = base64_to_array(hash);

  return verify_with_storage_lookup_keys(
    BLOCKED_SENDERS_HMAC_INFO,
    expected_hash,
    data,
  );
}

export interface BlockedSenderData {
  email: string;
  name?: string;
  blocked_at: string;
  is_domain?: boolean;
}

export async function encrypt_block_data(data: BlockedSenderData): Promise<{
  encrypted_sender_data: string;
  sender_data_nonce: string;
  integrity_hash: string;
}> {
  const key = await get_blocked_senders_encryption_key();
  const encoder = new TextEncoder();
  const payload = {
    ...data,
    _encrypted_at: new Date().toISOString(),
  };
  const plaintext = encoder.encode(JSON.stringify(payload));
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    plaintext,
  );

  const encrypted_sender_data = array_to_base64(new Uint8Array(ciphertext));
  const sender_data_nonce = array_to_base64(nonce);
  const integrity_hash = await generate_integrity_hash(
    encrypted_sender_data,
    sender_data_nonce,
  );

  return { encrypted_sender_data, sender_data_nonce, integrity_hash };
}

export async function decrypt_block_data(
  encrypted_sender_data: string,
  sender_data_nonce: string,
  integrity_hash?: string,
): Promise<BlockedSenderData> {
  if (integrity_hash) {
    const is_valid = await verify_integrity_hash(
      encrypted_sender_data,
      sender_data_nonce,
      integrity_hash,
    );

    if (!is_valid) {
      throw new Error(get_active_translations().errors.data_integrity_failed);
    }
  }

  const key = await get_blocked_senders_encryption_key();
  const ciphertext = base64_to_array(encrypted_sender_data);
  const nonce = base64_to_array(sender_data_nonce);
  const decrypted = await decrypt_aes_gcm_with_fallback(key, ciphertext, nonce);
  const decoder = new TextDecoder();
  const parsed = JSON.parse(decoder.decode(decrypted));

  return {
    email: parsed.email,
    name: parsed.name,
    blocked_at: parsed.blocked_at,
    is_domain: parsed.is_domain ?? false,
  };
}

export interface BlockedSenderResponse {
  id: string;
  sender_token: string;
  encrypted_sender_data: string;
  sender_data_nonce: string;
  integrity_hash: string;
  is_domain: boolean;
  action: string;
  mode?: BlockMode;
  sender_hash?: string | null;
  created_at: string;
}

export interface DecryptedBlockedSender {
  id: string;
  sender_token: string;
  is_unreadable?: boolean;
  email: string;
  name?: string;
  blocked_at: string;
  is_domain: boolean;
  action: string;
  mode: BlockMode;
  created_at: string;
}

interface HealCandidate {
  sender_token: string;
  email: string;
  is_domain: boolean;
  sender_hash?: string | null;
}

function require_current_profile(epoch: number): void {
  if (epoch !== get_vault_account_epoch()) {
    throw new Error(
      get_active_translations().common.something_went_wrong_try_again,
    );
  }
}

const healed_tokens = new Set<string>();
let healed_epoch: number | undefined;

export function reset_blocked_sender_heal_state(): void {
  healed_tokens.clear();
}

export async function heal_blocked_senders(
  candidates: HealCandidate[],
): Promise<number> {
  const epoch = get_vault_account_epoch();

  if (epoch !== healed_epoch) {
    healed_tokens.clear();
    healed_epoch = epoch;
  }

  let patched = 0;

  for (const candidate of candidates) {
    if (epoch !== get_vault_account_epoch()) return 0;
    if (healed_tokens.has(candidate.sender_token)) continue;

    const target = normalize_block_target(candidate.email);

    if (!target) continue;

    const expected_hash = await sha256_hex(target.value);

    if (epoch !== get_vault_account_epoch()) return 0;
    if (
      candidate.sender_hash === expected_hash &&
      candidate.is_domain === target.is_domain
    ) {
      continue;
    }

    healed_tokens.add(candidate.sender_token);

    try {
      const response = await api_client.patch<BlockedSenderResponse>(
        "/contacts/v1/blocked_senders",
        {
          sender_token: candidate.sender_token,
          sender_hash: expected_hash,
          is_domain: target.is_domain,
        },
      );

      if (!response.error) patched += 1;
    } catch {
      continue;
    }
  }

  return epoch === get_vault_account_epoch() ? patched : 0;
}

export async function list_blocked_senders(): Promise<
  ApiResponse<DecryptedBlockedSender[]>
> {
  const epoch = get_vault_account_epoch();

  try {
    const response = await api_client.get<{
      blocked_senders: BlockedSenderResponse[];
      total: number;
    }>("/contacts/v1/blocked_senders");

    require_current_profile(epoch);
    if (response.error) {
      return { error: response.error };
    }

    if (!response.data) {
      return { data: [] };
    }

    const wire_items = response.data.blocked_senders;
    const results = await Promise.allSettled(
      wire_items.map(async (item) => {
        const data = await decrypt_block_data(
          item.encrypted_sender_data,
          item.sender_data_nonce,
          item.integrity_hash,
        );

        return {
          id: item.id,
          sender_token: item.sender_token,
          email: data.email,
          name: data.name,
          blocked_at: data.blocked_at,
          is_domain: item.is_domain,
          action: item.action,
          mode: parse_block_mode(item),
          created_at: item.created_at,
        };
      }),
    );

    require_current_profile(epoch);
    const decrypted: DecryptedBlockedSender[] = [];

    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        decrypted.push(result.value);

        return;
      }

      const item = wire_items[index];

      if (!item) return;

      decrypted.push({
        id: item.id,
        sender_token: item.sender_token,
        is_unreadable: true,
        email: "",
        blocked_at: item.created_at,
        is_domain: item.is_domain,
        action: item.action,
        mode: parse_block_mode(item),
        created_at: item.created_at,
      });
    });

    const hash_by_token = new Map(
      wire_items.map((item) => [item.sender_token, item.sender_hash]),
    );

    void heal_blocked_senders(
      decrypted
        .filter((entry) => !entry.is_unreadable && entry.email)
        .map((entry) => ({
          sender_token: entry.sender_token,
          email: entry.email,
          is_domain: entry.is_domain,
          sender_hash: hash_by_token.get(entry.sender_token),
        })),
    ).catch(() => undefined);

    return { data: decrypted };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

function resolve_block_target(
  email: string,
  is_domain: boolean,
): BlockTarget | null {
  const trimmed = email.trim();
  const input = is_domain && !trimmed.startsWith("@") ? `@${trimmed}` : trimmed;
  const target = normalize_block_target(input);

  if (!target || target.is_domain !== is_domain) return null;

  return target;
}

export async function block_sender(
  email: string,
  name?: string,
  mode?: BlockMode,
  is_domain: boolean = false,
): Promise<ApiResponse<DecryptedBlockedSender>> {
  const epoch = get_vault_account_epoch();
  const translations = get_active_translations();

  try {
    const target = resolve_block_target(email, is_domain);

    if (!target) {
      return {
        error: is_domain
          ? translations.common.please_enter_valid_domain
          : translations.common.please_enter_valid_email,
      };
    }

    if (is_unblockable_target(target)) {
      return { error: translations.settings.block_system_sender_refused };
    }

    const sender_token = await generate_sender_token(
      target.value,
      target.is_domain,
    );
    const sender_hash = await sha256_hex(target.value);

    require_current_profile(epoch);
    const resolved_mode = mode ?? (await get_default_block_mode());

    require_current_profile(epoch);
    const block_data: BlockedSenderData = {
      email: target.value,
      name,
      blocked_at: new Date().toISOString(),
      is_domain: target.is_domain,
    };
    const { encrypted_sender_data, sender_data_nonce, integrity_hash } =
      await encrypt_block_data(block_data);

    require_current_profile(epoch);
    const response = await api_client.post<BlockedSenderResponse>(
      "/contacts/v1/blocked_senders",
      {
        sender_token,
        sender_hash,
        encrypted_sender_data,
        sender_data_nonce,
        integrity_hash,
        is_domain: target.is_domain,
        action: block_mode_to_action(resolved_mode),
        mode: resolved_mode,
      },
    );

    require_current_profile(epoch);
    if (response.error || !response.data) {
      return {
        error: response.error || translations.common.failed_to_block_sender,
      };
    }

    announce_blocked_senders_changed();

    return {
      data: {
        id: response.data.id,
        sender_token: response.data.sender_token,
        email: block_data.email,
        name: block_data.name,
        blocked_at: block_data.blocked_at,
        is_domain: response.data.is_domain,
        action: response.data.action,
        mode: parse_block_mode(response.data),
        created_at: response.data.created_at,
      },
    };
  } catch (err) {
    return {
      error: user_facing_error(err, translations.common.failed_to_block_sender),
    };
  }
}

export async function set_blocked_sender_mode(
  sender_token: string,
  mode: BlockMode,
): Promise<ApiResponse<BlockMode>> {
  const epoch = get_vault_account_epoch();

  try {
    const response = await api_client.patch<BlockedSenderResponse>(
      "/contacts/v1/blocked_senders",
      { sender_token, mode },
    );

    require_current_profile(epoch);
    if (response.error || !response.data) {
      return {
        error:
          response.error ||
          get_active_translations().common.something_went_wrong_try_again,
      };
    }

    announce_blocked_senders_changed();

    return { data: parse_block_mode(response.data) };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

let cached_default_mode: { epoch: number; mode: BlockMode } | null = null;

export function reset_default_block_mode_cache(): void {
  cached_default_mode = null;
}

export async function get_default_block_mode(): Promise<BlockMode> {
  const epoch = get_vault_account_epoch();

  if (cached_default_mode?.epoch === epoch) return cached_default_mode.mode;

  try {
    const response = await api_client.get<{ default_mode?: unknown }>(
      "/contacts/v1/blocked_senders/preferences",
    );

    if (epoch !== get_vault_account_epoch()) return DEFAULT_BLOCK_MODE;
    const value = response.data?.default_mode;

    if (value === "block" || value === "spam") {
      cached_default_mode = { epoch, mode: value };

      return value;
    }
  } catch {
    return DEFAULT_BLOCK_MODE;
  }

  return DEFAULT_BLOCK_MODE;
}

export async function set_default_block_mode(
  mode: BlockMode,
): Promise<ApiResponse<BlockMode>> {
  const epoch = get_vault_account_epoch();

  try {
    const response = await api_client.put<{ default_mode?: unknown }>(
      "/contacts/v1/blocked_senders/preferences",
      { default_mode: mode },
    );

    require_current_profile(epoch);
    if (response.error) return { error: response.error };

    cached_default_mode = { epoch, mode };

    return { data: mode };
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

export async function unblock_sender(
  email: string,
): Promise<ApiResponse<{ success: boolean }>> {
  const epoch = get_vault_account_epoch();

  try {
    const sender_tokens = await generate_sender_lookup_tokens(email);
    let response: ApiResponse<{ success: boolean }> | null = null;

    for (const sender_token of sender_tokens) {
      require_current_profile(epoch);
      const attempt = await api_client.delete<{ success: boolean }>(
        `/contacts/v1/blocked_senders?sender_token=${encodeURIComponent(sender_token)}`,
      );

      require_current_profile(epoch);
      if (!response || (response.error && !attempt.error)) {
        response = attempt;
      }
    }

    if (!response) {
      throw new Error(
        get_active_translations().errors.encryption_keys_unavailable,
      );
    }

    if (!response.error) announce_blocked_senders_changed();

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

export async function unblock_sender_by_token(
  sender_token: string,
): Promise<ApiResponse<{ success: boolean }>> {
  const epoch = get_vault_account_epoch();

  try {
    const response = await api_client.delete<{ success: boolean }>(
      `/contacts/v1/blocked_senders?sender_token=${encodeURIComponent(sender_token)}`,
    );

    require_current_profile(epoch);
    if (!response.error) announce_blocked_senders_changed();

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

export async function bulk_unblock_senders(
  emails: string[],
): Promise<ApiResponse<{ success: boolean; unblocked_count: number }>> {
  const epoch = get_vault_account_epoch();

  try {
    const sender_tokens = (
      await Promise.all(
        emails.map((email) => generate_sender_lookup_tokens(email)),
      )
    ).flat();

    require_current_profile(epoch);

    return bulk_unblock_senders_by_tokens(sender_tokens);
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

export async function bulk_unblock_senders_by_tokens(
  sender_tokens: string[],
): Promise<ApiResponse<{ success: boolean; unblocked_count: number }>> {
  const epoch = get_vault_account_epoch();

  try {
    const response = await send_in_chunks(
      sender_tokens,
      BULK_REQUEST_LIMIT,
      (chunk) => {
        require_current_profile(epoch);

        return api_client.delete<{
          success: boolean;
          unblocked_count: number;
        }>("/contacts/v1/blocked_senders/bulk", {
          body: JSON.stringify({ sender_tokens: chunk }),
        });
      },
      (total, next) => ({
        success: total.success && next.success,
        unblocked_count: total.unblocked_count + next.unblocked_count,
      }),
    );

    require_current_profile(epoch);
    announce_blocked_senders_changed();

    return response;
  } catch (err) {
    return {
      error: user_facing_error(
        err,
        get_active_translations().common.something_went_wrong_try_again,
      ),
    };
  }
}

const SENDER_CHECK_TOKEN_LIMIT = 100;

export async function check_blocked_senders(
  emails: string[],
): Promise<Set<string>> {
  if (emails.length === 0) {
    return new Set();
  }

  const epoch = get_vault_account_epoch();

  try {
    const token_to_email = new Map<string, string>();

    await Promise.all(
      emails.map(async (email) => {
        const lookup_tokens = await generate_sender_lookup_tokens(email);

        for (const token of lookup_tokens) {
          token_to_email.set(token, normalize_email(email));
        }
      }),
    );

    const tokens = Array.from(token_to_email.keys());
    const matched_tokens: string[] = [];

    for (let i = 0; i < tokens.length; i += SENDER_CHECK_TOKEN_LIMIT) {
      if (epoch !== get_vault_account_epoch()) return new Set();
      const chunk = tokens.slice(i, i + SENDER_CHECK_TOKEN_LIMIT);
      const response = await api_client.get<{ blocked_tokens: string[] }>(
        `/contacts/v1/blocked_senders/check?tokens=${encodeURIComponent(chunk.join(","))}`,
      );

      if (
        epoch !== get_vault_account_epoch() ||
        response.error ||
        !response.data
      ) {
        return new Set();
      }

      matched_tokens.push(...response.data.blocked_tokens);
    }

    const blocked_emails = new Set<string>();

    for (const token of matched_tokens) {
      const email = token_to_email.get(token);

      if (email) {
        blocked_emails.add(email);
      }
    }

    return blocked_emails;
  } catch {
    return new Set();
  }
}

export async function is_sender_blocked(email: string): Promise<boolean> {
  const blocked = await check_blocked_senders([email]);

  return blocked.has(normalize_email(email));
}
