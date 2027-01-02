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
import type { EncryptedVault } from "./key_manager";

import { get_codes_status, get_recovery_methods } from "../api/recovery";

import { base64_to_array } from "./base64";
import {
  derive_lane_storage_seal_key,
  paired_storage_secrets,
  type PairedStorageSecret,
} from "./lane_storage_secret";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  get_vault_owner_id,
  on_vault_cleared,
} from "./memory_key_store";
import {
  open_lane_key_private,
  seal_lane_key_with_seal_key,
  type LaneKeySecret,
} from "./ratchet_lane_key";
import {
  classify_recovery_backup_coverage,
  identity_pair_mark,
  identity_pair_marks,
  inbound_key_marks,
  read_recovery_backup_coverage,
  read_recovery_backup_pairs,
} from "./recovery_backup_coverage";
import {
  recovery_codes_of,
  refresh_recovery_backup,
} from "./recovery_backup_refresh";
import { read_latest_vault, vault_passphrase } from "./vault_cas_write";
import { is_rolled_back_vault } from "./vault_generation";
import { with_vault_write_lock } from "./vault_write_lock";

const CONFIRMED_MS = 60 * 1000;
const UNCONFIRMED_RETRY_MS = 10 * 60 * 1000;
const BACKUP_SAVE_INTERVAL_MS = 24 * 60 * 60 * 1000;
const BACKUP_WAIT_MS = 24 * 60 * 60 * 1000;
const ERROR_WAIT_MS = 60 * 60 * 1000;
const WAIT_PREFIX = "aster_lane_storage_wait:";
const BACKUP_SAVE_PREFIX = "aster_lane_storage_backup_at:";

export interface LaneStorageIdentity {
  identity_jwk: string;
  identity_public: string;
  address_form: string | null;
}

export type ConfirmedStorageSecret =
  | { state: "confirmed"; secret: string }
  | { state: "uncovered"; secret: string; has_backup: boolean }
  | { state: "unpaired" }
  | { state: "unconfirmed" };

interface ServerCopies {
  vault: EncryptedVault;
  backup_pairs: string[] | "none";
}

interface CopyCheck {
  user_id: string;
  epoch: number;
  until: number;
  copies: Promise<ServerCopies | null>;
}

let last_check: CopyCheck | null = null;
let drop_timer: ReturnType<typeof setTimeout> | undefined;

const waits = new Map<string, number>();

function drop_check(): void {
  clearTimeout(drop_timer);
  drop_timer = undefined;
  last_check = null;
}

export function reset_lane_storage_confirmation(): void {
  drop_check();
  waits.clear();
}

on_vault_cleared(drop_check);

export function start_storage_wait(
  user_id: string,
  wait_ms = ERROR_WAIT_MS,
): void {
  const until = Date.now() + wait_ms;

  waits.set(user_id, until);

  try {
    localStorage.setItem(`${WAIT_PREFIX}${user_id}`, String(until));
  } catch {
    return;
  }
}

export function is_storage_waiting(user_id: string): boolean {
  let until = waits.get(user_id) ?? 0;

  try {
    until = Math.max(
      until,
      Number(localStorage.getItem(`${WAIT_PREFIX}${user_id}`)) || 0,
    );
  } catch {
    until = waits.get(user_id) ?? 0;
  }

  return until > Date.now() && until - Date.now() <= BACKUP_WAIT_MS;
}

type BackupState =
  | { state: "none" }
  | { state: "covered"; pairs: string[]; is_complete: boolean }
  | { state: "outdated" }
  | { state: "fixed" }
  | { state: "unknown" };

async function backup_state(
  user_id: string,
  held: EncryptedVault,
): Promise<BackupState> {
  const [methods, codes] = await Promise.all([
    get_recovery_methods(),
    get_codes_status({ skip_cache: true }),
  ]);

  if (methods.error || codes.error || !methods.data || !codes.data) {
    return { state: "unknown" };
  }
  if (methods.data.has_phrase !== false) return { state: "fixed" };
  if (methods.data.has_codes === false && codes.data.total === 0) {
    return { state: "none" };
  }

  const recorded = read_recovery_backup_pairs(user_id);

  if (
    !recorded ||
    codes.data.backup_bound === false ||
    recorded.generation !== codes.data.backup_generation
  ) {
    return { state: "outdated" };
  }

  const marks = await identity_pair_marks(held);

  return {
    state: "covered",
    pairs: recorded.pairs,
    is_complete: marks.every((mark) => recorded.pairs.includes(mark)),
  };
}

function may_save_backup(user_id: string): boolean {
  const key = `${BACKUP_SAVE_PREFIX}${user_id}`;

  try {
    const last_at = Number(localStorage.getItem(key) ?? 0);

    if (
      last_at <= Date.now() &&
      Date.now() - last_at < BACKUP_SAVE_INTERVAL_MS
    ) {
      return false;
    }
    localStorage.setItem(key, String(Date.now()));

    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}

function save_current_backup(is_current: () => boolean): Promise<boolean> {
  return with_vault_write_lock(async () => {
    const passphrase = vault_passphrase();
    const latest = passphrase ? await read_latest_vault(passphrase) : null;

    if (!passphrase || !latest) return false;

    const user_id = get_vault_owner_id() ?? "";
    const coverage = classify_recovery_backup_coverage(
      await inbound_key_marks(latest.vault),
      read_recovery_backup_coverage(user_id),
    );

    return is_current() && coverage !== "would_shrink"
      ? refresh_recovery_backup(latest.vault, passphrase)
      : false;
  });
}

async function read_server_copies(
  user_id: string,
  epoch: number,
): Promise<ServerCopies | null> {
  const is_current = () =>
    get_vault_owner_id() === user_id && get_vault_account_epoch() === epoch;
  const held = get_vault_from_memory();

  if (!held) return null;

  let backup = await backup_state(user_id, held);

  if (
    (backup.state === "outdated" ||
      (backup.state === "covered" && !backup.is_complete)) &&
    is_current() &&
    recovery_codes_of(held).length > 0 &&
    may_save_backup(user_id) &&
    (await save_current_backup(is_current))
  ) {
    backup = await backup_state(user_id, held);
  }
  if (!is_current()) return null;
  if (
    backup.state === "outdated" ||
    backup.state === "fixed" ||
    (backup.state === "covered" && backup.pairs.length === 0)
  ) {
    start_storage_wait(user_id, BACKUP_WAIT_MS);
  } else if (backup.state === "unknown") {
    start_storage_wait(user_id);
  }
  const passphrase = vault_passphrase();

  if (!passphrase || !is_current()) return null;

  const latest = await read_latest_vault(passphrase);

  if (!latest || !is_current() || is_rolled_back_vault(user_id, latest.vault)) {
    return null;
  }

  return {
    vault: latest.vault,
    backup_pairs:
      backup.state === "none"
        ? "none"
        : backup.state === "covered"
          ? backup.pairs
          : [],
  };
}

function server_copies(): Promise<ServerCopies | null> {
  const user_id = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  if (!user_id) return Promise.resolve(null);
  if (
    last_check?.user_id === user_id &&
    last_check.epoch === epoch &&
    Date.now() < last_check.until
  ) {
    return last_check.copies;
  }

  drop_check();

  const check: CopyCheck = {
    user_id,
    epoch,
    until: Number.POSITIVE_INFINITY,
    copies: read_server_copies(user_id, epoch)
      .catch(() => null)
      .then((copies) => {
        const kept_ms = copies ? CONFIRMED_MS : UNCONFIRMED_RETRY_MS;

        check.until = Date.now() + kept_ms;
        if (last_check === check) {
          drop_timer = setTimeout(drop_check, kept_ms);
        }
        if (!copies && get_vault_owner_id() === user_id) {
          start_storage_wait(user_id);
        }

        return copies;
      }),
  };

  last_check = check;

  return check.copies;
}

async function is_in_backup(
  pair: PairedStorageSecret,
  backup_pairs: string[] | "none",
): Promise<boolean> {
  return (
    backup_pairs === "none" ||
    backup_pairs.includes(
      await identity_pair_mark(pair.account_identity, pair.account_pq_public),
    )
  );
}

export async function confirmed_storage_secret(
  own: LaneStorageIdentity,
  is_urgent = false,
): Promise<ConfirmedStorageSecret> {
  const held = get_vault_from_memory();
  const pairs = held
    ? paired_storage_secrets(held, own.identity_public, own.address_form)
    : [];

  if (pairs.length === 0) return { state: "unpaired" };

  const user_id = get_vault_owner_id();

  if (!user_id || (!is_urgent && is_storage_waiting(user_id))) {
    return { state: "unconfirmed" };
  }

  const copies = await server_copies();

  if (!copies) return { state: "unconfirmed" };

  const served = paired_storage_secrets(
    copies.vault,
    own.identity_public,
    own.address_form,
  );

  const copy = served.find((other) =>
    pairs.some((pair) => pair.secret === other.secret),
  );

  if (!copy) return { state: "unpaired" };

  return (await is_in_backup(copy, copies.backup_pairs))
    ? { state: "confirmed", secret: copy.secret }
    : {
        state: "uncovered",
        secret: copy.secret,
        has_backup: copies.backup_pairs.length > 0,
      };
}

function seal_key_of(secret: string, record: string): Uint8Array | null {
  let bytes: Uint8Array | null = null;

  try {
    bytes = base64_to_array(secret);

    return derive_lane_storage_seal_key(bytes, record);
  } catch {
    return null;
  } finally {
    bytes?.fill(0);
  }
}

function is_same(a: Uint8Array, b: Uint8Array): boolean {
  return a.length === b.length && a.every((byte, index) => byte === b[index]);
}

export async function seal_with_confirmed_secret(
  own: LaneStorageIdentity,
  record: string,
  lane_secret: LaneKeySecret,
  secret: string,
): Promise<string | null> {
  const seal_key = seal_key_of(secret, record);

  if (!seal_key) return null;

  let reopened: LaneKeySecret | null = null;

  try {
    const sealed_private = await seal_lane_key_with_seal_key(
      own.identity_jwk,
      record,
      lane_secret,
      seal_key,
    );

    reopened = await open_lane_key_private(
      own.identity_jwk,
      record,
      sealed_private,
      seal_key,
    );

    return reopened &&
      is_same(reopened.ec_private, lane_secret.ec_private) &&
      is_same(reopened.pq_secret, lane_secret.pq_secret)
      ? sealed_private
      : null;
  } catch {
    return null;
  } finally {
    seal_key.fill(0);
    reopened?.ec_private.fill(0);
    reopened?.pq_secret.fill(0);
  }
}
