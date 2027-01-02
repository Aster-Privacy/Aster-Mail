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
const WAIT_STORAGE_KEY = "aster_address_entry_waits";
const MAX_WAITS = 200;
const WAIT_KEPT_MS = 7 * 24 * 60 * 60 * 1000;
const WAIT_STEPS_MS = [
  60 * 1000,
  5 * 60 * 1000,
  30 * 60 * 1000,
  2 * 60 * 60 * 1000,
];

const LONGEST_WAIT_MS = Math.max(...WAIT_STEPS_MS);

interface SignatureWait {
  attempts: number;
  retry_at: number;
}

function is_signature_wait(value: unknown): value is SignatureWait {
  const wait = value as SignatureWait | null;

  return (
    typeof wait?.attempts === "number" && typeof wait.retry_at === "number"
  );
}

function read_waits(): Map<string, SignatureWait> | null {
  try {
    const raw = localStorage.getItem(WAIT_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : {};
    const waits = new Map<string, SignatureWait>();

    if (!parsed || typeof parsed !== "object") return waits;

    for (const [key, value] of Object.entries(parsed)) {
      if (!is_signature_wait(value)) continue;
      if (Date.now() - value.retry_at > WAIT_KEPT_MS) continue;

      waits.set(key, value);
    }

    return waits;
  } catch {
    return null;
  }
}

function save_waits(waits: Map<string, SignatureWait>): boolean {
  try {
    const kept = [...waits]
      .sort(([, left], [, right]) => right.retry_at - left.retry_at)
      .slice(0, MAX_WAITS);

    localStorage.setItem(
      WAIT_STORAGE_KEY,
      JSON.stringify(Object.fromEntries(kept)),
    );

    return true;
  } catch {
    return false;
  }
}

export function next_signature_wait(key: string): number | null {
  const waits = read_waits();

  if (!waits) return null;

  const now = Date.now();
  const wait = waits.get(key);
  const left = (wait?.retry_at ?? 0) - now;

  if (left > 0 && left <= LONGEST_WAIT_MS) return left;

  const attempts = wait?.attempts ?? 0;
  const step = WAIT_STEPS_MS[attempts];

  if (step === undefined) return null;

  waits.set(key, { attempts: attempts + 1, retry_at: now + step });

  return save_waits(waits) ? step : null;
}
