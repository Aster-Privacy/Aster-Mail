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
export interface OwnAddressTombstone {
  form: string;
  row_key: string;
  proof: string;
}

export interface OwnAddressStamp {
  at: number;
  tab: string;
}

const buried = new Map<string, Map<string, OwnAddressTombstone[]>>();
const doubted = new Map<string, Map<string, number>>();
const changed = new Map<string, Map<string, OwnAddressStamp>>();
const touched = new Map<string, Map<string, number>>();
let touches = 0;
let all_touched = 0;
const this_tab = random_tab_id();
let clock = 0;

function random_tab_id(): string {
  const bytes = new Uint8Array(8);

  crypto.getRandomValues(bytes);

  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function reset_own_address_tombstones(): void {
  buried.clear();
  doubted.clear();
  changed.clear();
  touched.clear();
}

function touch(account_id: string, form: string): void {
  const marks = touched.get(account_id) ?? new Map<string, number>();

  touches += 1;
  marks.set(form, touches);
  touched.set(account_id, marks);
}

export function touch_every_own_address(): void {
  touches += 1;
  all_touched = touches;
}

export function own_address_touches(): number {
  return touches;
}

export function touched_own_address_since(
  account_id: string,
  form: string,
  since: number,
): boolean {
  return (
    all_touched > since || (touched.get(account_id)?.get(form) ?? 0) > since
  );
}

export function next_own_address_stamp(): OwnAddressStamp {
  clock = Math.max(clock + 1, Date.now());

  return { at: clock, tab: this_tab };
}

function is_later(a: OwnAddressStamp, b: OwnAddressStamp): boolean {
  return a.at > b.at || (a.at === b.at && a.tab > b.tab);
}

export function take_own_address_stamp(
  account_id: string,
  form: string,
  stamp: OwnAddressStamp,
): boolean {
  clock = Math.max(clock, stamp.at);

  const seen = changed.get(account_id) ?? new Map<string, OwnAddressStamp>();
  const last = seen.get(form);

  if (last && !is_later(stamp, last)) return false;

  seen.set(form, { ...stamp });
  changed.set(account_id, seen);
  touch(account_id, form);

  return true;
}

export function bury_own_addresses(
  account_id: string,
  tombstones: OwnAddressTombstone[],
): string[] {
  const forms: string[] = [];

  if (!account_id) return forms;

  for (const tombstone of tombstones) {
    if (!tombstone.form || !tombstone.row_key || !tombstone.proof) continue;

    const held = buried.get(account_id) ?? new Map();
    const rows: OwnAddressTombstone[] = held.get(tombstone.form) ?? [];

    rows.push({ ...tombstone });
    held.set(tombstone.form, rows);
    buried.set(account_id, held);
    doubted.get(account_id)?.delete(tombstone.form);
    forms.push(tombstone.form);
  }

  return forms;
}

export function is_buried_own_address(
  account_id: string,
  form: string,
): boolean {
  return Boolean(buried.get(account_id)?.has(form));
}

export function unbury_own_address(account_id: string, form: string): void {
  touch(account_id, form);
  buried.get(account_id)?.delete(form);
  doubted.get(account_id)?.delete(form);
}

export function doubt_own_address_tombstones(at: number): void {
  for (const [account_id, held] of buried) {
    const marks = doubted.get(account_id) ?? new Map<string, number>();

    for (const form of held.keys()) marks.set(form, at);
    doubted.set(account_id, marks);
  }
}

export function is_doubted_own_address(
  account_id: string,
  form: string,
): boolean {
  return Boolean(doubted.get(account_id)?.has(form));
}

export function settle_doubted_own_addresses(
  account_id: string,
  listed_since: number,
  proven: Set<string>,
  complete: boolean,
): void {
  const marks = doubted.get(account_id);

  if (!marks) return;

  for (const [form, at] of [...marks]) {
    if (at > listed_since) continue;
    if (proven.has(form)) unbury_own_address(account_id, form);
    else if (complete) marks.delete(form);
  }
}
