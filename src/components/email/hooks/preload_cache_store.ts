//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { PRELOAD_CLAIM_WAIT_MS } from "@/services/load_deadline";
import type { DecryptedThreadMessage } from "@/types/thread";
import type { DecryptedEmail } from "@/components/email/hooks/email_detail_types";
import type { ExternalContentReport } from "@/lib/html_sanitizer";
import type { MailItem } from "@/services/api/mail";
import type { PreloadedBody } from "@/components/email/shared/preloaded_body";
import type { DraftWithContent } from "@/services/api/multi_drafts";

import { LOCKDOWN_CHANGED_EVENT } from "@/services/lockdown_store";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  get_vault_account_epoch,
  on_vault_cleared,
} from "@/services/crypto/memory_key_store";
import { is_same_body } from "@/components/email/shared/preloaded_body";
import { clear_iframe_height_cache } from "@/components/email/sandboxed_email_renderer/helpers";
import { revoke_cid_blob_urls } from "@/lib/cid_resolver";
import { clear_attachment_meta_cache } from "@/services/attachment_meta_cache";
import { clear_attachment_preview_cache } from "@/services/attachment_preview_cache";
import { were_decrypted_mime_attachments_evicted } from "@/services/decrypted_mime_attachments";

export interface PreloadedSanitizedContent {
  source: PreloadedBody;
  html: string;
  body_background?: string;
  is_plain_text: boolean;
  external_content: ExternalContentReport;
}

export interface PreloadedCidHtml {
  source: PreloadedBody;
  html: string;
  blob_urls: string[];
}

export interface PreloadedEmail {
  mail_item: MailItem;
  email: DecryptedEmail;
  thread_messages: DecryptedThreadMessage[];
  thread_signature?: string;
  thread_draft: DraftWithContent | null;
  current_user_email: string;
  current_user_name: string;
  vault_account_epoch?: number;
  thread_sanitized: Map<string, PreloadedSanitizedContent>;
  cid_resolved?: PreloadedCidHtml;
  thread_cid_resolved: Map<string, PreloadedCidHtml>;
  time: number;
  is_stale: boolean;
  conversation_grouping: boolean;
}

const preload_cache = new Map<string, PreloadedEmail>();
const preload_in_flight = new Map<string, Promise<void>>();
const preload_ready = new Map<string, Promise<void>>();
const MAX_PRELOAD_CACHE_SIZE = 30;
let preload_generation = 0;

export interface SpeculativePreload {
  is_wanted: () => boolean;
  ready_at: number;
  skip_previews?: boolean;
}

interface PendingSpeculativePreload extends SpeculativePreload {
  wake: (() => void) | null;
}

const speculative_preloads = new Map<string, PendingSpeculativePreload>();

export function register_speculative_preload(
  email_id: string,
  speculative: SpeculativePreload,
): void {
  speculative_preloads.set(email_id, { ...speculative, wake: null });
}

export function release_speculative_preload(email_id: string): void {
  const pending = speculative_preloads.get(email_id);

  speculative_preloads.delete(email_id);
  pending?.wake?.();
}

export function claim_in_flight_preload(
  email_id: string,
): Promise<void> | undefined {
  release_speculative_preload(email_id);

  const task = preload_in_flight.get(email_id);
  const ready = preload_ready.get(email_id);

  return task && ready ? Promise.race([ready, task]) : task;
}

export function open_preload_ready_signal(email_id: string): () => void {
  let signal!: () => void;

  preload_ready.set(
    email_id,
    new Promise<void>((resolve) => {
      signal = resolve;
    }),
  );

  return signal;
}

export function close_preload_ready_signal(email_id: string): void {
  preload_ready.delete(email_id);
}

export async function is_preload_still_wanted(
  email_id: string,
): Promise<boolean> {
  const pending = speculative_preloads.get(email_id);

  if (!pending) return true;

  const wait_ms = pending.ready_at - Date.now();

  if (wait_ms > 0) {
    await new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, wait_ms);

      pending.wake = () => {
        clearTimeout(timer);
        resolve();
      };
    });
  }

  return !speculative_preloads.has(email_id) || pending.is_wanted();
}

export function invalidate_in_flight_preloads(): void {
  preload_generation += 1;
}

if (typeof window !== "undefined") {
  window.addEventListener(LOCKDOWN_CHANGED_EVENT, () => clear_preload_cache());
}

let account_scope_armed = false;

export function get_preload_account_epoch(): number {
  if (!account_scope_armed) {
    account_scope_armed = true;
    on_vault_cleared((event) => {
      if (event?.same_owner) return;
      clear_preload_cache();
    });
  }

  return get_vault_account_epoch();
}

function revoke_entry_blob_urls(entry: PreloadedEmail): void {
  if (entry.cid_resolved) revoke_cid_blob_urls(entry.cid_resolved.blob_urls);
  for (const r of entry.thread_cid_resolved.values())
    revoke_cid_blob_urls(r.blob_urls);
}

function is_from_current_account(entry: PreloadedEmail): boolean {
  return (
    entry.vault_account_epoch === undefined ||
    entry.vault_account_epoch === get_preload_account_epoch()
  );
}

function normalize_account_email(value?: string | null): string {
  return (value ?? "").trim().toLowerCase();
}

export function is_preloaded_for_user(
  entry: PreloadedEmail,
  user_email?: string | null,
): boolean {
  const expected = normalize_account_email(user_email);
  const cached_for = normalize_account_email(entry.current_user_email);

  if (!expected || !cached_for) return true;

  return expected === cached_for;
}

function has_lost_decrypted_files(entry: PreloadedEmail): boolean {
  return [entry.email, ...(entry.thread_messages ?? [])].some((message) =>
    were_decrypted_mime_attachments_evicted(
      message?.id,
      message?.decrypted_content_tag,
    ),
  );
}

export function peek_preloaded_email(
  email_id: string,
  user_email?: string | null,
): PreloadedEmail | null {
  const entry = preload_cache.get(email_id);

  if (!entry) return null;

  if (
    !is_from_current_account(entry) ||
    !is_preloaded_for_user(entry, user_email) ||
    has_lost_decrypted_files(entry)
  ) {
    revoke_entry_blob_urls(entry);
    preload_cache.delete(email_id);

    return null;
  }

  return entry;
}

export function is_preload_busy(): boolean {
  return preload_in_flight.size > 0;
}

export function get_preload_generation(): number {
  return preload_generation;
}

export function get_preloaded_email(
  email_id: string,
  user_email?: string | null,
): PreloadedEmail | null {
  const in_flight = preload_in_flight.get(email_id);

  if (in_flight) {
    return null;
  }

  return peek_preloaded_email(email_id, user_email);
}

export const consume_preloaded_email = get_preloaded_email;

export const PRELOAD_FRESH_MS = 30_000;

let last_mail_arrival_at = 0;

export function note_mail_arrival(at: number = Date.now()): void {
  if (at > last_mail_arrival_at) last_mail_arrival_at = at;
}

if (typeof window !== "undefined") {
  window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, () =>
    note_mail_arrival(),
  );
}

export function is_preloaded_email_fresh(
  cached: PreloadedEmail,
  max_age_ms: number = PRELOAD_FRESH_MS,
): boolean {
  if (cached.is_stale) return false;
  if (cached.time < last_mail_arrival_at) return false;

  return Date.now() - cached.time <= max_age_ms;
}

export async function await_preloaded_email(
  email_id: string,
  conversation_grouping?: boolean,
  options?: {
    fresh_only?: boolean;
    max_age_ms?: number;
    user_email?: string | null;
  },
): Promise<PreloadedEmail | null> {
  const in_flight = claim_in_flight_preload(email_id);

  if (in_flight) {
    try {
      await Promise.race([
        in_flight,
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error("preload timeout")),
            PRELOAD_CLAIM_WAIT_MS,
          ),
        ),
      ]);
    } catch {
      preload_in_flight.delete(email_id);
      close_preload_ready_signal(email_id);

      return null;
    }
  }

  const cached = peek_preloaded_email(email_id, options?.user_email);

  if (
    cached &&
    conversation_grouping !== undefined &&
    cached.conversation_grouping !== conversation_grouping
  ) {
    return null;
  }

  if (
    cached &&
    options?.fresh_only &&
    !is_preloaded_email_fresh(cached, options.max_age_ms)
  ) {
    return null;
  }

  return cached;
}

export function evict_stale_cache_entries(): void {
  if (preload_cache.size > MAX_PRELOAD_CACHE_SIZE) {
    const entries = Array.from(preload_cache.entries()).sort(
      (a, b) => a[1].time - b[1].time,
    );
    const to_remove = entries.length - MAX_PRELOAD_CACHE_SIZE;

    for (let i = 0; i < to_remove; i++) {
      revoke_entry_blob_urls(entries[i][1]);
      preload_cache.delete(entries[i][0]);
    }
  }
}

export function clear_preload_cache(): void {
  invalidate_in_flight_preloads();
  for (const entry of preload_cache.values()) {
    revoke_entry_blob_urls(entry);
  }
  preload_cache.clear();
  preload_in_flight.clear();
  preload_ready.clear();
  for (const email_id of Array.from(speculative_preloads.keys())) {
    release_speculative_preload(email_id);
  }
  clear_attachment_meta_cache();
  clear_attachment_preview_cache();
}

export function mark_preload_stale(email_id?: string): void {
  invalidate_in_flight_preloads();
  if (email_id) {
    const cached = preload_cache.get(email_id);

    if (cached) {
      preload_cache.set(email_id, { ...cached, is_stale: true });
    }
  } else {
    for (const [key, cached] of preload_cache.entries()) {
      preload_cache.set(key, { ...cached, is_stale: true });
    }
  }
}

export function delete_preloaded_email(email_id: string): void {
  invalidate_in_flight_preloads();
  const entry = preload_cache.get(email_id);

  if (entry) revoke_entry_blob_urls(entry);
  preload_cache.delete(email_id);
}

export function pop_preloaded_cid(
  email_id: string,
  live: Partial<PreloadedBody>,
): PreloadedCidHtml | null {
  const entry = peek_preloaded_email(email_id);

  if (!entry?.cid_resolved) return null;
  if (!is_same_body(entry.cid_resolved.source, live)) return null;
  const result = entry.cid_resolved;

  if (entry.thread_cid_resolved.get(email_id)?.blob_urls === result.blob_urls) {
    entry.thread_cid_resolved.delete(email_id);
  }

  preload_cache.set(email_id, { ...entry, cid_resolved: undefined });

  return result;
}

export function pop_preloaded_thread_cid(
  message_id: string,
  live: Partial<PreloadedBody>,
): PreloadedCidHtml | null {
  for (const [email_id, entry] of preload_cache) {
    if (!is_from_current_account(entry)) continue;

    const result = entry.thread_cid_resolved.get(message_id);

    if (result && is_same_body(result.source, live)) {
      entry.thread_cid_resolved.delete(message_id);

      if (entry.cid_resolved?.blob_urls === result.blob_urls) {
        preload_cache.set(email_id, { ...entry, cid_resolved: undefined });
      }

      return result;
    }
  }

  return null;
}

export function get_preload_cache(): Map<string, PreloadedEmail> {
  return preload_cache;
}

export function get_preload_in_flight(): Map<string, Promise<void>> {
  return preload_in_flight;
}

let _email_zoom = "1.000";

export function set_preload_email_font_px(px: number): void {
  const next_zoom = (px / 14).toFixed(3);

  if (next_zoom !== _email_zoom) {
    _email_zoom = next_zoom;
    clear_iframe_height_cache();
  }
}

let _email_font_stack =
  "'Google Sans Flex',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif";

export function set_preload_email_font_stack(stack: string): void {
  if (stack !== _email_font_stack) {
    _email_font_stack = stack;
    clear_iframe_height_cache();
  }
}

export function get_preload_email_zoom(): string {
  return _email_zoom;
}

export function get_preload_email_font_stack(): string {
  return _email_font_stack;
}
