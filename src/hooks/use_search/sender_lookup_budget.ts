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
const WINDOW_MS = 60_000;
const MAX_NEW_SENDERS_PER_WINDOW = 6;

const admitted = new Map<string, number>();

export function admit_sender_lookup(sender_email: string): boolean {
  const sender = sender_email.trim().toLowerCase();
  const now = Date.now();

  for (const [address, admitted_at] of admitted) {
    if (now - admitted_at >= WINDOW_MS) admitted.delete(address);
  }

  if (admitted.has(sender)) return true;
  if (admitted.size >= MAX_NEW_SENDERS_PER_WINDOW) return false;

  admitted.set(sender, now);

  return true;
}
