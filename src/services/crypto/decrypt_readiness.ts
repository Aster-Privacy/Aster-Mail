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
export interface DecryptReadiness {
  keys_settled: boolean;
  key_epoch: number;
  transient_epoch: number;
}

export type DecryptFailureKind = "failed" | "pending";

type RetryListener = (ids: ReadonlySet<string>) => void;

const RETRY_BACKOFF_MS = [400, 2000, 6000, 15000, 30000, 60000];

const TRANSIENT_ERROR_NAMES = new Set([
  "AbortError",
  "TimeoutError",
  "NetworkError",
  "EscrowUnavailableError",
  "CrossTabLockTimeoutError",
  "PrekeyConsumedLogUnreadableError",
  "vault_cleared_error",
  "RatchetSessionOwnerError",
  "RatchetLookupUnavailableError",
  "RatchetStateLookupUnavailableError",
  "LaneKeyLookupUnavailableError",
  "KeyPinUnavailableError",
  "StorageNamesUnavailableError",
]);

const MESSAGE_SCOPED_ERROR_NAMES = new Set([
  "PrekeyConsumedLogUnreadableError",
]);

const MESSAGE_SCOPED_RETRY_LIMIT = 5;

const TRANSIENT_RETRY_LIMIT = 12;

const EXHAUSTED_RETRY_MS = 300_000;

const NETWORK_ERROR_PATTERN =
  /failed to fetch|networkerror|network error|load failed|network request failed|timed out|timeout/i;

const ANONYMOUS_PENDING_ID = "";

const FAILED_ID_LIMIT = 5000;

const CONFIRMED_FAILURE_ATTEMPTS = 3;

let keys_settled_probe: (() => boolean) | null = null;
let key_epoch = 0;
let transient_epoch = 0;
let backoff_step = 0;
let retry_timer: ReturnType<typeof setTimeout> | null = null;
let exhausted_timer: ReturnType<typeof setTimeout> | null = null;
let retry_round = 0;
const pending_ids = new Set<string>();
const failed_ids = new Set<string>();
type AttemptCounts = Map<string, { round: number; count: number }>;

const message_scoped_attempts: AttemptCounts = new Map();
const transient_attempts: AttemptCounts = new Map();
const unconfirmed_failures: AttemptCounts = new Map();
const retry_listeners = new Set<RetryListener>();

export function register_keys_settled_probe(probe: () => boolean): void {
  keys_settled_probe = probe;
}

function are_keys_settled(): boolean {
  if (!keys_settled_probe) return true;

  try {
    return keys_settled_probe();
  } catch {
    return false;
  }
}

export function capture_decrypt_readiness(): DecryptReadiness {
  return {
    keys_settled: are_keys_settled(),
    key_epoch,
    transient_epoch,
  };
}

export function note_transient_failure(): void {
  transient_epoch += 1;
}

export function note_decrypt_key_change(): void {
  key_epoch += 1;
  backoff_step = 0;
  transient_attempts.clear();
  unconfirmed_failures.clear();
  failed_ids.clear();
  cancel_retry_timer();
  cancel_exhausted_timer();
  if (pending_ids.size > 0 && are_keys_settled()) schedule_retry(0);
}

export function is_definitive_failure(
  before: DecryptReadiness,
  after: DecryptReadiness = capture_decrypt_readiness(),
): boolean {
  return (
    before.keys_settled &&
    after.keys_settled &&
    before.key_epoch === after.key_epoch &&
    before.transient_epoch === after.transient_epoch
  );
}

export function is_transient_decrypt_error(caught: unknown): boolean {
  if (!caught || typeof caught !== "object") return false;

  const { name, message } = caught as { name?: unknown; message?: unknown };

  if (typeof name === "string" && TRANSIENT_ERROR_NAMES.has(name)) return true;

  return (
    name === "TypeError" &&
    typeof message === "string" &&
    NETWORK_ERROR_PATTERN.test(message)
  );
}

function is_message_scoped_error(caught: unknown): boolean {
  if (!caught || typeof caught !== "object") return false;

  const { name } = caught as { name?: unknown };

  return typeof name === "string" && MESSAGE_SCOPED_ERROR_NAMES.has(name);
}

export function note_if_transient_error(caught: unknown): void {
  if (is_message_scoped_error(caught)) return;
  if (is_transient_decrypt_error(caught)) note_transient_failure();
}

function count_attempt(attempts: AttemptCounts, id: string): number {
  const prior = attempts.get(id);
  const count =
    prior?.round === retry_round ? prior.count : (prior?.count ?? 0) + 1;

  attempts.set(id, { round: retry_round, count });

  return count;
}

function is_retry_exhausted(id: string): boolean {
  return (transient_attempts.get(id)?.count ?? 0) >= TRANSIENT_RETRY_LIMIT;
}

function has_retryable_pending(): boolean {
  return [...pending_ids].some((id) => !is_retry_exhausted(id));
}

function settle_message_scoped_failure(
  pending_id: string,
  after: DecryptReadiness,
): DecryptFailureKind {
  const attempts = count_attempt(message_scoped_attempts, pending_id);

  if (attempts >= MESSAGE_SCOPED_RETRY_LIMIT) {
    message_scoped_attempts.delete(pending_id);
    pending_ids.delete(pending_id);
    remember_failed_id(pending_id);
    settle_retry_state();

    return "failed";
  }

  pending_ids.add(pending_id);
  if (after.keys_settled) schedule_backoff_retry();

  return "pending";
}

export function settle_decrypt_failure(
  id: string | undefined,
  before: DecryptReadiness,
  caught?: unknown,
): DecryptFailureKind {
  if (caught !== undefined) note_if_transient_error(caught);

  const after = capture_decrypt_readiness();
  const pending_id = id ?? ANONYMOUS_PENDING_ID;

  if (is_definitive_failure(before, after) && is_message_scoped_error(caught)) {
    return settle_message_scoped_failure(pending_id, after);
  }

  if (is_definitive_failure(before, after)) {
    message_scoped_attempts.delete(pending_id);
    transient_attempts.delete(pending_id);
    pending_ids.delete(pending_id);
    remember_failed_id(pending_id);
    settle_retry_state();

    return "failed";
  }

  failed_ids.delete(pending_id);
  pending_ids.add(pending_id);
  if (after.keys_settled) {
    count_attempt(transient_attempts, pending_id);
    schedule_pending_retries();
  }

  return "pending";
}

export function settle_unconfirmed_failure(
  id: string | undefined,
  before: DecryptReadiness,
): DecryptFailureKind {
  const was_failed = !!id && failed_ids.has(id);
  const outcome = settle_decrypt_failure(id, before);

  if (outcome === "pending" || was_failed || !id) return outcome;

  if (count_attempt(unconfirmed_failures, id) >= CONFIRMED_FAILURE_ATTEMPTS) {
    unconfirmed_failures.delete(id);

    return "failed";
  }

  failed_ids.delete(id);
  pending_ids.add(id);
  if (are_keys_settled()) schedule_backoff_retry();

  return "pending";
}

function remember_failed_id(id: string): void {
  if (id === ANONYMOUS_PENDING_ID) return;

  failed_ids.delete(id);
  failed_ids.add(id);
  if (failed_ids.size <= FAILED_ID_LIMIT) return;

  const [oldest] = failed_ids;

  failed_ids.delete(oldest);
}

export function note_decrypt_failed(id: string | undefined): void {
  if (id) remember_failed_id(id);
}

export function is_decrypt_failed(id: string): boolean {
  return failed_ids.has(id);
}

export function settle_decrypt_success(id: string | undefined): void {
  unconfirmed_failures.delete(id ?? ANONYMOUS_PENDING_ID);
  failed_ids.delete(id ?? ANONYMOUS_PENDING_ID);
  message_scoped_attempts.delete(id ?? ANONYMOUS_PENDING_ID);
  transient_attempts.delete(id ?? ANONYMOUS_PENDING_ID);
  pending_ids.delete(id ?? ANONYMOUS_PENDING_ID);
  settle_retry_state();
}

export function forget_decrypt_attempts(): void {
  unconfirmed_failures.clear();
  failed_ids.clear();
  message_scoped_attempts.clear();
  transient_attempts.clear();
}

export function is_decrypt_pending(id: string | undefined): boolean {
  return pending_ids.has(id ?? ANONYMOUS_PENDING_ID);
}

export function keep_decrypt_pending(ids: readonly string[]): void {
  if (ids.length === 0) return;

  ids.forEach((id) => pending_ids.add(id));
  if (!are_keys_settled()) return;
  ids.forEach((id) => count_attempt(transient_attempts, id));
  schedule_pending_retries();
}

export function note_decrypt_ready(ids: readonly string[]): void {
  if (ids.length === 0) return;

  ids.forEach((id) => {
    transient_attempts.delete(id);
    failed_ids.delete(id);
    pending_ids.add(id);
  });
  cancel_retry_timer();
  schedule_retry(0);
}

export function on_pending_decrypt_retry(listener: RetryListener): () => void {
  retry_listeners.add(listener);

  return () => {
    retry_listeners.delete(listener);
  };
}

function settle_retry_state(): void {
  if (has_retryable_pending()) return;
  backoff_step = 0;
  cancel_retry_timer();
}

function cancel_retry_timer(): void {
  if (retry_timer === null) return;
  clearTimeout(retry_timer);
  retry_timer = null;
}

function cancel_exhausted_timer(): void {
  if (exhausted_timer === null) return;
  clearTimeout(exhausted_timer);
  exhausted_timer = null;
}

function schedule_pending_retries(): void {
  if (has_retryable_pending()) schedule_backoff_retry();
  if (exhausted_timer !== null) return;
  if (![...pending_ids].some(is_retry_exhausted)) return;
  exhausted_timer = setTimeout(emit_exhausted_retry, EXHAUSTED_RETRY_MS);
}

function schedule_backoff_retry(): void {
  if (retry_timer !== null) return;

  const delay =
    RETRY_BACKOFF_MS[Math.min(backoff_step, RETRY_BACKOFF_MS.length - 1)];

  backoff_step += 1;
  schedule_retry(delay);
}

function schedule_retry(delay: number): void {
  if (retry_timer !== null) return;
  retry_timer = setTimeout(emit_retry, delay);
}

function emit_retry(): void {
  retry_timer = null;
  const ids: ReadonlySet<string> = new Set(
    [...pending_ids].filter((id) => !is_retry_exhausted(id)),
  );

  if (ids.size === 0) return;

  for (const id of message_scoped_attempts.keys()) {
    if (!ids.has(id)) message_scoped_attempts.delete(id);
  }
  retry_ids(ids);
}

function emit_exhausted_retry(): void {
  exhausted_timer = null;
  const ids: ReadonlySet<string> = new Set(
    [...pending_ids].filter(is_retry_exhausted),
  );

  if (ids.size > 0) retry_ids(ids);
}

function retry_ids(ids: ReadonlySet<string>): void {
  retry_round += 1;
  ids.forEach((id) => pending_ids.delete(id));
  retry_listeners.forEach((listener) => {
    try {
      listener(ids);
    } catch {
      return;
    }
  });
}
