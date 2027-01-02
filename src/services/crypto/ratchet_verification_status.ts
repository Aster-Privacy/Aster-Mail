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
import {
  type RatchetPrekeySignatureFormat,
  type RatchetPrekeyVerdict,
} from "./key_manager_pgp_signing";
import { change_rank } from "./handshake_change_rank";
import { canonical_peer_address } from "./peer_address";

export type SenderIdentityStatus =
  "verified" | "first_contact" | "unproven" | "unverified" | "mismatch";

export type PeerIdentityEvent =
  "rotated" | "downgraded" | "untrusted" | "unreadable";

export type HandshakeChangeKind =
  "older_opening" | "lowered" | "unsigned" | "pq_stripped";

export interface PeerIdentityEventRecord {
  peer: string;
  event: PeerIdentityEvent;
  observed_at: number;
  change?: HandshakeChangeKind;
}

export interface BundleVerificationRecord {
  peer: string;
  verdict: RatchetPrekeyVerdict;
  format: RatchetPrekeySignatureFormat;
  strict: boolean;
  observed_at: number;
}

const MAX_TRACKED_PEERS = 512;
const MAX_TRACKED_MESSAGES = 512;

const bundle_records = new Map<string, BundleVerificationRecord>();
const message_records = new Map<string, SenderIdentityStatus>();
const unauthenticated_plaintexts = new Map<string, Set<string>>();
const unconfirmed_sender_plaintexts = new Map<string, Set<string>>();
const downgraded_plaintexts = new Map<string, Set<string>>();
const evicted_untrusted_plaintexts = new Set<string>();
const repeated_deliveries = new Set<string>();
const peer_identity_events = new Map<string, PeerIdentityEventRecord>();
const warned_peers = new Set<string>();

interface LaneDropState {
  seen_by: Set<string>;
  armed_by: Set<string>;
}

interface LaneArmHold {
  count: number;
  pending: Map<string, string>;
}

const MAX_LANE_DROP_VIEWERS = 16;
export const LANE_ARM_HOLD_MS = 120_000;
const lane_drops = new Map<string, LaneDropState>();
const lane_arm_holds = new Map<string, LaneArmHold>();
const peer_identity_listeners = new Set<() => void>();
const message_identity_listeners = new Set<() => void>();

function notify_message_identity_listeners(): void {
  message_identity_listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      return;
    }
  });
}

export function subscribe_message_sender_identity(
  listener: () => void,
): () => void {
  message_identity_listeners.add(listener);

  return () => {
    message_identity_listeners.delete(listener);
  };
}

function notify_peer_identity_listeners(): void {
  peer_identity_listeners.forEach((listener) => {
    try {
      listener();
    } catch {
      return;
    }
  });
}

const MAX_TRACKED_ALIASES = 2048;
const peer_aliases = new Map<string, string>();

function peer_key(peer: string): string {
  return canonical_peer_address(peer) ?? peer.trim().toLowerCase();
}

function event_key(peer: string): string {
  const lowered = peer_key(peer);

  return peer_aliases.get(lowered) ?? lowered;
}

export function note_peer_alias(peer: string, canonical_id: string): void {
  const lowered = peer_key(peer);

  if (!lowered || !canonical_id) return;

  peer_aliases.delete(lowered);
  peer_aliases.set(lowered, canonical_id);
  evict_oldest(peer_aliases, MAX_TRACKED_ALIASES);
}

function merged_change(
  previous: PeerIdentityEventRecord | undefined,
  event: PeerIdentityEvent,
  change: HandshakeChangeKind | undefined,
): { change?: HandshakeChangeKind } {
  if (event !== "downgraded") return {};

  const kept =
    previous?.event === "downgraded" &&
    change_rank(previous.change) > change_rank(change)
      ? previous.change
      : change;

  return kept ? { change: kept } : {};
}

export function record_peer_identity_event(
  peer: string,
  event: PeerIdentityEvent,
  change?: HandshakeChangeKind,
): void {
  const key = event_key(peer);

  if (!key) return;

  const previous = peer_identity_events.get(key);

  peer_identity_events.delete(key);
  peer_identity_events.set(key, {
    peer: key,
    event,
    observed_at: Date.now(),
    ...merged_change(previous, event, change),
  });

  evict_oldest(peer_identity_events, MAX_TRACKED_PEERS);

  if (import.meta.env.DEV) {
    console.warn(`ratchet peer identity ${event} for ${key}`);
  }

  notify_peer_identity_listeners();
}

export function record_peer_identity_event_once(
  peer: string,
  event: PeerIdentityEvent,
  change?: HandshakeChangeKind,
): boolean {
  const key = event_key(peer);

  const warned = `${event}:${change ?? ""}:${key}`;

  if (!key || warned_peers.has(warned)) return false;

  warned_peers.add(warned);
  evict_oldest(warned_peers, MAX_TRACKED_PEERS);
  record_peer_identity_event(key, event, change);

  return true;
}

export function note_unbound_opening(peer: string, known_sender = false): void {
  record_peer_identity_event_once(
    peer,
    "downgraded",
    known_sender ? "older_opening" : "unsigned",
  );
}

export function get_peer_identity_event(
  peer: string | null | undefined,
): PeerIdentityEventRecord | null {
  if (!peer) return null;

  return peer_identity_events.get(event_key(peer)) ?? null;
}

export function dismiss_peer_identity_event(peer: string): void {
  if (peer_identity_events.delete(event_key(peer))) {
    notify_peer_identity_listeners();
  }
}

export function note_lane_drop(peer: string): void {
  const key = event_key(peer);

  if (!key) return;

  const prior = lane_drops.get(key);
  const fresh = !prior || prior.armed_by.size > 0 || prior.seen_by.size > 0;

  lane_drops.delete(key);
  lane_drops.set(key, { seen_by: new Set(), armed_by: new Set() });
  evict_oldest(lane_drops, MAX_TRACKED_PEERS);

  if (fresh) notify_peer_identity_listeners();
}

export function mark_lane_drop_seen(peer: string, viewer: string): void {
  const state = lane_drops.get(event_key(peer));

  if (!state || !viewer) return;

  state.seen_by.add(viewer);
  evict_oldest(state.seen_by, MAX_LANE_DROP_VIEWERS);
}

export function forget_lane_drop_viewer(viewer: string): void {
  if (!viewer) return;

  for (const state of lane_drops.values()) state.seen_by.delete(viewer);
}

export function arm_lane_drop(peer: string, viewer: string): void {
  const state = lane_drops.get(event_key(peer));

  if (!state || !viewer || !state.seen_by.has(viewer)) return;

  state.armed_by.add(viewer);
  lane_arm_holds.get(viewer)?.pending.delete(event_key(peer));
}

export function disarm_lane_drop(peer: string, viewer: string): void {
  const hold = lane_arm_holds.get(viewer);

  if (hold) {
    hold.pending.set(event_key(peer), peer);

    return;
  }

  lane_drops.get(event_key(peer))?.armed_by.delete(viewer);
}

export function hold_lane_arms(
  viewer: string | null | undefined,
  max_ms: number = LANE_ARM_HOLD_MS,
): () => void {
  if (!viewer) return () => undefined;

  const hold = lane_arm_holds.get(viewer) ?? { count: 0, pending: new Map() };

  hold.count += 1;
  lane_arm_holds.set(viewer, hold);

  let released = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const release = () => {
    if (released) return;
    released = true;
    clearTimeout(timer);
    hold.count -= 1;
    if (hold.count > 0 || lane_arm_holds.get(viewer) !== hold) return;

    lane_arm_holds.delete(viewer);
    for (const peer of hold.pending.values()) disarm_lane_drop(peer, viewer);
  };

  timer = setTimeout(release, max_ms);

  return release;
}

export function settle_lane_drop(peer: string): void {
  if (lane_drops.get(event_key(peer))?.armed_by.size) clear_lane_drop(peer);
}

export function clear_lane_drop(peer: string): void {
  if (lane_drops.delete(event_key(peer))) {
    notify_peer_identity_listeners();
  }
}

export function has_lane_drop(peer: string | null | undefined): boolean {
  return !!peer && lane_drops.has(event_key(peer));
}

export function subscribe_peer_identity_events(
  listener: () => void,
): () => void {
  peer_identity_listeners.add(listener);

  return () => {
    peer_identity_listeners.delete(listener);
  };
}

function evict_oldest<K, V>(store: Map<K, V> | Set<K>, limit: number): void {
  while (store.size > limit) {
    const oldest = store.keys().next();

    if (oldest.done) return;

    store.delete(oldest.value);
  }
}

export function record_bundle_verification(
  peer: string,
  verification: {
    verdict: RatchetPrekeyVerdict;
    format: RatchetPrekeySignatureFormat;
    strict: boolean;
  },
): void {
  const key = peer.toLowerCase();

  bundle_records.delete(key);
  bundle_records.set(key, {
    peer: key,
    verdict: verification.verdict,
    format: verification.format,
    strict: verification.strict,
    observed_at: Date.now(),
  });

  evict_oldest(bundle_records, MAX_TRACKED_PEERS);
}

export function get_bundle_verification(
  peer: string,
): BundleVerificationRecord | null {
  return bundle_records.get(peer.toLowerCase()) ?? null;
}

export function list_bundle_verifications(): BundleVerificationRecord[] {
  return [...bundle_records.values()];
}

export function record_message_sender_identity(
  message_key: string,
  status: SenderIdentityStatus,
): void {
  if (!message_key) return;

  const previous = message_records.get(message_key);

  message_records.delete(message_key);
  message_records.set(message_key, status);

  evict_oldest(message_records, MAX_TRACKED_MESSAGES);

  if (previous !== status) notify_message_identity_listeners();
}

const below_floor_messages = new Set<string>();

export function note_message_below_floor(message_key: string): void {
  if (!message_key || below_floor_messages.has(message_key)) return;

  below_floor_messages.add(message_key);
  for (const oldest of below_floor_messages) {
    if (below_floor_messages.size <= MAX_TRACKED_MESSAGES) break;
    below_floor_messages.delete(oldest);
  }
  notify_message_identity_listeners();
}

export function get_message_sender_identity(
  message_key: string,
): SenderIdentityStatus | null {
  const status = message_records.get(message_key) ?? null;

  if (status !== "mismatch" && below_floor_messages.has(message_key)) {
    return "unverified";
  }

  return status;
}

export function mark_repeated_delivery(message_id: string): void {
  if (!message_id) return;

  const known = repeated_deliveries.has(message_id);

  repeated_deliveries.delete(message_id);
  repeated_deliveries.add(message_id);

  while (repeated_deliveries.size > MAX_TRACKED_MESSAGES) {
    const oldest = repeated_deliveries.values().next().value;

    if (oldest === undefined) break;
    repeated_deliveries.delete(oldest);
  }

  if (!known) notify_message_identity_listeners();
}

export function clear_repeated_delivery(message_id: string): void {
  if (repeated_deliveries.delete(message_id)) {
    notify_message_identity_listeners();
  }
}

export function is_repeated_delivery(
  message_id: string | null | undefined,
): boolean {
  return !!message_id && repeated_deliveries.has(message_id);
}

function is_repeated_item(message_key: string | undefined): boolean {
  if (!message_key || repeated_deliveries.size === 0) return false;

  for (const id of repeated_deliveries) {
    if (message_key === id || message_key.startsWith(`${id}:`)) return true;
  }

  return false;
}

function plaintext_digest(plaintext: string): string {
  let first = 0x811c9dc5;
  let second = 0x01000193;

  for (let i = 0; i < plaintext.length; i++) {
    const code = plaintext.charCodeAt(i);

    first = Math.imul(first ^ code, 0x01000193);
    second = Math.imul(second ^ code, 0x5bd1e995);
    second ^= second >>> 15;
  }

  return `${plaintext.length}:${(first >>> 0).toString(36)}:${(second >>> 0).toString(36)}`;
}

function mark_plaintext(
  store: Map<string, Set<string>>,
  plaintext: string,
  message_key: string,
): void {
  if (!plaintext) return;

  const keys = store.get(plaintext) ?? new Set<string>();

  keys.add(message_key);
  store.delete(plaintext);
  store.set(plaintext, keys);

  while (store.size > MAX_TRACKED_MESSAGES) {
    const oldest = store.keys().next();

    if (oldest.done) return;

    evicted_untrusted_plaintexts.add(plaintext_digest(oldest.value));
    store.delete(oldest.value);
  }
}

function was_evicted_untrusted(plaintext: string): boolean {
  return (
    evicted_untrusted_plaintexts.size > 0 &&
    evicted_untrusted_plaintexts.has(plaintext_digest(plaintext))
  );
}

export function mark_unauthenticated_plaintext(
  plaintext: string,
  message_key = "",
): void {
  mark_plaintext(unauthenticated_plaintexts, plaintext, message_key);
}

function clear_plaintext(
  store: Map<string, Set<string>>,
  plaintext: string,
  message_key: string,
): void {
  const keys = store.get(plaintext);

  if (keys) {
    keys.delete(message_key);

    if (keys.size === 0) store.delete(plaintext);
  }

  if (
    !unauthenticated_plaintexts.has(plaintext) &&
    !unconfirmed_sender_plaintexts.has(plaintext)
  ) {
    evicted_untrusted_plaintexts.delete(plaintext_digest(plaintext));
  }
}

export function clear_unauthenticated_plaintext(
  plaintext: string,
  message_key = "",
): void {
  clear_plaintext(unauthenticated_plaintexts, plaintext, message_key);
}

export function clear_unconfirmed_sender_plaintext(
  plaintext: string,
  message_key = "",
): void {
  if (is_downgraded_plaintext(plaintext, message_key)) return;

  clear_plaintext(unconfirmed_sender_plaintexts, plaintext, message_key);
}

function marked_for(
  store: Map<string, Set<string>>,
  plaintext: string | null | undefined,
  message_key: string | undefined,
): boolean {
  if (!plaintext) return false;

  const keys = store.get(plaintext);

  if (!keys) return false;
  if (!message_key) return true;

  for (const key of keys) {
    if (
      key === "" ||
      key === message_key ||
      key.startsWith(`${message_key}:`) ||
      message_key.startsWith(`${key}:`)
    ) {
      return true;
    }
  }

  return false;
}

export function is_unauthenticated_plaintext(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return marked_for(unauthenticated_plaintexts, plaintext, message_key);
}

export function mark_unconfirmed_sender_plaintext(
  plaintext: string,
  message_key = "",
): void {
  mark_plaintext(unconfirmed_sender_plaintexts, plaintext, message_key);
}

export function is_unconfirmed_sender_plaintext(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return marked_for(unconfirmed_sender_plaintexts, plaintext, message_key);
}

export function mark_downgraded_plaintext(
  plaintext: string,
  message_key = "",
): void {
  mark_plaintext(downgraded_plaintexts, plaintext, message_key);
  mark_plaintext(unconfirmed_sender_plaintexts, plaintext, message_key);
}

export function is_downgraded_plaintext(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return marked_for(downgraded_plaintexts, plaintext, message_key);
}

export function is_end_to_end_ratchet_plaintext(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return (
    !!plaintext &&
    !is_unauthenticated_plaintext(plaintext, message_key) &&
    !is_repeated_item(message_key) &&
    !was_evicted_untrusted(plaintext)
  );
}

export function is_trusted_ratchet_plaintext(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return (
    !!plaintext &&
    !is_unauthenticated_plaintext(plaintext, message_key) &&
    !is_unconfirmed_sender_plaintext(plaintext, message_key) &&
    !is_downgraded_plaintext(plaintext, message_key) &&
    !is_repeated_item(message_key) &&
    !was_evicted_untrusted(plaintext)
  );
}

export function is_only_sender_unconfirmed(
  plaintext: string | null | undefined,
  message_key?: string,
): boolean {
  return (
    !!plaintext &&
    is_unconfirmed_sender_plaintext(plaintext, message_key) &&
    !is_unauthenticated_plaintext(plaintext, message_key) &&
    !is_downgraded_plaintext(plaintext, message_key) &&
    !is_repeated_item(message_key) &&
    !was_evicted_untrusted(plaintext) &&
    (!message_key || get_message_sender_identity(message_key) !== "mismatch")
  );
}

export function clear_ratchet_verification_status(): void {
  bundle_records.clear();
  message_records.clear();
  below_floor_messages.clear();
  unauthenticated_plaintexts.clear();
  unconfirmed_sender_plaintexts.clear();
  downgraded_plaintexts.clear();
  evicted_untrusted_plaintexts.clear();
  repeated_deliveries.clear();
  peer_identity_events.clear();
  warned_peers.clear();
  lane_drops.clear();
  lane_arm_holds.clear();
  notify_peer_identity_listeners();
  notify_message_identity_listeners();
}
