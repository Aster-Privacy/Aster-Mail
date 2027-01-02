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
import { Preferences } from "@capacitor/preferences";

import { is_native_platform, get_network_status } from "./capacitor_bridge";
import { haptic_notification } from "./haptic_feedback";

import { user_facing_error } from "@/utils/user_facing_error";
import { ignore_error } from "@/lib/ignore_error";
import { with_draft_controls } from "@/services/draft_send_options";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  accounts_storage_unreadable,
  get_current_account_id,
} from "@/services/account_manager";
import { send_owner_refusal } from "@/services/compose_owner";
import {
  app_lock_watch,
  is_offline_queue_held,
} from "@/services/app_lock_network_gate";
import {
  announce_sending_limited,
  is_sending_limited,
} from "@/services/sending_state";
import type { SendErrorCode } from "@/services/send_queue_types";

export type OfflineActionType =
  "send_email" | "archive" | "delete" | "star" | "mark_read" | "move";

export interface QueuedAction {
  id: string;
  type: OfflineActionType;
  payload: unknown;
  created_at: number;
  retry_count: number;
  last_error?: string;
  last_error_code?: SendErrorCode;
  draft_save_count?: number;
  returned_to_drafts?: boolean;
  is_failed?: boolean;
}

const QUEUE_KEY = "aster_offline_queue";
const FAILED_KEY = "aster_offline_failed_queue";
const QUEUE_LOCK = "aster_offline_queue";
const SESSION_SEAL_VERSION = 3;
const MAX_SESSION_SEALED = 3;
const MAX_RETRIES = 3;
const RETRYABLE_CLIENT_STATUSES = new Set([401, 408, 409, 429]);

class OfflineActionError extends Error {
  status?: number;
  awaits_prompt: boolean;
  code?: SendErrorCode;

  constructor(
    message: string,
    status?: number,
    awaits_prompt = false,
    code?: SendErrorCode,
  ) {
    super(message);
    this.status = status;
    this.awaits_prompt = awaits_prompt;
    this.code = code;
    this.name = "OfflineActionError";
  }
}

class ReplayOwnerChangedError extends Error {
  constructor() {
    super("replay owner changed");
    this.name = "ReplayOwnerChangedError";
  }
}

class ActionNoLongerQueuedError extends Error {
  constructor() {
    super("action no longer queued");
    this.name = "ActionNoLongerQueuedError";
  }
}

export function is_permanent_failure(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;

  const status = (error as { status?: unknown }).status;

  if (typeof status !== "number") return false;
  if (status < 400 || status >= 500) return false;

  return !RETRYABLE_CLIENT_STATUSES.has(status);
}

let is_processing = false;
let is_rerun_requested = false;
let web_listeners_registered = false;
let queue_mutex: Promise<void> = Promise.resolve();

async function run_exclusive<T>(operation: () => Promise<T>): Promise<T> {
  const previous = queue_mutex;
  let release: () => void;

  queue_mutex = new Promise<void>((resolve) => {
    release = resolve;
  });

  await previous;

  try {
    return await with_tab_lock(operation);
  } finally {
    release!();
  }
}

async function with_tab_lock<T>(operation: () => Promise<T>): Promise<T> {
  const locks =
    !is_native_platform() && typeof navigator !== "undefined"
      ? navigator.locks
      : undefined;

  return locks?.request
    ? await locks.request(QUEUE_LOCK, operation)
    : operation();
}

function emit_window_event(name: string): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new CustomEvent(name));
}

async function resolve_account_scope(): Promise<string | null> {
  const account_id = await get_current_account_id();

  if (account_id === null && accounts_storage_unreadable()) {
    throw new Error("Account storage unavailable. Retry once it is readable.");
  }

  return account_id;
}

async function replay_owner_is_current(owner: string | null): Promise<boolean> {
  try {
    if ((await resolve_account_scope()) !== owner) return false;
  } catch {
    return false;
  }

  return send_owner_refusal(owner) === null;
}

async function assert_replay_owner(owner: string | null): Promise<void> {
  if (await replay_owner_is_current(owner)) return;

  throw new ReplayOwnerChangedError();
}

async function resolve_queue_key(owner?: string | null): Promise<string> {
  const account_id = owner ?? (await resolve_account_scope());

  return account_id ? `${QUEUE_KEY}:${account_id}` : QUEUE_KEY;
}

async function read_stored(key: string): Promise<string | null> {
  if (!is_native_platform()) {
    return localStorage.getItem(key);
  }

  const { value } = await Preferences.get({ key });

  return value;
}

async function write_stored(key: string, value: string): Promise<void> {
  if (!is_native_platform()) {
    localStorage.setItem(key, value);

    return;
  }

  await Preferences.set({ key, value });
}

async function load_device_cipher() {
  return import("@/services/crypto/secure_storage");
}

interface SealedList {
  v?: number;
  n: string;
  c: string;
  kept?: unknown;
  gone?: unknown;
  owner?: unknown;
}

interface StoredList {
  entries: QueuedAction[];
  kept: string[];
  gone: string[];
  owner?: string;
}

function parse_sealed(value: string): SealedList | null {
  try {
    const parsed = JSON.parse(value);

    return parsed !== null &&
      typeof parsed === "object" &&
      !Array.isArray(parsed) &&
      typeof parsed.n === "string" &&
      typeof parsed.c === "string"
      ? parsed
      : null;
  } catch {
    return null;
  }
}

function is_sealed(value: string): boolean {
  return parse_sealed(value) !== null;
}

function is_session_sealed(value: string): boolean {
  return parse_sealed(value)?.v === SESSION_SEAL_VERSION;
}

function own_text(stored: string): string {
  const sealed = parse_sealed(stored);

  return sealed
    ? JSON.stringify({ v: sealed.v, n: sealed.n, c: sealed.c })
    : stored;
}

function texts_of(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((text) => typeof text === "string")
    : [];
}

async function open_entries(value: string): Promise<QueuedAction[] | null> {
  try {
    const { device_decrypt } = await load_device_cipher();
    const parsed: unknown = JSON.parse(
      is_sealed(value) ? await device_decrypt(value) : value,
    );

    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function bounded_kept(kept: string[]): string[] {
  const session_sealed = kept.filter(is_session_sealed);
  const dropped = new Set(session_sealed.slice(0, -MAX_SESSION_SEALED));

  return kept.filter((value) => !dropped.has(value));
}

async function write_list(
  key: string,
  list: StoredList,
  is_lasting = false,
  source_key = key,
): Promise<void> {
  const { device_encrypt } = await load_device_cipher();
  const sealed = await device_encrypt(JSON.stringify(list.entries));

  if (is_lasting && is_session_sealed(sealed)) {
    throw new Error("No lasting device key is available.");
  }
  if (is_session_sealed(sealed)) {
    for (const replaced of new Set([key, source_key])) {
      const stored = await read_stored(replaced);

      if (stored === null || is_session_sealed(stored)) continue;
      list.kept = [...new Set([...list.kept, own_text(stored)])];
    }
  }

  const waiting = new Set(list.entries.map((action) => action.id));
  const gone = [...new Set(list.gone)].filter((id) => !waiting.has(id));
  const kept = await Promise.all(
    bounded_kept(list.kept).map(async (value) => {
      if (is_sealed(value)) return value;

      const resealed = await device_encrypt(value);

      return is_session_sealed(resealed) ? value : resealed;
    }),
  );

  await write_stored(
    key,
    JSON.stringify({
      ...JSON.parse(sealed),
      ...(kept.length > 0 ? { kept } : {}),
      ...(gone.length > 0 ? { gone } : {}),
      ...(list.owner ? { owner: list.owner } : {}),
    }),
  );
}

async function is_list_saved(key: string, ids: string[]): Promise<boolean> {
  const stored = await read_stored(key);
  const entries = stored === null ? null : await open_entries(stored);
  const saved = new Set(entries?.map((action) => action.id));

  return entries !== null && ids.every((id) => saved.has(id));
}

async function read_list(key: string): Promise<StoredList> {
  const stored = await read_stored(key);

  if (stored === null) return { entries: [], kept: [], gone: [] };

  const sealed = parse_sealed(stored);

  if (!sealed) await reseal_plaintext(key, stored);

  const entries = await open_entries(stored);
  const list: StoredList = {
    entries: entries ?? [],
    kept: texts_of(sealed?.kept),
    gone: texts_of(sealed?.gone),
    ...(typeof sealed?.owner === "string" ? { owner: sealed.owner } : {}),
  };

  if (entries === null) {
    list.kept.push(own_text(stored));
  }

  return list.kept.length > 0 ? restore_kept(key, list) : list;
}

async function restore_kept(
  key: string,
  list: StoredList,
): Promise<StoredList> {
  const gone = new Set(list.gone);
  const known = new Set([
    ...list.gone,
    ...list.entries.map((action) => action.id),
  ]);
  const restored: QueuedAction[] = [];
  const kept: string[] = [];
  let is_lasting = false;

  for (const value of list.kept) {
    const opened = await open_entries(value);

    if (!opened) {
      kept.push(value);
      continue;
    }
    is_lasting ||=
      !is_session_sealed(value) &&
      opened.some((action) => !gone.has(action.id));
    for (const action of opened) {
      if (known.has(action.id)) continue;
      known.add(action.id);
      restored.push(action);
    }
  }

  if (kept.length === list.kept.length) return list;

  const next = { ...list, entries: [...restored, ...list.entries], kept };

  try {
    await write_list(key, next, is_lasting);

    if (
      await is_list_saved(
        key,
        next.entries.map((action) => action.id),
      )
    ) {
      return next;
    }
  } catch (caught) {
    ignore_error("native/offline_queue:restore_kept", caught);
  }

  return { ...list, entries: next.entries };
}

async function reseal_plaintext(key: string, plaintext: string): Promise<void> {
  try {
    const { device_encrypt } = await load_device_cipher();
    const sealed = await device_encrypt(plaintext);

    if (is_session_sealed(sealed)) return;
    if ((await read_stored(key)) !== plaintext) return;

    await write_stored(key, sealed);
  } catch {
    return;
  }
}

async function read_raw(key: string): Promise<string | null> {
  const stored = await read_stored(key);

  if (stored === null) return null;

  if (!is_sealed(stored)) {
    await reseal_plaintext(key, stored);

    return stored;
  }

  try {
    const { device_decrypt } = await load_device_cipher();

    return await device_decrypt(stored);
  } catch {
    return stored;
  }
}

async function write_raw(key: string, value: string): Promise<void> {
  const { device_encrypt } = await load_device_cipher();

  await write_stored(key, await device_encrypt(value));
}

async function remove_raw(key: string): Promise<void> {
  if (!is_native_platform()) {
    localStorage.removeItem(key);

    return;
  }

  await Preferences.remove({ key });
}

export async function durable_read(key: string): Promise<string | null> {
  return read_raw(key);
}

export async function durable_write(key: string, value: string): Promise<void> {
  await write_raw(key, value);
}

export async function durable_remove(key: string): Promise<void> {
  await remove_raw(key);
}

async function claim_legacy_queue(account_id: string): Promise<boolean> {
  const stored = await read_stored(QUEUE_KEY);
  const sealed = stored === null ? null : parse_sealed(stored);

  if (!sealed) return false;
  if (sealed.owner === account_id) return true;
  if (sealed.owner) return false;

  await write_stored(
    QUEUE_KEY,
    JSON.stringify({ ...sealed, owner: account_id }),
  );

  return true;
}

async function migrate_legacy_queue(scoped_key: string): Promise<void> {
  if (scoped_key === QUEUE_KEY) return;

  const stored = await read_stored(QUEUE_KEY);

  if (stored === null) return;

  const account_id = scoped_key.slice(QUEUE_KEY.length + 1);
  const legacy = await read_list(QUEUE_KEY);

  if (legacy.kept.length > 0) return;
  if (legacy.owner && legacy.owner !== account_id) return;

  const current = await read_list(scoped_key);
  const current_ids = new Set(current.entries.map((action) => action.id));
  const gone = new Set(current.gone);
  const missing = legacy.entries.filter(
    (action) => !current_ids.has(action.id) && !gone.has(action.id),
  );

  if (missing.length > 0) {
    if (!(await claim_legacy_queue(account_id))) return;

    const next = {
      ...current,
      entries: [...current.entries, ...missing],
    };

    await write_list(scoped_key, next, !is_session_sealed(stored));

    if (
      !(await is_list_saved(
        scoped_key,
        next.entries.map((action) => action.id),
      ))
    ) {
      return;
    }
  }

  await remove_raw(QUEUE_KEY);
}

function register_web_queue_listeners(): void {
  if (web_listeners_registered) return;
  if (typeof window === "undefined") return;

  web_listeners_registered = true;

  window.addEventListener("online", () => {
    process_offline_queue();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      process_offline_queue();
    }
  });
}

export async function initialize_offline_queue(): Promise<void> {
  if (!is_native_platform()) {
    register_web_queue_listeners();
  }

  const status = await get_network_status();

  if (status.connected) {
    process_offline_queue();
  }
}

function with_sent_file_seed(payload: SendEmailPayload): SendEmailPayload {
  if (payload.sent_file_seed) return payload;

  const seed = crypto.getRandomValues(new Uint8Array(32));

  return { ...payload, sent_file_seed: btoa(String.fromCharCode(...seed)) };
}

async function resolve_sent_file_seed(
  action: QueuedAction,
  owner: string | null,
): Promise<string | undefined> {
  const payload = action.payload as SendEmailPayload;

  if (payload.sent_file_seed) return payload.sent_file_seed;

  try {
    await run_exclusive(async () => {
      const list = await read_queue_unlocked(owner);
      const stored = list.entries.find((queued) => queued.id === action.id);

      if (!stored) return;

      stored.payload = with_sent_file_seed(stored.payload as SendEmailPayload);
      action.payload = {
        ...payload,
        sent_file_seed: (stored.payload as SendEmailPayload).sent_file_seed,
      };
      await write_queue_unlocked(list, owner);
    });
  } catch (caught) {
    ignore_error("native/offline_queue:resolve_sent_file_seed", caught);
  }

  return (action.payload as SendEmailPayload).sent_file_seed;
}

export async function forget_sent_file_seeds(
  account_id: string,
): Promise<void> {
  await run_exclusive(async () => {
    for (const prefix of [QUEUE_KEY, FAILED_KEY]) {
      const key = `${prefix}:${account_id}`;

      try {
        const list = await read_list(key);
        const seeded = list.entries.filter(
          (action) =>
            (action.payload as SendEmailPayload | undefined)?.sent_file_seed,
        );

        if (seeded.length === 0) continue;

        for (const action of seeded) {
          delete (action.payload as SendEmailPayload).sent_file_seed;
        }
        await write_list(key, list);
      } catch (caught) {
        ignore_error("native/offline_queue:forget_sent_file_seeds", caught);
      }
    }
  });
}

export async function enqueue_action(
  type: QueuedAction["type"],
  payload: unknown,
  stable_id?: string,
): Promise<string> {
  const action: QueuedAction = {
    id: stable_id || crypto.randomUUID(),
    type,
    payload:
      type === "send_email"
        ? with_sent_file_seed(payload as SendEmailPayload)
        : payload,
    created_at: Date.now(),
    retry_count: 0,
  };

  await run_exclusive(async () => {
    const list = await read_queue_unlocked();

    if (stable_id && list.entries.some((queued) => queued.id === stable_id)) {
      return;
    }

    list.entries.push(action);
    await write_queue_unlocked(list);
  });

  const status = await get_network_status();

  if (status.connected) {
    process_offline_queue();
  }

  return action.id;
}

async function read_queue_unlocked(owner?: string | null): Promise<StoredList> {
  const key = await resolve_queue_key(owner);

  try {
    await migrate_legacy_queue(key);
  } catch (caught) {
    ignore_error("native/offline_queue:migrate_legacy_queue", caught);
  }

  const list = await read_list(key);

  if (
    key !== QUEUE_KEY &&
    list.kept.length === 0 &&
    (await read_stored(QUEUE_KEY)) === null
  ) {
    list.gone = [];
  }

  return list;
}

async function write_queue_unlocked(
  list: StoredList,
  owner?: string | null,
): Promise<void> {
  await write_list(await resolve_queue_key(owner), list);
}

function without_action(list: StoredList, id: string): StoredList {
  return {
    ...list,
    entries: list.entries.filter((action) => action.id !== id),
    gone: [...list.gone, id],
  };
}

export async function get_queue(): Promise<QueuedAction[]> {
  return run_exclusive(async () => (await read_queue_unlocked()).entries);
}

export async function remove_from_queue(
  id: string,
  owner?: string | null,
): Promise<void> {
  await run_exclusive(async () => {
    const list = await read_queue_unlocked(owner);

    await write_queue_unlocked(without_action(list, id), owner);
  });
}

async function resolve_failed_key(owner?: string | null): Promise<string> {
  const account_id = owner ?? (await resolve_account_scope());

  return account_id ? `${FAILED_KEY}:${account_id}` : FAILED_KEY;
}

async function read_failed_unlocked(
  owner?: string | null,
): Promise<StoredList> {
  const list = await read_list(await resolve_failed_key(owner));

  if (list.kept.length === 0) list.gone = [];

  return list;
}

async function write_failed_unlocked(
  list: StoredList,
  owner?: string | null,
): Promise<void> {
  await write_list(await resolve_failed_key(owner), list);
}

async function move_action_to_failed(
  action: QueuedAction,
  owner: string | null,
): Promise<boolean> {
  return run_exclusive(async () => {
    const list = await read_queue_unlocked(owner);
    const index = list.entries.findIndex((queued) => queued.id === action.id);

    if (action.is_failed && !list.entries[index]?.is_failed) return false;

    if (index !== -1) {
      list.entries[index] = { ...action, is_failed: true };
      await write_queue_unlocked(list, owner);
    }

    const failed = await read_failed_unlocked(owner);

    if (!failed.entries.some((stored) => stored.id === action.id)) {
      failed.entries.push({ ...action, is_failed: undefined });
      await write_failed_unlocked(failed, owner);
    }
    if (!(await is_list_saved(await resolve_failed_key(owner), [action.id]))) {
      throw new Error("The failed message could not be saved.");
    }

    await write_queue_unlocked(without_action(list, action.id), owner);

    return true;
  });
}

async function try_move_to_failed(
  action: QueuedAction,
  owner: string | null,
): Promise<boolean> {
  try {
    return await move_action_to_failed(action, owner);
  } catch (caught) {
    ignore_error("native/offline_queue:move_action_to_failed", caught);

    return false;
  }
}

export async function get_failed_actions(): Promise<QueuedAction[]> {
  return run_exclusive(async () => (await read_failed_unlocked()).entries);
}

const returned_to_drafts = new Map<string, SendErrorCode | undefined>();

function expiry_refusal_code(
  action: QueuedAction,
  error: unknown,
): SendErrorCode | undefined {
  if (action.type !== "send_email") return undefined;
  if (!(action.payload as SendEmailPayload).expires_at) return undefined;
  if (!(error instanceof Error)) return undefined;

  const { code } = error as { code?: SendErrorCode };

  return code === "expiry_without_encryption" || code === "expiry_passed"
    ? code
    : undefined;
}

async function update_queued_action(
  action: QueuedAction,
  owner: string | null,
): Promise<void> {
  await run_exclusive(async () => {
    const list = await read_queue_unlocked(owner);
    const index = list.entries.findIndex((a) => a.id === action.id);

    if (index !== -1) {
      list.entries[index] = action;
      await write_queue_unlocked(list, owner);
    }
  });
}

type DraftReturnResult = "saved" | "held" | "failed";

async function mark_returned_to_drafts(
  action: QueuedAction,
  owner: string,
): Promise<void> {
  returned_to_drafts.set(action.id, action.last_error_code);
  action.returned_to_drafts = true;

  try {
    await update_queued_action(action, owner);
  } catch (caught) {
    ignore_error("native/offline_queue:mark_returned_to_drafts", caught);
  }
}

async function return_send_to_drafts(
  action: QueuedAction,
  owner: string | null,
): Promise<DraftReturnResult> {
  if (!owner) return "failed";
  if (returned_to_drafts.has(action.id)) return "saved";

  try {
    const { get_vault_from_memory } =
      await import("@/services/crypto/memory_key_store");
    const vault = get_vault_from_memory();

    if (!vault) return "failed";

    const { save_failed_send_as_draft } =
      await import("@/components/compose/compose_failed_send_draft");
    const { draft_manager } =
      await import("@/services/crypto/encrypted_drafts");
    const { base64_to_array } = await import("@/services/crypto/envelope");
    const { format_bytes } = await import("@/lib/utils");
    const payload = action.payload as SendEmailPayload;
    const attachments = (payload.attachments || []).map((a) => {
      const bytes = base64_to_array(a.data);

      return {
        id: crypto.randomUUID(),
        name: a.name,
        size: format_bytes(bytes.byteLength),
        size_bytes: bytes.byteLength,
        mime_type: a.type,
        data: bytes.slice().buffer,
      };
    });

    if (!(await replay_owner_is_current(owner))) return "failed";

    const { saved, held } = await save_failed_send_as_draft(
      {
        create_context: (...args) => draft_manager.create_context(...args),
        load_context: (...args) => draft_manager.load_context(...args),
        clear_context: (context_id) => draft_manager.clear_context(context_id),
        save_draft: async (context_id, data, draft_vault) => {
          const result = await draft_manager.save_draft(
            context_id,
            data,
            draft_vault,
          );

          if (result.held) draft_manager.drop_queued_saves(context_id);

          return result;
        },
      },
      vault,
      {
        to: payload.to,
        cc: payload.cc,
        bcc: payload.bcc,
        subject: payload.subject,
        body: payload.body,
        sender_email: payload.sender_email,
        attachments,
        expires_at: payload.expires_at,
        expiry_password: payload.expiry_password,
        ...with_draft_controls(
          payload.attach_public_key
            ? { draft_options: { attach_public_key: true } }
            : null,
          {
            force_pgp: payload.force_pgp === true,
            scheduled_at: null,
          },
        ),
      },
      null,
      null,
      false,
      owner,
    );

    if (held) return "held";
    if (!saved) return "failed";

    await mark_returned_to_drafts(action, owner);

    return "saved";
  } catch (caught) {
    ignore_error("native/offline_queue:return_send_to_drafts", caught);

    return "failed";
  }
}

let held_sends_announced = false;

function announce_held_sends(): void {
  if (held_sends_announced) return;
  held_sends_announced = true;
  announce_sending_limited();
}

export function resume_held_sends(): void {
  held_sends_announced = false;
  void process_offline_queue().catch((caught) =>
    ignore_error("native/offline_queue:resume_held_sends", caught),
  );
}

export async function process_offline_queue(): Promise<void> {
  if (is_processing) return;

  const status = await get_network_status();

  if (!status.connected) return;

  const { is_authenticated } = await import("@/services/api/auth");

  if (!is_authenticated() || is_offline_queue_held()) return;
  if (is_processing) return;

  is_processing = true;

  let replayed_count = 0;
  let dropped_count = 0;
  let replay_owner: string | null = null;
  let owner_changed = false;
  let held_by_lock = false;

  try {
    const owner = await resolve_account_scope();

    replay_owner = owner;

    const { entries: queue } = await run_exclusive(() =>
      read_queue_unlocked(owner),
    );

    for (const action of queue) {
      if (!(await replay_owner_is_current(owner))) {
        owner_changed = true;
        break;
      }

      if (is_offline_queue_held()) {
        held_by_lock = true;
        break;
      }

      if (action.returned_to_drafts || returned_to_drafts.has(action.id)) {
        action.last_error_code ??= returned_to_drafts.get(action.id);
        await remove_from_queue(action.id, owner);
        dropped_count++;
        notify_queue_failure(action, action.last_error, true);
        continue;
      }

      if (action.is_failed) {
        if (await try_move_to_failed(action, owner)) {
          dropped_count++;
          notify_queue_failure(action, action.last_error, false);
        }
        continue;
      }

      if (action.type === "send_email" && is_sending_limited()) {
        announce_held_sends();
        continue;
      }

      const was_app_locked = app_lock_watch();

      try {
        await process_action(action, owner);
        await remove_from_queue(action.id, owner);
        replayed_count++;
        await haptic_notification("success");
      } catch (error) {
        if (
          error instanceof ReplayOwnerChangedError ||
          !(await replay_owner_is_current(owner))
        ) {
          owner_changed = true;
          break;
        }

        if (error instanceof ActionNoLongerQueuedError) continue;

        if (was_app_locked() && !is_permanent_failure(error)) {
          held_by_lock = true;
          break;
        }

        if (action.type === "send_email" && is_sending_limited()) {
          announce_held_sends();
          continue;
        }

        const expiry_code = expiry_refusal_code(action, error);
        const expiry_refused = expiry_code !== undefined;

        if (
          !expiry_refused &&
          !(error instanceof OfflineActionError && error.awaits_prompt)
        ) {
          action.retry_count++;
        }
        action.last_error = user_facing_error(error, "Unknown error");
        action.last_error_code = expiry_code;

        if (
          expiry_refused ||
          action.retry_count >= MAX_RETRIES ||
          is_permanent_failure(error)
        ) {
          let in_drafts = false;

          if (expiry_refused) {
            const result = await return_send_to_drafts(action, owner);

            in_drafts = result === "saved";

            if (!in_drafts && !(await replay_owner_is_current(owner))) {
              owner_changed = true;
              break;
            }

            if (result === "held") continue;

            if (!in_drafts) {
              action.draft_save_count = (action.draft_save_count ?? 0) + 1;

              if (action.draft_save_count < MAX_RETRIES) {
                await update_queued_action(action, owner);
                continue;
              }

              if (expiry_code === "expiry_passed") {
                action.draft_save_count = 0;
                await update_queued_action(action, owner);
                notify_queue_failure(action, action.last_error, false);
                continue;
              }
            }
          }

          if (in_drafts) {
            await remove_from_queue(action.id, owner);
          } else if (!(await try_move_to_failed(action, owner))) {
            continue;
          }
          dropped_count++;
          notify_queue_failure(
            action,
            user_facing_error(error, "") || undefined,
            in_drafts,
          );
        } else {
          await update_queued_action(action, owner);
        }
      }
    }
  } finally {
    is_processing = false;

    if (replayed_count > 0 || dropped_count > 0) {
      emit_window_event(MAIL_EVENTS.MAIL_CHANGED);
    }

    if (replayed_count > 0) {
      emit_window_event(MAIL_EVENTS.MAIL_STATS_STALE);
    }
  }

  const needs_rerun =
    is_rerun_requested || (held_by_lock && !is_offline_queue_held());

  is_rerun_requested = false;
  if (needs_rerun) await process_offline_queue();

  if (!owner_changed) return;

  const current_owner = await resolve_account_scope().catch(() => replay_owner);

  if (current_owner !== replay_owner) await process_offline_queue();
}

async function process_action(
  action: QueuedAction,
  owner: string | null,
): Promise<void> {
  switch (action.type) {
    case "send_email":
      await process_send_email(action, owner);
      break;
    case "archive":
      await process_archive(action.payload as EmailActionPayload);
      break;
    case "delete":
      await process_delete(action.payload as EmailActionPayload);
      break;
    case "star":
      await process_star(action.payload as StarPayload);
      break;
    case "mark_read":
      await process_mark_read(action.payload as MarkReadPayload);
      break;
    case "move":
      await process_move(action.payload as MovePayload);
      break;
  }
}

export interface SendEmailPayload {
  to: string[];
  cc?: string[];
  bcc?: string[];
  subject: string;
  body: string;
  in_reply_to?: string;
  sender_email?: string;
  sender_alias_hash?: string;
  sender_display_name?: string;
  expires_at?: string;
  expiry_password?: string;
  secure_external?: boolean;
  force_pgp?: boolean;
  pgp_recipients?: string[];
  attachments?: { name: string; data: string; type: string }[];
  attach_public_key?: boolean;
  sent_file_seed?: string;
}

interface EmailActionPayload {
  email_ids: string[];
}

interface StarPayload {
  email_ids: string[];
  starred: boolean;
}

interface MarkReadPayload {
  email_ids: string[];
  read: boolean;
}

interface MovePayload {
  email_ids: string[];
  folder_id: string;
}

const GATE_REJECTED_STATUS = 422;

async function process_send_email(
  action: QueuedAction,
  owner: string | null,
): Promise<void> {
  const payload = action.payload as SendEmailPayload;
  const { get_active_translations } = await import("@/lib/i18n/translations");
  const { assert_expiry_not_passed } =
    await import("@/services/send_queue_types");
  const strings = get_active_translations().common;

  assert_expiry_not_passed(payload);

  if (payload.expiry_password || payload.secure_external) {
    throw new OfflineActionError(
      strings.offline_password_protected_unavailable,
      GATE_REJECTED_STATUS,
    );
  }

  const { is_internal_recipient } =
    await import("@/services/recipient_classification");
  const recipients = [
    ...payload.to,
    ...(payload.cc || []),
    ...(payload.bcc || []),
  ];

  await settle_offline_routes(
    action,
    owner,
    recipients,
    strings.cannot_send_outside_unconfirmed,
  );

  const has_external = recipients.some((r) => !is_internal_recipient(r));
  const has_internal = recipients.some((r) => is_internal_recipient(r));

  const { execute_send } = await import("@/services/send_queue_encryption");
  const { base64_to_array } = await import("@/services/crypto/envelope");

  const attachments = (payload.attachments || []).map((a) => {
    const bytes = base64_to_array(a.data);

    return {
      id: crypto.randomUUID(),
      name: a.name,
      size: String(bytes.byteLength),
      size_bytes: bytes.byteLength,
      mime_type: a.type,
      data: bytes.slice().buffer,
      is_inline: false,
    };
  });

  const email = {
    to: payload.to,
    cc: payload.cc,
    bcc: payload.bcc,
    subject: payload.subject,
    body: payload.body,
    in_reply_to: payload.in_reply_to,
    sender_email: payload.sender_email,
    sender_alias_hash: payload.sender_alias_hash,
    sender_display_name: payload.sender_display_name,
    expires_at: payload.expires_at,
    force_pgp: payload.force_pgp,
    pgp_recipients: payload.pgp_recipients?.filter(
      (r) => !is_internal_recipient(r),
    ),
    attachments: attachments.length > 0 ? attachments : undefined,
    attach_public_key: payload.attach_public_key,
    client_send_id: action.id,
    owner_account_id: owner ?? undefined,
  };

  if (has_external && has_internal) {
    await send_mixed_after_gates(
      email,
      recipients,
      recipients.filter((r) => is_internal_recipient(r)),
      strings,
      owner,
    );

    return;
  }

  if (has_external) {
    await send_external_after_gates(action, email, recipients, strings, owner);

    return;
  }

  const post_quantum_grant = await offline_post_quantum_grant(
    recipients,
    email,
  );

  await assert_replay_owner(owner);
  await execute_send({
    ...email,
    id: crypto.randomUUID(),
    scheduled_time: Date.now(),
    timeout_id: 0,
    callbacks: { on_complete: () => {}, on_cancel: () => {} },
    post_quantum_grant,
  });
}

async function assert_still_queued(
  action: QueuedAction,
  owner: string | null,
): Promise<void> {
  const { entries: queue } = await run_exclusive(() =>
    read_queue_unlocked(owner),
  );

  if (!queue.some((queued) => queued.id === action.id)) {
    throw new ActionNoLongerQueuedError();
  }
}

async function settle_offline_routes(
  action: QueuedAction,
  owner: string | null,
  recipients: string[],
  refusal: string,
): Promise<void> {
  const { can_ask_key_trust, settle_recipient_routes } =
    await import("@/services/key_trust_consent");
  const was_app_locked = app_lock_watch();

  const was_settled = await settle_recipient_routes(recipients);
  const was_asked = can_ask_key_trust() && !was_app_locked();

  await assert_still_queued(action, owner);

  if (was_settled) return;

  throw new OfflineActionError(
    refusal,
    was_asked ? GATE_REJECTED_STATUS : undefined,
    !was_asked,
  );
}

async function offline_post_quantum_grant(
  internal: string[],
  email: import("@/services/send_queue_types").EmailParams,
): Promise<
  import("@/services/crypto/post_quantum_grant").PostQuantumGrant | undefined
> {
  const {
    can_ask_post_quantum_consent,
    describe_consent_block,
    ensure_post_quantum_consent,
  } = await import("@/services/post_quantum_consent");
  const { carries_files } = await import("@/services/outgoing_files");
  const { resolve_sending_address } =
    await import("@/services/sending_address");
  const was_app_locked = app_lock_watch();
  const consent = await ensure_post_quantum_consent(
    internal,
    await resolve_sending_address(email.sender_email),
    { has_attachments: carries_files(email) },
  );

  if (consent.proceed) return consent.post_quantum_grant;

  const { post_quantum_shortfall_message } =
    await import("@/services/send_queue_types");
  const block = consent.blocked_by ?? consent.declined_block;
  const can_ask = can_ask_post_quantum_consent() && !was_app_locked();
  const is_final = consent.blocked_by
    ? consent.blocked_by === "errors.recipient_not_on_aster"
    : can_ask;

  throw new OfflineActionError(
    consent.message ??
      (block
        ? describe_consent_block(block)
        : post_quantum_shortfall_message(
            consent.shortfall ?? {
              missing: internal,
              downgraded: [],
              unverified: [],
            },
          )),
    is_final ? GATE_REJECTED_STATUS : undefined,
    !consent.blocked_by && !can_ask,
  );
}

interface OfflineGateStrings {
  cannot_send_key_changed_offline: string;
  expiry_no_pgp: string;
  offline_settings_unavailable: string;
}

async function offline_encryption_options(
  recipients: string[],
  expires_at: string | undefined,
  strings: OfflineGateStrings,
): Promise<
  NonNullable<
    import("@/services/send_queue_types").EmailParams["encryption_options"]
  >
> {
  const { get_cached_preferences } = await import("@/services/api/preferences");
  const { send_awaits_settings } =
    await import("@/services/send_encryption_setting");
  const preferences = get_cached_preferences();

  if (!preferences || send_awaits_settings(preferences.require_encryption)) {
    throw new OfflineActionError(strings.offline_settings_unavailable);
  }

  const require_encryption = preferences.require_encryption === true;

  if (require_encryption && expires_at) {
    throw new OfflineActionError(
      strings.expiry_no_pgp,
      GATE_REJECTED_STATUS,
      false,
      "expiry_without_encryption",
    );
  }

  const { find_key_fingerprint_changes } =
    await import("@/services/key_trust_consent");

  if ((await find_key_fingerprint_changes(recipients)).length > 0) {
    throw new OfflineActionError(
      strings.cannot_send_key_changed_offline,
      GATE_REJECTED_STATUS,
    );
  }

  const use_pgp = preferences.encrypt_emails === true;

  return {
    auto_discover_keys: use_pgp || require_encryption,
    encrypt_emails: use_pgp,
    require_encryption,
    obscure_subject: preferences.obscure_subject_when_encrypted === true,
  };
}

async function send_external_after_gates(
  action: QueuedAction,
  email: import("@/services/send_queue_types").EmailParams,
  recipients: string[],
  strings: OfflineGateStrings,
  owner: string | null,
): Promise<void> {
  const encryption_options = await offline_encryption_options(
    recipients,
    email.expires_at,
    strings,
  );
  const { execute_external_send } =
    await import("@/services/send_queue_encryption");

  const sent_file_seed = await resolve_sent_file_seed(action, owner);

  await assert_replay_owner(owner);
  await execute_external_send(
    { ...email, encryption_options, sent_file_seed },
    true,
  );
}

export const OFFLINE_MIXED_SEND_DELAY_SECONDS = 1;

async function send_mixed_after_gates(
  email: import("@/services/send_queue_types").EmailParams,
  recipients: string[],
  internal: string[],
  strings: OfflineGateStrings,
  owner: string | null,
): Promise<void> {
  const encryption_options = await offline_encryption_options(
    recipients,
    email.expires_at,
    strings,
  );
  const post_quantum_grant = await offline_post_quantum_grant(internal, email);
  const { queue_email_to_server } = await import("@/services/send_queue");
  let queue_error: string | null = null;
  let queue_error_code: SendErrorCode | undefined;
  let refused_for_owner = false;
  const was_app_locked = app_lock_watch();

  await assert_replay_owner(owner);

  const result = await queue_email_to_server(
    { ...email, encryption_options, post_quantum_grant },
    OFFLINE_MIXED_SEND_DELAY_SECONDS,
    {
      on_error_code: (code) => {
        queue_error_code = code;
      },
      on_error: (message) => {
        queue_error = message;
        refused_for_owner = send_owner_refusal(owner) !== null;
      },
    },
  );

  if (!result && refused_for_owner) throw new ReplayOwnerChangedError();

  if (!result) {
    const { get_active_translations } = await import("@/lib/i18n/translations");

    throw new OfflineActionError(
      queue_error || get_active_translations().errors.failed_queue_email,
      was_app_locked() ? undefined : GATE_REJECTED_STATUS,
      false,
      queue_error_code,
    );
  }
}

async function process_archive(payload: EmailActionPayload): Promise<void> {
  const { get_mail_item } = await import("@/services/api/mail");
  const { update_item_metadata } =
    await import("@/services/crypto/mail_metadata");

  for (const email_id of payload.email_ids) {
    const item_result = await get_mail_item(email_id);

    if (item_result.error || !item_result.data) {
      throw new OfflineActionError(
        `Failed to fetch email ${email_id}`,
        item_result.status,
      );
    }

    const item = item_result.data;
    const result = await update_item_metadata(
      email_id,
      {
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
      },
      { is_archived: true, is_trashed: false, is_spam: false },
    );

    if (!result.success) {
      throw new Error(`Failed to archive email ${email_id}`);
    }
  }
}

async function process_delete(payload: EmailActionPayload): Promise<void> {
  const { get_mail_item } = await import("@/services/api/mail");
  const { update_item_metadata } =
    await import("@/services/crypto/mail_metadata");

  for (const email_id of payload.email_ids) {
    const item_result = await get_mail_item(email_id);

    if (item_result.error || !item_result.data) {
      throw new OfflineActionError(
        `Failed to fetch email ${email_id}`,
        item_result.status,
      );
    }

    const item = item_result.data;
    const result = await update_item_metadata(
      email_id,
      {
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
      },
      { is_trashed: true },
    );

    if (!result.success) {
      throw new Error(`Failed to delete email ${email_id}`);
    }
  }
}

async function process_star(payload: StarPayload): Promise<void> {
  const { get_mail_item } = await import("@/services/api/mail");
  const { update_item_metadata } =
    await import("@/services/crypto/mail_metadata");

  for (const email_id of payload.email_ids) {
    const item_result = await get_mail_item(email_id);

    if (item_result.error || !item_result.data) {
      throw new OfflineActionError(
        `Failed to fetch email ${email_id}`,
        item_result.status,
      );
    }

    const item = item_result.data;
    const result = await update_item_metadata(
      email_id,
      {
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
      },
      { is_starred: payload.starred },
    );

    if (!result.success) {
      throw new Error(`Failed to star email ${email_id}`);
    }
  }
}

async function process_mark_read(payload: MarkReadPayload): Promise<void> {
  const { get_mail_item } = await import("@/services/api/mail");
  const { update_item_metadata } =
    await import("@/services/crypto/mail_metadata");

  for (const email_id of payload.email_ids) {
    const item_result = await get_mail_item(email_id);

    if (item_result.error || !item_result.data) {
      throw new OfflineActionError(
        `Failed to fetch email ${email_id}`,
        item_result.status,
      );
    }

    const item = item_result.data;
    const result = await update_item_metadata(
      email_id,
      {
        encrypted_metadata: item.encrypted_metadata,
        metadata_nonce: item.metadata_nonce,
        metadata_version: item.metadata_version,
      },
      { is_read: payload.read },
    );

    if (!result.success) {
      throw new Error(
        `Failed to mark email ${email_id} as ${payload.read ? "read" : "unread"}`,
      );
    }
  }
}

async function process_move(payload: MovePayload): Promise<void> {
  const { move_mail_item } = await import("@/services/api/mail");

  for (const email_id of payload.email_ids) {
    const result = await move_mail_item(email_id, {
      folder_token: payload.folder_id,
    });

    if (result.error) {
      throw new OfflineActionError(
        `Failed to move email ${email_id}: ${result.error}`,
        result.status,
      );
    }
  }
}

type QueueStatusCallback = (pending_count: number) => void;
const queue_status_listeners: QueueStatusCallback[] = [];

export function add_queue_status_listener(
  callback: QueueStatusCallback,
): () => void {
  queue_status_listeners.push(callback);

  return () => {
    const index = queue_status_listeners.indexOf(callback);

    if (index > -1) {
      queue_status_listeners.splice(index, 1);
    }
  };
}

export interface QueueFailureDetail {
  action: QueuedAction;
  reason?: string;
  in_drafts: boolean;
  code?: SendErrorCode;
}

function notify_queue_failure(
  action: QueuedAction,
  reason: string | undefined,
  in_drafts: boolean,
): void {
  if (typeof window === "undefined") return;

  const event = new CustomEvent<QueueFailureDetail>("offline-queue-failure", {
    detail: { action, reason, in_drafts, code: action.last_error_code },
  });

  window.dispatchEvent(event);
}

export async function get_pending_count(): Promise<number> {
  const queue = await get_queue();

  return queue.length;
}

export async function clear_queue(): Promise<void> {
  await run_exclusive(async () => remove_raw(await resolve_queue_key()));
}

export async function retry_failed_actions(): Promise<void> {
  await run_exclusive(async () => {
    const list = await read_queue_unlocked();
    const failed = await read_failed_unlocked();
    const failed_key = await resolve_failed_key();
    const failed_text = own_text((await read_stored(failed_key)) ?? "");
    const queued_ids = new Set(list.entries.map((action) => action.id));
    const revived = failed.entries.filter(
      (action) => !queued_ids.has(action.id),
    );
    const entries = [...list.entries, ...revived].map((action) => ({
      ...action,
      retry_count: 0,
      is_failed: undefined,
      draft_save_count: undefined,
      last_error: undefined,
      last_error_code: undefined,
    }));

    await write_list(
      await resolve_queue_key(),
      { ...list, entries },
      false,
      failed.kept.includes(failed_text) ? undefined : failed_key,
    );
    await write_failed_unlocked({
      ...failed,
      entries: [],
      gone: [...failed.gone, ...failed.entries.map((action) => action.id)],
    });
  });
  is_rerun_requested = is_processing;
  process_offline_queue();
}
