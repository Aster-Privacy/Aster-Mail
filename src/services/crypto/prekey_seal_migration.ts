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
import type { PrekeySealKind } from "./prekey_seal";

import {
  drop_server_ec_secret,
  reseal_server_ec_secrets,
} from "./ec_prekey_store";
import {
  get_vault_account_epoch,
  get_vault_owner_id,
  has_vault_in_memory,
} from "./memory_key_store";
import {
  drop_server_pq_secret,
  reseal_server_pq_secrets,
} from "./pq_prekey_store";
import {
  create_prekey_seal_key,
  legacy_prekey_seals_retired,
  load_prekey_seal_key,
  prekey_seal_writes_ready,
  retire_legacy_prekey_seals,
} from "./prekey_seal";
import { replace_signed_prekey } from "./signed_prekey_rotation";

export const PREKEY_SEAL_MAX_OPEN_FAILURES = 3;

const FAILURES_STORAGE_KEY = "aster_prekey_seal_open_failures";

interface UnopenableRow {
  kind: PrekeySealKind;
  key_id: number;
}

interface Migration {
  owner: string;
  current: () => boolean;
}

let in_flight: { run: Migration; result: Promise<boolean> } | null = null;
let memory_failures: { owner: string; counts: Record<string, number> } | null =
  null;

function row_label(row: UnopenableRow): string {
  return `${row.kind}:${row.key_id}`;
}

function read_failures(owner: string): Record<string, number> {
  const cached = memory_failures?.owner === owner ? memory_failures.counts : {};

  try {
    const raw = localStorage.getItem(`${FAILURES_STORAGE_KEY}:${owner}`);

    if (!raw) return { ...cached };

    const parsed: unknown = JSON.parse(raw);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    const counts: Record<string, number> = {};

    for (const [label, value] of Object.entries(parsed)) {
      if (Number.isSafeInteger(value) && (value as number) > 0) {
        counts[label] = value as number;
      }
    }

    return counts;
  } catch {
    return { ...cached };
  }
}

function write_failures(owner: string, counts: Record<string, number>): void {
  const key = `${FAILURES_STORAGE_KEY}:${owner}`;

  memory_failures = { owner, counts: { ...counts } };

  try {
    if (Object.keys(counts).length === 0) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(counts));
    }
  } catch {
    return;
  }
}

export function reset_prekey_seal_open_failures(): void {
  const owner = get_vault_owner_id();

  if (owner) write_failures(owner, {});
}

async function scan_server_rows(
  run: Migration,
  seal_key: CryptoKey | null,
): Promise<UnopenableRow[] | null> {
  const unopenable: UnopenableRow[] = [];
  const pq_done = await reseal_server_pq_secrets(
    seal_key,
    (key_id) => unopenable.push({ kind: "pq", key_id }),
    run.current,
  );

  if (!run.current() || !pq_done) return null;
  const ec_done = await reseal_server_ec_secrets(
    seal_key,
    (key_id) => unopenable.push({ kind: "ec", key_id }),
    run.current,
  );

  return run.current() && ec_done ? unopenable : null;
}

async function drop_row(run: Migration, row: UnopenableRow): Promise<boolean> {
  return row.kind === "ec"
    ? drop_server_ec_secret(row.key_id, run.current)
    : drop_server_pq_secret(row.key_id, run.current);
}

async function upload_replacements(
  run: Migration,
  rows: UnopenableRow[],
): Promise<boolean> {
  try {
    if (rows.some((row) => row.kind === "ec")) {
      const { replenish_ec_one_time_prekeys } =
        await import("./ec_prekey_service");

      if (!run.current()) return false;
      await replenish_ec_one_time_prekeys();
    }

    if (rows.some((row) => row.kind === "pq")) {
      const { generate_and_upload_prekeys } = await import("./prekey_service");

      if (!run.current() || !(await generate_and_upload_prekeys(true)))
        return false;
    }

    return run.current();
  } catch {
    return false;
  }
}

async function replace_rows(
  run: Migration,
  rows: UnopenableRow[],
): Promise<boolean> {
  for (const row of rows) {
    if (!run.current() || !(await drop_row(run, row))) return false;
  }

  return run.current() && (rows.length === 0 || upload_replacements(run, rows));
}

async function rotate_after_lost_key(
  run: Migration,
  unopenable: UnopenableRow[],
): Promise<CryptoKey | null> {
  const seal_key = await create_prekey_seal_key();

  if (!run.current() || !seal_key) return null;

  const settled = await scan_server_rows(run, seal_key);

  if (!settled) return null;

  const still_unopenable = new Set(settled.map(row_label));
  const lost = unopenable.filter((row) => still_unopenable.has(row_label(row)));

  if (lost.length === 0) return seal_key;

  if (!(await replace_rows(run, lost))) return null;

  if (!run.current() || !(await replace_signed_prekey())) return null;

  return seal_key;
}

async function settle_unopenable(
  run: Migration,
  rows: UnopenableRow[],
): Promise<boolean> {
  const counts = read_failures(run.owner);
  const due: UnopenableRow[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    const label = row_label(row);

    seen.add(label);
    counts[label] = (counts[label] ?? 0) + 1;

    if (counts[label] >= PREKEY_SEAL_MAX_OPEN_FAILURES) due.push(row);
  }

  for (const label of Object.keys(counts)) {
    if (!seen.has(label)) delete counts[label];
  }

  write_failures(run.owner, counts);

  if (due.length === 0) return rows.length === 0;

  if (!(await replace_rows(run, due)) || !run.current()) return false;

  for (const row of due) delete counts[row_label(row)];

  write_failures(run.owner, counts);

  return due.length === rows.length;
}

async function run_migration(run: Migration): Promise<boolean> {
  if (!has_vault_in_memory()) return false;

  if (!(await prekey_seal_writes_ready())) return run.current();
  if (!run.current()) return false;

  let seal_key = await load_prekey_seal_key();

  if (!run.current()) return false;
  if (seal_key && legacy_prekey_seals_retired()) return true;

  if (!seal_key) {
    const unopenable = await scan_server_rows(run, null);

    if (!run.current() || !unopenable) return false;

    seal_key =
      unopenable.length > 0
        ? await rotate_after_lost_key(run, unopenable)
        : await create_prekey_seal_key();

    if (!run.current() || !seal_key) return false;
  }

  const unopenable = await scan_server_rows(run, seal_key);

  if (!run.current() || !unopenable) return false;

  if (!(await settle_unopenable(run, unopenable))) return false;

  return run.current() && (await retire_legacy_prekey_seals()) && run.current();
}

export function migrate_prekey_seals(): Promise<boolean> {
  if (in_flight?.run.current()) return in_flight.result;
  const owner = get_vault_owner_id();
  const epoch = get_vault_account_epoch();

  if (!owner || !has_vault_in_memory()) return Promise.resolve(false);
  const run: Migration = {
    owner,
    current: () =>
      epoch === get_vault_account_epoch() &&
      owner === get_vault_owner_id() &&
      has_vault_in_memory(),
  };
  const result = run_migration(run)
    .catch(() => false)
    .finally(() => {
      if (in_flight?.run === run) in_flight = null;
    });

  in_flight = { run, result };

  return result;
}

export function start_prekey_seal_migration(): void {
  void migrate_prekey_seals();
}
