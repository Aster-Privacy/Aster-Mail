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
import type { ResealApi } from "./reseal_io";
import type { ResealRunResult } from "./run";
import type { StorageVaultOutcome } from "./vault_step";
import type { EncryptedVault } from "../key_manager_core";

import {
  legacy_sweep_done,
  legacy_sweep_marker,
  legacy_sweep_progress_store,
  mark_legacy_sweep_done,
  run_legacy_key_sweep,
} from "./legacy_sweep";
import {
  STORAGE_KEY_PENDING_EVENT,
  type StorageKeyPendingDetail,
} from "./pending_event";
import {
  BLOCKED_RETRY_MS,
  blocked_retry_later,
  clear_blocked_sweep,
  read_blocked_sweep,
  save_blocked_sweep,
} from "./blocked_sweep";
import { local_progress_store } from "./reseal_io";
import { needs_storage_reseal, run_storage_reseal } from "./run";
import {
  ensure_random_storage_key,
  mark_storage_rekey_done,
  server_storage_key_matches,
  STORAGE_STEP_ACCOUNT_CHANGED,
  STORAGE_STEP_NO_ACCOUNT,
  STORAGE_STEP_UNREADABLE,
  STORAGE_STEP_UNSUPPORTED,
  VAULT_LOCK_WAIT_MS,
} from "./vault_step";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  is_vault_owned_by,
} from "../memory_key_store";
import { fetch_storage_rekey_status } from "../storage_rekey_status";
import { vault_passphrase, write_vault_merged } from "../vault_cas_write";
import { with_vault_write_lock_bounded } from "../vault_write_lock";
import { derive_password_storage_keys } from "../storage_write_key";
import { zero_uint8_array } from "../secure_memory";
import {
  get_unswept_untrusted_raws,
  merge_server_known_ids,
} from "../server_known_keys";
import {
  legacy_kek_ids,
  merge_set_aside_keks,
  retire_swept_keks,
} from "../retired_storage_keks";
import {
  is_storage_key_held,
  mark_storage_key_verified,
  set_first_storage_step_pending,
  set_storage_key_runner,
  wake_storage_key_waiters,
} from "../storage_key_gate";
import { rewrap_legacy_entries } from "../encrypted_storage";
import { send_waiting_escrow_copies } from "../waiting_escrow_copies";

import { get_current_account } from "@/services/account_manager";
import { api_client } from "@/services/api/client";
import { ignore_error } from "@/lib/ignore_error";

export const RESEAL_RETRY_DELAYS_MS = [60_000, 5 * 60_000, 15 * 60_000];
export const VAULT_STEP_RETRY_DELAYS_MS = [2_000, 5_000, 15_000, 30_000, 60_000];
export const STORAGE_KEY_PENDING_RETRY_DELAYS_MS = [
  60_000,
  5 * 60_000,
  15 * 60_000,
  30 * 60_000,
];

let step_in_flight: Promise<StorageVaultOutcome> | null = null;
let step_epoch = 0;
let step_hold: symbol | null = null;
let abandoned_epoch: number | null = null;
let step_timer: ReturnType<typeof setTimeout> | null = null;
let step_attempt = 0;
let pending_attempt = 0;
let rotation_pending = false;
let online_listener: (() => void) | null = null;

function clear_step_timer(): void {
  if (step_timer) clearTimeout(step_timer);
  step_timer = null;
}

function watch_online(): void {
  if (online_listener || typeof window === "undefined") return;
  online_listener = () => {
    clear_step_timer();
    kick_vault_step();
  };
  window.addEventListener("online", online_listener);
}

function unwatch_online(): void {
  if (!online_listener || typeof window === "undefined") return;
  window.removeEventListener("online", online_listener);
  online_listener = null;
}

function schedule_vault_step(): void {
  if (step_timer) return;

  const delay =
    VAULT_STEP_RETRY_DELAYS_MS[
      Math.min(step_attempt, VAULT_STEP_RETRY_DELAYS_MS.length - 1)
    ];

  step_attempt += 1;
  watch_online();
  step_timer = setTimeout(() => {
    step_timer = null;
    kick_vault_step();
  }, delay);
}

export interface VaultStepHold {
  release: () => void;
  abandon: () => void;
}

export function hold_vault_step(): VaultStepHold {
  const hold = Symbol("vault_step_hold");

  step_hold = hold;

  return {
    release: () => {
      if (step_hold !== hold) return;

      step_hold = null;
      wake_storage_key_waiters();
    },
    abandon: () => {
      if (step_hold !== hold) return;

      step_hold = null;
      abandoned_epoch = get_vault_account_epoch();
      clear_step_timer();
      unwatch_online();
      set_storage_key_runner(null);
      wake_storage_key_waiters();
    },
  };
}

function kick_vault_step(): void {
  if (step_hold || step_in_flight || step_timer) return;

  const passphrase = vault_passphrase();

  if (!passphrase) {
    set_first_storage_step_pending(false);

    return;
  }

  void run_vault_step(passphrase);
}

function schedule_pending_step(): void {
  if (step_timer) return;

  const delays = STORAGE_KEY_PENDING_RETRY_DELAYS_MS;
  const delay = delays[Math.min(pending_attempt, delays.length - 1)];

  pending_attempt += 1;
  watch_online();
  step_timer = setTimeout(() => {
    step_timer = null;
    kick_vault_step();
  }, delay);
}

const STEP_RELEASES_GATE = new Set([
  STORAGE_STEP_UNSUPPORTED,
  STORAGE_STEP_UNREADABLE,
]);

function announce_pending(
  pending: boolean,
  reason?: StorageKeyPendingDetail["reason"],
): void {
  if (typeof window === "undefined") return;

  const detail: StorageKeyPendingDetail = reason
    ? { pending, reason }
    : { pending };

  window.dispatchEvent(new CustomEvent(STORAGE_KEY_PENDING_EVENT, { detail }));
}

function set_rotation_pending(next: boolean): void {
  if (rotation_pending === next) return;

  rotation_pending = next;
  if (!next) pending_attempt = 0;
  announce_pending(next);
}

function memory_key_is_random(): boolean {
  const vault = get_vault_from_memory();

  return vault?.data_kek_random === true && !!vault.data_kek;
}

export function is_storage_key_rotation_pending(): boolean {
  if (rotation_pending && memory_key_is_random()) set_rotation_pending(false);

  return rotation_pending;
}

export function run_vault_step(
  passphrase: string,
): Promise<StorageVaultOutcome> {
  const account_epoch = get_vault_account_epoch();

  if (abandoned_epoch === account_epoch) {
    return Promise.resolve({
      status: "skipped",
      reason: STORAGE_STEP_NO_ACCOUNT,
    });
  }
  if (step_in_flight) {
    if (step_epoch === account_epoch) return step_in_flight;

    return step_in_flight.then(() =>
      get_vault_account_epoch() === account_epoch
        ? run_vault_step(passphrase)
        : { status: "skipped", reason: STORAGE_STEP_ACCOUNT_CHANGED },
    );
  }

  clear_step_timer();
  set_storage_key_runner(kick_vault_step);
  step_epoch = account_epoch;

  step_in_flight = ensure_random_storage_key(passphrase)
    .catch((caught): StorageVaultOutcome => {
      ignore_error("services/crypto/storage_rotation:vault_step", caught);

      return { status: "skipped", reason: "error" };
    })
    .then((outcome) => {
      step_in_flight = null;

      if (get_vault_account_epoch() !== account_epoch) {
        wake_storage_key_waiters();

        return outcome;
      }
      if (
        outcome.status === "skipped" &&
        outcome.reason === STORAGE_STEP_NO_ACCOUNT
      ) {
        schedule_vault_step();
        wake_storage_key_waiters();

        return outcome;
      }
      set_first_storage_step_pending(false);

      if (outcome.status !== "skipped") {
        mark_storage_key_verified(outcome.vault.data_kek ?? null);
        set_rotation_pending(false);
      } else if (STEP_RELEASES_GATE.has(outcome.reason)) {
        mark_storage_key_verified(get_vault_from_memory()?.data_kek ?? null);
        set_rotation_pending(!memory_key_is_random());
      }

      if (is_storage_key_held(get_vault_from_memory())) {
        schedule_vault_step();
      } else if (is_storage_key_rotation_pending()) {
        step_attempt = 0;
        schedule_pending_step();
      } else {
        step_attempt = 0;
        unwatch_online();
      }
      wake_storage_key_waiters();
      if (!is_storage_key_held(get_vault_from_memory())) {
        void send_waiting_escrow_copies();
      }

      return outcome;
    });

  return step_in_flight;
}

export async function retry_storage_key_step(): Promise<boolean> {
  const passphrase = vault_passphrase();

  if (!passphrase) return is_storage_key_rotation_pending();

  clear_step_timer();
  await run_vault_step(passphrase);

  const pending = is_storage_key_rotation_pending();

  if (pending) announce_pending(true);

  return pending;
}

export function stop_storage_key_retries(): void {
  clear_step_timer();
  unwatch_online();
  step_attempt = 0;
  pending_attempt = 0;
  rotation_pending = false;
  set_first_storage_step_pending(false);
}

export function prepare_storage_key_gate(): void {
  clear_step_timer();
  abandoned_epoch = null;
  rotation_pending = false;
  pending_attempt = 0;
  step_attempt = 0;
  set_storage_key_runner(kick_vault_step);
  set_first_storage_step_pending(true);
  mark_storage_key_verified(null);
}

function reseal_api_for(user_id: string, account_epoch: number): ResealApi {
  const request_owner = {
    user_id,
    current: () =>
      is_vault_owned_by(user_id) && get_vault_account_epoch() === account_epoch,
  };

  return {
    get: (path) =>
      api_client.get(path, {
        skip_cache: true,
        skip_dedup: true,
        request_owner,
      }),
    post: (path, body) => api_client.post(path, body, { request_owner }),
    put: (path, body) => api_client.put(path, body, { request_owner }),
  };
}

async function server_holds_rekey(reseal_api: ResealApi): Promise<boolean> {
  const status = await fetch_storage_rekey_status(reseal_api);

  return status !== null && !status.may_start;
}

let in_flight: Promise<ResealRunResult | null> | null = null;
let retry_timer: ReturnType<typeof setTimeout> | null = null;

function clear_retry(): void {
  if (retry_timer) clearTimeout(retry_timer);
  retry_timer = null;
}

async function record_swept_ids(ids: string[]): Promise<void> {
  if (ids.length === 0) return;

  await with_vault_write_lock_bounded(async () => {
    const vault = get_vault_from_memory();

    if (!vault) return;

    const swept = new Set(vault.server_known_swept_ids ?? []);

    if (ids.every((id) => swept.has(id))) return;

    await write_vault_merged({
      next: {
        ...vault,
        server_known_swept_ids: merge_server_known_ids(
          vault.server_known_swept_ids,
          ids,
        ),
      },
    });
  }, VAULT_LOCK_WAIT_MS);
}

function keep_set_aside(
  before: EncryptedVault,
  after: EncryptedVault,
): EncryptedVault {
  const kept = new Set((after.legacy_keks ?? []).map((entry) => entry.k));
  const removed = (before.legacy_keks ?? []).filter(
    (entry) => !kept.has(entry.k),
  );

  return {
    ...after,
    set_aside_storage_keks: merge_set_aside_keks(
      after.set_aside_storage_keks,
      removed,
    ),
  };
}

function every_row_moved(result: ResealRunResult): boolean {
  return (
    result.status === "done" &&
    result.held_rows === 0 &&
    result.refused_writes === 0 &&
    result.unreadable_rows === 0 &&
    result.unsettled_ratchet_rows === 0
  );
}

async function retire_swept_storage_keks(
  swept_ids: string[],
  data_kek: string,
): Promise<boolean> {
  return with_vault_write_lock_bounded(async () => {
    const vault = get_vault_from_memory();

    if (!vault || vault.data_kek !== data_kek) return false;

    const next = retire_swept_keks(vault, swept_ids);

    if (!next) return true;

    const written = await write_vault_merged({
      next: keep_set_aside(vault, next),
    });

    return written.status === "written";
  }, VAULT_LOCK_WAIT_MS);
}

async function run_once(passphrase: string): Promise<ResealRunResult | null> {
  const account_epoch = get_vault_account_epoch();
  const vault = get_vault_from_memory();
  const account = await get_current_account();
  const user_id = account?.user?.id;

  if (!vault || !user_id || !needs_storage_reseal(vault)) return null;

  const data_kek = vault.data_kek;

  if (!data_kek) return null;

  const reseal_api = reseal_api_for(user_id, account_epoch);

  if (await server_holds_rekey(reseal_api)) return null;

  const untrusted = get_unswept_untrusted_raws(vault);
  const untrusted_old_raws = untrusted.raws;

  try {
    const result = await run_storage_reseal({
      vault,
      api: reseal_api,
      owner_id: user_id,
      store: local_progress_store(user_id),
      finish: (expected) => mark_storage_rekey_done(passphrase, expected),
      still_current: () => server_storage_key_matches(passphrase, data_kek),
      is_cancelled: () => get_vault_from_memory()?.data_kek !== data_kek,
      key_options: { untrusted_old_raws },
    });

    if (every_row_moved(result)) {
      await record_swept_ids(untrusted.ids);
    }

    return result;
  } finally {
    untrusted_old_raws.forEach(zero_uint8_array);
  }
}

function schedule_retry(passphrase: string, attempt: number): void {
  if (attempt >= RESEAL_RETRY_DELAYS_MS.length) return;
  clear_retry();
  retry_timer = setTimeout(() => {
    retry_timer = null;
    void start_storage_reseal(passphrase, attempt + 1);
  }, RESEAL_RETRY_DELAYS_MS[attempt]);
}

export function start_storage_reseal(
  passphrase: string,
  attempt = 0,
): Promise<ResealRunResult | null> {
  if (in_flight) return in_flight;

  const data_kek = get_vault_from_memory()?.data_kek;

  in_flight = run_once(passphrase)
    .catch((caught) => {
      ignore_error("services/crypto/storage_rotation:start", caught);

      return null;
    })
    .then((result) => {
      in_flight = null;
      if (
        result?.status === "interrupted" &&
        get_vault_from_memory()?.data_kek === data_kek
      ) {
        schedule_retry(passphrase, attempt);
      }
      if (result?.status === "done") void start_legacy_key_sweep(passphrase);

      return result;
    });

  return in_flight;
}

export type StorageMaintenance = "reseal_started" | "not_needed";

export async function run_storage_key_maintenance(
  passphrase: string,
): Promise<StorageMaintenance> {
  const outcome = await run_vault_step(passphrase);

  if (outcome.status === "skipped") return "not_needed";
  if (!needs_storage_reseal(get_vault_from_memory())) {
    void start_legacy_key_sweep(passphrase);

    return "not_needed";
  }

  void start_storage_reseal(passphrase);

  return "reseal_started";
}

type LocalReseal = "resealed" | "unreadable" | "pending";

async function reseal_local_entries(data_kek: string): Promise<LocalReseal> {
  try {
    const { changed, unreadable } = await rewrap_legacy_entries();

    if (changed !== 0 || get_vault_from_memory()?.data_kek !== data_kek) {
      return "pending";
    }

    return unreadable > 0 ? "unreadable" : "resealed";
  } catch (caught) {
    ignore_error("services/crypto/storage_rotation:local_reseal", caught);

    return "pending";
  }
}

let sweep_in_flight: Promise<ResealRunResult | null> | null = null;

async function sweep_once(passphrase: string): Promise<ResealRunResult | null> {
  const account_epoch = get_vault_account_epoch();
  const vault = get_vault_from_memory();
  const account = await get_current_account();
  const user_id = account?.user?.id;
  const data_kek = vault?.data_kek;

  if (!vault || !user_id || !data_kek || vault.data_kek_random !== true) {
    return null;
  }
  if (needs_storage_reseal(vault)) return null;

  const untrusted = get_unswept_untrusted_raws(vault);
  const untrusted_old_raws = untrusted.raws;
  const marker = await legacy_sweep_marker(vault, untrusted.ids);

  const keys = await legacy_sweep_marker(vault);
  const blocked = read_blocked_sweep(user_id, keys);

  if (
    legacy_sweep_done(user_id, marker) ||
    (blocked && blocked_retry_later(blocked, marker))
  ) {
    untrusted_old_raws.forEach(zero_uint8_array);

    return null;
  }
  const reseal_api = reseal_api_for(user_id, account_epoch);

  if (await server_holds_rekey(reseal_api)) {
    untrusted_old_raws.forEach(zero_uint8_array);

    return null;
  }

  const swept_kek_ids = legacy_kek_ids(vault);
  const password_keys = await derive_password_storage_keys(vault, passphrase);

  try {
    const result = await run_legacy_key_sweep({
      vault,
      api: reseal_api,
      owner_id: user_id,
      store: legacy_sweep_progress_store(user_id, marker),
      still_current: () => server_storage_key_matches(passphrase, data_kek),
      is_cancelled: () => get_vault_from_memory()?.data_kek !== data_kek,
      key_options: { extra_old_raws: password_keys, untrusted_old_raws },
    });

    if (every_row_moved(result)) {
      await record_swept_ids(untrusted.ids);
    }
    const finished =
      result.status === "done" || result.status === "not_needed";

    const retirable = retire_swept_keks(vault, swept_kek_ids) !== null;
    const unsettled =
      result.status === "done" &&
      !!result.unsettled_ratchet_rows &&
      retirable;
    const refused =
      result.status === "done"
        ? result.refused_writes !== 0
        : result.status === "interrupted" && result.counts.rejected > 0;
    const since = blocked?.since ?? Date.now();
    const may_retire = every_row_moved(result);
    const local = may_retire ? await reseal_local_entries(data_kek) : null;
    const retired =
      local === "resealed" &&
      (await retire_swept_storage_keks(swept_kek_ids, data_kek));
    const unopened =
      retirable &&
      ((result.status === "done" &&
        (!!result.unreadable_rows || !!result.held_rows)) ||
        local === "unreadable");
    const waiting = unsettled || refused || unopened;

    if (waiting) {
      const waited =
        !!blocked && Date.now() - blocked.since >= BLOCKED_RETRY_MS;
      const due = unsettled
        ? !result.retry_ratchet_rows || waited
        : unopened || (refused && retirable && waited);
      const announce = due && !blocked?.announced;

      save_blocked_sweep(user_id, {
        keys,
        marker,
        since,
        last_try: Date.now(),
        retry_soon: !finished || !!result.retry_ratchet_rows,
        announced: announce || !!blocked?.announced,
      });
      if (announce) {
        announce_pending(true, unsettled ? "saved_chats" : "saved_items");
      }
    } else if (
      finished &&
      !result.retry_ratchet_rows &&
      (!may_retire || retired)
    ) {
      mark_legacy_sweep_done(user_id, marker);
    }
    if (retired) clear_blocked_sweep(user_id);

    return result;
  } finally {
    password_keys.forEach(zero_uint8_array);
    untrusted_old_raws.forEach(zero_uint8_array);
  }
}

export function start_legacy_key_sweep(
  passphrase: string,
): Promise<ResealRunResult | null> {
  if (sweep_in_flight) return sweep_in_flight;

  sweep_in_flight = sweep_once(passphrase)
    .catch((caught) => {
      ignore_error("services/crypto/storage_rotation:legacy_sweep", caught);

      return null;
    })
    .finally(() => {
      sweep_in_flight = null;
    });

  return sweep_in_flight;
}

export function cancel_storage_reseal_retry(): void {
  clear_retry();
}
