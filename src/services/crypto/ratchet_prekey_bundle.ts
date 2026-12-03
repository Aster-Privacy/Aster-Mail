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
  legacy_prekey_signature,
  note_account_bound_upload,
  sign_prekey_bundle_upload,
} from "./handshake_keys/bundle_signing";
import { is_signed_ratchet_keys_required } from "./crypto_enforcement_policy";
import { type EncryptedVault } from "./key_manager";
import {
  PINNED_FINGERPRINTS,
  base64_to_array as core_base64_to_array,
  compute_hash,
  pin_fingerprint,
  verify_pinned_fingerprint,
} from "./key_manager_core";
import {
  get_passphrase_from_memory,
  get_vault_from_memory,
  on_keys_ready,
} from "./memory_key_store";
import { lookup_pinned_identity } from "./ratchet_identity_pin";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "./publish_owner";
import { settled_lookup_miss } from "./ratchet_lookup_outcome";
import { type PrekeyBundle } from "./x3dh";
import { type PublishedIdentityEntry } from "./sender_key_retirement";

import { strip_plus_tag } from "@/utils/address_dots";
import { load_openpgp } from "@/services/crypto/openpgp_loader";

export async function detect_identity_pin_drift(
  pin_id: string,
  kem_identity_key: string,
): Promise<void> {
  try {
    if (!pin_id || !kem_identity_key) {
      return;
    }

    const fingerprint = await compute_hash(
      core_base64_to_array(kem_identity_key),
    );

    const pinned = await lookup_pinned_identity(pin_id);

    if (!pinned) {
      return;
    }

    const namespaced_pin_id = `ratchet_identity:${pinned.id}`;

    if (!PINNED_FINGERPRINTS.has(namespaced_pin_id)) {
      pin_fingerprint(
        namespaced_pin_id,
        pinned.fingerprint ?? fingerprint,
        "identity",
      );

      if (!pinned.fingerprint) {
        return;
      }
    }

    const matches = await verify_pinned_fingerprint(
      namespaced_pin_id,
      fingerprint,
    );

    if (!matches && import.meta.env.DEV) {
      console.warn(
        `ratchet identity pin drift detected for ${pin_id} (fp ${fingerprint.slice(0, 8)})`,
      );
    }
  } catch {
    /* best-effort detection only */
  }
}

const RATCHET_MISS_TTL_MS = 5 * 60 * 1000;
const ratchet_lookup_misses = new Map<string, number>();

function is_recent_ratchet_miss(path: string): boolean {
  const missed_at = ratchet_lookup_misses.get(path);

  if (missed_at === undefined) return false;
  if (Date.now() - missed_at < RATCHET_MISS_TTL_MS) return true;
  ratchet_lookup_misses.delete(path);

  return false;
}

function note_ratchet_lookup(path: string, status: number | undefined): void {
  if (status === 404) ratchet_lookup_misses.set(path, Date.now());
  else ratchet_lookup_misses.delete(path);
}

export function clear_ratchet_lookup_misses(): void {
  ratchet_lookup_misses.clear();
}

interface RatchetIdentity {
  user_id: string;
  kem_identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  pq_kem_public_key?: string | null;
  address_scoped?: boolean | null;
}

function lookup_params(email?: string, address_scope = false): string {
  if (!email) return "";

  const scope = address_scope ? "&scope=address" : "";

  const address = strip_plus_tag(email).toLowerCase();

  return `?email=${encodeURIComponent(address)}${scope}`;
}

export async function fetch_ratchet_identity(
  username: string,
  email?: string,
  address_scope = false,
): Promise<RatchetIdentity | null> {
  const params = lookup_params(email, address_scope);
  const path = `/crypto/v1/ratchet/identity/${encodeURIComponent(username)}${params}`;

  if (is_recent_ratchet_miss(path)) return null;

  const response = await api_client.get<RatchetIdentity>(path);

  note_ratchet_lookup(path, response.status);

  if (response.error || !response.data) return settled_lookup_miss(response);

  return response.data;
}

export type OwnPublishedBundleRead =
  | { status: "found"; identity: RatchetIdentity }
  | { status: "missing" }
  | { status: "unavailable" };

export async function read_own_published_bundle(
  email: string,
): Promise<OwnPublishedBundleRead> {
  const username = email.split("@")[0];

  if (!username) return { status: "unavailable" };

  const path = `/crypto/v1/ratchet/identity/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}`;
  const response = await api_client.get<RatchetIdentity>(path);

  note_ratchet_lookup(path, response.status);

  if (response.code === "NOT_FOUND" || response.status === 404) {
    return { status: "missing" };
  }

  if (response.error || !response.data) return { status: "unavailable" };

  return { status: "found", identity: response.data };
}

export async function fetch_prekey_bundle(
  username: string,
  email?: string,
  address_scope = false,
): Promise<PrekeyBundle | null> {
  const params = lookup_params(email, address_scope);
  const path = `/crypto/v1/ratchet/prekey-bundle/${encodeURIComponent(username)}${params}`;

  if (is_recent_ratchet_miss(path)) return null;

  let response = await api_client.get<PrekeyBundle>(path);

  if ((response.error || !response.data) && response.code !== "NOT_FOUND") {
    response = await api_client.get<PrekeyBundle>(path);
  }

  note_ratchet_lookup(path, response.status);

  if (response.error || !response.data) return settled_lookup_miss(response);

  return response.data;
}

interface RatchetIdentityHistoryEntry {
  kem_identity_key: string;
  first_published_at: string;
  last_published_at: string;
}

interface RatchetIdentityHistoryResponse {
  user_id: string;
  entries: RatchetIdentityHistoryEntry[];
  history_complete: boolean;
  address_scoped?: boolean | null;
}

export interface PublishedIdentityHistory {
  identity_keys: string[];
  entries: PublishedIdentityEntry[];
  history_complete: boolean;
  address_scoped?: boolean;
}

export async function fetch_published_identity_history(
  username: string,
  email?: string,
  address_scope = false,
): Promise<PublishedIdentityHistory | null> {
  const params = lookup_params(email, address_scope);
  const path = `/crypto/v1/ratchet/prekey-bundle/${encodeURIComponent(username)}/history${params}`;

  if (is_recent_ratchet_miss(path)) return null;

  const response = await api_client.get<RatchetIdentityHistoryResponse>(path);

  note_ratchet_lookup(path, response.status);

  if (response.error || !response.data) {
    return null;
  }

  const entries = Array.isArray(response.data.entries)
    ? response.data.entries
    : [];

  return {
    identity_keys: entries
      .map((entry) => entry?.kem_identity_key)
      .filter(
        (key): key is string => typeof key === "string" && key.length > 0,
      ),
    entries: entries.map((entry) => ({
      kem_identity_key: text_or_null(entry?.kem_identity_key),
      first_published_at: text_or_null(entry?.first_published_at),
      last_published_at: text_or_null(entry?.last_published_at),
    })),
    history_complete: response.data.history_complete === true,
    ...(response.data.address_scoped === true ? { address_scoped: true } : {}),
  };
}

function text_or_null(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

export interface UploadPrekeyBundleResult {
  ok: boolean;
  code?: string;
  error_message?: string;
}

export async function upload_prekey_bundle(
  vault: EncryptedVault,
  owner_user_id: string | null = capture_publish_owner(),
): Promise<boolean> {
  return (await upload_prekey_bundle_result(vault, owner_user_id)).ok;
}

let deferred_publish_unsubscribe: (() => void) | null = null;

function schedule_deferred_publish(): void {
  if (deferred_publish_unsubscribe) return;

  let armed = false;
  const owner_user_id = capture_publish_owner();

  const unsubscribe = on_keys_ready(() => {
    if (!armed || !get_passphrase_from_memory()) return;

    deferred_publish_unsubscribe?.();
    deferred_publish_unsubscribe = null;

    const vault = get_vault_from_memory();

    if (!vault || capture_publish_owner() !== owner_user_id) return;

    void import("./ensure_ratchet_keys")
      .then(({ server_vault_holds_publish_keys }) =>
        server_vault_holds_publish_keys(vault),
      )
      .then((held) =>
        held ? upload_prekey_bundle_result(vault, owner_user_id) : undefined,
      )
      .catch(() => undefined);
  });

  deferred_publish_unsubscribe = unsubscribe;
  armed = true;
}

export function has_deferred_prekey_publish(): boolean {
  return deferred_publish_unsubscribe !== null;
}

export async function upload_prekey_bundle_result(
  vault: EncryptedVault,
  owner_user_id: string | null = capture_publish_owner(),
): Promise<UploadPrekeyBundleResult> {
  const identity_public = vault.ratchet_identity_public;
  const signed_prekey_public = vault.ratchet_signed_prekey_public;

  if (!identity_public || !signed_prekey_public) return { ok: false };

  const passphrase = get_passphrase_from_memory();
  let signature: string;
  let account_fields: Record<string, string> = {};

  if (vault.identity_key && !passphrase) {
    schedule_deferred_publish();

    return { ok: false, code: "deferred" };
  }

  if (vault.identity_key && passphrase) {
    await load_openpgp();

    try {
      ({ signature, account_fields } = await sign_prekey_bundle_upload(
        vault,
        passphrase,
        identity_public,
        signed_prekey_public,
      ));
    } catch {
      return { ok: false, code: "signing_failed" };
    }
  } else if (is_signed_ratchet_keys_required()) {
    return { ok: false, code: "unsigned_refused" };
  } else {
    signature = await legacy_prekey_signature(
      identity_public,
      signed_prekey_public,
    );
  }

  if (!(await publish_owner_is_current(owner_user_id))) {
    return { ok: false, code: "owner_changed" };
  }

  const response = await api_client.put("/crypto/v1/ratchet/prekey-bundle", {
    kem_identity_key: identity_public,
    signed_prekey: signed_prekey_public,
    signed_prekey_signature: signature,
    one_time_prekeys: [],
    pq_kem_public_key: vault.ratchet_pq_identity_public ?? null,
    ...account_fields,
  });

  note_account_bound_upload(account_fields, !response.error, identity_public);

  return {
    ok: !response.error,
    code: response.code,
    error_message: response.error,
  };
}
