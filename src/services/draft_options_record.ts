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
import type { DraftOptionKinds, DraftSendOptions } from "./draft_send_options";

import { live_account_id } from "./compose_owner";
import {
  draft_option_kinds,
  join_option_kinds,
  has_option_kinds,
  read_draft_send_options,
  to_draft_send_options,
  without_option_kinds,
} from "./draft_send_options";

import { account_write_epoch } from "@/services/crypto/account_write_gate";
import {
  encrypted_get,
  encrypted_has,
  encrypted_replace_unopenable,
  encrypted_update,
} from "@/services/crypto/encrypted_storage";

const KEY_PREFIX = "draft_options_index_";
const MAX_ENTRIES = 200;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_AGE_MS = 180 * DAY_MS;
const NO_KINDS: DraftOptionKinds = { expiry: false, password: false };

interface DraftOptionsEntry extends DraftOptionKinds {
  draft_id: string;
  at: number;
}

interface DraftOptionsIndex {
  version: 1;
  entries: DraftOptionsEntry[];
  healed_at?: number;
}

interface FoundEntry {
  entry: DraftOptionsEntry | null;
  is_partial: boolean;
}

interface SavedDraftOptions {
  draft_id: string;
  previous_id?: string | null;
  known: DraftOptionKinds;
  saved: DraftOptionKinds;
  owner?: string | null;
}

interface PresentDraftOptions {
  expires_at?: unknown;
  expiry_password?: unknown;
}

interface RememberedOptions {
  stored: DraftOptionKinds | null;
  unsaved: DraftOptionKinds;
  is_partial?: boolean;
}

export interface RecalledDraftOptions {
  missing: DraftOptionKinds;
  is_complete: boolean;
}

interface IndexScope {
  account: string;
  key: string;
  since: number;
}

let queue: Promise<unknown> = Promise.resolve();
const remembered = new Map<string, RememberedOptions>();
let remembered_account: string | null = null;

export function clear_remembered_draft_options(): void {
  remembered.clear();
}

function drop_other_accounts(live: string | null): void {
  if (!live || live === remembered_account) return;
  if (remembered_account) clear_remembered_draft_options();
  remembered_account = live;
}

function memory_key(draft_id: string, owner?: string | null): string {
  const live = live_account_id();

  drop_other_accounts(live);

  return `${owner || live || ""}:${draft_id}`;
}

function remember_stored(
  scope: IndexScope,
  draft_id: string,
  stored: DraftOptionKinds,
  is_partial: boolean,
): void {
  if (live_account_id() !== scope.account) return;

  const key = memory_key(draft_id, scope.account);
  const entry = remembered.get(key);
  const outdated =
    is_partial && !entry?.is_partial ? (entry?.stored ?? NO_KINDS) : NO_KINDS;
  const unsaved = join_option_kinds(entry?.unsaved ?? NO_KINDS, outdated);

  remembered.set(key, {
    stored: { expiry: stored.expiry, password: stored.password },
    unsaved: without_option_kinds(unsaved, stored),
    is_partial,
  });
}

function doubt_remembered(account: string): void {
  for (const [key, entry] of remembered) {
    if (!key.startsWith(`${account}:`) || !entry.stored) continue;

    remembered.set(key, {
      stored: null,
      unsaved: join_option_kinds(entry.unsaved, entry.stored),
    });
  }
}

function remember_unsaved(key: string, added: DraftOptionKinds): void {
  if (!has_option_kinds(added)) return;

  const entry = remembered.get(key);

  remembered.set(key, {
    ...entry,
    stored: entry?.stored ?? null,
    unsaved: join_option_kinds(entry?.unsaved ?? NO_KINDS, added),
  });
}

function reduce_remembered(key: string, removed: DraftOptionKinds): void {
  const entry = remembered.get(key);

  if (!entry) return;

  remembered.set(key, {
    ...entry,
    stored: entry.stored && without_option_kinds(entry.stored, removed),
    unsaved: without_option_kinds(entry.unsaved, removed),
  });
}

function remembered_kinds(key: string): DraftOptionKinds {
  const entry = remembered.get(key);

  return join_option_kinds(
    entry?.stored ?? NO_KINDS,
    entry?.unsaved ?? NO_KINDS,
  );
}

function present_kinds(present: PresentDraftOptions): DraftOptionKinds {
  return draft_option_kinds(
    to_draft_send_options(present.expires_at, present.expiry_password),
  );
}

function current_scope(owner?: string | null): IndexScope | null {
  const live = live_account_id();

  if (!live || (owner && owner !== live)) return null;

  return {
    account: live,
    key: `${KEY_PREFIX}${live}`,
    since: account_write_epoch(),
  };
}

function run_in_order<T>(
  owner: string | null | undefined,
  fallback: T,
  task: (scope: IndexScope) => Promise<T>,
): Promise<T> {
  let scope: IndexScope | null = null;

  try {
    scope = current_scope(owner);
  } catch {
    scope = null;
  }

  if (!scope) return Promise.resolve(fallback);

  const captured = scope;
  const result = queue.then(() => task(captured)).catch(() => fallback);

  queue = result;

  return result;
}

function parse_entries(raw: unknown): DraftOptionsEntry[] {
  const entries = (raw as { entries?: unknown } | null)?.entries;

  if (!Array.isArray(entries)) return [];

  const oldest = Date.now() - MAX_AGE_MS;

  return entries.flatMap((entry: Partial<DraftOptionsEntry> | null) => {
    if (!entry || typeof entry.draft_id !== "string") return [];
    if (typeof entry.at !== "number" || entry.at < oldest) return [];

    const expiry = entry.expiry === true;
    const password = entry.password === true;

    if (!expiry && !password) return [];

    return [{ draft_id: entry.draft_id, expiry, password, at: entry.at }];
  });
}

function parse_healed_at(raw: unknown): number | null {
  const healed_at = (raw as { healed_at?: unknown } | null)?.healed_at;

  return typeof healed_at === "number" && healed_at >= Date.now() - MAX_AGE_MS
    ? healed_at
    : null;
}

async function replace_unreadable_index(
  scope: IndexScope,
): Promise<DraftOptionsIndex> {
  const { loaded_vault_guard } =
    await import("@/services/crypto/session_opening_replacement");
  const is_vault_current = loaded_vault_guard(scope.account);
  const still_allowed = (): boolean =>
    live_account_id() === scope.account && is_vault_current();
  const emptied: DraftOptionsIndex = {
    version: 1,
    entries: [],
    healed_at: Date.now(),
  };
  const is_replaced =
    still_allowed() &&
    (await encrypted_replace_unopenable(
      scope.key,
      emptied,
      still_allowed,
      scope.since,
    ));

  if (!is_replaced) throw new Error("draft options index is unreadable");

  doubt_remembered(scope.account);

  return emptied;
}

async function read_entry(
  scope: IndexScope,
  draft_id: string,
): Promise<FoundEntry> {
  let raw = await encrypted_get<unknown>(scope.key);

  if (raw === null && (await encrypted_has(scope.key))) {
    raw = await replace_unreadable_index(scope);
  }

  const entry =
    parse_entries(raw).find((item) => item.draft_id === draft_id) ?? null;
  const is_partial = parse_healed_at(raw) !== null;

  remember_stored(scope, draft_id, entry ?? NO_KINDS, is_partial);

  return { entry, is_partial };
}

async function find_entry(
  scope: IndexScope,
  draft_id: string,
): Promise<DraftOptionsEntry | null> {
  return (await read_entry(scope, draft_id)).entry;
}

async function change_entry(
  scope: IndexScope,
  draft_id: string,
  change: (known: DraftOptionKinds) => DraftOptionKinds,
): Promise<void> {
  let stored = NO_KINDS;
  let is_partial = false;

  await encrypted_update<unknown>(
    scope.key,
    (current): DraftOptionsIndex => {
      const all = parse_entries(current);
      const known = all.find((entry) => entry.draft_id === draft_id);
      const kinds = change(known ?? NO_KINDS);
      const entries = all.filter((entry) => entry.draft_id !== draft_id);

      const healed_at = parse_healed_at(current);

      stored = kinds;
      is_partial = healed_at !== null;

      if (has_option_kinds(kinds)) {
        entries.push({
          draft_id,
          expiry: kinds.expiry,
          password: kinds.password,
          at: Date.now(),
        });
      }

      return {
        version: 1,
        entries: entries.slice(-MAX_ENTRIES),
        ...(healed_at === null ? {} : { healed_at }),
      };
    },
    scope.since,
  );
  remember_stored(scope, draft_id, stored, is_partial);
}

function add_kinds(
  scope: IndexScope,
  draft_id: string,
  added: DraftOptionKinds,
): Promise<void> {
  return change_entry(scope, draft_id, (known) =>
    join_option_kinds(known, added),
  );
}

async function remove_kinds(
  scope: IndexScope,
  draft_id: string,
  removed: DraftOptionKinds,
): Promise<void> {
  const known = await find_entry(scope, draft_id);

  if (!known) return;
  if (
    !(known.expiry && removed.expiry) &&
    !(known.password && removed.password)
  ) {
    return;
  }

  await change_entry(scope, draft_id, (current) =>
    without_option_kinds(current, removed),
  );
}

export function note_draft_options_saved(
  draft_id: string,
  content: DraftSendOptions,
  owner?: string | null,
): Promise<void> {
  const kinds = draft_option_kinds(read_draft_send_options(content));
  const live = live_account_id();

  if (live && (!owner || owner === live)) {
    remember_unsaved(memory_key(draft_id, live), kinds);
  }

  return run_in_order(owner, undefined, async (scope) => {
    const known = await find_entry(scope, draft_id);
    const has_new = has_option_kinds(
      without_option_kinds(kinds, known ?? NO_KINDS),
    );
    const is_aging = known !== null && known.at < Date.now() - DAY_MS;

    if (has_new || is_aging) await add_kinds(scope, draft_id, kinds);
  });
}

export function settle_saved_draft_options({
  draft_id,
  previous_id,
  known,
  saved,
  owner,
}: SavedDraftOptions): Promise<void> {
  const removed = without_option_kinds(known, saved);
  const has_moved = Boolean(previous_id) && previous_id !== draft_id;
  const key = memory_key(draft_id, owner);

  if (has_moved && previous_id) {
    remember_unsaved(key, remembered_kinds(memory_key(previous_id, owner)));
  }
  reduce_remembered(key, removed);

  if (!has_moved && !has_option_kinds(removed)) return Promise.resolve();

  return run_in_order(owner, undefined, async (scope) => {
    const carried =
      has_moved && previous_id ? await find_entry(scope, previous_id) : null;

    if (carried) await add_kinds(scope, draft_id, carried);
    if (has_option_kinds(removed)) await remove_kinds(scope, draft_id, removed);
  });
}

export function clear_draft_options(
  draft_id: string,
  kinds: DraftOptionKinds,
  owner?: string | null,
): Promise<void> {
  reduce_remembered(memory_key(draft_id, owner), kinds);

  return run_in_order(owner, undefined, (scope) =>
    remove_kinds(scope, draft_id, kinds),
  );
}

export function forget_draft_options(draft_id: string): Promise<void> {
  return clear_draft_options(draft_id, { expiry: true, password: true });
}

export function find_missing_draft_options(
  draft_id: string,
  present: PresentDraftOptions,
  owner?: string | null,
): Promise<DraftOptionKinds | null> {
  const held = present_kinds(present);

  return run_in_order<DraftOptionKinds | null>(owner, null, async (scope) => {
    const { entry, is_partial } = await read_entry(scope, draft_id);

    if (!is_partial) return without_option_kinds(entry ?? NO_KINDS, held);
    if (!entry) return null;

    const known = remembered_kinds(memory_key(draft_id, scope.account));

    return without_option_kinds(join_option_kinds(entry, known), held);
  });
}

export async function open_draft_options(
  draft_id: string,
  present: PresentDraftOptions,
  owner?: string | null,
): Promise<DraftOptionKinds> {
  const lookup = find_missing_draft_options(draft_id, present, owner);

  if (has_option_kinds(present_kinds(present))) {
    void note_draft_options_saved(
      draft_id,
      to_draft_send_options(present.expires_at, present.expiry_password),
      owner,
    );
  }

  return (await lookup) ?? NO_KINDS;
}

export function recall_draft_options(
  draft_id: string,
  present: PresentDraftOptions,
  owner?: string | null,
): RecalledDraftOptions {
  const key = memory_key(draft_id, owner);
  const entry = remembered.get(key);

  return {
    missing: without_option_kinds(
      remembered_kinds(key),
      present_kinds(present),
    ),
    is_complete: Boolean(entry?.stored) && !entry?.is_partial,
  };
}
