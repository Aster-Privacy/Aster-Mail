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
import { drop_expired_entries, trim_map_to_size } from "@/lib/bounded_map";
import {
  discover_external_key,
  get_recipient_public_key,
  extract_username_from_email,
  is_internal_email,
} from "@/services/api/keys";
import { is_recipient_controlled_key } from "@/services/opportunistic_key_trust";
import { derive_public_keys_from_private } from "@/services/crypto/key_manager_pgp_messages";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  is_known_own_address,
  read_own_identity_keys,
} from "@/services/crypto/own_identity_keys";
import { refresh_own_keys_once } from "@/services/crypto/own_key_refresh";
import {
  check_owner_key_pin,
  lookup_owner_key_pin,
  open_pin_contact,
  owner_key_fingerprint,
} from "@/services/crypto/ratchet_identity_pin";
import {
  get_message_sender_identity,
  record_message_sender_identity,
  record_peer_identity_event,
} from "@/services/crypto/ratchet_verification_status";
import { is_owner_verified_by_hand } from "@/services/crypto/owner_pin_order";
import { load_owner_pin } from "@/services/crypto/ratchet_pin_records";
import { claim_rotation_notice } from "@/services/crypto/rotation_notice";

const RESOLVER_CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_RESOLVER_CACHE = 1000;
const resolver_cache = new Map<
  string,
  { keys: string[]; previous_keys: string[]; timestamp: number }
>();
let resolver_epoch = 0;

export function clear_sender_verification_cache(): void {
  resolver_epoch++;
  resolver_cache.clear();
}

function read_entry(
  email: string,
): { keys: string[]; previous_keys: string[] } | null {
  const entry = resolver_cache.get(email.toLowerCase());

  if (!entry) return null;

  if (Date.now() - entry.timestamp > RESOLVER_CACHE_TTL_MS) {
    resolver_cache.delete(email.toLowerCase());

    return null;
  }

  return entry;
}

function read_cache(email: string): string[] | null {
  return read_entry(email)?.keys ?? null;
}

function write_cache(
  email: string,
  keys: string[],
  previous_keys: string[] = [],
): void {
  resolver_cache.set(email.toLowerCase(), {
    keys,
    previous_keys,
    timestamp: Date.now(),
  });

  if (resolver_cache.size > MAX_RESOLVER_CACHE) {
    drop_expired_entries(resolver_cache, RESOLVER_CACHE_TTL_MS);
    trim_map_to_size(resolver_cache, MAX_RESOLVER_CACHE);
  }
}

export async function resolve_sender_verification_keys(
  sender_email: string,
): Promise<string[]> {
  if (!sender_email) return [];

  const cached = read_cache(sender_email);

  if (cached) return cached;

  if (!is_internal_email(sender_email)) {
    write_cache(sender_email, []);

    return [];
  }

  const username = extract_username_from_email(sender_email);

  if (!username) return [];

  const epoch = resolver_epoch;

  try {
    const response = await get_recipient_public_key(username, sender_email);

    if (response.error || !response.data?.public_key) {
      if (response.status === 404 && epoch === resolver_epoch) {
        write_cache(sender_email, []);
      }

      return [];
    }

    const keys = [response.data.public_key];
    const previous_keys = (response.data.previous_public_keys ?? []).filter(
      (key) => typeof key === "string" && key.length > 0,
    );

    if (epoch === resolver_epoch) {
      write_cache(sender_email, keys, previous_keys);
    }

    return keys;
  } catch {
    return [];
  }
}

async function resolve_sender_previous_keys(
  sender_email: string,
): Promise<string[]> {
  if (!sender_email || !is_internal_email(sender_email)) return [];

  if (!read_entry(sender_email)) {
    await resolve_sender_verification_keys(sender_email);
  }

  return read_entry(sender_email)?.previous_keys ?? [];
}

async function is_own_sender(
  sender_email: string,
  sender_keys: string[],
): Promise<boolean> {
  try {
    let own = await read_own_identity_keys(get_vault_from_memory());

    if (!own.current || sender_keys.length === 0) return false;

    const served = await owner_key_fingerprint(sender_keys[0]);

    for (const key of sender_keys) {
      if ((await owner_key_fingerprint(key)) !== served) return false;
    }

    const pinned = await lookup_owner_key_pin(
      sender_email.trim().toLowerCase(),
    );
    const is_pinned_to_own_key =
      pinned !== null &&
      pinned !== "unreadable" &&
      !pinned.conflict &&
      own.fingerprints.has(pinned.fingerprint);

    if (!is_pinned_to_own_key && !(await is_known_own_address(sender_email))) {
      return false;
    }

    if (own.fingerprints.has(served)) return true;
    if (!(await refresh_own_keys_once(served))) return false;

    own = await read_own_identity_keys(get_vault_from_memory());

    return own.fingerprints.has(served);
  } catch {
    return false;
  }
}

export function own_signature_check<Status extends string>(
  own_private_keys: string[],
  verify: (keys: string[]) => Promise<Status>,
): () => Promise<boolean> {
  return async () => {
    const own_keys = await derive_public_keys_from_private(own_private_keys);

    return own_keys.length > 0 && (await verify(own_keys)) === "verified";
  };
}

export async function verify_with_sender_key_history<Status extends string>(
  sender_email: string,
  sender_keys: string[],
  verify: (keys: string[]) => Promise<Status>,
  is_own_signature: () => Promise<boolean>,
): Promise<Status | "verified" | "no_keys"> {
  const first = await verify(sender_keys);

  if (first === "verified" || sender_keys.length === 0) return first;

  const previous_keys = await resolve_sender_previous_keys(sender_email);

  if (previous_keys.length === 0) return first;
  if ((await verify(previous_keys)) !== "verified") return first;

  return (await is_own_sender(sender_email, sender_keys)) &&
    (await is_own_signature())
    ? "verified"
    : "no_keys";
}

export async function resolve_inline_pgp_sender_keys(
  sender_email: string,
): Promise<string[]> {
  if (!sender_email) return [];

  if (is_internal_email(sender_email)) {
    return resolve_sender_verification_keys(sender_email);
  }

  try {
    const response = await discover_external_key(sender_email);

    return is_recipient_controlled_key(response.data)
      ? [response.data.public_key]
      : [];
  } catch {
    return [];
  }
}

export function drop_sender_verification<Envelope>(
  envelope: Envelope,
): Envelope {
  if (envelope && typeof envelope === "object") {
    delete (envelope as Record<string, unknown>).sender_verification;
  }

  return envelope;
}

export type SenderKeyTrust = "trusted" | "changed" | "unavailable";

export async function check_sender_key_trust(
  sender_email: string,
  keys: string[],
): Promise<SenderKeyTrust> {
  const sender = sender_email.trim().toLowerCase();

  if (!sender || keys.length === 0) return "unavailable";

  try {
    for (const key of keys) {
      const status = await check_owner_key_pin(
        sender,
        key,
        undefined,
        true,
        "mail",
      );

      if (status === "changed") return "changed";
      if (status === "unknown") return "unavailable";
    }
  } catch {
    return "unavailable";
  }

  return "trusted";
}

async function is_unconfirmed_mail_key(sender_email: string) {
  try {
    const slot = await open_pin_contact(sender_email.trim().toLowerCase());

    if (!slot) return false;

    const read = await load_owner_pin(slot);

    if (read.state !== "found") return read.state !== "absent";

    const { from_mail, confirmed, fingerprint } = read.value;

    if (from_mail !== true || confirmed === true) return false;

    return !(await is_owner_verified_by_hand(slot, fingerprint));
  } catch {
    return false;
  }
}

function note_first_contact_sender(message_key: string | undefined): void {
  if (!message_key || get_message_sender_identity(message_key)) return;

  record_message_sender_identity(message_key, "first_contact");
}

export async function settle_sender_verification<Status extends string>(
  sender_email: string,
  keys: string[],
  verification: Status,
  is_own_signature: () => Promise<boolean>,
  message_key?: string,
): Promise<Status | "no_keys" | "unknown"> {
  if (verification !== "verified") return verification;

  const is_own_mail = async () =>
    (await is_own_sender(sender_email, keys)) && (await is_own_signature());

  if (await is_known_own_address(sender_email)) {
    return (await is_own_mail()) ? verification : "no_keys";
  }

  const trust = await check_sender_key_trust(sender_email, keys);

  if (trust === "trusted") {
    if (!(await is_unconfirmed_mail_key(sender_email))) return verification;
    if (await is_own_mail()) return verification;
    note_first_contact_sender(message_key);

    return "unknown";
  }
  if (await is_own_mail()) return verification;
  if (
    trust === "changed" &&
    claim_rotation_notice(sender_email, keys.join("\n"))
  ) {
    record_peer_identity_event(sender_email, "rotated");
  }

  return "no_keys";
}
