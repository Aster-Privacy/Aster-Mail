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
import { account_write_epoch } from "./account_write_gate";
import {
  bootstrap_replay_for_sender,
  type BootstrapReplayRecord,
} from "./bootstrap_replay_map";
import {
  add_bootstrap_seen,
  bootstrap_seen_keyed,
  bootstrap_seen_prekey_history,
  bootstrap_seen_provisional,
  bootstrap_seen_secret,
  bootstrap_seen_tag,
  bootstrap_seen_view,
  pack_bootstrap_seen_entry,
  type BootstrapSeenItem,
  type BootstrapSeenView,
} from "./bootstrap_seen_map";
import {
  bootstrap_seen_item_id,
  bootstrap_seen_scope,
  is_bootstrap_seen_stash_key,
  load_bootstrap_seen_stash,
  recall_bootstrap_seen_secret,
  remember_bootstrap_seen_secret,
  settle_bootstrap_seen_stash,
  stash_bootstrap_seen_items,
} from "./bootstrap_seen_local";
import { note_decrypt_scope_owner } from "./decrypt_scope_owners";
import { get_vault_from_memory } from "./memory_key_store";
import { with_vault_write_lock } from "./vault_write_lock";

export const BOOTSTRAP_REPLAY_FLUSH_DELAY_MS = 2000;
export const MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS = 5;
export const MAX_PENDING_BOOTSTRAP_SEEN = 1024;

const pending: BootstrapSeenItem[] = [];
const inflight = new Set<BootstrapSeenItem[]>();
const dropped = new Set<number>();
const held = new Map<string, number>();
const queued_here = new Set<string>();
let timer: ReturnType<typeof setTimeout> | null = null;
let attempts = 0;
let needs_init = false;
let rekeyed = false;
let confirming = false;
let loaded_scope: string | null = null;
let epoch = 0;
let running: Promise<unknown> = Promise.resolve();

function queued_items(): BootstrapSeenItem[] {
  return [...[...inflight].flat(), ...pending];
}

function stash_queue(): void {
  stash_bootstrap_seen_items(loaded_scope, queued_items(), dropped);
}

export function reset_bootstrap_seen_queue(): void {
  stash_queue();

  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }

  epoch += 1;
  running = Promise.resolve();
  pending.length = 0;
  inflight.clear();
  dropped.clear();
  held.clear();
  queued_here.clear();
  attempts = 0;
  needs_init = false;
  rekeyed = false;
  confirming = false;
  loaded_scope = null;
}

function absorb_stash(
  vault: Parameters<typeof bootstrap_seen_scope>[0],
  refresh = false,
): string | null {
  const scope = bootstrap_seen_scope(vault);

  if (scope === null) return loaded_scope;
  if (scope === loaded_scope && !refresh) return loaded_scope;
  if (scope !== loaded_scope && loaded_scope !== null) {
    reset_bootstrap_seen_queue();
  }

  loaded_scope = scope;
  note_decrypt_scope_owner(scope);

  const stash = load_bootstrap_seen_stash(scope);
  const known = new Set(queued_items().map(bootstrap_seen_item_id));
  let added = false;

  for (const tag of stash.lost) {
    if (!dropped.has(tag)) added = true;

    dropped.add(tag);
  }

  for (const item of stash.items) {
    const id = bootstrap_seen_item_id(item);

    if (held.has(id) || known.has(id)) continue;
    if (!queued_here.has(id)) held.set(id, item.tag);

    known.add(id);
    pending.push(item);
    added = true;
  }

  if (added) schedule();

  return scope;
}

export function absorb_bootstrap_seen_stash(): void {
  absorb_stash(get_vault_from_memory(), true);
}

function held_tag(tag: number): boolean {
  for (const value of held.values()) if (value === tag) return true;

  return false;
}

export function vault_bootstrap_replay(
  sender_email: string,
): BootstrapReplayRecord {
  return bootstrap_replay_for_sender(
    get_vault_from_memory()?.bootstrap_replay,
    sender_email,
  );
}

export function vault_bootstrap_seen(
  sender_email: string,
  key: string,
  message: string,
  opened_prekey?: string,
): BootstrapSeenView {
  const vault = get_vault_from_memory();

  if (!vault) return { prior: "absent", complete: false };

  absorb_stash(vault);

  if (!bootstrap_seen_keyed(vault.bootstrap_seen)) {
    needs_init = true;
    schedule();
  }

  const view = bootstrap_seen_view(
    vault.bootstrap_seen,
    sender_email,
    key,
    message,
    {
      current: vault.ratchet_signed_prekey_public,
      history: bootstrap_seen_prekey_history(vault),
      opened: opened_prekey,
    },
  );
  const tag = bootstrap_seen_tag(sender_email);

  return dropped.has(tag) || held_tag(tag) ? { ...view, complete: false } : view;
}

function schedule(): void {
  if (timer !== null) return;

  timer = setTimeout(() => {
    timer = null;
    void flush_bootstrap_replay();
  }, BOOTSTRAP_REPLAY_FLUSH_DELAY_MS);
}

function requeue(batch: BootstrapSeenItem[]): void {
  attempts += 1;
  pending.unshift(...batch);

  if (attempts < MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS) {
    schedule();

    return;
  }

  for (const item of batch) held.set(bootstrap_seen_item_id(item), item.tag);

  stash_queue();
}

export function stash_bootstrap_seen(): void {
  if (pending.length === 0 && inflight.size === 0 && dropped.size === 0) {
    return;
  }

  stash_queue();

  if (pending.length || dropped.size) void flush_bootstrap_replay();
}

if (typeof window !== "undefined") {
  window.addEventListener("pagehide", stash_bootstrap_seen);
  window.addEventListener("focus", absorb_bootstrap_seen_stash);
  window.addEventListener("storage", (event) => {
    if (is_bootstrap_seen_stash_key(event.key)) absorb_bootstrap_seen_stash();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") stash_bootstrap_seen();
  });
}

export function queue_bootstrap_seen(
  sender_email: string,
  key: string,
  message: string,
): void {
  const entry = sender_email
    ? pack_bootstrap_seen_entry(sender_email, key, message)
    : null;

  if (!entry) return;

  absorb_stash(get_vault_from_memory());
  pending.push(entry);
  queued_here.add(bootstrap_seen_item_id(entry));

  while (pending.length > MAX_PENDING_BOOTSTRAP_SEEN) {
    const oldest = pending.shift();

    if (!oldest) break;

    dropped.add(oldest.tag);
    held.delete(bootstrap_seen_item_id(oldest));
    queued_here.delete(bootstrap_seen_item_id(oldest));
  }

  attempts = 0;
  stash_queue();
  schedule();
}

export function pending_bootstrap_seen(): BootstrapSeenItem[] {
  return [...pending];
}

function settle(
  batch: BootstrapSeenItem[],
  lost: number[],
  moved: boolean,
  provisional: boolean,
): void {
  attempts = 0;
  needs_init = false;

  for (const tag of lost) dropped.delete(tag);
  for (const item of batch) {
    held.delete(bootstrap_seen_item_id(item));
    queued_here.delete(bootstrap_seen_item_id(item));
  }

  if (moved && batch.length && !rekeyed) {
    rekeyed = true;
    pending.unshift(...batch);
    stash_queue();
    schedule();
  } else {
    rekeyed = false;
  }

  if (!provisional) {
    confirming = false;
  } else if (!confirming) {
    confirming = true;
    needs_init = true;
    schedule();
  }
}

export function flush_bootstrap_replay(): Promise<boolean> {
  const next = running.then(write_queue, write_queue);

  running = next;

  return next;
}

async function flush_account(): Promise<string | null> {
  try {
    const { get_current_account_id } = await import(
      "@/services/account_manager"
    );

    return await get_current_account_id();
  } catch {
    return null;
  }
}

async function write_queue(): Promise<boolean> {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }

  absorb_stash(get_vault_from_memory(), true);

  if (pending.length === 0 && dropped.size === 0 && !needs_init) return true;

  const started = epoch;
  const since = account_write_epoch();
  const scope = loaded_scope;
  const account = await flush_account();

  if (epoch !== started) return false;
  const batch = pending.splice(0, pending.length);
  const lost = [...dropped];

  inflight.add(batch);

  try {
    const { write_vault_merged } = await import("./vault_cas_write");
    const written = await with_vault_write_lock(async () => {
      const vault = get_vault_from_memory();

      if (!vault || epoch !== started || bootstrap_seen_scope(vault) !== scope) {
        return null;
      }

      const fallback = bootstrap_seen_keyed(vault.bootstrap_seen)
        ? null
        : await recall_bootstrap_seen_secret(scope);
      const next = add_bootstrap_seen(
        vault.bootstrap_seen,
        batch,
        lost,
        fallback,
      );

      if (epoch !== started || account !== (await flush_account())) {
        return null;
      }

      const result = await write_vault_merged({
        next: { ...vault, bootstrap_seen: next },
        base: vault,
        user_id: account ?? undefined,
      });

      if (result.status !== "written") return null;

      const merged = result.vault?.bootstrap_seen ?? next;
      const kept = bootstrap_seen_secret(merged);

      await remember_bootstrap_seen_secret(scope, kept, since);

      return {
        moved: kept?.secret !== next.s,
        provisional: bootstrap_seen_provisional(merged),
      };
    });

    inflight.delete(batch);

    if (written) settle_bootstrap_seen_stash(scope, batch, lost, since);
    if (epoch !== started) return written !== null;

    if (written) {
      settle(batch, lost, written.moved, written.provisional);
    } else {
      requeue(batch);
    }

    return written !== null;
  } catch {
    inflight.delete(batch);

    if (epoch === started) requeue(batch);

    return false;
  }
}
