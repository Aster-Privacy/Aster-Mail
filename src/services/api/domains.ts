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
import type { TranslationKey } from "@/lib/i18n/types";

import { api_client, type ApiResponse } from "./client";

import { HASH_ALG } from "@/services/crypto/constants";
import { get_active_translations } from "@/lib/i18n/translations";
import { domain_copy_key } from "@/lib/domain_copy";
import { is_new_domain_live } from "@/lib/mail_domains";
import { decrypt_aes_gcm_with_fallback } from "@/services/crypto/legacy_keks";
import {
  get_storage_write_crypto_key,
  load_storage_write_key_bytes,
} from "@/services/crypto/storage_write_key";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import { app_locale } from "@/utils/date_format";
import {
  MAX_ALIAS_WEBSITES,
  normalize_website_url,
  parse_websites_payload,
} from "@/services/api/aliases/website";

export interface DnsRecord {
  record_type: string;
  host: string;
  zone?: string;
  zone_host?: string;
  fqdn?: string;
  value: string;
  purpose: string;
  is_verified: boolean;
  priority?: number;
  required?: boolean;
  caveat_key?: string;
}

export interface RecordStatus {
  verified: boolean;
  verified_at?: string;
  last_check?: string;
}

export interface VerificationStatus {
  txt: RecordStatus;
  mx: RecordStatus;
  spf: RecordStatus;
  dkim: RecordStatus;
  dmarc: RecordStatus;
}

export interface CustomDomain {
  id: string;
  domain_name: string;
  status: string;
  txt_verified: boolean;
  mx_verified: boolean;
  spf_verified: boolean;
  dkim_verified: boolean;
  dmarc_configured: boolean;
  catch_all_enabled: boolean;
  is_primary: boolean;
  purchased?: boolean;
  is_purchased?: boolean;
  health_status: string;
  verification_token: string;
  created_at: string;
  verified_at?: string;
  last_verification_at?: string;
  downgrade_grace_expires_at?: string;
  is_shared?: boolean;
  shared_from?: string | null;
  can_create_aliases?: boolean;
  bimi_available?: boolean;
  bimi_state?: string | null;
  mta_sts_available?: boolean;
  mta_sts_state?: string | null;
}

export interface DomainListResponse {
  domains: CustomDomain[];
  total: number;
  max_domains: number;
}

export interface AddDomainResponse {
  id: string;
  domain_name: string;
  verification_token: string;
  dns_records: DnsRecord[];
  status: string;
  created_at: string;
}

export interface DnsRecordsResponse {
  records: DnsRecord[];
  verification_status: VerificationStatus;
}

export interface VerificationResult {
  success: boolean;
  txt_verified: boolean;
  mx_verified: boolean;
  spf_verified: boolean;
  dkim_verified: boolean;
  dmarc_configured: boolean;
  status: string;
  message: string;
}

export type DomainCheckKey = "mx" | "spf" | "dkim" | "dmarc";
export type DomainCheckOutcome = "pass" | "fail" | "unknown";
export type DomainHealthSeverity = "ok" | "warning" | "critical";

export interface DomainCheck {
  key: DomainCheckKey;
  outcome: DomainCheckOutcome;
  reason?: string;
  detail?: string;
  hint?: string;
}

export interface DomainHealth {
  domain_id: string;
  domain_name: string;
  status: string;
  health_status: string;
  severity: DomainHealthSeverity;
  receiving_mail: boolean;
  sending_trusted: boolean;
  checks: DomainCheck[];
  reasons: string[];
  dmarc_policy?: string;
  dkim_can_shorten?: boolean;
  checked_at: string;
  cached: boolean;
}

export interface DomainLimitResponse {
  current_count: number;
  max_domains: number;
  can_add: boolean;
}

export interface DomainSearchResult {
  domain: string;
  available: boolean;
  price_cents: number | null;
  renewal_price_cents: number | null;
  currency: string;
  availability_unknown?: boolean;
  whois_privacy?: boolean;
}

export interface DomainSearchResponse {
  results: DomainSearchResult[];
  suggestions?: DomainSearchResult[];
  has_more_suggestions?: boolean;
  next_suggest_page?: number;
}

export interface DomainCheckoutResponse {
  order_id: string;
  checkout_url: string;
}

export interface DomainOrder {
  id: string;
  domain: string;
  status: string;
  order_type: string;
  fulfillment_step: string | null;
  years: number;
  price_cents: number;
  currency: string;
  custom_domain_id: string | null;
  expires_at: string | null;
  last_error: string | null;
  created_at: string;
  payment_provider: string;
  auto_renew: boolean;
  auto_renew_available: boolean;
}

export interface DomainOrderListResponse {
  orders: DomainOrder[];
}

export interface DkimRotationResponse {
  success: boolean;
  new_selector: string;
  public_key: string;
  dns_record: DnsRecord;
  dns_auto_published?: boolean;
  key_bits?: number;
}

export type DkimKeySize = "standard" | "compact";

export interface DomainAddress {
  id: string;
  domain_id: string;
  encrypted_local_part: string;
  local_part_nonce: string;
  local_part_hash?: string;
  encrypted_display_name?: string;
  display_name_nonce?: string;
  profile_picture?: string;
  encrypted_note?: string | null;
  note_nonce?: string | null;
  encrypted_websites?: string | null;
  websites_nonce?: string | null;
  is_enabled: boolean;
  is_primary: boolean;
  sidebar_order?: number | null;
  sidebar_hidden?: boolean;
  created_at: string;
}

export interface DecryptedDomainAddress {
  id: string;
  domain_id: string;
  local_part: string;
  local_part_hash?: string;
  display_name?: string;
  profile_picture?: string;
  note?: string;
  websites?: string[];
  websites_unreadable?: boolean;
  is_enabled: boolean;
  is_primary: boolean;
  sidebar_order?: number | null;
  sidebar_hidden?: boolean;
  created_at: string;
}

export interface AddressListResponse {
  addresses: DomainAddress[];
  total: number;
}

function array_to_base64(array: Uint8Array): string {
  let binary = "";

  for (let i = 0; i < array.length; i++) {
    binary += String.fromCharCode(array[i]);
  }

  return btoa(binary);
}

function base64_to_array(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

async function get_domain_hmac_key(): Promise<CryptoKey> {
  const raw_key = await load_storage_write_key_bytes();

  if (!raw_key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  const encoder = new TextEncoder();
  const info = encoder.encode("astermail-domain-address-hmac-v1");
  const combined = new Uint8Array(raw_key.byteLength + info.length);

  combined.set(raw_key, 0);
  combined.set(info, raw_key.byteLength);

  const hash = await crypto.subtle.digest(HASH_ALG, combined);

  zero_uint8_array(raw_key);
  zero_uint8_array(combined);

  return crypto.subtle.importKey(
    "raw",
    hash,
    { name: "HMAC", hash: HASH_ALG },
    false,
    ["sign"],
  );
}

async function get_domain_encryption_key(): Promise<CryptoKey> {
  const key = await get_storage_write_crypto_key();

  if (!key) {
    throw new Error(
      get_active_translations().errors.encryption_keys_unavailable,
    );
  }

  return key;
}

export async function compute_address_hash(
  local_part: string,
  domain: string,
): Promise<string> {
  const hmac_key = await get_domain_hmac_key();
  const full_address = `${local_part.toLowerCase().replace(/\./g, "")}@${domain.toLowerCase()}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(full_address);
  const signature = await crypto.subtle.sign("HMAC", hmac_key, data);

  return array_to_base64(new Uint8Array(signature));
}

export async function compute_address_routing_hash(
  local_part: string,
  domain: string,
): Promise<string> {
  const full_address = `${local_part.toLowerCase().replace(/\./g, "")}@${domain.toLowerCase()}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(full_address);
  const hash = await crypto.subtle.digest(HASH_ALG, data);

  return array_to_base64(new Uint8Array(hash));
}

export async function encrypt_address_field(value: string): Promise<{
  encrypted: string;
  nonce: string;
}> {
  const key = await get_domain_encryption_key();
  const encoder = new TextEncoder();
  const plaintext = encoder.encode(value);
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    plaintext,
  );

  return {
    encrypted: array_to_base64(new Uint8Array(ciphertext)),
    nonce: array_to_base64(nonce),
  };
}

export async function decrypt_address_field(
  encrypted: string,
  nonce: string,
): Promise<string> {
  const key = await get_domain_encryption_key();
  const ciphertext = base64_to_array(encrypted);
  const iv = base64_to_array(nonce);
  const decrypted = await decrypt_aes_gcm_with_fallback(key, ciphertext, iv);
  const decoder = new TextDecoder();

  return decoder.decode(decrypted);
}

const MAX_DIRECTORY_LOCAL_PART_LENGTH = 64;
const MAX_DIRECTORY_LOCAL_PART_BASE64_LENGTH = 88;
const DIRECTORY_LOCAL_PART_PATTERN = /^[a-z0-9._+/#-]+$/;
const DIRECTORY_SEPARATORS = new Set([".", "+", "/", "#"]);

export function is_valid_directory_local_part(local_part: string): boolean {
  if (
    local_part.length === 0 ||
    local_part.length > MAX_DIRECTORY_LOCAL_PART_LENGTH
  ) {
    return false;
  }
  if (!DIRECTORY_LOCAL_PART_PATTERN.test(local_part)) return false;

  const first = local_part[0];
  const last = local_part[local_part.length - 1];

  if (DIRECTORY_SEPARATORS.has(first) || DIRECTORY_SEPARATORS.has(last)) {
    return false;
  }
  if (first === "-" || last === "-") return false;

  for (let i = 1; i < local_part.length; i++) {
    if (
      DIRECTORY_SEPARATORS.has(local_part[i - 1]) &&
      DIRECTORY_SEPARATORS.has(local_part[i])
    ) {
      return false;
    }
  }

  return true;
}

function bytes_equal(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;

  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }

  return diff === 0;
}

export async function decode_directory_local_part(
  encrypted_local_part: string,
  local_part_hash: string | undefined,
): Promise<string> {
  if (
    !local_part_hash ||
    encrypted_local_part.length > MAX_DIRECTORY_LOCAL_PART_BASE64_LENGTH
  ) {
    throw new Error("Invalid directory address");
  }

  const local_part_bytes = base64_to_array(encrypted_local_part);
  const local_part = new TextDecoder("utf-8", { fatal: true }).decode(
    local_part_bytes,
  );

  if (!is_valid_directory_local_part(local_part)) {
    throw new Error("Invalid directory address");
  }

  const expected_hash = base64_to_array(local_part_hash);
  const actual_hash = new Uint8Array(
    await crypto.subtle.digest(HASH_ALG, local_part_bytes),
  );

  if (!bytes_equal(expected_hash, actual_hash)) {
    throw new Error("Directory address hash mismatch");
  }

  return local_part;
}

export async function decrypt_domain_address(
  address: DomainAddress,
): Promise<DecryptedDomainAddress> {
  const local_part = address.local_part_nonce
    ? await decrypt_address_field(
        address.encrypted_local_part,
        address.local_part_nonce,
      )
    : await decode_directory_local_part(
        address.encrypted_local_part,
        address.local_part_hash,
      );

  let display_name: string | undefined;

  if (address.encrypted_display_name && address.display_name_nonce) {
    display_name = await decrypt_address_field(
      address.encrypted_display_name,
      address.display_name_nonce,
    );
  }

  let note: string | undefined;

  if (address.encrypted_note && address.note_nonce) {
    try {
      note = await decrypt_address_field(
        address.encrypted_note,
        address.note_nonce,
      );
    } catch {
      note = undefined;
    }
  }

  let websites: string[] | undefined;
  let websites_unreadable: true | undefined;

  if (address.encrypted_websites && address.websites_nonce) {
    try {
      const parsed = parse_websites_payload(
        await decrypt_address_field(
          address.encrypted_websites,
          address.websites_nonce,
        ),
      );

      if (parsed.length > 0) websites = parsed;
    } catch {
      websites_unreadable = true;
    }
  }

  return {
    id: address.id,
    domain_id: address.domain_id,
    local_part,
    local_part_hash: address.local_part_hash,
    display_name,
    profile_picture: address.profile_picture,
    note: note || undefined,
    websites,
    websites_unreadable,
    is_enabled: address.is_enabled,
    is_primary: address.is_primary,
    sidebar_order: address.sidebar_order ?? null,
    sidebar_hidden: address.sidebar_hidden ?? false,
    created_at: address.created_at,
  };
}

const DOMAIN_ADDRESS_DECRYPT_BATCH_SIZE = 25;

export async function decrypt_domain_addresses(
  addresses: DomainAddress[],
): Promise<DecryptedDomainAddress[]> {
  const decrypted: DecryptedDomainAddress[] = [];

  for (
    let i = 0;
    i < addresses.length;
    i += DOMAIN_ADDRESS_DECRYPT_BATCH_SIZE
  ) {
    const batch = addresses.slice(i, i + DOMAIN_ADDRESS_DECRYPT_BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map((address) => decrypt_domain_address(address)),
    );

    for (const result of results) {
      if (result.status === "fulfilled") decrypted.push(result.value);
    }

    if (i + DOMAIN_ADDRESS_DECRYPT_BATCH_SIZE < addresses.length) {
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
  }

  return decrypted;
}

export async function list_domains(): Promise<ApiResponse<DomainListResponse>> {
  return api_client.get<DomainListResponse>("/addresses/v1/domains");
}

export async function get_domain(
  domain_id: string,
): Promise<ApiResponse<CustomDomain>> {
  return api_client.get<CustomDomain>(`/addresses/v1/domains/${domain_id}`);
}

export async function add_domain(
  domain_name: string,
  captcha_token?: string,
): Promise<ApiResponse<AddDomainResponse>> {
  return api_client.post<AddDomainResponse>("/addresses/v1/domains", {
    domain_name,
    captcha_token,
  });
}

export async function update_domain(
  domain_id: string,
  updates: {
    catch_all_enabled?: boolean;
    is_primary?: boolean;
  },
): Promise<ApiResponse<CustomDomain>> {
  return api_client.patch<CustomDomain>(
    `/addresses/v1/domains/${domain_id}`,
    updates,
  );
}

export async function delete_domain(
  domain_id: string,
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.delete<{ success: boolean }>(
    `/addresses/v1/domains/${domain_id}`,
  );
}

export async function trigger_verification(
  domain_id: string,
): Promise<ApiResponse<VerificationResult>> {
  return api_client.post<VerificationResult>(
    `/addresses/v1/domains/${domain_id}/verify`,
    {},
    { timeout: 45000 },
  );
}

export async function get_dns_records(
  domain_id: string,
): Promise<ApiResponse<DnsRecordsResponse>> {
  return api_client.get<DnsRecordsResponse>(
    `/addresses/v1/domains/${domain_id}/dns-records`,
  );
}

export async function get_domain_nameservers(
  domain_id: string,
): Promise<ApiResponse<{ nameservers: string[] }>> {
  return api_client.get<{ nameservers: string[] }>(
    `/addresses/v1/domains/${domain_id}/nameservers`,
  );
}

export async function get_domain_health(
  domain_id: string,
): Promise<ApiResponse<DomainHealth>> {
  return api_client.get<DomainHealth>(
    `/addresses/v1/domains/${domain_id}/health`,
    { timeout: 45000 },
  );
}

export async function rotate_dkim(
  domain_id: string,
  key_size?: DkimKeySize,
): Promise<ApiResponse<DkimRotationResponse>> {
  return api_client.post<DkimRotationResponse>(
    `/addresses/v1/domains/${domain_id}/dkim/rotate`,
    key_size ? { key_size } : {},
  );
}

export async function get_domain_limit(): Promise<
  ApiResponse<DomainLimitResponse>
> {
  return api_client.get<DomainLimitResponse>("/addresses/v1/domains/limit");
}

export async function list_domain_addresses(
  domain_id: string,
): Promise<ApiResponse<AddressListResponse>> {
  return api_client.get<AddressListResponse>(
    `/addresses/v1/domains/${domain_id}/addresses`,
  );
}

export async function bulk_add_domain_addresses(
  domain_id: string,
  domain_name: string,
  items: Array<{
    local_part: string;
    display_name?: string;
    note?: string;
    is_enabled?: boolean;
  }>,
  captcha_token?: string,
): Promise<ApiResponse<{ created: number; failed: number }>> {
  const addresses = await Promise.all(
    items.map(async (item) => {
      const normalized = item.local_part.toLowerCase().trim();
      const [local_part_hash, address_routing_hash, enc] = await Promise.all([
        compute_address_hash(normalized, domain_name),
        compute_address_routing_hash(normalized, domain_name),
        encrypt_address_field(normalized),
      ]);
      const entry: {
        encrypted_local_part: string;
        local_part_nonce: string;
        local_part_hash: string;
        address_routing_hash: string;
        encrypted_display_name?: string;
        display_name_nonce?: string;
        encrypted_note?: string;
        note_nonce?: string;
        is_enabled?: boolean;
      } = {
        encrypted_local_part: enc.encrypted,
        local_part_nonce: enc.nonce,
        local_part_hash,
        address_routing_hash,
      };

      if (item.is_enabled !== undefined) entry.is_enabled = item.is_enabled;
      if (item.display_name) {
        const enc_dn = await encrypt_address_field(item.display_name);

        entry.encrypted_display_name = enc_dn.encrypted;
        entry.display_name_nonce = enc_dn.nonce;
      }
      if (item.note) {
        const enc_note = await encrypt_address_field(item.note);

        entry.encrypted_note = enc_note.encrypted;
        entry.note_nonce = enc_note.nonce;
      }

      return entry;
    }),
  );

  const created = await api_client.post<{ created: number; failed: number }>(
    `/addresses/v1/domains/${domain_id}/bulk-addresses`,
    { addresses, captcha_token },
  );

  if (
    created.data &&
    !created.error &&
    created.data.failed === 0 &&
    created.data.created === items.length
  ) {
    const { remember_created_own_address } =
      await import("@/services/crypto/own_address_memory");

    for (const item of items) {
      await remember_created_own_address(
        `${item.local_part.toLowerCase().trim()}@${domain_name}`,
      ).catch(() => undefined);
    }
  }

  return created;
}

export async function add_domain_address(
  domain_id: string,
  local_part: string,
  domain_name: string,
  captcha_token?: string,
  display_name?: string,
  profile_picture?: string,
): Promise<ApiResponse<DomainAddress>> {
  const normalized_local_part = local_part.toLowerCase().trim();
  const address_hash = await compute_address_hash(
    normalized_local_part,
    domain_name,
  );
  const address_routing_hash = await compute_address_routing_hash(
    normalized_local_part,
    domain_name,
  );
  const { encrypted: encrypted_local_part, nonce: local_part_nonce } =
    await encrypt_address_field(normalized_local_part);

  const request: {
    encrypted_local_part: string;
    local_part_nonce: string;
    local_part_hash: string;
    address_routing_hash: string;
    encrypted_display_name?: string;
    display_name_nonce?: string;
    profile_picture?: string;
    captcha_token?: string;
  } = {
    encrypted_local_part,
    local_part_nonce,
    local_part_hash: address_hash,
    address_routing_hash,
    captcha_token,
  };

  if (display_name) {
    const { encrypted: encrypted_display_name, nonce: display_name_nonce } =
      await encrypt_address_field(display_name);

    request.encrypted_display_name = encrypted_display_name;
    request.display_name_nonce = display_name_nonce;
  }

  if (profile_picture) {
    request.profile_picture = profile_picture;
  }

  const created = await api_client.post<DomainAddress>(
    `/addresses/v1/domains/${domain_id}/addresses`,
    request,
  );

  if (created.data) {
    const { remember_created_own_address } =
      await import("@/services/crypto/own_address_memory");

    await remember_created_own_address(
      `${normalized_local_part}@${domain_name}`,
    ).catch(() => undefined);
  }

  return created;
}

export async function update_domain_address(
  domain_id: string,
  address_id: string,
  updates: {
    profile_picture?: string | null;
    display_name?: string;
    note?: string;
    websites?: string[] | null;
    is_enabled?: boolean;
  },
): Promise<ApiResponse<{ success: boolean }>> {
  const body: {
    profile_picture?: string | null;
    encrypted_display_name?: string;
    display_name_nonce?: string;
    encrypted_note?: string | null;
    note_nonce?: string | null;
    encrypted_websites?: string | null;
    websites_nonce?: string | null;
    is_enabled?: boolean;
  } = {};

  if (updates.is_enabled !== undefined) {
    body.is_enabled = updates.is_enabled;
  }

  if (updates.profile_picture !== undefined) {
    body.profile_picture = updates.profile_picture;
  }

  if (updates.display_name !== undefined) {
    const { encrypted, nonce } = await encrypt_address_field(
      updates.display_name,
    );

    body.encrypted_display_name = encrypted;
    body.display_name_nonce = nonce;
  }

  if (updates.note !== undefined) {
    if (updates.note) {
      const { encrypted, nonce } = await encrypt_address_field(updates.note);

      body.encrypted_note = encrypted;
      body.note_nonce = nonce;
    } else {
      body.encrypted_note = null;
      body.note_nonce = null;
    }
  }

  if (updates.websites !== undefined) {
    const normalized = (updates.websites ?? [])
      .map((url) => normalize_website_url(url))
      .filter((url): url is string => url !== null)
      .slice(0, MAX_ALIAS_WEBSITES);

    if (normalized.length === 0) {
      body.encrypted_websites = null;
      body.websites_nonce = null;
    } else {
      const { encrypted, nonce } = await encrypt_address_field(
        JSON.stringify(normalized),
      );

      body.encrypted_websites = encrypted;
      body.websites_nonce = nonce;
    }
  }

  return api_client.patch<{ success: boolean }>(
    `/addresses/v1/domains/${domain_id}/addresses/${address_id}`,
    body,
  );
}

export async function delete_domain_address(
  domain_id: string,
  address_id: string,
  address?: string,
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.delete<{ success: boolean }>(
    `/addresses/v1/domains/${domain_id}/addresses/${address_id}`,
    address ? { data: { address } } : undefined,
  );
}

export async function search_purchasable_domains(
  query: string,
  suggest_page?: number,
): Promise<ApiResponse<DomainSearchResponse>> {
  const page_param =
    suggest_page !== undefined ? `&suggest_page=${suggest_page}` : "";

  return api_client.get<DomainSearchResponse>(
    `/addresses/v1/domains/purchase/search?query=${encodeURIComponent(query)}${page_param}`,
  );
}

export async function create_domain_checkout(
  domain: string,
  years: number,
  captcha_token?: string,
  auto_renew: boolean = false,
): Promise<ApiResponse<DomainCheckoutResponse>> {
  return api_client.post<DomainCheckoutResponse>(
    "/addresses/v1/domains/purchase/checkout",
    { domain, years, payment_method: "stripe", captcha_token, auto_renew },
  );
}

export async function set_domain_auto_renew(
  order_id: string,
  enabled: boolean,
): Promise<ApiResponse<DomainOrder>> {
  return api_client.patch<DomainOrder>(
    `/addresses/v1/domains/purchase/orders/${order_id}/auto_renew`,
    { enabled },
  );
}

export async function get_domain_order(
  order_id: string,
): Promise<ApiResponse<DomainOrder>> {
  return api_client.get<DomainOrder>(
    `/addresses/v1/domains/purchase/orders/${order_id}`,
    { skip_cache: true },
  );
}

export async function list_domain_orders(): Promise<
  ApiResponse<DomainOrderListResponse>
> {
  return api_client.get<DomainOrderListResponse>(
    "/addresses/v1/domains/purchase/orders",
    { skip_cache: true },
  );
}

export async function cancel_domain_order(
  order_id: string,
): Promise<ApiResponse<{ success: boolean }>> {
  return api_client.post<{ success: boolean }>(
    `/addresses/v1/domains/purchase/orders/${order_id}/cancel`,
    {},
  );
}

export async function renew_domain_order(
  order_id: string,
  years: number,
  captcha_token?: string,
  auto_renew: boolean = false,
): Promise<ApiResponse<DomainCheckoutResponse>> {
  return api_client.post<DomainCheckoutResponse>(
    `/addresses/v1/domains/purchase/orders/${order_id}/renew`,
    { years, payment_method: "stripe", captcha_token, auto_renew },
  );
}

export interface TldPriceEntry {
  tld: string;
  price_cents: number;
  renewal_price_cents: number;
  currency: string;
  whois_privacy: boolean;
}

export interface DomainPriceListResponse {
  prices: TldPriceEntry[];
  cart_max: number;
}

export async function get_domain_price_list(): Promise<
  ApiResponse<DomainPriceListResponse>
> {
  return api_client.get<DomainPriceListResponse>(
    "/addresses/v1/domains/purchase/prices",
  );
}

export interface DomainBulkCheckoutResponse {
  order_ids: string[];
  checkout_url: string;
}

export async function create_domain_bulk_checkout(
  domains: string[],
  years: number,
  captcha_token?: string,
  auto_renew: boolean = false,
): Promise<ApiResponse<DomainBulkCheckoutResponse>> {
  return api_client.post<DomainBulkCheckoutResponse>(
    "/addresses/v1/domains/purchase/checkout-bulk",
    { domains, years, payment_method: "stripe", captcha_token, auto_renew },
  );
}

export function format_domain_price(
  cents: number | null,
  currency: string = "usd",
): string {
  if (cents === null) return "";

  return new Intl.NumberFormat(app_locale(), {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(cents / 100);
}

export function normalize_domain_input(input: string): string {
  let value = input.trim().toLowerCase();

  value = value.replace(/^[a-z][a-z0-9+.-]*:\/\//, "");
  value = value.replace(/^[^@/?#]*@/, "");
  value = value.split(/[/?#]/)[0];
  value = value.replace(/:\d*$/, "");
  value = value.replace(/\.+$/, "");

  if (value.startsWith("www.") && value.split(".").length >= 3) {
    value = value.slice(4);
  }

  return value;
}

export function validate_domain_name(domain: string): {
  valid: boolean;
  error?: string;
  error_key?: TranslationKey;
} {
  if (!domain || domain.length === 0) {
    return {
      valid: false,
      error: get_active_translations().errors.domain_empty,
      error_key: "errors.domain_empty",
    };
  }

  if (domain.length > 253) {
    return {
      valid: false,
      error: get_active_translations().errors.domain_too_long,
      error_key: "errors.domain_too_long",
    };
  }

  const domain_lower = domain.toLowerCase();

  if (
    domain_lower.endsWith(".aster.me") ||
    domain_lower.endsWith(".astermail.org") ||
    domain_lower.endsWith(".aster.cx") ||
    domain_lower === "aster.me" ||
    domain_lower === "astermail.org" ||
    domain_lower === "aster.cx"
  ) {
    return {
      valid: false,
      error: is_new_domain_live()
        ? get_active_translations().errors.domain_reserved_new_domain
        : get_active_translations().errors.domain_reserved,
      error_key: domain_copy_key("errors.domain_reserved"),
    };
  }

  const parts = domain.split(".");

  if (parts.length < 2) {
    return {
      valid: false,
      error: get_active_translations().errors.domain_invalid_format,
      error_key: "errors.domain_invalid_format",
    };
  }

  if (parts.length >= 3 && parts[0].toLowerCase() === "www") {
    return {
      valid: false,
      error: get_active_translations().errors.domain_www_prefix,
      error_key: "errors.domain_www_prefix",
    };
  }

  const valid_label_pattern = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i;

  for (const part of parts) {
    if (part.length === 0 || part.length > 63) {
      return {
        valid: false,
        error: get_active_translations().errors.domain_invalid_label,
        error_key: "errors.domain_invalid_label",
      };
    }

    if (!valid_label_pattern.test(part)) {
      return {
        valid: false,
        error: get_active_translations().errors.domain_invalid_chars,
        error_key: "errors.domain_invalid_chars",
      };
    }
  }

  return { valid: true };
}

export function validate_local_part(local_part: string): {
  valid: boolean;
  error?: string;
  error_key?: TranslationKey;
} {
  if (!local_part || local_part.length === 0) {
    return {
      valid: false,
      error: get_active_translations().errors.address_empty,
      error_key: "errors.address_empty",
    };
  }

  if (local_part.length < 1) {
    return {
      valid: false,
      error: get_active_translations().errors.address_too_short,
      error_key: "errors.address_too_short",
    };
  }

  if (local_part.length > 64) {
    return {
      valid: false,
      error: get_active_translations().errors.address_too_long,
      error_key: "errors.address_too_long",
    };
  }

  const valid_pattern = /^[a-z0-9][a-z0-9._-]*[a-z0-9]$|^[a-z0-9]$/;

  if (!valid_pattern.test(local_part.toLowerCase())) {
    return {
      valid: false,
      error: get_active_translations().errors.address_invalid_chars,
      error_key: "errors.address_invalid_chars",
    };
  }

  if (local_part.includes("..")) {
    return {
      valid: false,
      error: get_active_translations().errors.address_consecutive_dots,
      error_key: "errors.address_consecutive_dots",
    };
  }

  if (/^[0-9]+$/.test(local_part)) {
    return {
      valid: false,
      error: get_active_translations().errors.address_numeric_only,
      error_key: "errors.address_numeric_only",
    };
  }

  return { valid: true };
}

export function get_status_color(status: string): string {
  switch (status) {
    case "active":
      return "bg-green-500/15 text-green-600 dark:text-green-400";
    case "pending":
    case "verifying":
    case "dns_pending":
      return "bg-yellow-500/15 text-yellow-600 dark:text-yellow-400";
    case "suspended":
    case "failed":
      return "bg-red-500/15 text-red-600 dark:text-red-400";
    default:
      return "bg-gray-500/15 text-gray-600 dark:text-gray-400";
  }
}

export function get_grace_days_remaining(expires_at: string): number {
  const diff = new Date(expires_at).getTime() - Date.now();

  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function get_status_label(
  status: string,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): string {
  switch (status) {
    case "active":
      return t("settings.status_active");
    case "pending":
      return t("settings.status_pending");
    case "verifying":
      return t("settings.status_verifying");
    case "dns_pending":
      return t("settings.status_dns_pending");
    case "suspended":
      return t("settings.status_suspended");
    case "failed":
      return t("settings.status_failed");
    default:
      return status;
  }
}

export function get_health_color(health: string): string {
  switch (health) {
    case "healthy":
      return "text-green-500";
    case "degraded":
      return "text-yellow-500";
    case "unhealthy":
      return "text-red-500";
    default:
      return "text-gray-500";
  }
}

export type PurchasedDnsRecordType =
  "A" | "AAAA" | "CNAME" | "TXT" | "MX" | "SRV" | "CAA";

export type PurchasedDnsLockReason =
  "frozen" | "payment" | "lapsed" | "suspended" | "editing_off";

export interface PurchasedDnsRecord {
  id: string;
  type: string;
  host: string;
  name: string;
  value: string;
  ttl: number;
  priority?: number;
  weight?: number;
  port?: number;
  target?: string;
  flags?: number;
  tag?: string;
  protected: boolean;
  protected_reason?: "mail" | "unsupported";
}

export interface PurchasedDnsLimits {
  max_records: number;
  min_ttl: number;
  max_ttl: number;
}

export interface PurchasedDnsResponse {
  domain: string;
  records: PurchasedDnsRecord[];
  lock_reason: PurchasedDnsLockReason | null;
  verified: boolean;
  unlock_expires_in: number | null;
  limits: PurchasedDnsLimits;
}

export interface PurchasedDnsRecordInput {
  type: PurchasedDnsRecordType;
  host: string;
  value?: string;
  ttl?: number;
  priority?: number;
  weight?: number;
  port?: number;
  target?: string;
  flags?: number;
  tag?: string;
}

export interface PurchasedDnsMutationResponse {
  id: string | null;
}

function purchased_dns_path(order_id: string): string {
  return `/addresses/v1/domains/purchase/orders/${encodeURIComponent(order_id)}/dns`;
}

export async function list_purchased_dns(
  order_id: string,
): Promise<ApiResponse<PurchasedDnsResponse>> {
  return api_client.get<PurchasedDnsResponse>(purchased_dns_path(order_id), {
    skip_cache: true,
  });
}

export async function add_purchased_dns(
  order_id: string,
  record: PurchasedDnsRecordInput,
): Promise<ApiResponse<PurchasedDnsMutationResponse>> {
  return api_client.post<PurchasedDnsMutationResponse>(
    purchased_dns_path(order_id),
    record,
  );
}

export async function update_purchased_dns(
  order_id: string,
  record_id: string,
  record: PurchasedDnsRecordInput,
): Promise<ApiResponse<PurchasedDnsMutationResponse>> {
  return api_client.patch<PurchasedDnsMutationResponse>(
    `${purchased_dns_path(order_id)}/${encodeURIComponent(record_id)}`,
    record,
  );
}

export async function delete_purchased_dns(
  order_id: string,
  record_id: string,
): Promise<ApiResponse<PurchasedDnsMutationResponse>> {
  return api_client.delete<PurchasedDnsMutationResponse>(
    `${purchased_dns_path(order_id)}/${encodeURIComponent(record_id)}`,
  );
}

export async function unlock_purchased_dns(
  order_id: string,
  credentials: {
    password_hash: string;
    totp_code?: string;
    hardware_key_assertion?: unknown;
  },
): Promise<ApiResponse<{ expires_in: number }>> {
  return api_client.post<{ expires_in: number }>(
    `${purchased_dns_path(order_id)}/unlock`,
    credentials,
  );
}

export async function relock_purchased_dns(
  order_id: string,
): Promise<ApiResponse<void>> {
  return api_client.delete<void>(`${purchased_dns_path(order_id)}/unlock`);
}
