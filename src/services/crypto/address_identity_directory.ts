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
import type { EncryptedVault } from "./key_manager";

import { api_client } from "../api/client";

import {
  address_entry_forms,
  holds_address_keys,
  matches_local_address_keys,
  sign_address_entry,
  verify_address_entry,
  type AddressEntryKeys,
  type SignedAddressEntry,
} from "./address_identity_entry";
import { next_signature_wait } from "./entry_signature_wait";
import {
  ensure_address_lane_keys,
  were_address_rows_tried,
} from "./address_lane_keys";
import {
  sign_entry_owner,
  verify_entry_owner,
} from "./address_entry_owner_binding";
import { normalize_identity_address } from "./address_sender_identity";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { is_address_identity_mode_enabled } from "./crypto_enforcement_policy";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import {
  lookup_identity_pin_record,
  type OwnerKeyPinStatus,
} from "./ratchet_identity_pin";
import {
  fetch_prekey_bundle,
  fetch_ratchet_identity,
} from "./ratchet_prekey_bundle";
import { is_return_review_open } from "./saved_pin_lookup";
import { settle_own_report } from "./handshake_keys/own_version_report";
import { invalidate_sender_lookups } from "./sender_lookup_cache";
import { type PrekeyBundle } from "./x3dh";

const ADDRESS_BUNDLE_PATH = "/crypto/v1/ratchet/address-bundle";
const IDENTITY_LOOKUP_PATH = "/crypto/v1/ratchet/identity";
const INACTIVE_RETRY_MS = 10 * 60 * 1000;
const ROW_RETRY_MS = 10 * 60 * 1000;
const DEFAULT_PAUSE_SECS = 60;
const ACTIVE_REFRESH_MS = 6 * 60 * 60 * 1000;
const REFUSAL_HOLD_MS = 6 * 60 * 60 * 1000;
const REFUSAL_HOLD_STORAGE_KEY = "aster_address_entry_holds";
const MAX_REFUSAL_HOLDS = 200;

export type DirectoryTrust =
  "account" | "entry" | "endorsed" | "replaced" | "invalid" | "downgraded";

export interface DirectoryEntry extends AddressEntryKeys {
  address_scoped?: boolean | null;
  owner_signature?: string | null;
}

interface ScopedVerdict extends DirectoryVerdict {
  pinned_fingerprint?: string;
}

export interface DirectoryVerdict {
  trust: DirectoryTrust;
  owner_pin?: OwnerKeyPinStatus;
  owner_public_key?: string;
  signed_at?: number | null;
}

export interface ResolvedDirectoryEntry<
  T extends DirectoryEntry,
> extends DirectoryVerdict {
  entry: T;
  scoped: boolean;
}

export type AddressEntryState = "active" | "inactive" | "failed";

export type AddressSendState =
  "active" | "inactive" | "mismatch" | "unavailable";

export type OwnAddressEntryLookup =
  | {
      status: "active";
      entry: AddressEntryKeys & { owner_signature?: string | null };
    }
  | { status: "none" }
  | { status: "unavailable" };

interface OwnIdentityResponse extends AddressEntryKeys {
  address_scoped?: boolean | null;
  owner_signature?: string | null;
}

interface PublishedState {
  fingerprint: string;
  state: AddressEntryState;
  retry_at: number;
  rejected: boolean;
  rows_tried_at: number;
}

interface UploadOutcome {
  state: AddressEntryState;
  retry_ms: number;
  rejected?: boolean;
}

interface AddressBundleUploadResult {
  success: boolean;
  active: boolean;
}

const published_states = new Map<string, PublishedState>();
const publishing = new Map<string, Promise<AddressEntryState>>();
let unsupported_until = 0;
let paused_until = 0;

export function clear_address_identity_directory_state(): void {
  published_states.clear();
  publishing.clear();
  unsupported_until = 0;
  paused_until = 0;
}

function vault_fingerprint(vault: EncryptedVault): string {
  return [
    vault.ratchet_identity_public ?? "",
    vault.ratchet_signed_prekey_public ?? "",
    vault.ratchet_pq_identity_public ?? "",
    (vault.ratchet_previous_keys ?? []).length,
  ].join("|");
}

async function signature_wait(
  vault: EncryptedVault,
  entry: SignedAddressEntry,
): Promise<number | null> {
  const [username] = entry.address.split("@");

  if (!username) return null;

  const own = await lookup_own_address_entry(username, entry.address);

  if (own.status !== "active" || !own.entry.owner_signature) return null;
  if (own.entry.kem_identity_key !== entry.kem_identity_key) return null;
  if (matches_local_address_keys(vault, entry.address, own.entry)) {
    return ACTIVE_REFRESH_MS;
  }
  if (!holds_address_keys(vault, entry.address, own.entry)) return null;

  return next_signature_wait(await refusal_hold_key(vault, entry.address));
}

async function upload_address_entry(
  vault: EncryptedVault,
  form: string,
): Promise<UploadOutcome> {
  const entry = sign_address_entry(vault, form);

  if (!entry) return { state: "failed", retry_ms: 0 };

  const owner_signature = await sign_entry_owner(vault, entry);
  const wait_ms = owner_signature
    ? null
    : await signature_wait(vault, entry).catch(() => null);

  if (wait_ms !== null) return { state: "active", retry_ms: wait_ms };

  const response = await api_client.put<AddressBundleUploadResult>(
    ADDRESS_BUNDLE_PATH,
    {
      address: entry.address,
      kem_identity_key: entry.kem_identity_key,
      signed_prekey: entry.signed_prekey,
      signed_prekey_signature: entry.signed_prekey_signature,
      pq_kem_public_key: entry.pq_kem_public_key ?? null,
      owner_signature,
    },
  );

  if (response.status === 404 || response.status === 405) {
    unsupported_until = Date.now() + INACTIVE_RETRY_MS;

    return { state: "inactive", retry_ms: INACTIVE_RETRY_MS };
  }

  if (response.status === 429) {
    paused_until =
      Date.now() + (response.retry_after_secs ?? DEFAULT_PAUSE_SECS) * 1000;

    return { state: "failed", retry_ms: 0 };
  }

  if (response.error || !response.data) {
    const rejected =
      typeof response.status === "number" &&
      response.status >= 400 &&
      response.status < 500;

    return rejected
      ? { state: "inactive", retry_ms: INACTIVE_RETRY_MS, rejected: true }
      : { state: "failed", retry_ms: 0 };
  }

  invalidate_sender_lookups();

  return response.data.active === true
    ? { state: "active", retry_ms: ACTIVE_REFRESH_MS }
    : { state: "inactive", retry_ms: INACTIVE_RETRY_MS };
}

async function publish_address_forms(
  vault: EncryptedVault,
  address: string,
  fingerprint: string,
): Promise<AddressEntryState> {
  const [exact, ...others] = address_entry_forms(address);

  if (!exact) return "inactive";

  let result: UploadOutcome;

  try {
    result = await upload_address_entry(vault, exact);

    for (const form of others) {
      if (result.rejected || Date.now() < unsupported_until) break;
      if (Date.now() < paused_until) break;

      await upload_address_entry(vault, form).catch(() => null);
    }
  } catch {
    result = { state: "failed", retry_ms: 0 };
  }

  if (result.state === "failed") {
    published_states.delete(exact);

    return "failed";
  }

  if (result.state === "active") {
    await ensure_address_lane_keys(vault, exact);
  }

  published_states.set(exact, {
    fingerprint,
    state: result.state,
    retry_at: Date.now() + result.retry_ms,
    rejected: result.rejected === true,
    rows_tried_at: Date.now(),
  });

  return result.state;
}

export async function address_entry_state(
  vault: EncryptedVault,
  address: string,
): Promise<AddressEntryState> {
  const exact = normalize_identity_address(address);

  if (!exact || !vault.ratchet_identity_key) return "failed";

  const fingerprint = `${vault_fingerprint(vault)}|${!!vault.identity_key}`;
  const known = published_states.get(exact);

  if (
    known &&
    known.fingerprint === fingerprint &&
    Date.now() < known.retry_at
  ) {
    return known.state;
  }

  if (Date.now() < unsupported_until) return "inactive";

  const in_flight = publishing.get(exact);

  if (in_flight) return in_flight;

  const started = publish_address_forms(vault, exact, fingerprint).finally(
    () => {
      publishing.delete(exact);
    },
  );

  publishing.set(exact, started);

  return started;
}

export async function ensure_address_entry(
  vault: EncryptedVault,
  address: string,
): Promise<boolean> {
  return (await address_entry_state(vault, address)) === "active";
}

export async function lookup_own_address_entry(
  username: string,
  address: string,
): Promise<OwnAddressEntryLookup> {
  const email = normalize_identity_address(address);

  if (!username || !email) return { status: "unavailable" };

  try {
    const response = await api_client.get<OwnIdentityResponse>(
      `${IDENTITY_LOOKUP_PATH}/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}&scope=address`,
    );

    if (response.status === 404 || response.code === "NOT_FOUND") {
      return { status: "none" };
    }

    const data = response.data;

    if (response.error || !data || typeof data.kem_identity_key !== "string") {
      return { status: "unavailable" };
    }

    if (data.address_scoped !== true) return { status: "none" };

    return { status: "active", entry: data };
  } catch {
    return { status: "unavailable" };
  }
}

export async function resolve_address_send_state(
  vault: EncryptedVault,
  address: string,
  username: string | null,
): Promise<AddressSendState> {
  const state = await address_entry_state(vault, address).catch(
    (): AddressEntryState => "failed",
  );

  if (state !== "failed") return state;

  const lookup = username
    ? await lookup_own_address_entry(username, address)
    : ({ status: "unavailable" } as const);

  if (lookup.status === "unavailable") return "unavailable";
  if (lookup.status === "none") return "inactive";

  return matches_local_address_keys(vault, address, lookup.entry)
    ? "active"
    : "mismatch";
}

function read_refusal_holds(): Record<string, number> {
  try {
    const raw = localStorage.getItem(REFUSAL_HOLD_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const now = Date.now();
    const holds: Record<string, number> = {};

    for (const [key, until] of Object.entries(parsed)) {
      if (typeof until === "number" && until > now) holds[key] = until;
    }

    return holds;
  } catch {
    return {};
  }
}

function write_refusal_holds(holds: Record<string, number>): void {
  try {
    const kept = Object.entries(holds)
      .sort((a, b) => b[1] - a[1])
      .slice(0, MAX_REFUSAL_HOLDS);

    if (kept.length === 0) {
      localStorage.removeItem(REFUSAL_HOLD_STORAGE_KEY);

      return;
    }

    localStorage.setItem(
      REFUSAL_HOLD_STORAGE_KEY,
      JSON.stringify(Object.fromEntries(kept)),
    );
  } catch {
    return;
  }
}

async function refusal_hold_key(
  vault: EncryptedVault,
  address: string,
): Promise<string> {
  return compute_hash(
    new TextEncoder().encode(`${vault_fingerprint(vault)}|${address}`),
  );
}

async function retry_unlisted_rows(
  vault: EncryptedVault,
  address: string,
): Promise<void> {
  const known = published_states.get(address);

  if (known?.state !== "active" || were_address_rows_tried(vault, address)) {
    return;
  }
  if (Date.now() - known.rows_tried_at < ROW_RETRY_MS) return;

  known.rows_tried_at = Date.now();
  await ensure_address_lane_keys(vault, address);
}

async function publish_unless_held(
  vault: EncryptedVault,
  address: string,
): Promise<boolean> {
  const key = await refusal_hold_key(vault, address);
  const holds = read_refusal_holds();

  if (holds[key]) return true;

  await ensure_address_entry(vault, address);
  await retry_unlisted_rows(vault, address);

  if (published_states.get(address)?.rejected !== true) return false;

  const latest = read_refusal_holds();

  latest[key] = Date.now() + REFUSAL_HOLD_MS;
  write_refusal_holds(latest);

  return true;
}

function has_settled_rows(
  vault: EncryptedVault,
  address: string,
  is_held: boolean,
): boolean {
  const state = published_states.get(address)?.state;

  return state === "active"
    ? were_address_rows_tried(vault, address)
    : state === "inactive" || is_held;
}

export async function publish_address_entries(
  vault: EncryptedVault,
  addresses: string[],
): Promise<boolean> {
  const unique = new Set(
    addresses.map(normalize_identity_address).filter(Boolean),
  );

  let are_rows_tried = true;

  for (const address of unique) {
    if (Date.now() < unsupported_until) return false;
    if (Date.now() < paused_until) return false;

    const is_held = await publish_unless_held(vault, address).catch(
      () => false,
    );

    are_rows_tried &&= has_settled_rows(vault, address, is_held);
  }

  return are_rows_tried && Date.now() >= unsupported_until;
}

export async function refresh_held_address_entry(
  vault: EncryptedVault,
  address: string,
): Promise<void> {
  const exact = normalize_identity_address(address);
  const [username] = exact.split("@");

  if (!username) return;

  const own = await lookup_own_address_entry(username, exact);

  if (own.status === "active") await publish_address_entries(vault, [exact]);
}

async function fingerprint_of(public_key: string): Promise<string> {
  return compute_hash(base64_to_array(public_key));
}

async function is_address_rooted(pin_id: string): Promise<boolean> {
  try {
    const pin = await lookup_identity_pin_record(pin_id);

    return pin !== null && pin !== "unreadable" && pin.address_rooted;
  } catch {
    return false;
  }
}

async function classify_scoped_entry(
  pin_id: string,
  username: string,
  entry: DirectoryEntry,
  session_identity: string | undefined,
): Promise<ScopedVerdict | "unreadable"> {
  const pin = await lookup_identity_pin_record(pin_id);

  if (pin === "unreadable") return "unreadable";

  const verification = verify_address_entry(pin_id, entry);

  if (!verification.valid) {
    return { trust: pin !== null ? "invalid" : "account" };
  }

  const owner = await verify_entry_owner(pin_id, username, entry);
  const owner_pin = owner?.status;
  const bound = owner_pin === "ok" || owner_pin === "first";
  const verdict = (trust: DirectoryTrust): DirectoryVerdict =>
    bound && owner
      ? {
          trust,
          owner_pin,
          owner_public_key: owner.owner_public_key,
          signed_at: owner.signed_at,
        }
      : { trust };

  if (pin === null) {
    const session_matches =
      !session_identity || session_identity === entry.kem_identity_key;

    return verdict(bound && session_matches ? "entry" : "account");
  }

  if (owner_pin === "changed") return { trust: "replaced" };

  const offered = await fingerprint_of(entry.kem_identity_key);

  const review_open = await is_return_review_open(pin_id, offered).catch(
    () => "unreadable" as const,
  );

  if (review_open === "unreadable") return "unreadable";
  if (review_open) return { trust: "replaced" };

  if (pin.fingerprint === offered) {
    return verdict("entry");
  }

  let endorsed_by_pinned = false;

  for (const endorser of verification.endorsers) {
    if ((await fingerprint_of(endorser)) === pin.fingerprint) {
      endorsed_by_pinned = true;
    }
  }

  if (endorsed_by_pinned && is_address_identity_mode_enabled()) {
    return verdict("endorsed");
  }

  if (owner_pin === "ok") {
    return endorsed_by_pinned || pin.address_rooted
      ? verdict("entry")
      : { ...verdict("entry"), pinned_fingerprint: pin.fingerprint };
  }

  return { trust: pin.address_rooted ? "replaced" : "account" };
}

async function pinned_account_entry<T extends DirectoryEntry>(
  fetch_entry: (address_scope: boolean) => Promise<T | null>,
  pinned_fingerprint: string,
  owner_public_key: string,
): Promise<T | null> {
  try {
    const account = await fetch_entry(false);

    if (!account || account.address_scoped === true) return null;

    if (
      (await fingerprint_of(account.kem_identity_key)) !== pinned_fingerprint
    ) {
      return null;
    }

    const verification = await verify_ratchet_prekey_bundle_detailed(
      account.signed_prekey_signature,
      account.kem_identity_key,
      account.signed_prekey,
      owner_public_key,
      account.pq_kem_public_key ?? null,
    );

    return verification.verdict === "verified" ? account : null;
  } catch {
    return null;
  }
}

async function resolve_directory_entry<T extends DirectoryEntry>(
  username: string,
  email: string | undefined,
  fetch_entry: (address_scope: boolean) => Promise<T | null>,
  session_identity?: string,
): Promise<ResolvedDirectoryEntry<T> | null> {
  const pin_id = normalize_identity_address(email ?? "");

  if (!pin_id) {
    const account = await fetch_entry(false);

    return account ? { entry: account, scoped: false, trust: "account" } : null;
  }

  const first = await fetch_entry(true);

  if (!first) return null;

  if (first.address_scoped !== true) {
    return {
      entry: first,
      scoped: false,
      trust: (await is_address_rooted(pin_id)) ? "downgraded" : "account",
    };
  }

  let verdict: ScopedVerdict | "unreadable";

  try {
    verdict = await classify_scoped_entry(
      pin_id,
      username,
      first,
      session_identity,
    );
  } catch {
    verdict = "unreadable";
  }

  if (verdict === "unreadable" || verdict.trust === "account") {
    const account = await fetch_entry(false);

    if (!account || account.address_scoped === true) return null;

    return { entry: account, scoped: false, trust: "account" };
  }

  const { pinned_fingerprint, ...scoped_verdict } = verdict;

  if (pinned_fingerprint && scoped_verdict.owner_public_key) {
    const account = await pinned_account_entry(
      fetch_entry,
      pinned_fingerprint,
      scoped_verdict.owner_public_key,
    );

    if (account) return { entry: account, scoped: false, trust: "account" };
  }

  return { entry: first, scoped: true, ...scoped_verdict };
}

export function resolve_recipient_identity(
  username: string,
  email: string | undefined,
  session_identity?: string,
  is_background = false,
) {
  return resolve_directory_entry(
    username,
    email,
    (address_scope) =>
      fetch_ratchet_identity(username, email, address_scope, is_background),
    session_identity,
  );
}

export async function resolve_recipient_bundle(
  username: string,
  email: string | undefined,
  session_identity?: string,
  is_background = false,
): Promise<ResolvedDirectoryEntry<PrekeyBundle> | null> {
  await settle_own_report();

  return resolve_directory_entry(
    username,
    email,
    (address_scope) =>
      fetch_prekey_bundle(username, email, address_scope, is_background),
    session_identity,
  );
}

export function is_directory_trust_rejected(trust: DirectoryTrust): boolean {
  return trust === "replaced" || trust === "downgraded" || trust === "invalid";
}
