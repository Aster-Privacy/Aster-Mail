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
import { SENDER_HISTORY_PREFIX } from "./storage_key_names";
import {
  fetch_prekey_bundle,
  fetch_published_identity_history,
  fetch_ratchet_identity,
  type PublishedIdentityHistory,
} from "./ratchet_prekey_bundle";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { verify_address_entry } from "./address_identity_entry";
import {
  owned_entry_keys,
  type OwnedEntryKeys,
} from "./address_entry_owner_binding";
import {
  history_standing,
  published_at_us,
  received_at_us,
  standing_confirms,
  type SenderKeyStanding,
} from "./sender_key_retirement";
import {
  dismiss_peer_identity_event,
  get_message_sender_identity,
  record_message_sender_identity,
  record_peer_identity_event,
  type SenderIdentityStatus,
} from "./ratchet_verification_status";
import {
  MAX_REMEMBERED_IDENTITIES,
  adopt_endorsed_identity_in_lock,
  lookup_identity_pin_record,
  open_pin_contact,
  read_sender_history,
} from "./ratchet_identity_pin";
import { is_settled, settled_value } from "./ratchet_pin_records";
import { base64_to_array, compute_hash } from "./key_manager_core";
import { is_address_identity_mode_enabled } from "./crypto_enforcement_policy";
import { owner_pin_admits, owner_pin_keeps } from "./owner_pin_gate";
import {
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { type LookupResult, PeerLookupCache } from "./sender_lookup_cache";

import { trim_map_to_size } from "@/lib/bounded_map";
import { extract_username_from_email } from "@/services/api/keys";

const PUBLISHED_CACHE_TTL_MS = 5 * 60 * 1000;
const FAILED_LOOKUP_TTL_MS = 30 * 1000;

interface SenderPeer {
  address: string;
  slot: ContactSlot | null;
}

const MAX_PEER_CACHE = 2000;
const refresh_cache = new Map<string, number>();

interface AddressEntryKeys extends OwnedEntryKeys {
  failed?: boolean;
}

interface DirectoryAnswer<T> {
  answer: T | null;
  unfinished: boolean;
}

const published_lookups = new PeerLookupCache<DirectoryAnswer<string>>(
  PUBLISHED_CACHE_TTL_MS,
  FAILED_LOOKUP_TTL_MS,
  MAX_PEER_CACHE,
);
const history_lookups = new PeerLookupCache<
  DirectoryAnswer<PublishedIdentityHistory>
>(PUBLISHED_CACHE_TTL_MS, FAILED_LOOKUP_TTL_MS, MAX_PEER_CACHE);
const address_entry_lookups = new PeerLookupCache<AddressEntryKeys>(
  PUBLISHED_CACHE_TTL_MS,
  FAILED_LOOKUP_TTL_MS,
  MAX_PEER_CACHE,
);

export class SenderIdentityUnverifiedError extends Error {
  readonly sender_email: string;
  readonly status: SenderIdentityStatus;

  constructor(sender_email: string, status: SenderIdentityStatus) {
    super(`sender identity ${status} for ${sender_email}`);
    this.name = "SenderIdentityUnverifiedError";
    this.sender_email = sender_email;
    this.status = status;
  }
}

export class AccountBindingRefusedError extends SenderIdentityUnverifiedError {
  constructor(sender_email: string) {
    super(sender_email, "mismatch");
    this.name = "AccountBindingRefusedError";
  }
}

async function resolve_sender_peer(sender_email: string): Promise<SenderPeer> {
  const address = sender_email.trim().toLowerCase();

  return {
    address,
    slot: await open_pin_contact(address).catch(() => null),
  };
}

type RememberOutcome = "stored" | "present" | "refused";

async function remember_identity(
  peer: SenderPeer,
  identity_key: string,
  persist: boolean,
): Promise<RememberOutcome> {
  const slot = peer.slot;

  if (!slot || !identity_key) return "refused";

  try {
    return await with_contact_lock(slot, async () => {
      const continuity = await resolve_continuity(peer, identity_key);

      if (continuity !== "known" && continuity !== "new") return "refused";

      const history = await read_sender_history(slot);

      if (!is_settled(history)) {
        return "refused";
      }

      const remembered = settled_value(history) ?? [];

      if (remembered.includes(identity_key)) return "present";
      if (!persist) return "stored";

      await write_contact_entry(
        SENDER_HISTORY_PREFIX,
        slot,
        [identity_key, ...remembered].slice(0, MAX_REMEMBERED_IDENTITIES),
      );

      return "stored";
    });
  } catch {
    return "refused";
  }
}

async function resolve_published_answer(
  peer: string,
): Promise<DirectoryAnswer<string>> {
  const username = extract_username_from_email(peer);

  if (!username) return { answer: null, unfinished: false };

  return published_lookups.get(peer, async () => {
    try {
      const identity = await fetch_ratchet_identity(username, peer);
      const key = identity?.kem_identity_key ?? null;
      const answer = key
        ? key
        : ((await fetch_prekey_bundle(username, peer))?.kem_identity_key ??
          null);

      return { value: { answer, unfinished: false }, failed: false };
    } catch (error) {
      return { value: unanswered(error), failed: true };
    }
  });
}

function unanswered(error: unknown): { answer: null; unfinished: boolean } {
  return {
    answer: null,
    unfinished: error instanceof RatchetLookupUnavailableError,
  };
}

async function resolve_published_identity(
  peer: string,
): Promise<string | null> {
  return (await resolve_published_answer(peer)).answer;
}

async function resolve_history_answer(
  peer: string,
): Promise<DirectoryAnswer<PublishedIdentityHistory>> {
  const username = extract_username_from_email(peer);

  if (!username) return { answer: null, unfinished: false };

  return history_lookups.get(peer, async () => {
    try {
      const answer = await fetch_published_identity_history(username, peer);

      return { value: { answer, unfinished: false }, failed: answer === null };
    } catch (error) {
      return { value: unanswered(error), failed: true };
    }
  });
}

async function resolve_published_history(
  peer: string,
): Promise<PublishedIdentityHistory | null> {
  return (await resolve_history_answer(peer)).answer;
}

async function resolve_address_entry_keys(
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

function address_entry_keys(keys: AddressEntryKeys): string[] {
  return [
    ...(keys.current ? [keys.current] : []),
    ...keys.entries.flatMap((entry) =>
      entry.kem_identity_key ? [entry.kem_identity_key] : [],
    ),
  ];
}

async function key_standing(
  peer: string,
  identity_key: string,
  received_at: number | null,
): Promise<SenderKeyStanding> {
  if ((await resolve_published_identity(peer)) === identity_key) {
    return "current";
  }

  const history = await resolve_published_history(peer);
  const account = history_standing(
    identity_key,
    history?.entries ?? [],
    received_at,
  );

  if (account !== "unlisted") return account;

  const address = await resolve_address_entry_keys(peer);

  if (address.current === identity_key) return "current";

  const scoped = history_standing(identity_key, address.entries, received_at);

  if (scoped !== "unlisted") return scoped;

  if (address.unproven?.includes(identity_key)) return "unavailable";

  return history && !address.failed ? "unlisted" : "unavailable";
}

export async function sender_key_standing(
  sender_email: string,
  sender_identity_key: string,
  sent_at: number | undefined,
): Promise<SenderKeyStanding> {
  if (!sender_email.includes("@") || !sender_identity_key) {
    return "unavailable";
  }

  return key_standing(
    sender_email.trim().toLowerCase(),
    sender_identity_key,
    received_at_us(sent_at),
  );
}

export async function sender_key_first_published_us(
  sender_email: string,
  sender_identity_key: string,
): Promise<number | null> {
  if (!sender_email.includes("@") || !sender_identity_key) return null;

  const peer = sender_email.trim().toLowerCase();
  const is_own = (entry: { kem_identity_key: string | null }) =>
    entry.kem_identity_key === sender_identity_key;
  const history = await resolve_published_history(peer);
  let own = (history?.entries ?? []).filter(is_own);

  if (own.length === 0) {
    own = (await resolve_address_entry_keys(peer)).entries.filter(is_own);
  }

  const times = own.map((entry) => published_at_us(entry.first_published_at));

  if (times.length === 0 || times.some((time) => time === null)) return null;

  return Math.min(...(times as number[]));
}

function claim_directory_refresh(peer: string): boolean {
  const last = refresh_cache.get(peer);

  if (last !== undefined && Date.now() - last < PUBLISHED_CACHE_TTL_MS) {
    return false;
  }

  refresh_cache.set(peer, Date.now());
  trim_map_to_size(refresh_cache, MAX_PEER_CACHE);

  return true;
}

async function resolve_directory_status(
  peer: SenderPeer,
  sender_identity_key: string,
  refresh: boolean,
  received_at: number | null,
  persist: boolean,
): Promise<SenderIdentityStatus> {
  if (refresh) forget_peer_lookups(peer.address);

  const standing = await key_standing(
    peer.address,
    sender_identity_key,
    received_at,
  );

  if (standing_confirms(standing)) {
    return (await owner_pin_admits(peer, sender_identity_key, standing)) &&
      (await remember_identity(peer, sender_identity_key, persist)) !==
        "refused"
      ? "verified"
      : "unverified";
  }

  if (standing !== "unlisted") return "unverified";

  return (await resolve_published_history(peer.address))?.history_complete
    ? "mismatch"
    : "unverified";
}

export type SenderIdentityContinuity =
  "known" | "new" | "changed" | "superseded" | "unreadable";

async function resolve_continuity(
  peer: SenderPeer,
  sender_identity_key: string,
): Promise<SenderIdentityContinuity> {
  const slot = peer.slot;

  if (!slot) return "unreadable";

  try {
    const pinned = await lookup_identity_pin_record(peer.address);

    if (pinned === "unreadable") return "unreadable";

    const history = await read_sender_history(slot);

    if (!is_settled(history)) {
      return "unreadable";
    }

    const remembered = settled_value(history) ?? [];

    if (pinned) {
      if (pinned.rotated) return "changed";

      const fingerprint = await compute_hash(
        base64_to_array(sender_identity_key),
      );

      if (pinned.fingerprint === fingerprint) return "known";

      return remembered.includes(sender_identity_key)
        ? "superseded"
        : "changed";
    }

    if (remembered.includes(sender_identity_key)) return "known";

    return remembered.length > 0 ? "changed" : "new";
  } catch {
    return "unreadable";
  }
}

export async function check_sender_identity_continuity(
  sender_email: string,
  sender_identity_key: string,
): Promise<SenderIdentityContinuity> {
  if (!sender_email || !sender_identity_key) return "unreadable";

  return resolve_continuity(
    await resolve_sender_peer(sender_email),
    sender_identity_key,
  );
}

async function is_endorsed_by_known_key(
  peer: SenderPeer,
  sender_identity_key: string,
  endorsers: string[],
): Promise<boolean> {
  if (!peer.slot || endorsers.length === 0) return false;

  const pinned = await lookup_identity_pin_record(peer.address);

  if (pinned === "unreadable") return false;

  if (
    pinned?.rotated &&
    pinned.fingerprint !==
      (await compute_hash(base64_to_array(sender_identity_key)))
  ) {
    return false;
  }

  if (pinned && !pinned.rotated) {
    for (const endorser of endorsers) {
      if (
        (await compute_hash(base64_to_array(endorser))) === pinned.fingerprint
      ) {
        return true;
      }
    }

    return false;
  }

  const history = await read_sender_history(peer.slot);

  if (!is_settled(history)) return false;

  const remembered = settled_value(history) ?? [];

  return endorsers.some((endorser) => remembered.includes(endorser));
}

export async function accept_endorsed_sender_rotation(
  sender_email: string,
  sender_identity_key: string,
  persist: boolean,
): Promise<boolean> {
  if (!sender_email || !sender_identity_key) return false;
  if (!is_address_identity_mode_enabled()) return false;

  const peer = await resolve_sender_peer(sender_email);
  const slot = peer.slot;
  const username = extract_username_from_email(peer.address);

  if (!slot || !username) return false;

  try {
    const entry = await fetch_ratchet_identity(username, peer.address, true);

    if (
      !entry ||
      entry.address_scoped !== true ||
      entry.kem_identity_key !== sender_identity_key
    ) {
      return false;
    }

    const verification = verify_address_entry(peer.address, entry);

    if (!verification.valid) return false;

    const accepted = await with_contact_lock(slot, async () => {
      if (
        !(await is_endorsed_by_known_key(
          peer,
          sender_identity_key,
          verification.endorsers,
        ))
      ) {
        return null;
      }

      if (!persist) return "ok";

      const adopted = await adopt_endorsed_identity_in_lock(
        slot,
        sender_identity_key,
      );

      if (!adopted) return null;

      const history = await read_sender_history(slot);
      const remembered = settled_value(history) ?? [];

      if (!remembered.includes(sender_identity_key)) {
        await write_contact_entry(
          SENDER_HISTORY_PREFIX,
          slot,
          [sender_identity_key, ...remembered].slice(
            0,
            MAX_REMEMBERED_IDENTITIES,
          ),
        );
      }

      return adopted;
    });

    if (accepted === "rotated") {
      record_peer_identity_event(peer.address, "rotated");
    } else if (accepted && persist) {
      dismiss_peer_identity_event(peer.address);
    }

    return accepted !== null;
  } catch {
    return false;
  }
}

async function is_remembered(
  peer: SenderPeer,
  sender_identity_key: string,
): Promise<boolean> {
  if (!peer.slot) return false;

  const history = await read_sender_history(peer.slot).catch(() => null);

  return Boolean(
    history &&
    history.state === "found" &&
    history.value.includes(sender_identity_key),
  );
}

export async function has_received_sender_identity(
  sender_email: string,
  sender_identity_key: string,
): Promise<boolean> {
  if (!sender_email || !sender_identity_key) return false;

  return is_remembered(
    await resolve_sender_peer(sender_email),
    sender_identity_key,
  );
}

export async function is_sender_identity_published(
  sender_email: string,
  sender_identity_key: string,
): Promise<boolean> {
  if (!sender_email || !sender_identity_key) return false;

  const peer = sender_email.trim().toLowerCase();

  if ((await resolve_published_identity(peer)) === sender_identity_key) {
    return true;
  }

  const published_history = await resolve_published_history(peer);

  if (published_history?.identity_keys.includes(sender_identity_key)) {
    return true;
  }

  return address_entry_keys(await resolve_address_entry_keys(peer)).includes(
    sender_identity_key,
  );
}

export async function is_sender_check_unfinished(
  sender_email: string,
  sender_identity_key: string,
): Promise<boolean> {
  if (!sender_email || !sender_identity_key) return false;

  const peer = await resolve_sender_peer(sender_email);

  if (!(await resolve_published_answer(peer.address)).unfinished) return false;
  if (!(await resolve_history_answer(peer.address)).unfinished) return false;

  const listed = await resolve_address_entry_keys(peer.address);
  const continuity = await resolve_continuity(peer, sender_identity_key);

  return (
    address_entry_keys(listed).length === 0 &&
    (continuity === "new" || continuity === "known") &&
    (await owner_pin_keeps(peer, sender_identity_key))
  );
}

export async function authenticate_sender_identity(
  sender_email: string,
  sender_identity_key: string,
  sent_at?: number,
  persist = true,
): Promise<SenderIdentityStatus> {
  if (!sender_email || !sender_identity_key) return "unverified";

  const peer = await resolve_sender_peer(sender_email);
  const continuity = await resolve_continuity(peer, sender_identity_key);

  const remembered =
    continuity === "known" && (await is_remembered(peer, sender_identity_key));

  if (remembered && (await owner_pin_keeps(peer, sender_identity_key))) {
    return "verified";
  }

  const received_at = received_at_us(sent_at);
  let status = await resolve_directory_status(
    peer,
    sender_identity_key,
    false,
    received_at,
    persist,
  );

  if (status !== "verified" && claim_directory_refresh(peer.address)) {
    status = await resolve_directory_status(
      peer,
      sender_identity_key,
      true,
      received_at,
      persist,
    );
  }

  return remembered && status === "mismatch" ? "unverified" : status;
}

export function note_message_sender_identity(message_key: string): void {
  if (!message_key || get_message_sender_identity(message_key) !== null) return;

  record_message_sender_identity(message_key, "unverified");
}

function forget_peer_lookups(peer: string): void {
  published_lookups.forget(peer);
  history_lookups.forget(peer);
  address_entry_lookups.forget(peer);
}

export function clear_sender_identity_authentication_cache(): void {
  published_lookups.clear();
  history_lookups.clear();
  address_entry_lookups.clear();
  refresh_cache.clear();
}
