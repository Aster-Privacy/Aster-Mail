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
import type {
  OwnAddressStamp,
  OwnAddressTombstone,
} from "./own_address_tombstones";

import { own_address_form } from "./own_address_form";

export interface OwnAddressRelease {
  kind: "release";
  account_id: string;
  stamp: OwnAddressStamp;
  tombstones: OwnAddressTombstone[];
}

export interface OwnAddressCreate {
  kind: "create";
  account_id: string;
  stamp: OwnAddressStamp;
  forms: string[];
}

export type OwnAddressChange = OwnAddressRelease | OwnAddressCreate;

type ChangeListener = (change: OwnAddressChange | null) => void;

const RELEASE_CHANNEL_NAME = "aster_own_address_release";
const RELEASE_SIGNAL_KEY = "aster_own_address_release_signal";
const MAX_SIGNAL_ENTRIES = 2000;
const MAX_TAB_ID_LENGTH = 64;
const MAX_STAMP_LEAD_MS = 60 * 1000;

const listeners = new Set<ChangeListener>();
let channel: BroadcastChannel | null = null;
let storage_watched = false;

function deliver(change: OwnAddressChange | null): void {
  for (const listener of listeners) {
    try {
      listener(change);
    } catch {
      continue;
    }
  }
}

function as_tombstone(value: unknown): OwnAddressTombstone | null {
  if (!value || typeof value !== "object") return null;

  const { form, row_key, proof } = value as Record<string, unknown>;

  if (
    typeof form !== "string" ||
    typeof row_key !== "string" ||
    typeof proof !== "string" ||
    !form ||
    !row_key ||
    !proof ||
    own_address_form(form) !== form
  ) {
    return null;
  }

  return { form, row_key, proof };
}

function as_stamp(value: unknown): OwnAddressStamp | null {
  if (!value || typeof value !== "object") return null;

  const { at, tab } = value as Record<string, unknown>;

  if (
    typeof at !== "number" ||
    !Number.isSafeInteger(at) ||
    at <= 0 ||
    at > Date.now() + MAX_STAMP_LEAD_MS ||
    typeof tab !== "string" ||
    !tab ||
    tab.length > MAX_TAB_ID_LENGTH
  ) {
    return null;
  }

  return { at, tab };
}

export function read_own_address_change(
  value: unknown,
): OwnAddressChange | null {
  if (!value || typeof value !== "object") return null;

  const { kind, account_id, stamp, tombstones, forms } = value as Record<
    string,
    unknown
  >;
  const read_stamp = as_stamp(stamp);

  if (typeof account_id !== "string" || !account_id || !read_stamp) {
    return null;
  }

  if (kind === "release" && Array.isArray(tombstones)) {
    const read = tombstones
      .slice(0, MAX_SIGNAL_ENTRIES)
      .map(as_tombstone)
      .filter((tombstone): tombstone is OwnAddressTombstone => !!tombstone);

    return read.length
      ? { kind, account_id, stamp: read_stamp, tombstones: read }
      : null;
  }

  if (kind === "create" && Array.isArray(forms)) {
    const read = forms
      .slice(0, MAX_SIGNAL_ENTRIES)
      .filter(
        (form): form is string =>
          typeof form === "string" && !!form && own_address_form(form) === form,
      );

    return read.length
      ? { kind, account_id, stamp: read_stamp, forms: read }
      : null;
  }

  return null;
}

function on_message(event: MessageEvent): void {
  const change = read_own_address_change(event.data);

  if (change) deliver(change);
}

function on_storage(event: StorageEvent): void {
  if (event.key === RELEASE_SIGNAL_KEY && event.newValue) deliver(null);
}

function drop_channel(): void {
  const closing = channel;

  channel = null;

  try {
    closing?.removeEventListener("message", on_message);
    closing?.close();
  } catch {
    return;
  }
}

function open_channel(): BroadcastChannel | null {
  if (channel) return channel;
  if (typeof BroadcastChannel === "undefined") return null;

  try {
    const opened = new BroadcastChannel(RELEASE_CHANNEL_NAME);

    opened.addEventListener("message", on_message);
    channel = opened;
  } catch {
    channel = null;
  }

  return channel;
}

function watch_storage(): void {
  if (storage_watched || typeof window === "undefined") return;

  try {
    window.addEventListener("storage", on_storage);
    storage_watched = true;
  } catch {
    storage_watched = false;
  }
}

export function watch_own_address_changes(listener: ChangeListener): void {
  listeners.add(listener);
  open_channel();
  watch_storage();
}

function signal_through_storage(): void {
  try {
    window.localStorage.setItem(RELEASE_SIGNAL_KEY, String(Date.now()));
    window.localStorage.removeItem(RELEASE_SIGNAL_KEY);
  } catch {
    return;
  }
}

function copy_of(change: OwnAddressChange): OwnAddressChange {
  return change.kind === "release"
    ? {
        ...change,
        stamp: { ...change.stamp },
        tombstones: change.tombstones.map((tombstone) => ({ ...tombstone })),
      }
    : { ...change, stamp: { ...change.stamp }, forms: [...change.forms] };
}

function post(change: OwnAddressChange): boolean {
  const open = open_channel();

  if (!open) return false;

  try {
    open.postMessage(copy_of(change));

    return true;
  } catch {
    drop_channel();

    return false;
  }
}

export function announce_own_address_change(change: OwnAddressChange): void {
  const size =
    change.kind === "release" ? change.tombstones.length : change.forms.length;

  if (!change.account_id || size === 0) return;

  if (post(change)) return;
  if (post(change)) return;

  signal_through_storage();
}
