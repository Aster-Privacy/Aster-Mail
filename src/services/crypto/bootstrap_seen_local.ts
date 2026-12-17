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
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";

import type {
  BootstrapSeenItem,
  BootstrapSeenSecret,
} from "./bootstrap_seen_map";
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";
import { encrypted_get, encrypted_set } from "./encrypted_storage";
import { get_vault_owner_id } from "./memory_key_store";
import { load_storage_write_key_bytes } from "./storage_write_key";

const SECRET_STORE_PREFIX = "ratchet_bootstrap_seen_secret_";
const STASH_STORE_PREFIX = "astermail_bootstrap_seen_queue_";
const UNDECIDED_STORE_PREFIX = "astermail_undecided_openings_";
const MAX_TAG = 0xffff;
const MAX_STASHED_ITEMS = 1024;
const KEY_PART = /^[0-9a-f]{14}$/;
const MESSAGE_PART = /^(?:[0-9a-f]{2}){7,64}$/;

export interface DecryptWriteTicket {
  owner: string | null;
  since: number;
}

export function decrypt_write_ticket(): DecryptWriteTicket {
  let owner: string | null;

  try {
    owner = get_vault_owner_id();
  } catch {
    owner = null;
  }

  return { owner, since: account_write_epoch() };
}

export function decrypt_scope_write_refused(
  ticket: DecryptWriteTicket,
): boolean {
  return !ticket.owner || account_write_refused(ticket.owner, ticket.since);
}

export function is_bootstrap_seen_stash_key(key: string | null): boolean {
  return key !== null && key.startsWith(STASH_STORE_PREFIX);
}

export function bootstrap_seen_scope_keys(scope: string): {
  secret: string;
  stash: string;
  undecided: string;
} {
  return {
    secret: `${SECRET_STORE_PREFIX}${scope}`,
    stash: `${STASH_STORE_PREFIX}${scope}`,
    undecided: `${UNDECIDED_STORE_PREFIX}${scope}`,
  };
}

export function bootstrap_seen_scope(
  vault: { ratchet_identity_public?: string; identity_key?: string } | null,
): string | null {
  const owner = vault?.ratchet_identity_public || vault?.identity_key;

  if (!owner) return null;

  return bytesToHex(
    sha256(new TextEncoder().encode(`bootstrap_seen:${owner}`)).slice(0, 8),
  );
}

async function storage_key(): Promise<CryptoKey | null> {
  const master = await load_storage_write_key_bytes();

  if (!master) return null;

  try {
    return await crypto.subtle.importKey(
      "raw",
      master,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  } finally {
    master.fill(0);
  }
}

export async function recall_bootstrap_seen_secret(
  scope: string | null,
): Promise<BootstrapSeenSecret | null> {
  if (!scope) return null;

  try {
    const key = await storage_key();
    const stored = key
      ? await encrypted_get<BootstrapSeenSecret>(
          `${SECRET_STORE_PREFIX}${scope}`,
          key,
        )
      : null;

    return stored &&
      typeof stored.secret === "string" &&
      typeof stored.generation === "number"
      ? { secret: stored.secret, generation: stored.generation }
      : null;
  } catch {
    return null;
  }
}

export async function remember_bootstrap_seen_secret(
  scope: string | null,
  value: BootstrapSeenSecret | null,
  ticket: DecryptWriteTicket = decrypt_write_ticket(),
): Promise<void> {
  if (!scope || !value || decrypt_scope_write_refused(ticket)) return;

  try {
    const key = await storage_key();

    if (key && !decrypt_scope_write_refused(ticket)) {
      await encrypted_set(`${SECRET_STORE_PREFIX}${scope}`, value, key);
    }
  } catch {
    return;
  }
}

export interface BootstrapSeenStash {
  items: BootstrapSeenItem[];
  lost: number[];
}

export function bootstrap_seen_item_id(item: BootstrapSeenItem): string {
  return `${item.tag}:${bytesToHex(item.key)}:${bytesToHex(item.message)}`;
}

function valid_tag(tag: unknown): tag is number {
  return (
    typeof tag === "number" && Number.isInteger(tag) && tag >= 0 && tag <= MAX_TAG
  );
}

function read_item(value: unknown): BootstrapSeenItem | null {
  if (!Array.isArray(value) || value.length !== 3) return null;

  const [tag, key, message] = value;

  if (
    !valid_tag(tag) ||
    typeof key !== "string" ||
    typeof message !== "string" ||
    !KEY_PART.test(key) ||
    !MESSAGE_PART.test(message)
  ) {
    return null;
  }

  return { tag, key: hexToBytes(key), message: hexToBytes(message) };
}

export function load_bootstrap_seen_stash(
  scope: string | null,
): BootstrapSeenStash {
  if (!scope) return { items: [], lost: [] };

  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(`${STASH_STORE_PREFIX}${scope}`) ?? "{}",
    );
    const record =
      stored && typeof stored === "object"
        ? (stored as Record<string, unknown>)
        : {};
    const raw: unknown[] = Array.isArray(record.i) ? record.i : [];
    const items = raw.map(read_item);
    const unreadable = raw
      .filter((_, index) => items[index] === null)
      .map((value) => (Array.isArray(value) ? value[0] : null))
      .filter(valid_tag);
    const lost = Array.isArray(record.l) ? record.l.filter(valid_tag) : [];

    return {
      items: items.filter((item): item is BootstrapSeenItem => item !== null),
      lost: [...lost, ...unreadable],
    };
  } catch {
    return { items: [], lost: [] };
  }
}

function write_stash(
  scope: string,
  stash: BootstrapSeenStash,
  ticket: DecryptWriteTicket,
): void {
  if (decrypt_scope_write_refused(ticket)) return;

  const unique = new Map<string, BootstrapSeenItem>();

  for (const item of stash.items) unique.set(bootstrap_seen_item_id(item), item);

  const items = [...unique.values()];
  const overflow = items.slice(0, Math.max(0, items.length - MAX_STASHED_ITEMS));
  const kept = items.slice(overflow.length);
  const lost = [
    ...new Set([...stash.lost, ...overflow.map((item) => item.tag)]),
  ];

  try {
    if (kept.length || lost.length) {
      localStorage.setItem(
        `${STASH_STORE_PREFIX}${scope}`,
        JSON.stringify({
          i: kept.map((item) => [
            item.tag,
            bytesToHex(item.key),
            bytesToHex(item.message),
          ]),
          l: lost,
        }),
      );
    } else {
      localStorage.removeItem(`${STASH_STORE_PREFIX}${scope}`);
    }
  } catch {
    return;
  }
}

export function stash_bootstrap_seen_items(
  scope: string | null,
  items: BootstrapSeenItem[],
  lost: Iterable<number>,
  ticket: DecryptWriteTicket = decrypt_write_ticket(),
): void {
  if (!scope) return;

  const stored = load_bootstrap_seen_stash(scope);

  write_stash(
    scope,
    { items: [...stored.items, ...items], lost: [...stored.lost, ...lost] },
    ticket,
  );
}

export function settle_bootstrap_seen_stash(
  scope: string | null,
  items: BootstrapSeenItem[],
  lost: Iterable<number>,
  ticket: DecryptWriteTicket = decrypt_write_ticket(),
): void {
  if (!scope) return;

  const stored = load_bootstrap_seen_stash(scope);
  const written = new Set(items.map(bootstrap_seen_item_id));
  const cleared = new Set(lost);

  write_stash(
    scope,
    {
      items: stored.items.filter(
        (item) => !written.has(bootstrap_seen_item_id(item)),
      ),
      lost: stored.lost.filter((tag) => !cleared.has(tag)),
    },
    ticket,
  );
}
