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
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

const MAX_UNDECIDED_OPENINGS = 2048;
const UNDECIDED_CLAIMS = new Set(["unknown", "disputed", "replayed"]);
const UNDECIDED_STORE_KEY = "astermail_undecided_openings";
const DIGEST_PATTERN = /^[0-9a-f]{32}$/;
const undecided = new Set<string>();
let loaded = false;

function opening_digest(message_key: string): string {
  return bytesToHex(
    sha256(new TextEncoder().encode(`undecided_opening:${message_key}`)).slice(
      0,
      16,
    ),
  );
}

function load_undecided(): void {
  if (loaded) return;

  loaded = true;

  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(UNDECIDED_STORE_KEY) ?? "[]",
    );

    if (!Array.isArray(stored)) return;

    const restored = stored.filter(
      (value): value is string =>
        typeof value === "string" && DIGEST_PATTERN.test(value),
    );

    for (const digest of [...restored, ...undecided]) {
      undecided.delete(digest);
      undecided.add(digest);
    }
  } catch {
    return;
  }
}

function save_undecided(): void {
  try {
    localStorage.setItem(UNDECIDED_STORE_KEY, JSON.stringify([...undecided]));
  } catch {
    return;
  }
}

export function note_opening_claim(
  message_key: string,
  claim: string | null,
): void {
  if (!message_key || claim === null || !UNDECIDED_CLAIMS.has(claim)) return;

  load_undecided();

  const digest = opening_digest(message_key);

  undecided.delete(digest);
  undecided.add(digest);

  while (undecided.size > MAX_UNDECIDED_OPENINGS) {
    const oldest = undecided.values().next();

    if (oldest.done) break;

    undecided.delete(oldest.value);
  }

  save_undecided();
}

export function is_undecided_opening(message_key: string): boolean {
  if (!message_key) return false;

  load_undecided();

  return undecided.has(opening_digest(message_key));
}

export function clear_undecided_openings(): void {
  undecided.clear();
  loaded = true;

  try {
    localStorage.removeItem(UNDECIDED_STORE_KEY);
  } catch {
    return;
  }
}
