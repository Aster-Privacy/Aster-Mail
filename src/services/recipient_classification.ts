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
import { useEffect, useSyncExternalStore } from "react";

import { get_recipient_public_key, is_internal_email } from "./api/keys";
import {
  forget_external_route,
  is_external_route_blocked,
} from "./crypto/hosted_contact_route";
import { wait_for_account_key_load } from "./crypto/memory_key_store";
import { canonical_peer_address } from "./crypto/peer_address";
import { RecipientClassificationUnavailableError } from "./send_queue_types";

import { get_active_translations } from "@/lib/i18n/translations";
import { trim_end_while } from "@/lib/linear_trim";

export type RecipientClassification = "internal" | "external";

const SAVED_KEYS_WAIT_MS = 15_000;

export class RecipientLookupError extends Error {
  constructor(message?: string) {
    super(message ?? get_active_translations().errors.key_trust_check_failed);
    this.name = "RecipientLookupError";
  }
}

interface ServerAnswer {
  answer: RecipientClassification;
  session: number;
}

interface ClassificationEntry extends ServerAnswer {
  held: boolean;
}

function entry_route(entry: ClassificationEntry): RecipientClassification {
  return entry.held ? "internal" : entry.answer;
}

function is_dot(code: number): boolean {
  return code === 0x2e;
}

const ADDRESS_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LOOKUP_USERNAME_SHAPE = /^[A-Za-z0-9_.-]{1,64}$/;
const MAX_ADDRESS_LENGTH = 254;
const LOOKUP_RETRY_DELAYS_MS = [200, 600];

const entries = new Map<string, ClassificationEntry>();
const in_flight = new Map<
  string,
  { session: number; promise: Promise<RecipientClassification | null> }
>();
const listeners = new Set<() => void>();

let current_session = 0;
let oldest_valid_session = 0;
let version = 0;

function notify(): void {
  version += 1;
  for (const listener of listeners) {
    listener();
  }
}

export function normalize_recipient_address(email: string): string {
  return (
    canonical_peer_address(email) ??
    trim_end_while(email.trim().toLowerCase(), is_dot)
  );
}

function lookup_username(address: string): string | null {
  const at = address.lastIndexOf("@");

  if (at <= 0) return null;

  const local = address.slice(0, at).split("+")[0];

  return LOOKUP_USERNAME_SHAPE.test(local) ? local : null;
}

function is_lookup_candidate(address: string): boolean {
  return (
    address.length > 0 &&
    address.length <= MAX_ADDRESS_LENGTH &&
    ADDRESS_SHAPE.test(address) &&
    lookup_username(address) !== null
  );
}

export function is_internal_recipient(email: string): boolean {
  return get_cached_recipient_classification(email) === "internal";
}

export function get_cached_recipient_classification(
  email: string,
): RecipientClassification | undefined {
  if (is_internal_email(email)) return "internal";

  const entry = entries.get(normalize_recipient_address(email));

  return entry && entry_route(entry);
}

export function held_recipients(emails: readonly string[]): string[] {
  const addresses = new Set(emails.map(normalize_recipient_address));

  return [...addresses].filter((address) => entries.get(address)?.held);
}

export function classify_unresolved_recipient(
  _address: string,
): RecipientClassification {
  return "external";
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function lookup_classification(
  address: string,
): Promise<RecipientClassification | null> {
  const username = lookup_username(address);

  if (!username) return "external";

  for (let attempt = 0; ; attempt++) {
    const result = await lookup_classification_once(username, address);

    if (result !== null || attempt >= LOOKUP_RETRY_DELAYS_MS.length) {
      return result;
    }

    await wait(LOOKUP_RETRY_DELAYS_MS[attempt]);
  }
}

async function lookup_classification_once(
  username: string,
  address: string,
): Promise<RecipientClassification | null> {
  try {
    const response = await get_recipient_public_key(username, address);

    if (response.data && !response.error) {
      return response.data.internal === true ? "internal" : "external";
    }

    if (response.code === "NOT_FOUND" || response.status === 404) {
      return "external";
    }

    return null;
  } catch {
    return null;
  }
}

function shared_lookup(
  address: string,
  session: number,
): Promise<RecipientClassification | null> {
  const pending = in_flight.get(address);

  if (pending?.session === session) return pending.promise;

  const promise = lookup_classification(address).finally(() => {
    if (in_flight.get(address)?.session === session) {
      in_flight.delete(address);
    }
  });

  in_flight.set(address, { session, promise });

  return promise;
}

async function find_server_answer(
  address: string,
): Promise<ServerAnswer | null> {
  const cached = entries.get(address);

  if (cached?.session === current_session) return cached;

  const session = current_session;
  const answer = await shared_lookup(address, session);

  return answer ? { answer, session } : (entries.get(address) ?? null);
}

async function settle_held(
  address: string,
  answer: RecipientClassification,
): Promise<boolean> {
  if (answer === "external") return is_external_route_blocked(address);

  await forget_external_route(address);

  return false;
}

function are_saved_keys_unreadable(error: unknown): boolean {
  return (
    error instanceof Error && error.name === "StorageNamesUnavailableError"
  );
}

async function settle_held_once_keys_load(
  address: string,
  answer: RecipientClassification,
): Promise<boolean> {
  try {
    return await settle_held(address, answer);
  } catch (error) {
    if (!are_saved_keys_unreadable(error)) throw error;
    await wait_for_account_key_load(SAVED_KEYS_WAIT_MS);

    return settle_held(address, answer);
  }
}

function remember_entry(address: string, entry: ClassificationEntry): void {
  const previous = entries.get(address);

  if (entry.session < oldest_valid_session) return;
  if (previous && previous.session > entry.session) return;

  entries.set(address, entry);

  if (!previous || entry_route(previous) !== entry_route(entry)) notify();
}

async function resolve_recipient(
  email: string,
  on_saved_keys_unreadable?: () => void,
): Promise<RecipientClassification | null> {
  if (is_internal_email(email)) return "internal";

  const address = normalize_recipient_address(email);

  if (!is_lookup_candidate(address)) return "external";

  const cached = entries.get(address);

  if (cached?.session === current_session && cached.answer === "internal") {
    return "internal";
  }

  const found = await find_server_answer(address);

  if (!found) return null;

  try {
    const entry = {
      answer: found.answer,
      session: found.session,
      held: await settle_held_once_keys_load(address, found.answer),
    };

    remember_entry(address, entry);

    return entry_route(entry);
  } catch (error) {
    if (are_saved_keys_unreadable(error)) on_saved_keys_unreadable?.();

    return null;
  }
}

export async function classify_recipient(
  email: string,
): Promise<RecipientClassification> {
  const result = await resolve_recipient(email);

  return (
    result ?? classify_unresolved_recipient(normalize_recipient_address(email))
  );
}

export interface ClassifyRecipientsOptions {
  require_resolved?: boolean;
}

export async function classify_recipients(
  emails: readonly string[],
  options: ClassifyRecipientsOptions = {},
): Promise<Map<string, RecipientClassification>> {
  const session = current_session;
  const unique = [
    ...new Set(
      emails
        .map((email) => normalize_recipient_address(email))
        .filter((email) => email.length > 0),
    ),
  ];
  let saved_keys_unreadable = false;
  const note_unreadable = () => {
    saved_keys_unreadable = true;
  };
  const results = await Promise.all(
    unique.map(
      async (email) =>
        [email, await resolve_recipient(email, note_unreadable)] as const,
    ),
  );
  const outdated = session < oldest_valid_session;
  const unresolved = results
    .filter(
      ([email, result]) =>
        result === null || (outdated && !is_internal_email(email)),
    )
    .map(([email]) => email);

  if (unresolved.length > 0) {
    const { common, errors } = get_active_translations();
    const saved_keys_message = saved_keys_unreadable
      ? common.saved_contact_keys_title
      : undefined;

    if (!options.require_resolved) {
      throw new RecipientLookupError(saved_keys_message);
    }

    throw new RecipientClassificationUnavailableError(
      saved_keys_message ??
        errors.recipient_classification_unavailable.replace(
          "{{recipients}}",
          unresolved.join(", "),
        ),
      unresolved,
    );
  }

  return new Map(
    results.map(
      ([email, result]) =>
        [email, result ?? classify_unresolved_recipient(email)] as const,
    ),
  );
}

export function begin_recipient_classification_session(): void {
  current_session += 1;
}

export function clear_recipient_classification_cache(): void {
  current_session += 1;
  oldest_valid_session = current_session;
  in_flight.clear();
  if (entries.size === 0) return;
  entries.clear();
  notify();
}

export function subscribe_recipient_classification(
  listener: () => void,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function get_recipient_classification_version(): number {
  return version;
}

export function use_recipient_classification(
  recipients: readonly string[],
): number {
  const current_version = useSyncExternalStore(
    subscribe_recipient_classification,
    get_recipient_classification_version,
    get_recipient_classification_version,
  );
  const recipients_key = recipients
    .map((email) => normalize_recipient_address(email))
    .filter((email) => email.length > 0 && !is_internal_email(email))
    .sort()
    .join(",");

  useEffect(() => {
    if (!recipients_key) return;

    classify_recipients(recipients_key.split(",")).catch(() => undefined);
  }, [recipients_key]);

  return current_version;
}
