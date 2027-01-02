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
import type { EncryptedVault } from "./key_manager_core";

import { xchacha20poly1305 } from "@noble/ciphers/chacha.js";
import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64, base64_to_array } from "./base64";
import { merge_mail_legacy_retired_marker } from "./mail_legacy_retirement";
import { merge_retired_storage_hashes } from "./retired_storage_hashes";
import { zero_uint8_array } from "./secure_memory";
import { merge_server_known_ids } from "./server_known_keys";

import { merge_format_retirements } from "@/services/format_retirement/record";

const MARKERS_DOMAIN = "aster-vault-markers-v1";
const NONCE_BYTES = 24;

export type VaultMarkers = Pick<
  EncryptedVault,
  | "format_retirements"
  | "mail_legacy_retired"
  | "retired_storage_kek_ids"
  | "retired_storage_key_hashes"
  | "server_known_kek_ids"
  | "escrow_format"
  | "ratchet_state_v2"
  | "prekey_seal_migrated"
>;

const encoder = new TextEncoder();

function markers_key(storage_key: string): Uint8Array {
  return hmac(
    sha256,
    encoder.encode(storage_key),
    encoder.encode(MARKERS_DOMAIN),
  );
}

function markers_owner(user_id: string): Uint8Array {
  return encoder.encode(JSON.stringify([MARKERS_DOMAIN, user_id]));
}

function markers_of(vault: VaultMarkers): VaultMarkers {
  return {
    format_retirements: vault.format_retirements,
    mail_legacy_retired: vault.mail_legacy_retired,
    retired_storage_kek_ids: vault.retired_storage_kek_ids,
    retired_storage_key_hashes: vault.retired_storage_key_hashes,
    server_known_kek_ids: vault.server_known_kek_ids,
    escrow_format: vault.escrow_format,
    ratchet_state_v2: vault.ratchet_state_v2,
    prekey_seal_migrated: vault.prekey_seal_migrated,
  };
}

export function seal_vault_markers(
  user_id: string,
  storage_key: string,
  vault: VaultMarkers,
): string {
  const key = markers_key(storage_key);
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_BYTES));

  try {
    const sealed = xchacha20poly1305(
      key,
      nonce,
      markers_owner(user_id),
    ).encrypt(encoder.encode(JSON.stringify(markers_of(vault))));
    const packed = new Uint8Array(NONCE_BYTES + sealed.length);

    packed.set(nonce, 0);
    packed.set(sealed, NONCE_BYTES);

    return array_to_base64(packed);
  } finally {
    zero_uint8_array(key);
  }
}

export function open_vault_markers(
  user_id: string,
  storage_key: string | undefined,
  sealed: unknown,
): VaultMarkers | null {
  if (!storage_key || typeof sealed !== "string") return null;

  const key = markers_key(storage_key);

  try {
    const packed = base64_to_array(sealed);
    const opened = xchacha20poly1305(
      key,
      packed.slice(0, NONCE_BYTES),
      markers_owner(user_id),
    ).decrypt(packed.slice(NONCE_BYTES));
    const parsed: unknown = JSON.parse(new TextDecoder().decode(opened));

    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as VaultMarkers)
      : null;
  } catch {
    return null;
  } finally {
    zero_uint8_array(key);
  }
}

export function with_vault_markers<T extends VaultMarkers>(
  vault: T,
  markers: VaultMarkers,
): T {
  const next: T = { ...vault };
  const retirements = merge_format_retirements(
    vault.format_retirements,
    markers.format_retirements,
  );
  const mail_retired = merge_mail_legacy_retired_marker(
    vault.mail_legacy_retired,
    markers.mail_legacy_retired,
  );
  const hashes = merge_retired_storage_hashes(
    markers as EncryptedVault,
    vault as unknown as EncryptedVault,
  );

  if (retirements) next.format_retirements = retirements;
  if (mail_retired) next.mail_legacy_retired = mail_retired;
  if (hashes) next.retired_storage_key_hashes = hashes;

  for (const field of [
    "retired_storage_kek_ids",
    "server_known_kek_ids",
  ] as const) {
    const ids = merge_server_known_ids(vault[field], markers[field] ?? []);

    if (ids.length > 0) next[field] = ids;
  }

  const escrow_format = Math.max(
    vault.escrow_format ?? 0,
    markers.escrow_format ?? 0,
  );

  if (escrow_format > 0) next.escrow_format = escrow_format;
  if (markers.ratchet_state_v2 === true) next.ratchet_state_v2 = true;
  if (markers.prekey_seal_migrated === true) next.prekey_seal_migrated = true;

  return next;
}
