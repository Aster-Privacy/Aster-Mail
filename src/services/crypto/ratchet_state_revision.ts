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

export type StoredRatchetState = SerializedState & { write_revision?: number };

export class StaleRatchetStateError extends Error {
  constructor() {
    super("Ratchet state changed since it was loaded");
    this.name = "StaleRatchetStateError";
  }
}

const loaded_revisions = new WeakMap<object, number>();

export function stored_revision(stored: StoredRatchetState | null): number {
  const revision = stored?.write_revision;

  return typeof revision === "number" &&
    Number.isSafeInteger(revision) &&
    revision >= 0
    ? revision
    : 0;
}

export function remember_revision(ratchet: object, revision: number): void {
  loaded_revisions.set(ratchet, revision);
}

export function next_write_revision(
  ratchet: object,
  stored: StoredRatchetState | null,
): number {
  const current = stored_revision(stored);
  const loaded = loaded_revisions.get(ratchet);

  if (loaded !== undefined && loaded !== current) {
    throw new StaleRatchetStateError();
  }

  return current + 1;
}

export function without_revision(stored: StoredRatchetState): SerializedState {
  return { state: stored.state, conversation_id: stored.conversation_id };
}
