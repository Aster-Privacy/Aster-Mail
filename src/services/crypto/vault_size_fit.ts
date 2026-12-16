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
import type { EncryptedVault } from "./key_manager_core";

import {
  bound_lane_replay,
  lane_replay_global_floor,
  lane_replay_recency,
  LANE_REPLAY_GLOBAL_FLOOR_KEY,
  normalize_lane_replay,
  type LaneReplayMap,
  type LaneReplayRecord,
} from "./lane_replay";
import {
  BOOTSTRAP_SEEN_ENTRIES,
  bootstrap_seen_count,
  bootstrap_seen_prekey_history,
  fold_legacy_bootstrap_replay,
  shrink_bootstrap_seen,
} from "./bootstrap_seen_map";

export const VAULT_UPLOAD_LIMIT_BYTES = 1024 * 1024;
export const VAULT_UPLOAD_HEADROOM_BYTES = 8 * 1024;
export const LANE_REPLAY_VAULT_BYTES = 48 * 1024;

const SEAL_OVERHEAD_BYTES = 16 + 16;
const SEEN_ENTRY_CHARS = 22;

export const VAULT_JSON_LIMIT_BYTES =
  Math.floor(
    ((VAULT_UPLOAD_LIMIT_BYTES - VAULT_UPLOAD_HEADROOM_BYTES) * 3) / 4,
  ) - SEAL_OVERHEAD_BYTES;

const encoder = new TextEncoder();

export function json_bytes(value: unknown): number {
  return value === undefined
    ? 0
    : encoder.encode(JSON.stringify(value)).length;
}

export function sealed_upload_bytes(vault: EncryptedVault): number {
  return (
    Math.ceil((json_bytes(vault) + SEAL_OVERHEAD_BYTES) / 3) * 4 +
    VAULT_UPLOAD_HEADROOM_BYTES / 2
  );
}

function as_map(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function lane_records(map: Record<string, unknown>): Map<string, LaneReplayRecord> {
  const records = new Map<string, LaneReplayRecord>();

  for (const [sender, stored] of Object.entries(map)) {
    if (sender && sender !== LANE_REPLAY_GLOBAL_FLOOR_KEY) {
      records.set(sender, normalize_lane_replay(stored));
    }
  }

  return records;
}

function write_lane(
  kept: Map<string, LaneReplayRecord>,
  floor: number,
): LaneReplayMap {
  const map: LaneReplayMap = {};

  if (floor > 0) map[LANE_REPLAY_GLOBAL_FLOOR_KEY] = { f: floor, e: [] };

  for (const [sender, record] of kept) map[sender] = record;

  return map;
}

function floor_only_lane(
  records: Map<string, LaneReplayRecord>,
  floor: number,
): LaneReplayMap {
  let raised = floor;

  for (const record of records.values()) {
    if (holds_entries(record)) {
      raised = Math.max(raised, lane_replay_recency(record), 1);
    }
  }

  return write_lane(new Map(), raised);
}

function entry_count(records: Map<string, LaneReplayRecord>): number {
  return [...records.values()].reduce(
    (sum, record) => sum + record.e.length,
    0,
  );
}

function holds_entries(record: LaneReplayRecord): boolean {
  return record.f > 0 || record.e.length > 0;
}

function fit_records(
  records: Map<string, LaneReplayRecord>,
  floor: number,
  limit: number,
): LaneReplayMap | null {
  const bounded = (total: number): LaneReplayMap => {
    const result = bound_lane_replay(records, floor, total);

    return write_lane(result.kept, result.floor);
  };
  let low = 0;
  let high = entry_count(records);

  while (low < high) {
    const middle = Math.ceil((low + high) / 2);

    if (json_bytes(bounded(middle)) <= limit) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }

  const lane = bounded(low);

  return json_bytes(lane) <= limit ? lane : null;
}

export function fit_lane_replay(stored: unknown, limit: number): unknown {
  if (stored === undefined || json_bytes(stored) <= limit) return stored;

  const map = as_map(stored);
  const records = lane_records(map);
  const floor = lane_replay_global_floor(map);
  const whole = fit_records(records, floor, limit);

  if (whole) return whole;

  const ranked = [...records].sort(
    ([left_sender, left], [right_sender, right]) =>
      lane_replay_recency(right) - lane_replay_recency(left) ||
      (left_sender < right_sender ? -1 : left_sender > right_sender ? 1 : 0),
  );
  const newest = (count: number): LaneReplayMap | null => {
    let raised = floor;

    for (const [, record] of ranked.slice(count)) {
      if (holds_entries(record)) {
        raised = Math.max(raised, lane_replay_recency(record), 1);
      }
    }

    return fit_records(new Map(ranked.slice(0, count)), raised, limit);
  };
  let low = 0;
  let high = Math.max(ranked.length - 1, 0);

  while (low < high) {
    const middle = Math.ceil((low + high) / 2);

    if (newest(middle)) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }

  return newest(low) ?? floor_only_lane(records, floor);
}

function excess(vault: EncryptedVault): number {
  return json_bytes(vault) - VAULT_JSON_LIMIT_BYTES;
}

function cap_seen(vault: EncryptedVault, limit: number): EncryptedVault {
  if (
    vault.bootstrap_seen === undefined ||
    bootstrap_seen_count(vault.bootstrap_seen) <= limit
  ) {
    return vault;
  }

  return {
    ...vault,
    bootstrap_seen: shrink_bootstrap_seen(
      vault.bootstrap_seen,
      limit,
      vault.ratchet_signed_prekey_public,
      bootstrap_seen_prekey_history(vault),
    ),
  };
}

export function fit_vault_sections(vault: EncryptedVault): EncryptedVault {
  let fitted: EncryptedVault = cap_seen(
    vault.lane_replay === undefined
      ? vault
      : {
          ...vault,
          lane_replay: fit_lane_replay(
            vault.lane_replay,
            LANE_REPLAY_VAULT_BYTES,
          ) as EncryptedVault["lane_replay"],
        },
    BOOTSTRAP_SEEN_ENTRIES,
  );

  if (excess(fitted) <= 0) return fitted;

  if (fitted.bootstrap_replay !== undefined) {
    const { bootstrap_replay, ...rest } = fitted;

    fitted = cap_seen(
      {
        ...rest,
        bootstrap_seen: fold_legacy_bootstrap_replay(
          fitted.bootstrap_seen,
          bootstrap_replay,
        ),
      },
      BOOTSTRAP_SEEN_ENTRIES,
    );
  }

  if (excess(fitted) <= 0) return fitted;

  if (fitted.lane_replay !== undefined) {
    const lane_bytes = json_bytes(fitted.lane_replay);

    fitted = {
      ...fitted,
      lane_replay: fit_lane_replay(
        fitted.lane_replay,
        Math.max(lane_bytes - excess(fitted), 0),
      ) as EncryptedVault["lane_replay"],
    };
  }

  for (
    let round = 0;
    round < 4 && excess(fitted) > 0 && fitted.bootstrap_seen !== undefined;
    round++
  ) {
    const count = bootstrap_seen_count(fitted.bootstrap_seen);
    const cut = Math.ceil(excess(fitted) / SEEN_ENTRY_CHARS) + 1;

    fitted =
      round === 3 || count - cut <= 0
        ? {
            ...fitted,
            bootstrap_seen: shrink_bootstrap_seen(fitted.bootstrap_seen, 0),
          }
        : cap_seen(fitted, count - cut);
  }

  return fitted;
}
