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
import type { SerializedState } from "./double_ratchet";

import { array_to_base64 } from "./base64";
import { reached_field, read_reached_chains } from "./ratchet_reached_chains";

export type StoredRatchetState = SerializedState & {
  write_revision?: number;
  write_token?: string;
  saved_promotions?: string[];
};

export interface RatchetWriteStamp {
  write_revision: number;
  write_token: string;
}

export class StaleRatchetStateError extends Error {
  constructor() {
    super("Ratchet state changed since it was loaded");
    this.name = "StaleRatchetStateError";
  }
}

const ABSENT_STAMP = "absent";
const MAX_SAVED_PROMOTIONS = 8;
const loaded_stamps = new WeakMap<object, string>();

export function stored_revision(stored: StoredRatchetState | null): number {
  const revision = stored?.write_revision;

  return typeof revision === "number" &&
    Number.isSafeInteger(revision) &&
    revision >= 0
    ? revision
    : 0;
}

export function stored_stamp(stored: StoredRatchetState | null): string {
  if (!stored) return ABSENT_STAMP;

  const token = stored.write_token;

  return typeof token === "string" && token.length > 0
    ? `token:${token}`
    : `legacy:${stored_revision(stored)}`;
}

export function remember_stamp(ratchet: object, stamp: string): void {
  loaded_stamps.set(ratchet, stamp);
}

export function fresh_write_token(): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(16)));
}

export function next_write_stamp(
  ratchet: object,
  stored: StoredRatchetState | null,
): RatchetWriteStamp {
  const loaded = loaded_stamps.get(ratchet);

  if (loaded !== undefined && loaded !== stored_stamp(stored)) {
    throw new StaleRatchetStateError();
  }

  return {
    write_revision: stored_revision(stored) + 1,
    write_token: fresh_write_token(),
  };
}

export function stamp_of_write(stamp: RatchetWriteStamp): string {
  return `token:${stamp.write_token}`;
}

export function with_saved_promotion(
  stored: StoredRatchetState | null,
  promotion: string | null,
): string[] {
  const saved = stored?.saved_promotions ?? [];

  return promotion === null
    ? saved
    : [...saved, promotion].slice(-MAX_SAVED_PROMOTIONS);
}

export function without_revision(stored: StoredRatchetState): SerializedState {
  return {
    state: stored.state,
    conversation_id: stored.conversation_id,
    ...reached_field(read_reached_chains(stored.reached_chains)),
  };
}
