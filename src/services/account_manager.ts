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
  device_decrypt,
  device_store,
  device_retrieve_strict,
} from "@/services/crypto/secure_storage";
import { api_client } from "@/services/api/client";
import { register_account_count_source } from "@/services/compose_owner";
import { is_tauri_env } from "@/services/api/client/helpers";
import {
  account_index_routing_enabled,
  app_pathname,
  get_active_account_index,
  is_public_entry_path,
  is_family_invitation_path,
  is_signed_in_entry_path,
  was_account_named_in_url,
} from "@/lib/account_index_url";
import {
  bind_tab_account,
  choose_tab_account,
  forget_cookie_owner,
  get_tab_account_id,
  navigation_restores_tab,
  note_cookie_owner,
  read_tab_account_binding,
  set_account_choice_required,
} from "@/lib/tab_account";
import { first_signed_in_account_id } from "@/lib/default_account";
import { has_unfinished_setup } from "@/lib/registration_resume";
import { get_active_translations } from "@/lib/i18n/translations";
import { ignore_error } from "@/lib/ignore_error";
import { clear_expanded_folders } from "@/services/expanded_folders_store";
import { clear_expanded_tags } from "@/services/expanded_tags_store";
import { forget_totp_required } from "@/services/api/step_up_cache";
import { forget_own_addresses } from "@/services/own_address_registry";
import { revoke_post_quantum_grants } from "@/services/crypto/post_quantum_grant";
import {
  begin_sync_floor_removal,
  end_sync_floor_removal,
} from "@/services/crypto/ratchet_sync_floor";
import {
  announce_account_readded,
  announce_account_removal,
  lingering_account_ids,
  release_account_write_block,
  watch_account_readds,
  watch_account_removals,
  type AccountRemovalNotice,
} from "@/services/crypto/account_write_gate";
import { announce_sign_out } from "@/services/sign_out_signal";
import {
  holds_current_shared_session,
  shared_sign_in_withdrawn,
  take_shared_sign_in,
  withdraw_shared_session,
  withdrawn_since,
} from "@/services/shared_session_withdrawal";
import { release_kept_sign_out } from "@/contexts/auth/pending_sign_out_marker";
import {
  safe_local_get,
  safe_local_keys,
  safe_local_remove,
  safe_local_set,
  safe_session_get,
  safe_session_set,
} from "@/lib/safe_storage";

async function clear_offline_email_cache(
  removed_account_id?: string,
): Promise<void> {
  try {
    const { clear_email_cache } = await import(
      "@/services/offline_email_cache"
    );

    await clear_email_cache(
      removed_account_id ? { account_id: removed_account_id } : "none",
    );
  } catch {
    return;
  }

  await import("@/services/calendar/sync_engine")
    .then((module) => module.clear_calendar_sync_state(removed_account_id))
    .catch(() => undefined);

  if (removed_account_id) {
    await import("@/lib/remote_image_cache")
      .then((module) => module.clear_remote_image_cache(removed_account_id))
      .catch(() => undefined);
  }

  try {
    const { clear_search_snapshots } = await import(
      "@/services/search_index_store"
    );

    await clear_search_snapshots(
      removed_account_id ? { account_id: removed_account_id } : "none",
    );
  } catch {
    return;
  }
}

async function clear_account_session_material(
  account_id: string,
): Promise<void> {
  try {
    const { clear_session_passphrase, clear_stored_encrypted_vault } =
      await import("@/contexts/auth/session_passphrase");

    clear_stored_encrypted_vault(account_id);
    await clear_session_passphrase(account_id);
  } catch (caught) {
    ignore_error(
      "services/account_manager:clear_account_session_material",
      caught,
    );
  }
}

const ACCOUNTS_KEY = "astermail_accounts_v6";
const LEGACY_ACCOUNTS_KEY = "astermail_accounts_v5";
const HELD_ROSTERS_KEY = "astermail_accounts_held";
const REMOVED_ACCOUNTS_KEY = "astermail_accounts_removed";
const READDED_ACCOUNTS_KEY = "astermail_accounts_readded";
const ROSTER_SEQ_KEY = "astermail_accounts_roster_seq";
const MAX_HELD_ROSTERS = 5;
const MAX_REMOVED_ACCOUNTS = 50;
const ROSTER_RETRY_DELAYS_MS = [300, 1000, 2500];
const SWITCH_TOKEN_KEY_PREFIX = "astermail_switch_token_";
const SWITCH_TOKEN_EXPIRY_KEY_PREFIX = "astermail_switch_token_exp_";
const UNLIMITED_ACCOUNTS = -1;
const PLAN_FLAG_REPAIR_KEY = "astermail_plan_flags_repaired_v1";
const LAUNCH_DEFAULT_KEY = "astermail_launch_default_applied";

type RosterLoadFailure = "none" | "unavailable" | "undecryptable";

let last_load_failed = false;
let load_failure: RosterLoadFailure = "none";
let session_roster: AccountsData | null = null;

export interface User {
  id: string;
  username: string;
  email: string;
  display_name?: string;
  profile_color?: string;
  profile_picture?: string;
  is_paid_plan?: boolean;
  display_email?: string | null;
}

export interface StoredAccount {
  id: string;
  user: User;
  added_at: number;
  kind?: "personal" | "shared";
  shared_by?: string;
  access_token?: string;
  refresh_token?: string;
  refresh_in_device_store?: boolean;
  device_id?: string;
}

export interface AccountsData {
  accounts: StoredAccount[];
  current_account_id: string | null;
}

let cached_data: AccountsData | null = null;

register_account_count_source(
  () => (cached_data ?? session_roster)?.accounts.length ?? 0,
);

const DESKTOP_REFRESH_SET_ATTEMPTS = 2;

export class DesktopRefreshStoreUnavailableError extends Error {
  constructor() {
    super("desktop refresh store unavailable");
    this.name = "DesktopRefreshStoreUnavailableError";
  }
}

export function is_desktop_refresh_store_unavailable(
  caught: unknown,
): boolean {
  return caught instanceof DesktopRefreshStoreUnavailableError;
}

async function invoke_desktop<T>(
  command: string,
  args?: Record<string, unknown>,
): Promise<T> {
  const { invoke } = await import("@tauri-apps/api/core");

  return invoke<T>(command, args);
}

async function desktop_refresh_set(
  account_id: string,
  value: string,
): Promise<boolean> {
  for (let attempt = 0; attempt < DESKTOP_REFRESH_SET_ATTEMPTS; attempt++) {
    try {
      await invoke_desktop("device_refresh_token_set", {
        accountId: account_id,
        value,
      });

      return true;
    } catch (caught) {
      ignore_error("services/account_manager:desktop_refresh_set", caught);
    }
  }

  return false;
}

async function desktop_refresh_get(account_id: string): Promise<string | null> {
  try {
    const value = await invoke_desktop<string | null>(
      "device_refresh_token_get",
      { accountId: account_id },
    );

    return value ?? null;
  } catch (caught) {
    ignore_error("services/account_manager:desktop_refresh_get", caught);

    throw new DesktopRefreshStoreUnavailableError();
  }
}

async function desktop_refresh_remove(account_id: string): Promise<void> {
  if (!is_tauri_env()) return;
  try {
    await invoke_desktop("device_refresh_token_remove", {
      accountId: account_id,
    });
  } catch (caught) {
    ignore_error("services/account_manager:desktop_refresh_remove", caught);
  }
}

async function desktop_refresh_clear(): Promise<void> {
  if (!is_tauri_env()) return;
  try {
    await invoke_desktop("device_refresh_token_clear");
  } catch (caught) {
    ignore_error("services/account_manager:desktop_refresh_clear", caught);
  }
}

function without_roster_session_tokens(data: AccountsData): AccountsData {
  return {
    ...data,
    accounts: data.accounts.map((account) => {
      if (!account.refresh_token && !account.access_token) return account;

      const persisted = { ...account };

      delete persisted.refresh_token;
      delete persisted.access_token;

      return persisted;
    }),
  };
}
let storage_initialized = false;

export const ACCOUNTS_CHANGED_EVENT = "astermail:accounts-changed";

function is_local_storage_area(area: Storage | null): boolean {
  if (area === null) return true;
  try {
    return area === window.localStorage;
  } catch {
    return false;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event: StorageEvent) => {
    if (event.key !== null && event.key !== ACCOUNTS_KEY) return;
    if (!is_local_storage_area(event.storageArea)) return;
    if (load_failure === "unavailable") return;

    cached_data = null;
    forget_cookie_owner();
    window.dispatchEvent(new CustomEvent(ACCOUNTS_CHANGED_EVENT));
  });
  window.addEventListener("storage", (event: StorageEvent) => {
    if (event.key !== null && event.key !== READDED_ACCOUNTS_KEY) return;
    if (!is_local_storage_area(event.storageArea)) return;

    release_readded_account_blocks();
  });
  watch_account_removals((notice) => {
    void sweep_account_removed_elsewhere(notice);
  });
  watch_account_readds((notice) => {
    note_readded_elsewhere(notice.user_id, notice.readded_at);
  });
}

const removal_times = new Map<string, number>();
const readded_seen = new Map<string, number>();
let roster_seq = 0;

function observe_roster_seq(seq: number): void {
  if (Number.isFinite(seq) && seq > roster_seq) roster_seq = seq;
}

function next_roster_seq(): number {
  const stored = Number(safe_local_get(ROSTER_SEQ_KEY) ?? 0);

  observe_roster_seq(Number.isFinite(stored) ? stored : 0);
  for (const seen of Object.values(read_readded_times())) {
    observe_roster_seq(seen);
  }
  roster_seq += 1;
  safe_local_set(ROSTER_SEQ_KEY, String(roster_seq));

  return roster_seq;
}

function note_readded_elsewhere(account_id: string, readded_at: number): void {
  observe_roster_seq(readded_at);
  readded_seen.set(
    account_id,
    Math.max(readded_seen.get(account_id) ?? 0, readded_at),
  );
  release_readded_account_blocks();
}

function read_readded_times(): Record<string, number> {
  try {
    const parsed = JSON.parse(
      safe_local_get(READDED_ACCOUNTS_KEY) ?? "{}",
    ) as unknown;

    if (typeof parsed !== "object" || parsed === null) return {};

    return Object.fromEntries(
      Object.entries(parsed).filter(
        (entry): entry is [string, number] =>
          typeof entry[1] === "number" && Number.isFinite(entry[1]),
      ),
    );
  } catch {
    return {};
  }
}

function readded_after(account_id: string, removed_at: number): boolean {
  const readded_at = Math.max(
    read_readded_times()[account_id] ?? 0,
    readded_seen.get(account_id) ?? 0,
  );

  return readded_at > 0 && readded_at > removed_at;
}

function note_readded_account(account_id: string): void {
  const readded_at = next_roster_seq();

  readded_seen.set(account_id, readded_at);
  announce_account_readded({ user_id: account_id, readded_at });

  const times = { ...read_readded_times(), [account_id]: readded_at };
  const kept = Object.entries(times)
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_REMOVED_ACCOUNTS);

  safe_local_set(
    READDED_ACCOUNTS_KEY,
    JSON.stringify(Object.fromEntries(kept)),
  );
}

function note_removal_time(account_id: string, removed_at: number): void {
  removal_times.set(
    account_id,
    Math.max(removal_times.get(account_id) ?? 0, removed_at),
  );
}

export function release_readded_account_blocks(): void {
  for (const account_id of lingering_account_ids()) {
    if (!readded_after(account_id, removal_times.get(account_id) ?? 0)) {
      continue;
    }

    removal_times.delete(account_id);
    release_account_write_block(account_id);
  }
}

export async function sweep_account_removed_elsewhere(
  notice: AccountRemovalNotice,
): Promise<void> {
  const account_id = notice.user_id;

  observe_roster_seq(notice.removed_at);
  if (readded_after(account_id, notice.removed_at)) return;

  note_removal_time(account_id, notice.removed_at);
  begin_sync_floor_removal(account_id);

  try {
    if (!read_string_list(REMOVED_ACCOUNTS_KEY).includes(account_id)) return;

    const { delete_account_storage } = await import(
      "@/services/crypto/storage_key_names"
    );

    await delete_account_storage(account_id, {
      erase_contact_keys: notice.erase_contact_keys,
    });

    const { clear_stored_encrypted_vault } = await import(
      "@/contexts/auth/session_passphrase"
    );

    clear_stored_encrypted_vault(account_id);
  } catch (caught) {
    ignore_error("services/account_manager:sweep_removed_account", caught);
  } finally {
    end_sync_floor_removal(account_id, {
      still_removed: !readded_after(account_id, notice.removed_at),
    });
  }
}

function is_undecryptable_error(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;

  return code === "wrong_password" || code === "tampered";
}

function repair_current_account_id(data: AccountsData): boolean {
  if (data.accounts.length === 0) {
    if (data.current_account_id === null) return false;
    data.current_account_id = null;

    return true;
  }

  const resolved = data.accounts.some((a) => a.id === data.current_account_id);

  if (resolved) return false;

  data.current_account_id = data.accounts[0].id;

  return true;
}

function adopt_session_roster(data: AccountsData): boolean {
  if (!session_roster) return false;

  let changed = false;

  for (const account of session_roster.accounts) {
    if (data.accounts.some((a) => a.id === account.id)) continue;
    data.accounts.push(account);
    changed = true;
  }

  const pending_current = session_roster.current_account_id;

  if (
    pending_current &&
    data.current_account_id !== pending_current &&
    data.accounts.some((a) => a.id === pending_current)
  ) {
    data.current_account_id = pending_current;
    changed = true;
  }

  session_roster = null;

  return changed;
}

function read_string_list(key: string): string[] {
  try {
    const parsed = JSON.parse(safe_local_get(key) ?? "[]") as unknown;

    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function write_string_list(key: string, items: string[]): boolean {
  if (items.length > 0) return safe_local_set(key, JSON.stringify(items));

  safe_local_remove(key);

  return true;
}

function hold_unreadable_roster(): boolean {
  const raw = safe_local_get(ACCOUNTS_KEY);

  if (raw === null) return true;

  const held = read_string_list(HELD_ROSTERS_KEY);

  if (held.includes(raw)) return true;

  held.push(raw);

  if (held.length > MAX_HELD_ROSTERS) {
    held.splice(1, held.length - MAX_HELD_ROSTERS);
  }

  return write_string_list(HELD_ROSTERS_KEY, held);
}

function note_removed_accounts(account_ids: string[]): void {
  const removed = read_string_list(REMOVED_ACCOUNTS_KEY).filter(
    (id) => !account_ids.includes(id),
  );

  write_string_list(
    REMOVED_ACCOUNTS_KEY,
    [...removed, ...account_ids].slice(-MAX_REMOVED_ACCOUNTS),
  );
}

function forget_removed_account(account_id: string): void {
  note_readded_account(account_id);
  removal_times.delete(account_id);
  release_account_write_block(account_id);

  const removed = read_string_list(REMOVED_ACCOUNTS_KEY);

  if (!removed.includes(account_id)) return;

  write_string_list(
    REMOVED_ACCOUNTS_KEY,
    removed.filter((id) => id !== account_id),
  );
}

async function merge_held_rosters(
  data: AccountsData,
): Promise<{ changed: boolean; spent: string[] }> {
  const removed = new Set(read_string_list(REMOVED_ACCOUNTS_KEY));
  const spent: string[] = [];
  let changed = false;

  for (const raw of read_string_list(HELD_ROSTERS_KEY)) {
    let restored: AccountsData;

    try {
      restored = JSON.parse(await device_decrypt(raw)) as AccountsData;
    } catch {
      continue;
    }

    if (!Array.isArray(restored?.accounts)) continue;

    for (const account of restored.accounts) {
      if (removed.has(account.id)) continue;
      if (data.accounts.some((a) => a.id === account.id)) continue;
      data.accounts.push(account);
      changed = true;
    }

    spent.push(raw);
  }

  return { changed, spent };
}

function drop_held_rosters(spent: string[]): void {
  if (spent.length === 0) return;

  write_string_list(
    HELD_ROSTERS_KEY,
    read_string_list(HELD_ROSTERS_KEY).filter((raw) => !spent.includes(raw)),
  );
}

async function migrate_from_plaintext(): Promise<AccountsData | null> {
  if (safe_local_get(ACCOUNTS_KEY) !== null) return null;

  const legacy_stored = safe_local_get(LEGACY_ACCOUNTS_KEY);

  if (!legacy_stored) return null;

  let data: AccountsData;

  try {
    data = JSON.parse(legacy_stored) as AccountsData;
  } catch {
    safe_local_remove(LEGACY_ACCOUNTS_KEY);

    return null;
  }

  if (!data || !Array.isArray(data.accounts)) return null;

  try {
    await device_store(ACCOUNTS_KEY, data, without_roster_session_tokens);
    safe_local_remove(LEGACY_ACCOUNTS_KEY);
  } catch (caught) {
    ignore_error("services/account_manager:migrate_from_plaintext", caught);
  }

  return data;
}

async function get_accounts_data_async(): Promise<AccountsData> {
  if (cached_data) return cached_data;

  if (!storage_initialized) {
    const migrated = await migrate_from_plaintext();

    if (migrated) {
      cached_data = migrated;
      storage_initialized = true;

      return migrated;
    }

    storage_initialized = true;
  }

  try {
    const data = await device_retrieve_strict<AccountsData>(ACCOUNTS_KEY);

    if (data && Array.isArray(data.accounts)) {
      const adopted = adopt_session_roster(data);
      const held = await merge_held_rosters(data);
      const repaired = repair_current_account_id(data);

      cached_data = data;
      last_load_failed = false;
      load_failure = "none";
      safe_local_remove(LEGACY_ACCOUNTS_KEY);

      note_cookie_owner(data.current_account_id);

      try {
        if (adopted || held.changed || repaired) {
          await device_store(ACCOUNTS_KEY, data, without_roster_session_tokens);
        }
        drop_held_rosters(held.spent);
      } catch (caught) {
        ignore_error(
          "services/account_manager:get_accounts_data_async",
          caught,
        );
      }

      return data;
    }

    load_failure =
      safe_local_get(ACCOUNTS_KEY) !== null ? "undecryptable" : "none";
  } catch (e) {
    if (safe_local_get(ACCOUNTS_KEY) === null) {
      load_failure = "none";
    } else {
      load_failure = is_undecryptable_error(e)
        ? "undecryptable"
        : "unavailable";
    }
    if (import.meta.env.DEV) console.error(e);
  }

  last_load_failed = load_failure !== "none";

  if (load_failure === "unavailable") {
    if (!session_roster) {
      session_roster = { accounts: [], current_account_id: null };
    }

    return session_roster;
  }

  if (load_failure === "undecryptable") {
    hold_unreadable_roster();
    cached_data = { accounts: [], current_account_id: null };

    return cached_data;
  }

  return { accounts: [], current_account_id: null };
}

export function accounts_storage_unreadable(): boolean {
  return last_load_failed;
}

export function accounts_storage_failure(): RosterLoadFailure {
  return load_failure;
}

export async function reset_accounts_storage(): Promise<void> {
  safe_local_remove(ACCOUNTS_KEY);
  safe_local_remove(HELD_ROSTERS_KEY);
  await desktop_refresh_clear();

  cached_data = null;
  session_roster = null;
  storage_initialized = true;
  last_load_failed = false;
  load_failure = "none";
}

let account_write_chain: Promise<unknown> = Promise.resolve();

export function serialize_account_write<T>(
  operation: () => Promise<T>,
): Promise<T> {
  const run = account_write_chain.then(operation, operation);

  account_write_chain = run.then(
    () => undefined,
    () => undefined,
  );

  return run;
}

async function save_accounts_data(data: AccountsData): Promise<void> {
  note_cookie_owner(data.current_account_id);

  if (load_failure === "unavailable") {
    session_roster = data;

    return;
  }

  cached_data = data;

  if (load_failure === "undecryptable" && !hold_unreadable_roster()) return;

  await device_store(ACCOUNTS_KEY, data, without_roster_session_tokens);

  session_roster = null;
  last_load_failed = false;
  load_failure = "none";
}

function migrate_legacy_storage(): StoredAccount | null {
  const legacy_user = safe_local_get("user");

  safe_local_remove("vault");
  safe_local_remove("astermail_accounts");
  safe_local_remove("astermail_accounts_v2");
  safe_local_remove("astermail_accounts_v3");
  safe_local_remove("astermail_accounts_v4");
  safe_local_remove("auth_token");

  if (legacy_user) {
    try {
      const user = JSON.parse(legacy_user) as User;

      safe_local_remove("user");

      return {
        id: user.id,
        user,
        added_at: Date.now(),
      };
    } catch {
      safe_local_remove("user");
    }
  }

  return null;
}

export async function initialize_accounts(): Promise<AccountsData> {
  let data = await get_accounts_data_async();

  for (const delay of ROSTER_RETRY_DELAYS_MS) {
    if (load_failure === "none") break;
    await new Promise((resolve) => setTimeout(resolve, delay));
    if (load_failure === "undecryptable") cached_data = null;
    data = await get_accounts_data_async();
  }

  if (data.accounts.length === 0) {
    const migrated = migrate_legacy_storage();

    if (migrated) {
      data = {
        accounts: [migrated],
        current_account_id: migrated.id,
      };
      await save_accounts_data(data);
    }
  }

  if (open_default_account_on_launch(data)) {
    await save_accounts_data(data);
  }

  return data;
}

function open_default_account_on_launch(data: AccountsData): boolean {
  if (typeof window === "undefined") return false;
  if (account_index_routing_enabled()) return false;
  if (window.opener) return false;
  if (load_failure !== "none") return false;
  if (safe_session_get(LAUNCH_DEFAULT_KEY) !== null) return false;
  if (!safe_session_set(LAUNCH_DEFAULT_KEY, "1")) return false;

  const default_id = first_signed_in_account_id(data.accounts);

  if (!default_id || default_id === data.current_account_id) return false;

  const account = data.accounts.find((a) => a.id === default_id);

  if (!account || !account_session_resumable(account)) return false;

  data.current_account_id = default_id;

  return true;
}

export async function get_all_accounts(): Promise<StoredAccount[]> {
  const data = await get_accounts_data_async();

  return data.accounts;
}

function tab_routing_index(): number | null {
  return get_active_account_index();
}

function resolve_tab_current_id(data: AccountsData): string | null {
  const url_index = tab_routing_index();

  if (url_index === null) return data.current_account_id;

  const bound = get_tab_account_id();

  if (bound !== null) {
    return data.accounts.some((a) => a.id === bound) ? bound : null;
  }

  const entry_path = app_pathname();
  const resumes_setup = setup_entry_resumes_session(entry_path);
  const resumes_session =
    resumes_setup || sign_in_entry_resumes_session(entry_path);

  if (
    is_public_entry_path(entry_path) &&
    !is_signed_in_entry_path(entry_path) &&
    !resumes_session
  ) {
    return null;
  }

  const account_ids = data.accounts.map((a) => a.id);
  const last_used_index =
    is_family_invitation_path(entry_path) && !was_account_named_in_url()
      ? account_ids.indexOf(data.current_account_id ?? "")
      : -1;

  const choice = choose_tab_account(
    account_ids,
    last_used_index === -1 ? url_index : last_used_index,
    read_tab_account_binding(),
    resumes_setup || navigation_restores_tab(),
  );

  if (choice.kind === "bound") {
    bind_tab_account(choice.id, choice.index);

    return choice.id;
  }

  if (choice.kind === "invalid_index" && !resumes_session) {
    set_account_choice_required(true);
  }

  return null;
}

const SIGN_IN_INTENT_PARAMS = ["reauth", "hub_account"];

function sign_in_entry_resumes_session(entry_path: string): boolean {
  if (entry_path !== "/sign-in" && entry_path !== "/sign-in/") return false;
  if (typeof window === "undefined") return false;

  const params = new URLSearchParams(window.location.search);

  return !SIGN_IN_INTENT_PARAMS.some((key) => params.has(key));
}

function setup_entry_resumes_session(entry_path: string): boolean {
  if (entry_path !== "/register" && entry_path !== "/register/") return false;

  return read_tab_account_binding() !== null && has_unfinished_setup();
}

function bind_tab_to(data: AccountsData, account_id: string): void {
  if (tab_routing_index() === null) return;

  const index = data.accounts.findIndex((a) => a.id === account_id);

  if (index !== -1) bind_tab_account(account_id, index);
}

export async function get_current_account(): Promise<StoredAccount | null> {
  const data = await get_accounts_data_async();
  const current_id = resolve_tab_current_id(data);

  if (!current_id) return null;

  return data.accounts.find((a) => a.id === current_id) || null;
}

export async function get_current_account_id(): Promise<string | null> {
  const data = await get_accounts_data_async();

  return resolve_tab_current_id(data);
}

export async function get_account_count(): Promise<number> {
  const data = await get_accounts_data_async();

  return data.accounts.length;
}

export async function get_personal_account_count(): Promise<number> {
  const data = await get_accounts_data_async();

  return data.accounts.filter((a) => a.kind !== "shared").length;
}

async function load_plan_account_limit(): Promise<number | null> {
  try {
    const { resolve_known_max_accounts } = await import(
      "@/services/plan_limits"
    );

    return await resolve_known_max_accounts();
  } catch {
    return null;
  }
}

export async function can_add_account(max_accounts?: number): Promise<boolean> {
  const count = await get_personal_account_count();
  const limit = max_accounts ?? (await load_plan_account_limit());

  if (limit === null || limit === UNLIMITED_ACCOUNTS) return true;

  return count < limit;
}

export async function account_exists(user_id: string): Promise<boolean> {
  const data = await get_accounts_data_async();

  return data.accounts.some((a) => a.id === user_id);
}

function merge_user(base: User, updates: Partial<User>): User {
  const result: User = { ...base };
  const key = <K extends keyof User>(k: K, v: User[K]) => {
    if (v !== undefined) result[k] = v;
  };

  if (updates.id !== undefined) key("id", updates.id);
  if (updates.username !== undefined) key("username", updates.username);
  if (updates.email !== undefined) key("email", updates.email);
  if (updates.display_name !== undefined)
    key("display_name", updates.display_name);
  if (updates.profile_color !== undefined)
    key("profile_color", updates.profile_color);
  if (updates.profile_picture !== undefined)
    key("profile_picture", updates.profile_picture);
  if (updates.is_paid_plan !== undefined)
    key("is_paid_plan", updates.is_paid_plan);
  if (updates.display_email !== undefined)
    key("display_email", updates.display_email);

  return result;
}

export async function persist_plan_flag_for_current_account(
  is_paid_plan: boolean,
): Promise<boolean> {
  const account_id = await get_current_account_id();

  if (!account_id) return false;

  return set_account_plan_flag(account_id, is_paid_plan);
}

export async function set_account_plan_flag(
  account_id: string,
  is_paid_plan: boolean,
): Promise<boolean> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const account = data.accounts.find((a) => a.id === account_id);

    if (!account || account.user.is_paid_plan === is_paid_plan) return false;

    account.user = { ...account.user, is_paid_plan };
    await save_accounts_data(data);

    return true;
  });
}

export async function set_account_display_email(
  account_id: string,
  display_email: string | null,
): Promise<boolean> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const account = data.accounts.find((a) => a.id === account_id);

    if (!account) return false;
    if ((account.user.display_email ?? null) === display_email) return false;

    account.user = { ...account.user, display_email };
    await save_accounts_data(data);

    return true;
  });
}

export async function repair_stale_plan_flags(): Promise<boolean> {
  if (safe_local_get(PLAN_FLAG_REPAIR_KEY) === "1") return false;
  if (!safe_local_set(PLAN_FLAG_REPAIR_KEY, "1")) return false;

  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    let changed = false;

    const current_id = resolve_tab_current_id(data);

    for (const account of data.accounts) {
      if (account.id === current_id) continue;
      if (account.user.is_paid_plan !== true) continue;

      account.user = { ...account.user, is_paid_plan: false };
      changed = true;
    }

    if (changed) await save_accounts_data(data);

    return changed;
  });
}

async function roll_back_current_account(
  data: AccountsData,
  dropped: StoredAccount | null,
  previous_current_id: string | null,
): Promise<void> {
  if (dropped) {
    data.accounts = data.accounts.filter((a) => a !== dropped);
    note_removed_accounts([dropped.id]);
  }
  data.current_account_id =
    previous_current_id !== null &&
    data.accounts.some((a) => a.id === previous_current_id)
      ? previous_current_id
      : (data.accounts.find((a) => a.kind !== "shared")?.id ?? null);
  await save_accounts_data(data);
  if (dropped) await desktop_refresh_remove(dropped.id);
}

export async function add_account(
  user: User,
  shared_sign_in: ReturnType<typeof take_shared_sign_in> = take_shared_sign_in(
    user.id,
  ),
): Promise<{ success: boolean; error?: string; withdrawn?: boolean }> {
  const withdrawn = () =>
    shared_sign_in !== null && withdrawn_since(user.id, shared_sign_in.mark);
  const refuse = () => ({
    success: false,
    withdrawn: true,
    error: get_active_translations().shared_mailboxes.access_unavailable,
  });

  if (withdrawn()) return refuse();

  const max_accounts = shared_sign_in ? null : await load_plan_account_limit();

  return serialize_account_write(async () => {
    if (withdrawn()) return refuse();

    const data = await get_accounts_data_async();

    if (withdrawn()) return refuse();

    const existing = data.accounts.find((a) => a.id === user.id);
    const previous_current_id = data.current_account_id;

    if (existing) {
      forget_removed_account(user.id);
      release_kept_sign_out(user.id);
      existing.user = merge_user(existing.user, user);
      data.current_account_id = user.id;
      await save_accounts_data(data);

      if (withdrawn()) {
        await roll_back_current_account(
          data,
          existing.kind === "shared" ? existing : null,
          previous_current_id,
        );

        return refuse();
      }

      bind_tab_to(data, user.id);

      return { success: true };
    }

    const personal_count = data.accounts.filter(
      (a) => a.kind !== "shared",
    ).length;

    if (
      !shared_sign_in &&
      max_accounts !== null &&
      max_accounts !== UNLIMITED_ACCOUNTS &&
      personal_count >= max_accounts
    ) {
      return {
        success: false,
        error: get_active_translations().errors.max_accounts.replace(
          "{{ max }}",
          String(max_accounts),
        ),
      };
    }

    const new_account: StoredAccount = {
      id: user.id,
      user,
      added_at: Date.now(),
      ...(shared_sign_in ? { kind: "shared" as const } : {}),
    };

    forget_removed_account(user.id);
    release_kept_sign_out(user.id);
    data.accounts.push(new_account);
    data.current_account_id = user.id;
    await save_accounts_data(data);

    if (withdrawn()) {
      await roll_back_current_account(data, new_account, previous_current_id);

      return refuse();
    }

    bind_tab_to(data, user.id);

    return { success: true };
  });
}

export async function upsert_shared_account(
  user: User,
  shared_by: string | null = null,
): Promise<void> {
  return serialize_account_write(async () => {
    forget_removed_account(user.id);
    release_kept_sign_out(user.id);
    const data = await get_accounts_data_async();
    const existing = data.accounts.find((a) => a.id === user.id);

    if (existing) {
      existing.user = merge_user(existing.user, user);
      existing.kind = "shared";
      if (shared_by) {
        existing.shared_by = shared_by;
      } else {
        delete existing.shared_by;
      }
    } else {
      data.accounts.push({
        id: user.id,
        user,
        added_at: Date.now(),
        kind: "shared",
        ...(shared_by ? { shared_by } : {}),
      });
    }

    await save_accounts_data(data);
  });
}

export async function remove_stale_shared_accounts(
  granted_ids: string[],
): Promise<string[]> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const granted = new Set(granted_ids);
    const current_id = resolve_tab_current_id(data);
    const stale = data.accounts.filter(
      (a) =>
        a.kind === "shared" &&
        !granted.has(a.id) &&
        a.id !== current_id &&
        a.id !== data.current_account_id,
    );

    if (stale.length === 0) return [];

    const stale_ids = stale.map((a) => a.id);

    data.accounts = data.accounts.filter((a) => !stale.includes(a));
    note_removed_accounts(stale_ids);
    for (const id of stale_ids) {
      withdraw_shared_session(id);
    }
    await save_accounts_data(data);

    for (const id of stale_ids) {
      await desktop_refresh_remove(id);
    }

    return stale_ids;
  });
}

export async function unlisted_session_ids(
  session_ids: string[],
): Promise<string[]> {
  const data = await get_accounts_data_async();

  if (load_failure !== "none") return [];

  const removed = new Set(read_string_list(REMOVED_ACCOUNTS_KEY));

  return session_ids.filter(
    (id) => !removed.has(id) && !data.accounts.some((a) => a.id === id),
  );
}

export async function restore_session_account(
  user: User,
  refresh_token: string,
): Promise<boolean> {
  const restored = await serialize_account_write(async () => {
    if ((await unlisted_session_ids([user.id])).length === 0) return false;

    const data = await get_accounts_data_async();
    const account: StoredAccount = { id: user.id, user, added_at: Date.now() };

    await place_refresh_token(account, refresh_token);
    data.accounts.push(account);
    await save_accounts_data(data);

    return true;
  });

  if (restored) window.dispatchEvent(new CustomEvent(ACCOUNTS_CHANGED_EVENT));

  return restored;
}

export async function get_account_kind(
  account_id: string,
): Promise<"personal" | "shared"> {
  const data = await get_accounts_data_async();
  const account = data.accounts.find((a) => a.id === account_id);

  return account?.kind === "shared" ? "shared" : "personal";
}

const ACCOUNT_SCOPED_LOCAL_KEYS: readonly string[] = [
  "aster_pref_migrations_done",
  "aster_sidebar_state",
  "aster_app_rail_hidden",
  "aster_rail_contacts_open",
  "aster_rail_security_open",
  "aster_crypto_banner_dismissed",
  "aster_family_2fa_banner_dismissed",
  "aster_plan_change_banner_dismissed",
  "aster_is_family_plan",
  "aster_has_devices",
  "aster_last_unread_badge",
  "astermail_inbox_categories_enabled",
  "astermail_active_category",
  "astermail_date_format",
  "astermail_time_format",
  "astermail_relative_dates",
];

function clear_account_scoped_local_keys(): void {
  for (const key of ACCOUNT_SCOPED_LOCAL_KEYS) {
    safe_local_remove(key);
  }
}

async function clear_account_scoped_preferences_cache(
  removed_account_id?: string,
): Promise<void> {
  clear_account_scoped_local_keys();
  try {
    const { clear_preferences_cache, forget_account_preferences_cache } =
      await import("@/services/api/preferences");

    clear_preferences_cache();
    if (removed_account_id) forget_account_preferences_cache(removed_account_id);
  } catch {
    return;
  }
}

async function clear_account_scoped_contact_index(): Promise<void> {
  try {
    const { invalidate_contact_email_index } = await import(
      "@/services/contact_email_index"
    );

    invalidate_contact_email_index();
  } catch {
    return;
  }
}

async function forget_undecided_openings(all: boolean): Promise<void> {
  try {
    const { clear_all_undecided_openings, clear_undecided_openings } =
      await import("@/services/crypto/opening_claims");

    if (all) clear_all_undecided_openings();
    else clear_undecided_openings();
  } catch (caught) {
    ignore_error("services/account_manager:forget_undecided_openings", caught);
  }
}

async function tab_vault_belongs_to(account_id: string): Promise<boolean> {
  try {
    const { get_vault_owner_id } = await import(
      "@/services/crypto/memory_key_store"
    );

    return get_vault_owner_id() === account_id;
  } catch {
    return false;
  }
}

async function reset_bootstrap_seen_for_switch(): Promise<void> {
  try {
    const { reset_bootstrap_seen_queue } = await import(
      "@/services/crypto/bootstrap_replay_sync"
    );

    reset_bootstrap_seen_queue();
  } catch (caught) {
    ignore_error("services/account_manager:reset_bootstrap_seen", caught);
  }
}

export async function switch_account(
  account_id: string,
): Promise<StoredAccount | null> {
  const account = await serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const found = data.accounts.find((a) => a.id === account_id);

    if (!found) return null;

    const previous_current_id = data.current_account_id;

    data.current_account_id = account_id;
    await save_accounts_data(data);

    if (
      found.kind === "shared" &&
      read_string_list(REMOVED_ACCOUNTS_KEY).includes(account_id)
    ) {
      await roll_back_current_account(data, found, previous_current_id);

      return null;
    }

    bind_tab_to(data, account_id);

    return found;
  });

  if (!account) return null;

  forget_totp_required();
  revoke_post_quantum_grants();
  await reset_bootstrap_seen_for_switch();
  await clear_offline_email_cache();
  await clear_account_scoped_preferences_cache();
  await clear_account_scoped_contact_index();
  forget_own_addresses();

  return account;
}

async function clear_account_key_storage(
  account_id: string,
  forget_vault_open_floor: boolean,
  erase_contact_keys: boolean,
): Promise<void> {
  if (forget_vault_open_floor) {
    try {
      const { clear_vault_open_floor } = await import(
        "@/services/crypto/vault_binding"
      );

      clear_vault_open_floor(account_id);
    } catch (caught) {
      ignore_error(
        "services/account_manager:clear_account_key_storage",
        caught,
      );
    }
  }

  if (erase_contact_keys) {
    try {
      const { earlier_accounts_to_erase, erase_account_contact_history } =
        await import("@/services/crypto/account_contact_history");
      const { delete_account_storage } = await import(
        "@/services/crypto/storage_key_names"
      );
      const { accounts } = await get_accounts_data_async();

      for (const earlier_id of earlier_accounts_to_erase(
        account_id,
        accounts.map((account) => account.id),
      )) {
        await delete_account_storage(earlier_id, { erase_contact_keys });
        erase_account_contact_history(earlier_id);
      }
    } catch (caught) {
      ignore_error("services/account_manager:erase_earlier_accounts", caught);
    }
  }

  try {
    const { delete_account_storage } = await import(
      "@/services/crypto/storage_key_names"
    );

    await delete_account_storage(account_id, { erase_contact_keys });
  } catch (caught) {
    ignore_error("services/account_manager:clear_account_key_storage", caught);
  }

  if (erase_contact_keys) {
    try {
      const { erase_account_contact_history } =
        await import("@/services/crypto/account_contact_history");

      erase_account_contact_history(account_id, {
        keep_open_floor: !forget_vault_open_floor,
      });
    } catch (caught) {
      ignore_error("services/account_manager:clear_contact_history", caught);
    }
  }

  try {
    const { delete_guard_hints_for, delete_guard_record } = await import(
      "@/services/crypto/guard_key_store"
    );

    await delete_guard_record(account_id);
    await delete_guard_hints_for(account_id);
  } catch (caught) {
    ignore_error("services/account_manager:clear_guard_record", caught);
  }

  try {
    const { forget_account_decrypt_scopes } = await import(
      "@/services/crypto/decrypt_scope_owners"
    );
    const data = await get_accounts_data_async();

    await forget_account_decrypt_scopes(
      account_id,
      data.accounts.map((account) => account.id),
    );
  } catch (caught) {
    ignore_error("services/account_manager:clear_decrypt_scopes", caught);
  }
}

export async function remove_account(
  account_id: string,
  options: {
    erase_contact_keys?: boolean;
    keep_vault_open_floor?: boolean;
  } = {},
): Promise<{ removed: boolean; switched_to: StoredAccount | null }> {
  const outcome = await serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const index = data.accounts.findIndex((a) => a.id === account_id);

    if (index === -1) {
      if (accounts_storage_unreadable()) {
        note_removed_accounts([account_id]);
        await desktop_refresh_remove(account_id);

        return { switched_to: null, none_left: false };
      }

      return null;
    }

    data.accounts.splice(index, 1);
    note_removed_accounts([account_id]);

    let next: StoredAccount | null = null;
    const was_current = data.current_account_id === account_id;

    if (was_current) {
      if (data.accounts.length > 0) {
        data.current_account_id = data.accounts[0].id;
        next = data.accounts[0];
      } else {
        data.current_account_id = null;
      }
    }

    await save_accounts_data(data);
    await desktop_refresh_remove(account_id);

    return {
      switched_to: next,
      none_left: data.accounts.length === 0,
    };
  });

  if (!outcome) {
    return { removed: false, switched_to: null };
  }

  const switched_to = outcome.switched_to;
  const removed_at = next_roster_seq();

  note_removal_time(account_id, removed_at);
  begin_sync_floor_removal(account_id);
  announce_account_removal({
    user_id: account_id,
    erase_contact_keys: options.erase_contact_keys === true,
    removed_at,
  });
  void announce_sign_out([account_id]).catch((caught) =>
    ignore_error("services/account_manager:announce_removal", caught),
  );

  const held_here = await tab_vault_belongs_to(account_id);

  if (held_here) await reset_bootstrap_seen_for_switch();
  if (held_here || outcome.none_left) {
    await forget_undecided_openings(outcome.none_left);
  }

  try {
    revoke_post_quantum_grants();
    await clear_account_session_material(account_id);
    await clear_account_key_storage(
      account_id,
      !options.keep_vault_open_floor,
      options.erase_contact_keys === true,
    );
    clear_expanded_folders(account_id);
    clear_expanded_tags(account_id);
    await clear_offline_email_cache(account_id);
    await clear_account_scoped_preferences_cache(account_id);
    await clear_account_scoped_contact_index();
    forget_own_addresses(account_id);
  } finally {
    end_sync_floor_removal(account_id, {
      still_removed: !readded_after(account_id, removed_at),
    });
  }

  return { removed: true, switched_to };
}

export async function device_id_claimed_by_other_account(
  account_id: string | null | undefined,
  device_id: string | null | undefined,
): Promise<boolean> {
  if (!device_id) return false;

  const data = await get_accounts_data_async();

  return data.accounts.some(
    (account) => account.id !== account_id && account.device_id === device_id,
  );
}

export async function update_account_device_id(
  account_id: string,
  device_id: string | null,
): Promise<boolean> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const account = data.accounts.find((a) => a.id === account_id);

    if (!account) return false;

    if (device_id === null) {
      delete account.device_id;
    } else if (
      data.accounts.some(
        (other) => other.id !== account_id && other.device_id === device_id,
      )
    ) {
      return false;
    } else {
      account.device_id = device_id;
    }

    await save_accounts_data(data);

    return true;
  });
}

export async function update_account_tokens(
  account_id: string,
  access_token: string | null,
  refresh_token: string | null | undefined,
): Promise<boolean> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const index = data.accounts.findIndex((a) => a.id === account_id);

    if (index === -1) return false;

    const account = data.accounts[index];
    const writes_token =
      access_token !== null ||
      (refresh_token !== null && refresh_token !== undefined);
    const withdrawn = () => writes_token && shared_tokens_refused(account);

    if (withdrawn()) return false;

    const next: StoredAccount = { ...account };
    const persist_access = api_client.can_persist_session();
    let placed_on_device = false;

    if (access_token === null || !persist_access) {
      delete next.access_token;
    } else {
      next.access_token = access_token;
    }

    if (refresh_token === null) {
      delete next.refresh_token;
      delete next.refresh_in_device_store;
      await desktop_refresh_remove(account_id);
    } else if (refresh_token !== undefined) {
      placed_on_device = await place_refresh_token(next, refresh_token);
    }

    const undo_device_write = async () => {
      if (placed_on_device) await desktop_refresh_remove(account_id);
    };

    if (withdrawn() || data.accounts[index] !== account) {
      await undo_device_write();

      return false;
    }

    data.accounts[index] = next;
    await save_accounts_data(data);

    if (withdrawn()) {
      if (data.accounts[index] === next) data.accounts[index] = account;
      await undo_device_write();
      await save_accounts_data(data);

      return false;
    }

    return true;
  });
}

function shared_tokens_refused(account: StoredAccount): boolean {
  return (
    account.kind === "shared" &&
    (!holds_current_shared_session(account.id) ||
      shared_sign_in_withdrawn(account.id))
  );
}

async function place_refresh_token(
  account: StoredAccount,
  refresh_token: string,
): Promise<boolean> {
  if (is_tauri_env() && (await desktop_refresh_set(account.id, refresh_token))) {
    delete account.refresh_token;
    account.refresh_in_device_store = true;

    return true;
  }

  account.refresh_token = refresh_token;

  return false;
}

async function adopt_roster_refresh_token(account_id: string): Promise<void> {
  await serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const index = data.accounts.findIndex((a) => a.id === account_id);
    const account = data.accounts[index];

    if (!account?.refresh_token || shared_tokens_refused(account)) return;

    const next: StoredAccount = { ...account };

    if (!(await place_refresh_token(next, account.refresh_token))) return;

    if (shared_tokens_refused(account) || data.accounts[index] !== account) {
      await desktop_refresh_remove(account_id);

      return;
    }

    data.accounts[index] = next;
    await save_accounts_data(data);
  });
}

export function account_has_refresh_token(account: StoredAccount): boolean {
  return Boolean(account.refresh_token || account.refresh_in_device_store);
}

export function account_session_resumable(account: StoredAccount): boolean {
  if (account_has_refresh_token(account)) return true;

  return is_tauri_env() && Boolean(account.device_id);
}

export async function get_account_tokens(
  account_id: string,
): Promise<{ access_token: string | null; refresh_token: string | null }> {
  const data = await get_accounts_data_async();
  const account = data.accounts.find((a) => a.id === account_id);

  if (!account) return { access_token: null, refresh_token: null };

  let refresh_token = account.refresh_token ?? null;

  if (account.refresh_in_device_store && !refresh_token) {
    refresh_token = await desktop_refresh_get(account_id);
  } else if (refresh_token && is_tauri_env()) {
    void adopt_roster_refresh_token(account_id);
  }

  return {
    access_token: account.access_token ?? null,
    refresh_token,
  };
}

export async function read_stored_refresh_token(
  account_id: string,
): Promise<string | null> {
  return serialize_account_write(async () => {
    if (load_failure === "none") {
      cached_data = null;
    }

    const tokens = await get_account_tokens(account_id);

    return tokens.refresh_token;
  });
}

export async function update_account_user(
  account_id: string,
  updated_user: User,
): Promise<boolean> {
  return serialize_account_write(async () => {
    const data = await get_accounts_data_async();
    const account = data.accounts.find((a) => a.id === account_id);

    if (!account) return false;

    account.user = merge_user(account.user, updated_user);
    await save_accounts_data(data);

    return true;
  });
}

export async function logout_all(): Promise<void> {
  await forget_undecided_openings(true);
  forget_totp_required();
  forget_own_addresses();
  revoke_post_quantum_grants();
  cached_data = null;
  storage_initialized = false;
  safe_local_remove(ACCOUNTS_KEY);
  await desktop_refresh_clear();
  safe_local_remove(LEGACY_ACCOUNTS_KEY);
  safe_local_remove(HELD_ROSTERS_KEY);
  safe_local_remove(REMOVED_ACCOUNTS_KEY);
  safe_local_remove("user");
  safe_local_remove("vault");
  safe_local_remove("auth_token");
  safe_local_remove("astermail_accounts");
  safe_local_remove("astermail_accounts_v2");
  safe_local_remove("astermail_accounts_v3");
  safe_local_remove("astermail_accounts_v4");
  try {
    sessionStorage.clear();
  } catch (caught) {
    ignore_error("services/account_manager:logout_all", caught);
  }
  try {
    if (typeof caches !== "undefined") {
      const keys = await caches.keys();

      await Promise.all(keys.map((k) => caches.delete(k)));
    }
  } catch (caught) {
    ignore_error("services/account_manager:logout_all", caught);
  }
}

export async function get_other_accounts(): Promise<StoredAccount[]> {
  const data = await get_accounts_data_async();

  const current_id = resolve_tab_current_id(data);

  return data.accounts.filter((a) => a.id !== current_id);
}

export function clear_cache(): void {
  cached_data = null;
  storage_initialized = false;
}

export async function reload_accounts_from_storage(): Promise<void> {
  cached_data = null;
  await get_accounts_data_async();
}

export function clear_all_switch_tokens(): void {
  const keys_to_remove = safe_local_keys().filter(
    (key) =>
      key.startsWith(SWITCH_TOKEN_KEY_PREFIX) ||
      key.startsWith(SWITCH_TOKEN_EXPIRY_KEY_PREFIX),
  );

  keys_to_remove.forEach((key) => safe_local_remove(key));
}
