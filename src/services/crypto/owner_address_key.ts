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
import { get_recipient_public_key } from "../api/keys";

import {
  is_entry_signed_by_owner,
  owned_entry_keys,
  type OwnedEntryKeys,
} from "./address_entry_owner_binding";
import { verify_address_entry } from "./address_identity_entry";
import { base64_to_array, compute_hash } from "./key_manager_core";
import {
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  owner_key_fingerprint,
  read_recipient_pins,
} from "./ratchet_identity_pin";
import {
  fetch_published_identity_history,
  fetch_ratchet_identity,
} from "./ratchet_prekey_bundle";
import { type LookupResult, PeerLookupCache } from "./sender_lookup_cache";

import { extract_username_from_email } from "@/services/api/keys";

const SIGNED_KEY_TTL_MS = 5 * 60 * 1000;
const FAILED_LOOKUP_TTL_MS = 30 * 1000;
const MAX_PEERS = 2000;

interface SignedAddressKey {
  identity_key: string;
  owner_fingerprint: string;
}

interface AddressEntryKeys extends OwnedEntryKeys {
  failed?: boolean;
}

const address_entry_lookups = new PeerLookupCache<AddressEntryKeys>(
  SIGNED_KEY_TTL_MS,
  FAILED_LOOKUP_TTL_MS,
  MAX_PEERS,
);
const signed_key_lookups = new PeerLookupCache<SignedAddressKey | null>(
  SIGNED_KEY_TTL_MS,
  FAILED_LOOKUP_TTL_MS,
  MAX_PEERS,
);

async function fetch_signed_address_key(
  address: string,
  username: string,
): Promise<SignedAddressKey | null> {
  const entry = await fetch_ratchet_identity(username, address, true);

  if (entry?.address_scoped !== true) return null;
  if (!verify_address_entry(address, entry).valid) return null;

  const owner_public_key = (await get_recipient_public_key(username, address))
    .data?.public_key;

  if (
    !owner_public_key ||
    !(await is_entry_signed_by_owner(address, entry, owner_public_key))
  ) {
    return null;
  }

  return {
    identity_key: entry.kem_identity_key,
    owner_fingerprint: await owner_key_fingerprint(owner_public_key),
  };
}

function signed_address_key(
  address: string,
  username: string,
): Promise<SignedAddressKey | null> {
  return signed_key_lookups.get(address, async () => {
    try {
      const value = await fetch_signed_address_key(address, username);

      return { value, failed: value === null };
    } catch {
      return { value: null, failed: true };
    }
  });
}

export async function is_saved_owner_address_key(
  peer_email: string,
  identity_key: string,
): Promise<boolean> {
  const address = peer_email.trim().toLowerCase();
  const username = extract_username_from_email(address);

  if (!username || !identity_key) return false;

  try {
    const pinned = await lookup_identity_pin_record(address);

    if (!pinned || pinned === "unreadable") return false;
    if (pinned.rotated || pinned.address_rooted) return false;

    const owner = await lookup_owner_key_pin(address);

    if (!owner || owner === "unreadable") return false;
    if (owner.conflict || owner.late) return false;

    const fingerprint = await compute_hash(base64_to_array(identity_key));
    const saved = await read_recipient_pins(address);

    if (saved.health !== "settled" || saved.flagged || saved.change) {
      return false;
    }
    if (saved.retired?.includes(fingerprint)) return false;

    const signed = await signed_address_key(address, username);

    return (
      signed !== null &&
      signed.identity_key === identity_key &&
      signed.owner_fingerprint === owner.fingerprint
    );
  } catch {
    return false;
  }
}

export async function resolve_address_entry_keys(
  peer: string,
): Promise<AddressEntryKeys> {
  const none: AddressEntryKeys = { current: null, entries: [] };
  const username = extract_username_from_email(peer);

  if (!username) return none;

  return address_entry_lookups.get(
    peer,
    async (): Promise<LookupResult<AddressEntryKeys>> => {
      try {
        const entry = await fetch_ratchet_identity(username, peer, true);

        if (entry?.address_scoped !== true)
          return { value: none, failed: false };

        const { valid, endorsers } = verify_address_entry(peer, entry);

        if (!valid) return { value: none, failed: false };

        const history = await fetch_published_identity_history(
          username,
          peer,
          true,
        ).catch(() => undefined);
        const listed = history?.address_scoped === true ? history.entries : [];
        const keys = await owned_entry_keys(
          peer,
          username,
          entry,
          endorsers,
          listed,
        );
        const failed = history === undefined;

        return { value: { ...keys, failed }, failed };
      } catch {
        return { value: { ...none, failed: true }, failed: true };
      }
    },
  );
}

export function address_entry_keys(keys: AddressEntryKeys): string[] {
  return [
    ...(keys.current ? [keys.current] : []),
    ...keys.entries.flatMap((entry) =>
      entry.kem_identity_key ? [entry.kem_identity_key] : [],
    ),
  ];
}

export function forget_address_key_lookups(peer: string): void {
  signed_key_lookups.forget(peer);
  address_entry_lookups.forget(peer);
}

export function clear_address_key_lookups(): void {
  signed_key_lookups.clear();
  address_entry_lookups.clear();
}
