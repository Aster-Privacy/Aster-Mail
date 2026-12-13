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
const WITHDRAWN_KEY_PREFIX = "astermail_shared_session_withdrawn_";
const CHANNEL_NAME = "astermail_shared_session_withdrawn";

export type SharedSessionWithdrawnListener = (account_id: string) => void;
export type SharedSessionMark = string | null;

const TAB_ID = new_generation();
const adopted = new Map<string, string | null>();
const listeners = new Set<SharedSessionWithdrawnListener>();
const signed_in_marks = new Map<string, SharedSessionMark[]>();
const active_sign_ins = new Map<string, SharedSessionMark[]>();
let channel: BroadcastChannel | null = null;

function new_generation(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}:${Math.random().toString(36).slice(2)}`;
}

function read_generation(account_id: string): string | null {
  try {
    return localStorage.getItem(WITHDRAWN_KEY_PREFIX + account_id);
  } catch {
    return null;
  }
}

function snapshot_generations(): void {
  try {
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);

      if (key && key.startsWith(WITHDRAWN_KEY_PREFIX)) {
        adopted.set(
          key.slice(WITHDRAWN_KEY_PREFIX.length),
          localStorage.getItem(key),
        );
      }
    }
  } catch {
    return;
  }
}

snapshot_generations();

function notify(account_id: unknown): void {
  if (typeof account_id !== "string" || account_id.length === 0) return;

  for (const listener of Array.from(listeners)) {
    listener(account_id);
  }
}

function on_channel_message(event: MessageEvent): void {
  const data = event.data as { account_id?: unknown; source?: unknown } | null;

  if (!data || data.source === TAB_ID) return;

  notify(data.account_id);
}

function on_storage(event: StorageEvent): void {
  if (!event.key || !event.key.startsWith(WITHDRAWN_KEY_PREFIX)) return;

  notify(event.key.slice(WITHDRAWN_KEY_PREFIX.length));
}

function new_channel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === "undefined") return null;

  try {
    return new BroadcastChannel(CHANNEL_NAME);
  } catch {
    return null;
  }
}

export function withdraw_shared_session(account_id: string): void {
  try {
    localStorage.setItem(WITHDRAWN_KEY_PREFIX + account_id, new_generation());
  } catch {
    adopted.set(account_id, TAB_ID);
  }

  const sender = new_channel();

  if (!sender) return;

  try {
    sender.postMessage({ account_id, source: TAB_ID });
  } catch {
    return;
  } finally {
    sender.close();
  }
}

export function adopt_shared_session(account_id: string): void {
  adopted.set(account_id, read_generation(account_id));
}

export function holds_current_shared_session(account_id: string): boolean {
  return (adopted.get(account_id) ?? null) === read_generation(account_id);
}

export function read_shared_session_mark(
  account_id: string,
): SharedSessionMark {
  return read_generation(account_id);
}

export function withdrawn_since(
  account_id: string,
  mark: SharedSessionMark,
): boolean {
  return read_generation(account_id) !== mark;
}

export function has_shared_session_mark(account_id: string): boolean {
  return read_generation(account_id) !== null;
}

export function note_shared_sign_in(
  account_id: string,
  mark: SharedSessionMark,
): void {
  signed_in_marks.set(account_id, [
    ...(signed_in_marks.get(account_id) ?? []),
    mark,
  ]);
}

export function take_shared_sign_in(
  account_id: string,
): { mark: SharedSessionMark } | null {
  const pending = signed_in_marks.get(account_id);

  if (!pending || pending.length === 0) return null;

  const [mark, ...rest] = pending;

  if (rest.length === 0) {
    signed_in_marks.delete(account_id);
  } else {
    signed_in_marks.set(account_id, rest);
  }

  return { mark };
}

export function begin_shared_sign_in(
  account_id: string,
  mark: SharedSessionMark = read_generation(account_id),
): SharedSessionMark {
  active_sign_ins.set(account_id, [
    ...(active_sign_ins.get(account_id) ?? []),
    mark,
  ]);

  return mark;
}

export function end_shared_sign_in(
  account_id: string,
  mark?: SharedSessionMark,
): void {
  const marks = active_sign_ins.get(account_id) ?? [];
  const own = mark === undefined ? 0 : marks.indexOf(mark);
  const rest = marks.filter((_, index) => index !== Math.max(own, 0));

  if (rest.length > 0) {
    active_sign_ins.set(account_id, rest);
  } else {
    active_sign_ins.delete(account_id);
  }
}

export function is_signing_in_shared(account_id: string): boolean {
  return (
    (signed_in_marks.get(account_id)?.length ?? 0) > 0 ||
    active_sign_ins.has(account_id)
  );
}

export function shared_sign_in_withdrawn(account_id: string): boolean {
  const current = read_generation(account_id);
  const marks = [
    ...(signed_in_marks.get(account_id) ?? []),
    ...(active_sign_ins.get(account_id) ?? []),
  ];

  return marks.some((mark) => mark !== current);
}

export function on_shared_session_withdrawn(
  listener: SharedSessionWithdrawnListener,
): () => void {
  if (typeof window === "undefined") return () => undefined;

  if (listeners.size === 0) {
    channel = new_channel();
    channel?.addEventListener("message", on_channel_message);
    window.addEventListener("storage", on_storage);
  }
  listeners.add(listener);

  return () => {
    if (!listeners.delete(listener) || listeners.size > 0) return;

    window.removeEventListener("storage", on_storage);
    channel?.removeEventListener("message", on_channel_message);
    channel?.close();
    channel = null;
  };
}
