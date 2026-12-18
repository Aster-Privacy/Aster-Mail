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
const CONFIRMED_KEY_PREFIX = "astermail_shared_grant_granters_";
const DECLINED_KEY_PREFIX = "astermail_shared_grant_declined_";
const VERIFIED_KEY_PREFIX = "astermail_shared_grant_verified_";
const PENDING_KEY_PREFIX = "astermail_shared_grant_pending_v2_";
const FAILED_KEY_PREFIX = "astermail_shared_grant_failed_";

export const SELF_GRANT_SOURCE = "self";
export const SHARED_SESSION_UNTRUSTED_EVENT =
  "astermail:shared-session-untrusted";

export interface PendingSharedGrant {
  viewer_id: string;
  mailbox_user_id: string;
  mailbox_email: string;
  granter_email: string;
  fingerprint: string;
  previous_fingerprint?: string | null;
}

export type SharedGrantPromptHandler = (
  pending: PendingSharedGrant,
) => Promise<boolean>;

export interface SharedGrantReviewOptions {
  viewer_still_current?: () => Promise<boolean>;
}

let prompt_handler: SharedGrantPromptHandler | null = null;
let prompt_chain: Promise<unknown> = Promise.resolve();
const reviews_in_flight = new Map<string, Promise<boolean>>();
const announced = new Set<string>();

function read_json<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);

    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write_json(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function scoped(viewer_id: string, mailbox_user_id: string): string {
  return `${viewer_id}:${mailbox_user_id}`;
}

function stored_keys_for_mailbox(
  prefix: string,
  mailbox_user_id: string,
): string[] {
  const suffix = `:${mailbox_user_id}`;
  const keys: string[] = [];

  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);

      if (key && key.startsWith(prefix) && key.endsWith(suffix)) {
        keys.push(key);
      }
    }
  } catch {
    return [];
  }

  return keys;
}

function review_key(pending: PendingSharedGrant): string {
  return `${pending.viewer_id}:${pending.mailbox_user_id}:${pending.granter_email}:${pending.fingerprint}`;
}

function declined_entry(pending: PendingSharedGrant): string {
  return `${pending.mailbox_user_id}:${pending.granter_email}:${pending.fingerprint}`;
}

function is_pending_shape(value: unknown): value is PendingSharedGrant {
  const record = value as Partial<PendingSharedGrant> | null;

  return (
    !!record &&
    typeof record.viewer_id === "string" &&
    typeof record.mailbox_user_id === "string" &&
    typeof record.mailbox_email === "string" &&
    typeof record.granter_email === "string" &&
    typeof record.fingerprint === "string" &&
    (record.previous_fingerprint === undefined ||
      record.previous_fingerprint === null ||
      typeof record.previous_fingerprint === "string")
  );
}

export function confirmed_granter_fingerprint(
  viewer_id: string,
  granter_email: string,
): string | null {
  const confirmed = read_json<Record<string, string>>(
    CONFIRMED_KEY_PREFIX + viewer_id,
    {},
  );

  return confirmed[granter_email.toLowerCase()] ?? null;
}

export function verified_grant_source(
  viewer_id: string,
  mailbox_user_id: string,
): string | null {
  return localStorage.getItem(
    VERIFIED_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
  );
}

export function record_verified_grant(
  viewer_id: string,
  mailbox_user_id: string,
  source: string,
): void {
  localStorage.setItem(
    VERIFIED_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
    source,
  );
  localStorage.removeItem(
    PENDING_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
  );

  for (const key of stored_keys_for_mailbox(
    FAILED_KEY_PREFIX,
    mailbox_user_id,
  )) {
    localStorage.removeItem(key);
  }
}

export function forget_shared_grant(
  viewer_id: string,
  mailbox_user_id: string,
): void {
  localStorage.removeItem(
    VERIFIED_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
  );
  localStorage.removeItem(
    PENDING_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
  );
}

export function pending_shared_grant(
  viewer_id: string,
  mailbox_user_id: string,
): PendingSharedGrant | null {
  const stored = read_json<unknown>(
    PENDING_KEY_PREFIX + scoped(viewer_id, mailbox_user_id),
    null,
  );

  if (!is_pending_shape(stored)) return null;
  if (
    stored.viewer_id !== viewer_id ||
    stored.mailbox_user_id !== mailbox_user_id
  ) {
    return null;
  }

  return stored;
}

export function has_pending_shared_grant(mailbox_user_id: string): boolean {
  return (
    stored_keys_for_mailbox(PENDING_KEY_PREFIX, mailbox_user_id).length > 0
  );
}

export function record_pending_shared_grant(pending: PendingSharedGrant): void {
  const key = scoped(pending.viewer_id, pending.mailbox_user_id);

  write_json(PENDING_KEY_PREFIX + key, pending);
  localStorage.removeItem(VERIFIED_KEY_PREFIX + key);
}

export function record_shared_grant_failure(
  viewer_id: string,
  mailbox_user_id: string,
): void {
  const key = scoped(viewer_id, mailbox_user_id);

  localStorage.setItem(FAILED_KEY_PREFIX + key, String(Date.now()));
  localStorage.removeItem(VERIFIED_KEY_PREFIX + key);
  localStorage.removeItem(PENDING_KEY_PREFIX + key);
}

export function has_failed_shared_grant(mailbox_user_id: string): boolean {
  return stored_keys_for_mailbox(FAILED_KEY_PREFIX, mailbox_user_id).length > 0;
}

export function shared_grant_settled(
  viewer_id: string,
  mailbox_user_id: string,
): boolean {
  if (pending_shared_grant(viewer_id, mailbox_user_id)) return false;
  if (has_failed_shared_grant(mailbox_user_id)) return false;

  const source = verified_grant_source(viewer_id, mailbox_user_id);

  if (!source) return false;
  if (source === SELF_GRANT_SOURCE) return true;

  return confirmed_granter_fingerprint(viewer_id, source) !== null;
}

export function shared_session_trusted(
  mailbox_user_id: string,
  viewer_ids: readonly string[],
): boolean {
  return viewer_ids.some(
    (viewer_id) =>
      viewer_id.length > 0 &&
      viewer_id !== mailbox_user_id &&
      shared_grant_settled(viewer_id, mailbox_user_id),
  );
}

export function is_shared_grant_declined(pending: PendingSharedGrant): boolean {
  return read_json<string[]>(
    DECLINED_KEY_PREFIX + pending.viewer_id,
    [],
  ).includes(declined_entry(pending));
}

export function accept_shared_grant(pending: PendingSharedGrant): boolean {
  const confirmed = read_json<Record<string, string>>(
    CONFIRMED_KEY_PREFIX + pending.viewer_id,
    {},
  );
  const granter = pending.granter_email.toLowerCase();
  const current = confirmed[granter] ?? null;

  if (
    current !== pending.fingerprint &&
    current !== (pending.previous_fingerprint ?? null)
  ) {
    return false;
  }

  confirmed[granter] = pending.fingerprint;
  write_json(CONFIRMED_KEY_PREFIX + pending.viewer_id, confirmed);
  write_json(
    DECLINED_KEY_PREFIX + pending.viewer_id,
    read_json<string[]>(DECLINED_KEY_PREFIX + pending.viewer_id, []).filter(
      (entry) => entry !== declined_entry(pending),
    ),
  );

  return true;
}

export function decline_shared_grant(pending: PendingSharedGrant): void {
  const declined = read_json<string[]>(
    DECLINED_KEY_PREFIX + pending.viewer_id,
    [],
  );

  if (!declined.includes(declined_entry(pending))) {
    write_json(DECLINED_KEY_PREFIX + pending.viewer_id, [
      ...declined,
      declined_entry(pending),
    ]);
  }
}

export function set_shared_grant_prompt_handler(
  handler: SharedGrantPromptHandler | null,
): void {
  prompt_handler = handler;
  announced.clear();
}

function as_shown(pending: PendingSharedGrant): PendingSharedGrant {
  return {
    ...pending,
    previous_fingerprint: confirmed_granter_fingerprint(
      pending.viewer_id,
      pending.granter_email,
    ),
  };
}

export function review_shared_grant(
  pending: PendingSharedGrant,
  options: SharedGrantReviewOptions = {},
): Promise<boolean> {
  const key = review_key(pending);
  const existing = reviews_in_flight.get(key);

  if (existing) return existing;

  const review = prompt_chain
    .catch(() => undefined)
    .then(async () => {
      const shown = as_shown(pending);

      if (shown.previous_fingerprint === shown.fingerprint) return true;

      const handler = prompt_handler;

      if (!handler) return false;

      const accepted = await handler(shown).catch(() => false);

      if (!accepted) {
        decline_shared_grant(shown);

        return false;
      }

      const still_current = options.viewer_still_current
        ? await options.viewer_still_current().catch(() => false)
        : true;

      if (!still_current) return false;

      return accept_shared_grant(shown);
    })
    .finally(() => {
      reviews_in_flight.delete(key);
    });

  prompt_chain = review;
  reviews_in_flight.set(key, review);

  return review;
}

export function should_announce_shared_grant(
  pending: PendingSharedGrant,
): boolean {
  const key = review_key(pending);

  if (announced.has(key) || is_shared_grant_declined(pending)) return false;
  if (!prompt_handler) return false;

  announced.add(key);

  return true;
}
