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
import { has_revision } from "./preference_record";

const PREFIX = "aster:mail-preferences:";
const HISTORY_LIMIT = 64;
const accepted_versions = new Map<string, number>();

export function accepted_preferences_version(
  account_id: string | null,
): number | undefined {
  return account_id ? accepted_versions.get(account_id) : undefined;
}

interface Checkpoint {
  version: number;
  tokens: string[];
  bound?: boolean;
}

function read_checkpoint(key: string): Checkpoint | null {
  const raw = localStorage.getItem(key);

  if (raw === null) return null;

  const value = JSON.parse(raw);

  if (
    !Number.isSafeInteger(value?.version) ||
    value.version < 0 ||
    !Array.isArray(value.tokens) ||
    !value.tokens.length ||
    !value.tokens.every((token: unknown) => typeof token === "string")
  ) {
    throw new Error("Invalid checkpoint");
  }

  return value;
}

export function requires_revision(account_id: string | null): boolean {
  return !!account_id && read_checkpoint(PREFIX + account_id)?.bound === true;
}

export function may_initialize_preferences(account_id: string | null): boolean {
  if (!account_id) return true;
  try {
    return read_checkpoint(PREFIX + account_id) === null;
  } catch {
    return false;
  }
}

export async function accept_preferences_snapshot(
  account_id: string | null,
  version: number | undefined,
  encrypted: string,
): Promise<boolean> {
  if (!account_id) return true;
  if (!Number.isSafeInteger(version) || version === undefined || version < 0) {
    return false;
  }

  const key = PREFIX + account_id;

  try {
    const ciphertext = atob(encrypted);

    if (ciphertext.length < 16) return false;

    const bound = has_revision(
      Uint8Array.from(ciphertext, (c) => c.charCodeAt(0)),
    );
    const token = btoa(ciphertext.slice(-16));

    const record = () => {
      const prior = read_checkpoint(key);

      if (prior) {
        if (prior.bound && !bound) return false;
        if (version < prior.version) return false;
        if (version === prior.version) {
          if (prior.tokens[0] !== token) return false;
          accepted_versions.set(account_id, version);

          return true;
        }
        if (prior.tokens.includes(token)) return false;
      }

      const tokens = [token, ...(prior?.tokens ?? [])].slice(0, HISTORY_LIMIT);

      localStorage.setItem(key, JSON.stringify({ version, tokens, bound }));
      accepted_versions.set(account_id, version);

      return true;
    };

    return navigator.locks
      ? await navigator.locks.request(key, record)
      : record();
  } catch {
    return false;
  }
}
