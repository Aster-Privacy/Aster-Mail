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
import type { ReauthProof } from "@/services/api/step_up";
import { drop_expired_entries, trim_map_to_size } from "@/lib/bounded_map";
import type { TranslationKey } from "@/lib/i18n/types";

import { api_client, type ApiResponse } from "./client";
import { GHOST_DOMAIN } from "./ghost_aliases";

import { strip_plus_tag } from "@/utils/address_dots";

import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { canonical_peer_address } from "@/services/crypto/peer_address";
import { wait_for_lockdown_release } from "@/services/lockdown_pending";
import { is_any_lockdown_active } from "@/services/lockdown_store";

interface PublicKeyResponse {
  username: string;
  public_key: string;
  internal?: boolean;
  previous_public_keys?: string[];
}

export interface ExternalKeyFingerprintChange {
  prior_fingerprint: string;
  new_fingerprint: string;
  source: string;
  observed_at: string;
}

export interface ExternalKeyInfo {
  email: string;
  found: boolean;
  public_key: string | null;
  fingerprint: string | null;
  source: string | null;
  expires_at: string | null;
  will_encrypt: boolean;
  fingerprint_change: ExternalKeyFingerprintChange | null;
}

interface DiscoverKeyResponse {
  email: string;
  found: boolean;
  public_key: string | null;
  fingerprint: string | null;
  source: string | null;
  expires_at: string | null;
  will_encrypt: boolean;
  fingerprint_change?: ExternalKeyFingerprintChange | null;
}

interface DiscoverKeysResponse {
  keys: DiscoverKeyResponse[];
}

const external_key_cache = new Map<
  string,
  { key: ExternalKeyInfo; timestamp: number }
>();
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHED_KEYS = 1000;

function get_cached_key(email: string): ExternalKeyInfo | null {
  const cached = external_key_cache.get(email.toLowerCase());

  if (!cached) return null;

  if (Date.now() - cached.timestamp > CACHE_TTL_MS) {
    external_key_cache.delete(email.toLowerCase());

    return null;
  }

  return cached.key;
}

function normalize_fingerprint(fingerprint: string): string {
  return fingerprint.replace(/[^0-9a-f]/gi, "").toLowerCase();
}

const BASE64_KEY_PATTERN = /^[A-Za-z0-9+/\s]+={0,2}\s*$/;

function decode_base64_key(value: string): Uint8Array | null {
  const compact = value.replace(/\s+/g, "");

  if (compact.length === 0 || !BASE64_KEY_PATTERN.test(compact)) return null;

  try {
    const raw = atob(compact);
    const bytes = new Uint8Array(raw.length);

    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);

    return bytes;
  } catch {
    return null;
  }
}

async function read_discovered_public_key(public_key: string) {
  const openpgp = await load_openpgp();

  if (public_key.includes("-----BEGIN PGP")) {
    return openpgp.readKey({ armoredKey: public_key });
  }

  const bytes = decode_base64_key(public_key);

  if (!bytes) throw new Error("unreadable public key");

  return openpgp.readKey({ binaryKey: bytes });
}

async function bound_key_armor(
  email: string,
  public_key: string,
  claimed_fingerprint: string | null,
): Promise<string | null> {
  const address = email.trim().toLowerCase();

  try {
    const key = await read_discovered_public_key(public_key);

    if (
      claimed_fingerprint &&
      normalize_fingerprint(claimed_fingerprint) !==
        normalize_fingerprint(key.getFingerprint())
    ) {
      return null;
    }

    await key.getEncryptionKey();

    for (const user of key.users) {
      if (user.userID?.email.trim().toLowerCase() !== address) continue;

      try {
        if (await user.verify()) {
          return public_key.includes("-----BEGIN PGP")
            ? public_key
            : key.armor();
        }
      } catch {
        continue;
      }
    }

    return null;
  } catch {
    return null;
  }
}

async function vet_discovered_key(
  key_info: ExternalKeyInfo,
): Promise<ExternalKeyInfo> {
  if (!key_info.found || !key_info.public_key) return key_info;

  const armored = await bound_key_armor(
    key_info.email,
    key_info.public_key,
    key_info.fingerprint,
  );

  if (armored) {
    return { ...key_info, public_key: armored };
  }

  return {
    ...key_info,
    found: false,
    public_key: null,
    fingerprint: null,
    expires_at: null,
    will_encrypt: false,
    fingerprint_change: null,
  };
}

function set_cached_key(email: string, key: ExternalKeyInfo): void {
  external_key_cache.set(email.toLowerCase(), {
    key,
    timestamp: Date.now(),
  });

  if (external_key_cache.size > MAX_CACHED_KEYS) {
    drop_expired_entries(external_key_cache, CACHE_TTL_MS);
    trim_map_to_size(external_key_cache, MAX_CACHED_KEYS);
  }
}

export const RECIPIENT_KEY_MISS_TTL_MS = 10 * 60 * 1000;
const MAX_RECIPIENT_KEY_MISSES = 500;

const recipient_key_misses = new Map<
  string,
  { response: ApiResponse<PublicKeyResponse>; timestamp: number }
>();
const recipient_key_in_flight = new Map<
  string,
  Promise<ApiResponse<PublicKeyResponse>>
>();

function is_outside_address(email?: string): email is string {
  return !!email && email.includes("@") && !is_internal_email(email);
}

function recipient_key_miss(): ApiResponse<PublicKeyResponse> {
  return { error: "User not found", code: "NOT_FOUND", status: 404 };
}

function is_recipient_key_miss(
  response: ApiResponse<PublicKeyResponse>,
): boolean {
  return response.code === "NOT_FOUND" || response.status === 404;
}

async function fetch_recipient_public_key(
  username: string,
  email: string | undefined,
  outside: boolean,
): Promise<ApiResponse<PublicKeyResponse>> {
  const query = new URLSearchParams();

  if (email) query.set("email", email);
  if (outside) query.set("missing", "empty");

  const params = query.toString() ? `?${query.toString()}` : "";
  const response = await api_client.get<PublicKeyResponse>(
    `/crypto/v1/keys/public/${encodeURIComponent(username)}${params}`,
  );

  if (response.data && !response.error && !response.data.public_key) {
    return recipient_key_miss();
  }

  return response;
}

export async function get_recipient_public_key(
  username: string,
  email?: string,
): Promise<ApiResponse<PublicKeyResponse>> {
  const lookup_email = email
    ? strip_plus_tag(email).toLowerCase()
    : undefined;
  const outside = is_outside_address(lookup_email);
  const key = `${username.toLowerCase()}|${lookup_email ?? ""}`;

  if (outside) {
    const miss = recipient_key_misses.get(key);

    if (miss && Date.now() - miss.timestamp <= RECIPIENT_KEY_MISS_TTL_MS) {
      return miss.response;
    }
  }

  const pending = recipient_key_in_flight.get(key);

  if (pending) return pending;

  const request = fetch_recipient_public_key(username, lookup_email, outside)
    .then((response) => {
      if (outside && is_recipient_key_miss(response)) {
        recipient_key_misses.set(key, { response, timestamp: Date.now() });

        if (recipient_key_misses.size > MAX_RECIPIENT_KEY_MISSES) {
          drop_expired_entries(recipient_key_misses, RECIPIENT_KEY_MISS_TTL_MS);
          trim_map_to_size(recipient_key_misses, MAX_RECIPIENT_KEY_MISSES);
        }
      }

      return response;
    })
    .finally(() => {
      recipient_key_in_flight.delete(key);
    });

  recipient_key_in_flight.set(key, request);

  return request;
}

export async function discover_external_key(
  email: string,
): Promise<ApiResponse<ExternalKeyInfo>> {
  const cached = get_cached_key(email);

  if (cached) {
    return { data: cached };
  }

  const response = await api_client.post<DiscoverKeyResponse>(
    "/crypto/v1/keys/external/discover",
    { email },
  );

  if (response.data) {
    const key_info = await vet_discovered_key({
      email: response.data.email,
      found: response.data.found,
      public_key: response.data.public_key,
      fingerprint: response.data.fingerprint,
      source: response.data.source,
      expires_at: response.data.expires_at,
      will_encrypt: response.data.will_encrypt,
      fingerprint_change: response.data.fingerprint_change ?? null,
    });

    set_cached_key(email, key_info);

    return { data: key_info };
  }

  return { error: response.error };
}

export const MAX_EXTERNAL_DISCOVERY_BATCH = 20;

function chunk_emails(emails: string[], size: number): string[][] {
  const chunks: string[][] = [];

  for (let index = 0; index < emails.length; index += size) {
    chunks.push(emails.slice(index, index + size));
  }

  return chunks;
}

export async function discover_external_keys_batch(
  emails: string[],
): Promise<ApiResponse<ExternalKeyInfo[]>> {
  if (emails.length === 0) {
    return { data: [] };
  }

  const results: ExternalKeyInfo[] = [];
  const emails_to_fetch: string[] = [];
  const queued = new Set<string>();

  for (const email of emails) {
    const cached = get_cached_key(email);

    if (cached) {
      results.push(cached);
      continue;
    }

    const normalized = email.toLowerCase();

    if (queued.has(normalized)) continue;

    queued.add(normalized);
    emails_to_fetch.push(email);
  }

  if (emails_to_fetch.length === 0) {
    return { data: results };
  }

  let failed = false;
  let first_error: string | undefined;

  for (const chunk of chunk_emails(
    emails_to_fetch,
    MAX_EXTERNAL_DISCOVERY_BATCH,
  )) {
    const response = await api_client.post<DiscoverKeysResponse>(
      "/crypto/v1/keys/external/discover/batch",
      { emails: chunk },
    );

    if (!response.data) {
      failed = true;
      first_error ??= response.error;
      continue;
    }

    for (const key_response of response.data.keys) {
      const key_info = await vet_discovered_key({
        email: key_response.email,
        found: key_response.found,
        public_key: key_response.public_key,
        fingerprint: key_response.fingerprint,
        source: key_response.source,
        expires_at: key_response.expires_at,
        will_encrypt: key_response.will_encrypt,
        fingerprint_change: key_response.fingerprint_change ?? null,
      });

      set_cached_key(key_response.email, key_info);

      results.push(key_info);
    }
  }

  if (!failed) {
    return { data: results };
  }

  return {
    data: results.length > 0 ? results : undefined,
    error: first_error,
  };
}

const ASTER_KEY_SOURCE = "aster";

const aster_key_cache = new Map<
  string,
  { key: ExternalKeyInfo | null; timestamp: number }
>();

async function fingerprint_of_public_key(
  armored_key: string,
): Promise<string | null> {
  const openpgp = await load_openpgp();

  try {
    const key = await openpgp.readKey({ armoredKey: armored_key });

    return key.getFingerprint().toUpperCase();
  } catch {
    return null;
  }
}

async function lookup_aster_key(
  email: string,
): Promise<ExternalKeyInfo | null> {
  const normalized = email.trim().toLowerCase();
  const cached = aster_key_cache.get(normalized);

  if (cached && Date.now() - cached.timestamp <= CACHE_TTL_MS) {
    return cached.key;
  }

  const username = extract_username_from_email(normalized);

  if (!username) return null;

  const response = await get_recipient_public_key(username, normalized);
  const public_key = response.data?.public_key ?? null;

  if (!public_key) {
    if (response.status === 404) {
      aster_key_cache.set(normalized, { key: null, timestamp: Date.now() });
    }

    return null;
  }

  const key_info: ExternalKeyInfo = {
    email: normalized,
    found: true,
    public_key,
    fingerprint: await fingerprint_of_public_key(public_key),
    source: ASTER_KEY_SOURCE,
    expires_at: null,
    will_encrypt: true,
    fingerprint_change: null,
  };

  aster_key_cache.set(normalized, { key: key_info, timestamp: Date.now() });

  return key_info;
}

async function lookup_aster_key_safely(
  email: string,
): Promise<ExternalKeyInfo | null> {
  try {
    return await lookup_aster_key(email);
  } catch {
    return null;
  }
}

function withheld_contact_key(email: string): ExternalKeyInfo {
  return {
    email: email.trim().toLowerCase(),
    found: false,
    public_key: null,
    fingerprint: null,
    source: null,
    expires_at: null,
    will_encrypt: false,
    fingerprint_change: null,
  };
}

export async function discover_contact_key(
  email: string,
): Promise<ApiResponse<ExternalKeyInfo>> {
  await wait_for_lockdown_release();

  if (is_any_lockdown_active()) {
    return { data: withheld_contact_key(email) };
  }

  if (is_internal_email(email)) {
    const aster_key = await lookup_aster_key_safely(email);

    if (aster_key) {
      return { data: aster_key };
    }
  }

  return discover_external_key(email);
}

export async function discover_contact_keys_batch(
  emails: string[],
): Promise<ApiResponse<ExternalKeyInfo[]>> {
  await wait_for_lockdown_release();

  if (is_any_lockdown_active()) {
    return { data: emails.map(withheld_contact_key) };
  }

  const internal = emails.filter((email) => is_internal_email(email));
  const aster_keys = await Promise.all(internal.map(lookup_aster_key_safely));
  const found = aster_keys.filter(
    (key): key is ExternalKeyInfo => key !== null,
  );
  const found_emails = new Set(found.map((key) => key.email));
  const remaining = emails.filter(
    (email) => !found_emails.has(email.trim().toLowerCase()),
  );

  if (remaining.length === 0) {
    return { data: found };
  }

  const external = await discover_external_keys_batch(remaining);

  if (external.data) {
    return { data: [...found, ...external.data] };
  }

  if (found.length > 0) {
    return { data: found, error: external.error };
  }

  return external;
}

export function has_pgp_key(key_info: ExternalKeyInfo | null): boolean {
  if (key_info === null || !key_info.found || key_info.public_key === null) {
    return false;
  }

  if (key_info.expires_at !== null) {
    const expires_at = Date.parse(key_info.expires_at);

    if (!Number.isNaN(expires_at) && expires_at <= Date.now()) {
      return false;
    }
  }

  return true;
}

export function format_fingerprint(fingerprint: string | null): string {
  if (!fingerprint) return "";

  const clean = fingerprint.replace(/\s/g, "").toUpperCase();

  const chunks: string[] = [];

  for (let i = 0; i < clean.length; i += 4) {
    chunks.push(clean.slice(i, i + 4));
  }

  return chunks.join(" ");
}

export function get_key_source_label_key(
  source: string | null,
): TranslationKey {
  switch (source) {
    case "wkd":
      return "settings.key_source_wkd";
    case "keyserver":
      return "settings.key_source_keyserver";
    case "autocrypt":
      return "settings.key_source_autocrypt";
    case "dane":
      return "settings.key_source_dane";
    case "database":
      return "settings.key_source_cached";
    case ASTER_KEY_SOURCE:
      return "settings.key_source_aster";
    default:
      return "settings.key_source_unknown";
  }
}

export function clear_external_key_cache(): void {
  external_key_cache.clear();
  aster_key_cache.clear();
  recipient_key_misses.clear();
}

export async function acknowledge_external_key_fingerprint_change(
  email: string,
  prior_fingerprint: string,
  new_fingerprint: string,
): Promise<ApiResponse<{ acknowledged: boolean }>> {
  const response = await api_client.post<{ acknowledged: boolean }>(
    "/crypto/v1/keys/external/fingerprint-change/acknowledge",
    { email, prior_fingerprint, new_fingerprint },
  );

  if (response.data?.acknowledged) {
    forget_external_key_fingerprint_change(email);
  }

  return response;
}

export function forget_external_key_fingerprint_change(email: string): void {
  const cached = external_key_cache.get(email.toLowerCase());

  if (!cached) return;

  external_key_cache.set(email.toLowerCase(), {
    key: { ...cached.key, fingerprint_change: null },
    timestamp: cached.timestamp,
  });
}

export function extract_username_from_email(email: string): string | null {
  const parts = email.split("@");

  if (parts.length !== 2) return null;

  return strip_plus_tag(email).toLowerCase().split("@")[0];
}

const INTERNAL_DOMAINS = [
  "aster.me",
  "astermail.org",
  "aster.cx",
  "astermail.me",
  "astermail.net",
  "aster.me",
  GHOST_DOMAIN,
];

export function is_internal_email(email: string): boolean {
  const lower_email = canonical_peer_address(email) ?? email.toLowerCase();

  return INTERNAL_DOMAINS.some((domain) => lower_email.endsWith(`@${domain}`));
}

interface PublishKeyResponse {
  success: boolean;
  url?: string;
}

export async function publish_key_to_wkd(): Promise<
  ApiResponse<PublishKeyResponse>
> {
  return api_client.post<PublishKeyResponse>("/crypto/v1/keys/publish/wkd", {});
}

export async function unpublish_key_from_wkd(
  proof?: ReauthProof,
): Promise<ApiResponse<PublishKeyResponse>> {
  return api_client.delete<PublishKeyResponse>("/crypto/v1/keys/publish/wkd", {
    data: proof,
  });
}

export async function publish_key_to_keyserver(
  addresses?: string[],
): Promise<ApiResponse<PublishKeyResponse>> {
  return api_client.post<PublishKeyResponse>(
    "/crypto/v1/keys/publish/keyserver",
    addresses && addresses.length > 0 ? { addresses } : {},
  );
}

export async function get_wkd_publication_status(): Promise<
  ApiResponse<{ published: boolean; url?: string }>
> {
  return api_client.get<{ published: boolean; url?: string }>(
    "/crypto/v1/keys/publish/wkd/status",
  );
}

export type KeyserverPublicationState =
  | "not_published"
  | "not_submitted"
  | "awaiting_verification"
  | "failed"
  | "published";

export interface KeyserverAddressStatus {
  address: string;
  state: KeyserverPublicationState;
}

export interface KeyserverPublicationStatus {
  published: boolean;
  addresses?: KeyserverAddressStatus[];
  fingerprint?: string;
  state?: KeyserverPublicationState;
  error?: string;
  submitted_at?: string;
  verified_at?: string;
}

export async function get_keyserver_publication_status(): Promise<
  ApiResponse<KeyserverPublicationStatus>
> {
  return api_client.get<KeyserverPublicationStatus>(
    "/crypto/v1/keys/publish/keyserver/status",
    { skip_cache: true },
  );
}
