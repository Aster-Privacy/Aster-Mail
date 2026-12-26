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
import type { EncryptedVault } from "./key_manager";

import { bytesToHex } from "@noble/hashes/utils.js";

import { get_recipient_public_key } from "../api/keys";

import {
  address_entry_forms,
  entry_digest,
  type SignedAddressEntry,
} from "./address_identity_entry";
import { base64_to_array } from "./base64";
import { owner_signing_key } from "./handshake_keys/bundle_signing";
import {
  sign_cleartext,
  verify_prekey_signature_time,
  verify_ratchet_prekey_bundle_detailed,
} from "./key_manager_pgp_signing";
import { get_passphrase_from_memory } from "./memory_key_store";
import {
  check_owner_key_pin,
  type OwnerKeyPinStatus,
} from "./ratchet_identity_pin";
import { settled_lookup_miss } from "./ratchet_lookup_outcome";
import { fetch_ratchet_identity } from "./ratchet_prekey_bundle";
import { type PublishedIdentityEntry } from "./sender_key_retirement";

const OWNER_BINDING_LABEL = "aster/ratchet/address-owner/v1";

type EntryKeys = Omit<
  SignedAddressEntry,
  "address" | "signed_prekey_signature"
>;

type OwnedEntry = EntryKeys & { owner_signature?: string | null };
type AccountBundle = NonNullable<
  Awaited<ReturnType<typeof fetch_ratchet_identity>>
>;

export function address_owner_binding_text(
  form: string,
  keys: EntryKeys,
): string {
  return `${OWNER_BINDING_LABEL}\n${bytesToHex(entry_digest(OWNER_BINDING_LABEL, form, keys))}`;
}

export async function sign_entry_owner(
  vault: EncryptedVault,
  entry: SignedAddressEntry,
): Promise<string | null> {
  const passphrase = get_passphrase_from_memory();

  if (!passphrase || !vault.identity_key) return null;

  try {
    return await sign_cleartext(
      await owner_signing_key(vault),
      passphrase,
      address_owner_binding_text(entry.address, entry),
    );
  } catch {
    return null;
  }
}

export interface EntryOwnerVerdict {
  status: OwnerKeyPinStatus;
  owner_public_key: string;
  signed_at: number | null;
}

async function entry_owner_signature_time(
  pin_id: string,
  entry: OwnedEntry,
  owner_public_key: string,
): Promise<number | null> {
  if (!entry.owner_signature) return null;

  let armored: string;

  try {
    armored = new TextDecoder().decode(base64_to_array(entry.owner_signature));
  } catch {
    return null;
  }

  for (const form of address_entry_forms(pin_id)) {
    const signed_at = await verify_prekey_signature_time(
      address_owner_binding_text(form, entry),
      armored,
      owner_public_key,
    );

    if (signed_at !== null) return signed_at;
  }

  return null;
}

export async function is_entry_signed_by_owner(
  pin_id: string,
  entry: OwnedEntry,
  owner_public_key: string,
): Promise<boolean> {
  return (
    (await entry_owner_signature_time(pin_id, entry, owner_public_key)) !== null
  );
}

export async function verify_entry_owner(
  pin_id: string,
  username: string,
  entry: OwnedEntry,
): Promise<EntryOwnerVerdict | null> {
  if (!entry.owner_signature) return null;

  const owner_key = await get_recipient_public_key(username, pin_id);
  const owner_public_key = owner_key.data?.public_key;

  if (!owner_public_key) return null;

  const signed_at = await entry_owner_signature_time(
    pin_id,
    entry,
    owner_public_key,
  );

  if (signed_at === null) return null;

  const status = await check_owner_key_pin(
    pin_id,
    owner_public_key,
    entry.kem_identity_key,
    false,
  );

  return {
    status,
    owner_public_key,
    signed_at: signed_at > 0 ? signed_at : null,
  };
}

export type EntryOwnerStanding = "bound" | "unbound" | "replaced";

async function is_account_bundle_signed_by(
  account: AccountBundle,
  owner_public_key: string,
): Promise<boolean> {
  const verification = await verify_ratchet_prekey_bundle_detailed(
    account.signed_prekey_signature,
    account.kem_identity_key,
    account.signed_prekey,
    owner_public_key,
    account.pq_kem_public_key ?? null,
  );

  return verification.verdict === "verified";
}

export async function entry_owner_standing(
  pin_id: string,
  username: string,
  entry: OwnedEntry,
): Promise<EntryOwnerStanding> {
  if (!entry.owner_signature) return "unbound";

  const response = await get_recipient_public_key(username, pin_id);
  const published_key = response.data?.public_key;

  if (!published_key) {
    settled_lookup_miss(response);

    return "unbound";
  }

  const account = await fetch_ratchet_identity(username, pin_id);

  if (!account || account.address_scoped === true) return "unbound";

  const is_changed = async (owner_key: string): Promise<boolean> =>
    (await check_owner_key_pin(
      pin_id,
      owner_key,
      entry.kem_identity_key,
      false,
    )) === "changed";

  for (const owner_key of [
    published_key,
    ...(response.data?.previous_public_keys ?? []),
  ]) {
    if (!(await is_entry_signed_by_owner(pin_id, entry, owner_key))) continue;
    if (!(await is_account_bundle_signed_by(account, owner_key))) continue;
    if (!(await is_changed(owner_key))) return "bound";

    return owner_key === published_key || (await is_changed(published_key))
      ? "replaced"
      : "unbound";
  }

  return "unbound";
}

export interface OwnedEntryKeys {
  current: string | null;
  entries: PublishedIdentityEntry[];
  unproven?: string[];
}

export async function owned_entry_keys(
  pin_id: string,
  username: string,
  entry: OwnedEntry,
  endorsers: string[],
  listed: PublishedIdentityEntry[],
): Promise<OwnedEntryKeys> {
  const standing = await entry_owner_standing(pin_id, username, entry);

  if (standing === "replaced") return { current: null, entries: [] };

  const current = entry.kem_identity_key;
  const listed_keys = listed.flatMap(({ kem_identity_key }) =>
    kem_identity_key ? [kem_identity_key] : [],
  );

  if (standing === "unbound") {
    return { current: null, entries: [], unproven: [current, ...listed_keys] };
  }

  const proven = new Set([current, ...endorsers]);

  return {
    current,
    entries: listed.map((item) =>
      item.kem_identity_key && !proven.has(item.kem_identity_key)
        ? { ...item, kem_identity_key: current }
        : item,
    ),
    unproven: listed_keys.filter((key) => !proven.has(key)),
  };
}
