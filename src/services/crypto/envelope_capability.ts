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
import { api_client } from "../api/client";
import {
  RATCHET_SYNC_VERSION_BOUND,
  RECOVERY_BACKUP_VERSION_BOUND,
} from "../api/sync_format_readiness";

import { array_to_base64, base64_to_array } from "./base64";
import { note_account_bound_start } from "./handshake_keys/account_bound_start";
import { get_vault_from_memory } from "./memory_key_store";
import {
  KEYED_LANE_CAPABILITY_VERSION,
  is_lane_version_known,
  readable_lane_version,
} from "./ratchet_lane_key_store";
import {
  derive_pq_identity_from_seed,
  resolve_pq_identity_secret,
} from "./ratchet_keys";
import type { HeldIdentity } from "./held_identity_proof";

import { has_tauri_runtime } from "@/lib/tauri_runtime";

export const ENVELOPE_CAPABILITY_MAX_MARKER = 4;
export const ENVELOPE_CAPABILITY_X3DH_MAX_VERSION = 3;
export const ENVELOPE_CAPABILITY_X3DH_ONE_TIME_VERSION = 4;
export const ENVELOPE_CAPABILITY_X3DH_ACCOUNT_VERSION = 5;
export const ENVELOPE_CAPABILITY_PGP_EXTERNAL_VERSION = 1;
export const ENVELOPE_CAPABILITY_ADDRESS_IDENTITY_VERSION = 1;
export const ENVELOPE_CAPABILITY_BOUND_VERSION = 3;
export const ENVELOPE_CAPABILITY_STORED_KEY_VERSION = 1;
export const ENVELOPE_CAPABILITY_STORED_FIELD_VERSION = 1;
export const ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;
const ML_KEM_768_PUBLIC_KEY_LENGTH = 1184;

const CLIENT_ID_KEY = "astermail_envelope_client_id";
const LAST_REPORTED_PREFIX = "astermail_envelope_capability_reported_";

export interface EnvelopeCapabilityResult {
  success: boolean;
  min_supported_marker: number | null;
  pq_hybrid_enabled: boolean;
  identity_verified: boolean;
  pq_identity_attested: boolean;
  stored_keys_ready?: boolean;
}

export interface EnvelopeCapabilityDeps {
  now: () => number;
  new_client_id: () => string;
  read: (key: string) => string | null;
  write: (key: string, value: string) => void;
  post: (
    client_id: string,
    max_envelope_marker: number,
    platform: string,
    identity_fingerprint: string | null,
    pq_identity_fingerprint: string | null,
    x3dh_max_version: number,
    pgp_external_version: number,
    address_identity_version: number,
    bound_envelope_version: number,
    stored_key_version: number,
    recovery_lane_version: number,
    held_identity?: HeldIdentity | null,
  ) => Promise<EnvelopeCapabilityResult | null>;
  platform: () => string;
  identity_fingerprint: () => Promise<string | null>;
  pq_identity_fingerprint: () => Promise<string | null>;
  recovery_lane_version: () => Promise<number>;
  lane_version_is_known?: () => boolean;
  one_time_prekeys_readable?: () => Promise<boolean>;
  account_bound_published?: () => Promise<boolean>;
  vault_marker?: (user_id: string) => string;
  held_identity?: (user_id: string) => Promise<HeldIdentity | null>;
}

function browser_read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function browser_write(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function random_client_id(): string {
  try {
    return crypto.randomUUID();
  } catch {
    const bytes = new Uint8Array(16);

    crypto.getRandomValues(bytes);

    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
}

function current_platform(): string {
  return has_tauri_runtime() ? "desktop" : "web";
}

async function post_capability(
  client_id: string,
  max_envelope_marker: number,
  platform: string,
  identity_fingerprint: string | null,
  pq_identity_fingerprint: string | null,
  x3dh_max_version: number,
  pgp_external_version: number,
  address_identity_version: number,
  bound_envelope_version: number,
  stored_key_version: number,
  recovery_lane_version: number,
  held_identity?: HeldIdentity | null,
): Promise<EnvelopeCapabilityResult | null> {
  const response = await api_client.post<EnvelopeCapabilityResult>(
    "/crypto/v1/ratchet/envelope-capability",
    {
      client_id,
      max_envelope_marker,
      platform,
      identity_fingerprint,
      pq_identity_fingerprint,
      x3dh_max_version,
      pgp_external_version,
      address_identity_version,
      bound_envelope_version,
      stored_key_version,
      stored_field_version: ENVELOPE_CAPABILITY_STORED_FIELD_VERSION,
      ratchet_sync_version: RATCHET_SYNC_VERSION_BOUND,
      recovery_backup_version: RECOVERY_BACKUP_VERSION_BOUND,
      recovery_lane_version,
      ...(held_identity
        ? {
            held_identity_key_sha256: held_identity.identity_key_sha256,
            held_vault_sha256: held_identity.vault_sha256,
          }
        : {}),
    },
  );

  if (response.error || !response.data) return null;

  return response.data;
}

async function current_identity_fingerprint(): Promise<string | null> {
  try {
    const identity_public = get_vault_from_memory()?.ratchet_identity_public;

    if (!identity_public) return null;

    const point = base64_to_array(identity_public);

    if (point.length !== 65 || point[0] !== 0x04) return null;

    const digest = await crypto.subtle.digest("SHA-256", point);

    return array_to_base64(new Uint8Array(digest));
  } catch {
    return null;
  }
}

async function current_pq_identity_fingerprint(): Promise<string | null> {
  try {
    const vault = get_vault_from_memory();

    if (!vault) return null;

    const seed = vault.ratchet_pq_identity_seed;

    if (!resolve_pq_identity_secret(vault.ratchet_pq_identity_key, seed)) {
      return null;
    }

    const derived = seed ? derive_pq_identity_from_seed(seed) : null;
    const identity_public =
      derived?.pq_identity_public ?? vault.ratchet_pq_identity_public;

    if (!identity_public) return null;

    const key = base64_to_array(identity_public);

    if (key.length !== ML_KEM_768_PUBLIC_KEY_LENGTH) return null;

    const digest = await crypto.subtle.digest("SHA-256", key);

    return array_to_base64(new Uint8Array(digest));
  } catch {
    return null;
  }
}

async function current_one_time_prekeys_readable(): Promise<boolean> {
  try {
    const { ec_one_time_storage_available } = await import("./ec_prekey_store");

    return await ec_one_time_storage_available();
  } catch {
    return false;
  }
}

export async function resolve_reported_x3dh_version(
  one_time_prekeys_readable?: () => Promise<boolean>,
  account_bound_published?: () => Promise<boolean>,
): Promise<number> {
  if (!one_time_prekeys_readable) return ENVELOPE_CAPABILITY_X3DH_MAX_VERSION;

  const readable = await one_time_prekeys_readable().catch(() => false);

  if (readable !== true) return ENVELOPE_CAPABILITY_X3DH_MAX_VERSION;

  return (await account_bound_published?.().catch(() => false)) === true
    ? ENVELOPE_CAPABILITY_X3DH_ACCOUNT_VERSION
    : ENVELOPE_CAPABILITY_X3DH_ONE_TIME_VERSION;
}

async function current_account_bound_published(): Promise<boolean> {
  const { is_account_bound_published } =
    await import("./handshake_keys/bundle_signing");

  return is_account_bound_published();
}

const default_deps: EnvelopeCapabilityDeps = {
  now: () => Date.now(),
  new_client_id: random_client_id,
  read: browser_read,
  write: browser_write,
  post: post_capability,
  platform: current_platform,
  identity_fingerprint: current_identity_fingerprint,
  pq_identity_fingerprint: current_pq_identity_fingerprint,
  recovery_lane_version: readable_lane_version,
  lane_version_is_known: is_lane_version_known,
  one_time_prekeys_readable: current_one_time_prekeys_readable,
  account_bound_published: current_account_bound_published,
};

let forgotten_reports = 0;

export function forget_reported_capability(user_id: string): void {
  forgotten_reports += 1;

  try {
    localStorage.removeItem(LAST_REPORTED_PREFIX + user_id);
  } catch {
    return;
  }
}

export function last_reported_x3dh(
  user_id: string,
  fingerprint: string,
): number {
  const fields = (browser_read(LAST_REPORTED_PREFIX + user_id) ?? "").split(
    "|",
  );

  return fields[1] === fingerprint ? Number(fields[8] ?? 0) || 0 : 0;
}

export async function report_envelope_capability_if_due(
  user_id: string,
  force = false,
  deps: EnvelopeCapabilityDeps = default_deps,
): Promise<EnvelopeCapabilityResult | null> {
  if (!user_id.trim()) return null;

  const write = (key: string, value: string) => {
    try {
      deps.write(key, value);
    } catch {
      return;
    }
  };

  const forgotten_before = forgotten_reports;
  const now = deps.now();
  const fingerprint =
    (await deps.identity_fingerprint().catch(() => null)) ?? "";
  const pq_fingerprint =
    (await deps.pq_identity_fingerprint().catch(() => null)) ?? "";
  const pgp_external_marker = String(ENVELOPE_CAPABILITY_PGP_EXTERNAL_VERSION);
  const address_identity_marker = String(
    ENVELOPE_CAPABILITY_ADDRESS_IDENTITY_VERSION,
  );
  const bound_marker = String(ENVELOPE_CAPABILITY_BOUND_VERSION);
  const stored_key_marker = `${ENVELOPE_CAPABILITY_STORED_KEY_VERSION}.${ENVELOPE_CAPABILITY_STORED_FIELD_VERSION}`;
  const recovery_lane_version = await deps
    .recovery_lane_version()
    .catch(() => KEYED_LANE_CAPABILITY_VERSION);
  const lane_marker = String(recovery_lane_version);
  const reported_x3dh_version = await resolve_reported_x3dh_version(
    deps.one_time_prekeys_readable,
    deps.account_bound_published,
  );
  const x3dh_marker =
    reported_x3dh_version >= ENVELOPE_CAPABILITY_X3DH_ACCOUNT_VERSION
      ? String(reported_x3dh_version)
      : "";
  const vault_marker = deps.vault_marker?.(user_id) ?? "";
  const [
    last_at,
    last_fingerprint = "",
    last_pq_fingerprint = "",
    last_pgp_external = "",
    last_address_identity = "",
    last_bound = "",
    last_stored_key = "",
    last_lane = "",
    last_x3dh = "",
    last_vault = "",
  ] = (deps.read(LAST_REPORTED_PREFIX + user_id) ?? "").split("|");
  const is_lane_current =
    lane_marker === last_lane ||
    (last_lane !== "" && deps.lane_version_is_known?.() === false);
  const last = Number(last_at);
  const elapsed = now - last;

  if (
    !force &&
    fingerprint === last_fingerprint &&
    pq_fingerprint === last_pq_fingerprint &&
    pgp_external_marker === last_pgp_external &&
    address_identity_marker === last_address_identity &&
    bound_marker === last_bound &&
    stored_key_marker === last_stored_key &&
    is_lane_current &&
    x3dh_marker === last_x3dh &&
    vault_marker === last_vault &&
    Number.isFinite(last) &&
    last > 0 &&
    elapsed >= 0 &&
    elapsed < ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS
  ) {
    return null;
  }

  let client_id = deps.read(CLIENT_ID_KEY);

  if (!client_id) {
    client_id = deps.new_client_id();
    write(CLIENT_ID_KEY, client_id);
  }

  if (x3dh_marker) note_account_bound_start(user_id);

  let proof_settled = true;
  const held_identity =
    (await deps.held_identity?.(user_id).catch(() => {
      proof_settled = false;

      return null;
    })) ?? null;

  const result = await deps
    .post(
      client_id,
      ENVELOPE_CAPABILITY_MAX_MARKER,
      deps.platform(),
      fingerprint || null,
      pq_fingerprint || null,
      reported_x3dh_version,
      ENVELOPE_CAPABILITY_PGP_EXTERNAL_VERSION,
      ENVELOPE_CAPABILITY_ADDRESS_IDENTITY_VERSION,
      ENVELOPE_CAPABILITY_BOUND_VERSION,
      ENVELOPE_CAPABILITY_STORED_KEY_VERSION,
      recovery_lane_version,
      held_identity,
    )
    .catch(() => null);

  if (result?.success && forgotten_before === forgotten_reports) {
    write(
      LAST_REPORTED_PREFIX + user_id,
      `${now}|${fingerprint}|${pq_fingerprint}|${pgp_external_marker}|${address_identity_marker}|${bound_marker}|${stored_key_marker}|${lane_marker}${
        vault_marker
          ? `|${x3dh_marker}|${proof_settled ? vault_marker : ""}`
          : x3dh_marker
            ? `|${x3dh_marker}`
            : ""
      }`,
    );
  }

  return result;
}

export function report_again_after(user_id: string, wait_ms: number): void {
  const key = LAST_REPORTED_PREFIX + user_id;
  const [last_at, ...fields] = (browser_read(key) ?? "").split("|");

  if (!last_at) return;

  const due_from =
    Date.now() - ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS + wait_ms;

  browser_write(key, [due_from, ...fields].join("|"));
}

export async function report_lane_version_if_changed(
  user_id: string,
  deps: EnvelopeCapabilityDeps = default_deps,
): Promise<boolean> {
  let is_sent = true;
  const post: EnvelopeCapabilityDeps["post"] = async (...report) => {
    is_sent = false;

    const result = await deps.post(...report);

    is_sent = result?.success === true;

    return result;
  };
  const result = await report_envelope_capability_if_due(user_id, false, {
    ...deps,
    post,
  });

  if (result?.success && !result.identity_verified) {
    report_again_after(user_id, 0);
  }

  return is_sent;
}
