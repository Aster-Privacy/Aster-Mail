//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import {
  list_inactive_key_sets,
  unlock_inactive_key_sets_with_codes,
  type InactiveKeySetCodeEntry,
} from "../api/recovery";

import {
  build_verifier_candidates,
  decrypt_recovery_key_with_code,
  generate_all_recovery_shares,
  hash_recovery_code,
  matches_stored_code,
  type RecoveryShareData,
  type RecoveryShareOptions,
} from "./recovery_key";
import { zero_uint8_array } from "./secure_memory";

const MAX_CODES_PER_UNLOCK = 16;
export const MAX_ARCHIVED_KEY_SET_MOVES = 32;

export interface ArchivedKeySetRewrap {
  inactive_vault_id: string;
  recovery_shares: RecoveryShareData[];
}

export interface ArchivedKeySetMove {
  archived_key_set_rewraps: ArchivedKeySetRewrap[];
  archived_key_sets_kept: string[];
}

export type ArchivedKeySetUnlock =
  | {
      status: "ready";
      keys: Map<string, Uint8Array>;
      kept: string[];
    }
  | { status: "rate_limited" }
  | { status: "failed" };

function flag_on(raw: unknown): boolean {
  return raw === "1" || raw === "true";
}

export function archived_code_move_enabled(): boolean {
  return flag_on(import.meta.env.VITE_MOVE_ARCHIVED_CODE_WRAPS_ON_RENEWAL);
}

export function release_archived_key_set_unlock(
  unlock: ArchivedKeySetUnlock | null,
): void {
  if (!unlock || unlock.status !== "ready") return;
  for (const key of unlock.keys.values()) zero_uint8_array(key);
  unlock.keys.clear();
}

function zero_unlocked_keys(keys: Map<string, Uint8Array>): void {
  for (const key of keys.values()) zero_uint8_array(key);
  keys.clear();
}

async function codes_in_trial_order(
  codes: readonly string[],
  used_hashes: ReadonlySet<string>,
): Promise<string[][]> {
  if (used_hashes.size === 0) return [[...codes]];

  const unused: string[] = [];
  const used: string[] = [];

  for (const code of codes) {
    if (await matches_stored_code(await hash_recovery_code(code), used_hashes)) {
      used.push(code);
    } else {
      unused.push(code);
    }
  }

  return [unused, used];
}

export async function unlock_archived_key_sets(
  old_codes: readonly string[],
  used_hashes: ReadonlySet<string> = new Set(),
): Promise<ArchivedKeySetUnlock> {
  const listed = await list_inactive_key_sets();

  if (listed.error || !listed.data) return { status: "failed" };

  const pending = new Set(
    (listed.data.inactive_key_sets ?? []).map((set) => set.id),
  );
  const keys = new Map<string, Uint8Array>();
  const codes = [...new Set(old_codes)];

  if (
    pending.size === 0 ||
    codes.length === 0 ||
    pending.size > MAX_ARCHIVED_KEY_SET_MOVES
  ) {
    return { status: "ready", keys, kept: [...pending] };
  }

  for (const group of await codes_in_trial_order(codes, used_hashes)) {
    for (let start = 0; start < group.length; start += MAX_CODES_PER_UNLOCK) {
      if (keys.size === pending.size) break;

      const chunk = group.slice(start, start + MAX_CODES_PER_UNLOCK);
      const entries: InactiveKeySetCodeEntry[] = [];

      for (const code of chunk) {
        const code_hash = await hash_recovery_code(code);
        const candidates = await build_verifier_candidates(
          code_hash,
          listed.data.verifier_salts,
        );

        entries.push({
          code_hash,
          candidates,
          omit_code_hash:
            candidates.length > 0 && listed.data.code_hash_optional === true,
        });
      }

      const unlocked = await unlock_inactive_key_sets_with_codes(entries);

      if (unlocked.status === 429) {
        zero_unlocked_keys(keys);

        return { status: "rate_limited" };
      }

      if (unlocked.error || !unlocked.data) {
        zero_unlocked_keys(keys);

        return { status: "failed" };
      }

      for (const key_set of unlocked.data.key_sets ?? []) {
        if (!pending.has(key_set.inactive_vault_id)) continue;
        if (keys.has(key_set.inactive_vault_id)) continue;

        const index = key_set.code_index;
        const tried =
          typeof index === "number" && chunk[index] !== undefined
            ? [chunk[index]]
            : chunk;

        for (const code of tried) {
          try {
            keys.set(
              key_set.inactive_vault_id,
              await decrypt_recovery_key_with_code(
                {
                  encrypted_key: key_set.encrypted_recovery_key,
                  nonce: key_set.recovery_key_nonce,
                  salt: key_set.code_salt,
                },
                code,
              ),
            );
            break;
          } catch {
            continue;
          }
        }
      }
    }
  }

  return {
    status: "ready",
    keys,
    kept: [...pending].filter((id) => !keys.has(id)),
  };
}

export async function rewrap_archived_key_sets(
  unlock: Extract<ArchivedKeySetUnlock, { status: "ready" }>,
  new_codes: string[],
  new_shares: readonly RecoveryShareData[],
  share_options: RecoveryShareOptions,
): Promise<ArchivedKeySetMove> {
  const options: RecoveryShareOptions = {
    ...share_options,
    verifier_salt:
      new_shares.find((share) => share.verifier_salt)?.verifier_salt ??
      share_options.verifier_salt,
  };
  const rewraps: ArchivedKeySetRewrap[] = [];

  for (const [inactive_vault_id, recovery_key] of unlock.keys) {
    rewraps.push({
      inactive_vault_id,
      recovery_shares: await generate_all_recovery_shares(
        new_codes,
        recovery_key,
        options,
      ),
    });
  }

  return {
    archived_key_set_rewraps: rewraps,
    archived_key_sets_kept: [...unlock.kept],
  };
}
