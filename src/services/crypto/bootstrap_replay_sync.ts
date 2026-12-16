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
import {
  bootstrap_replay_for_sender,
  type BootstrapReplayRecord,
} from "./bootstrap_replay_map";
import {
  add_bootstrap_seen,
  bootstrap_seen_keyed,
  bootstrap_seen_prekey_history,
  bootstrap_seen_tag,
  bootstrap_seen_view,
  pack_bootstrap_seen_entry,
  type BootstrapSeenItem,
  type BootstrapSeenView,
} from "./bootstrap_seen_map";
import { get_vault_from_memory } from "./memory_key_store";
import { with_vault_write_lock } from "./vault_write_lock";

export const BOOTSTRAP_REPLAY_FLUSH_DELAY_MS = 2000;
export const MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS = 5;

const pending: BootstrapSeenItem[] = [];
const dropped = new Set<number>();
let timer: ReturnType<typeof setTimeout> | null = null;
let attempts = 0;
let needs_init = false;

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

  if (!bootstrap_seen_keyed(vault.bootstrap_seen)) {
    needs_init = true;
    schedule();
  }

  const view = bootstrap_seen_view(
    vault.bootstrap_seen,
    sender_email,
    key,
    message,
    { history: bootstrap_seen_prekey_history(vault), opened: opened_prekey },
  );

  return dropped.has(bootstrap_seen_tag(sender_email))
    ? { ...view, complete: false }
    : view;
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

  if (attempts < MAX_BOOTSTRAP_REPLAY_FLUSH_ATTEMPTS) {
    pending.unshift(...batch);
    schedule();

    return;
  }

  for (const item of batch) dropped.add(item.tag);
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

  pending.push(entry);
  attempts = 0;
  schedule();
}

export function pending_bootstrap_seen(): BootstrapSeenItem[] {
  return [...pending];
}

export async function flush_bootstrap_replay(): Promise<boolean> {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }

  if (pending.length === 0 && dropped.size === 0 && !needs_init) return true;

  const batch = pending.splice(0, pending.length);
  const lost = [...dropped];

  try {
    const { write_vault_merged } = await import("./vault_cas_write");
    const written = await with_vault_write_lock(async () => {
      const vault = get_vault_from_memory();

      if (!vault) return false;

      const result = await write_vault_merged({
        next: {
          ...vault,
          bootstrap_seen: add_bootstrap_seen(vault.bootstrap_seen, batch, lost),
        },
        base: vault,
      });

      return result.status === "written";
    });

    if (written) {
      attempts = 0;
      needs_init = false;

      for (const tag of lost) dropped.delete(tag);
    } else {
      requeue(batch);
    }

    return written;
  } catch {
    requeue(batch);

    return false;
  }
}
