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
import type { PlaintextBinding } from "./ratchet_plaintext_cache";
import type { EscrowOpening, SavedCopy } from "./message_escrow";

import { account_write_epoch } from "./account_write_gate";
import { encrypted_get, encrypted_update } from "./encrypted_storage";
import { get_vault_owner_id } from "./memory_key_store";
import {
  get_cached_ratchet_plaintext,
  read_cached_opening,
  RETENTION_MS,
} from "./ratchet_plaintext_cache";
import {
  ESCROW_WAITING_PREFIX,
  scoped_storage_name,
} from "./storage_key_names";
import { is_storage_key_server_readable } from "./storage_write_key";

import { ignore_error } from "@/lib/ignore_error";

const WAITING_LIST = "list";

export interface WaitingCopy {
  binding: PlaintextBinding;
  unconfirmed_sender: boolean;
  downgraded: boolean;
  opening: EscrowOpening;
  skipped_at: number;
}

type WaitingCopies = Record<string, WaitingCopy>;

type UploadCopy = (
  dedupe_key: string,
  plaintext: string,
  binding: PlaintextBinding,
  unconfirmed_sender: boolean,
  downgraded: boolean,
  opening: EscrowOpening,
) => Promise<SavedCopy>;

function waiting_name(owner: string): Promise<string> {
  return scoped_storage_name(ESCROW_WAITING_PREFIX, owner, WAITING_LIST);
}

let list_writes: Promise<void> = Promise.resolve();

function write_waiting_list(
  owner: string,
  build: (current: WaitingCopies | null) => WaitingCopies,
  since: number,
): Promise<void> {
  const written = list_writes.then(async () =>
    encrypted_update<WaitingCopies>(await waiting_name(owner), build, since),
  );

  list_writes = written.catch(() => undefined);

  return written;
}

export async function hold_escrow_copy(
  dedupe_key: string,
  copy: Omit<WaitingCopy, "skipped_at">,
  since: number,
): Promise<void> {
  const owner = copy.binding.owner_id;

  if (!owner) return;

  await write_waiting_list(
    owner,
    (current) => ({
      ...current,
      [dedupe_key]: { ...copy, skipped_at: Date.now() },
    }),
    since,
  );
}

async function forget_waiting_copies(
  owner: string,
  done: Map<string, number>,
  since: number,
): Promise<void> {
  if (done.size === 0) return;

  await write_waiting_list(
    owner,
    (current) =>
      Object.fromEntries(
        Object.entries(current ?? {}).filter(
          ([key, copy]) => done.get(key) !== copy.skipped_at,
        ),
      ),
    since,
  );
}

async function send_waiting_copy(
  dedupe_key: string,
  copy: WaitingCopy,
  upload: UploadCopy,
): Promise<boolean> {
  if (Date.now() - copy.skipped_at > RETENTION_MS) return true;

  const plaintext = await get_cached_ratchet_plaintext(
    dedupe_key,
    copy.binding,
    { skip_unverified: true },
  );

  if (plaintext === null) return false;

  const saved = await read_cached_opening(dedupe_key, copy.binding);

  const sent = await upload(
    dedupe_key,
    plaintext,
    copy.binding,
    copy.unconfirmed_sender || saved?.unconfirmed_sender === true,
    copy.downgraded || saved?.downgraded === true,
    copy.opening,
  );

  return sent.stored;
}

async function send_all(owner: string, upload: UploadCopy): Promise<void> {
  const since = account_write_epoch();
  const waiting = await encrypted_get<WaitingCopies>(await waiting_name(owner));
  const done = new Map<string, number>();

  for (const [dedupe_key, copy] of Object.entries(waiting ?? {})) {
    if (owner !== get_vault_owner_id() || is_storage_key_server_readable()) {
      break;
    }

    const settled = await send_waiting_copy(dedupe_key, copy, upload).catch(
      () => false,
    );

    if (settled) done.set(dedupe_key, copy.skipped_at);
  }

  await forget_waiting_copies(owner, done, since);
}

let in_flight: Promise<void> | null = null;

export function send_waiting_escrow_copies(): Promise<void> {
  const owner = get_vault_owner_id();

  if (!owner || is_storage_key_server_readable()) return Promise.resolve();

  in_flight ??= import("./message_escrow")
    .then(({ save_escrow_copy }) => send_all(owner, save_escrow_copy))
    .catch((caught) =>
      ignore_error("services/crypto/waiting_escrow_copies:send", caught),
    )
    .finally(() => {
      in_flight = null;
    });

  return in_flight;
}
