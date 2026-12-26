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
export interface UnconfirmedDismissals {
  session: number;
  keys: ReadonlySet<string>;
}

let dismissals: UnconfirmedDismissals = { session: 0, keys: new Set() };

const listeners = new Set<() => void>();

function replace_dismissals(next: UnconfirmedDismissals): void {
  dismissals = next;
  listeners.forEach((listener) => listener());
}

export function unconfirmed_dismissal_key(
  account_id: string | null,
  email: string,
  fingerprint: string,
): string {
  return JSON.stringify([account_id, email.trim().toLowerCase(), fingerprint]);
}

export function unconfirmed_dismissals(): UnconfirmedDismissals {
  return dismissals;
}

export function subscribe_unconfirmed_dismissals(
  listener: () => void,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function keep_unconfirmed_dismissed(key: string): void {
  replace_dismissals({
    ...dismissals,
    keys: new Set(dismissals.keys).add(key),
  });
}

export function clear_unconfirmed_dismissals(): void {
  replace_dismissals({ session: dismissals.session + 1, keys: new Set() });
}
