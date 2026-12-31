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
  CachedSubscription,
  SubscriptionCacheData,
  SubscriptionCacheCategory,
  SubscriptionScanProgress,
} from "@/services/subscription_cache";
import type { ListMailItemsParams, MailItem } from "@/services/api/mail";

import { useEffect, useRef, useCallback, useSyncExternalStore } from "react";

import { MAIL_EVENTS } from "@/hooks/mail_events";
import { use_auth } from "@/contexts/auth_context";
import {
  load_subscription_cache,
  save_subscription_cache,
  SUBSCRIPTION_CACHE_VERSION,
} from "@/services/subscription_cache";
import { list_mail_items } from "@/services/api/mail";
import { background_page_size } from "@/services/api/client/request_priority";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { envelope_recipient_addresses } from "@/utils/unsubscribe_delivery";
import {
  detect_unsubscribe_info,
  get_sender_domain,
  is_mailing_list_mail,
} from "@/utils/unsubscribe_detector";
import { has_protected_folder_label } from "@/hooks/use_folders";
import { create_background_slicer } from "@/lib/background_yield";
import { ignore_error } from "@/lib/ignore_error";
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  pace_walk_page,
  run_in_single_tab,
  wait_until_visible,
} from "@/services/background_walk";

interface ScanEnvelope {
  from?: { name?: string; email?: string };
  list_unsubscribe?: string;
  list_unsubscribe_post?: string;
  body_html?: string;
  body_text?: string;
  to?: unknown;
  cc?: unknown;
  raw_headers?: unknown;
}

interface ScannedSender {
  email: string;
  name: string;
  domain: string;
  count: number;
  last_received: string;
  routing_token?: string;
  recipients?: string[];
  unsubscribe_link?: string;
  list_unsubscribe_header?: string;
  list_unsubscribe_post?: string;
  has_one_click: boolean;
  is_mailing_list: boolean;
  category: SubscriptionCacheCategory;
  route_received?: string;
}

interface UnsubscribeRoute {
  routing_token?: string;
  recipients?: string[];
  unsubscribe_link?: string;
  list_unsubscribe_header?: string;
  list_unsubscribe_post?: string;
  has_one_click: boolean;
}

function unsubscribe_route(source: UnsubscribeRoute): UnsubscribeRoute {
  return {
    routing_token: source.routing_token,
    recipients: source.recipients,
    unsubscribe_link: source.unsubscribe_link,
    list_unsubscribe_header: source.list_unsubscribe_header,
    list_unsubscribe_post: source.list_unsubscribe_post,
    has_one_click: source.has_one_click,
  };
}

function has_unsubscribe_route(route: UnsubscribeRoute): boolean {
  return !!(route.unsubscribe_link || route.list_unsubscribe_header);
}

function pick_unsubscribe_route(
  newer: UnsubscribeRoute,
  older: UnsubscribeRoute,
): UnsubscribeRoute {
  return unsubscribe_route(
    has_unsubscribe_route(newer) || !has_unsubscribe_route(older)
      ? newer
      : older,
  );
}

export interface BackgroundScanOptions {
  defer_upgrade?: boolean;
  is_cancelled?: () => boolean;
  random?: () => number;
  now?: () => number;
}

const SCAN_COOLDOWN_MS = 5 * 60 * 1000;
const DECRYPT_CONCURRENCY = 8;
const SCAN_IDLE_TIMEOUT_MS = 10000;
const SCAN_PAGE_SIZE = 200;
const SCAN_PAGE_PAUSE_MS = 250;
const SUBSCRIPTION_SCAN_LOCK = "subscription_scan";
const SCAN_CHECKPOINT_PAGES = 5;
const SCAN_CURSOR_MAX_LENGTH = 512;
const SCAN_REJECTED_CURSOR_STATUSES = [400, 422];

export const SCAN_UPGRADE_JITTER_MS = 10 * 60 * 1000;
export const SCAN_UPGRADE_STORAGE_KEY = "aster_subscription_scan_not_before";

export const SUBSCRIPTION_SCAN_PARAMS: ListMailItemsParams = {
  item_type: "all",
  include_spam: false,
  include_trash: false,
  limit: SCAN_PAGE_SIZE,
};

export function is_subscription_scan_item(item: MailItem): boolean {
  return (
    item.item_type === "received" &&
    !item.is_spam &&
    !item.is_trashed &&
    !has_protected_folder_label(item.labels)
  );
}

export function upgrade_scan_delay_ms(
  now: number,
  random: () => number,
): number {
  try {
    const stored = JSON.parse(
      safe_local_get(SCAN_UPGRADE_STORAGE_KEY) || "null",
    ) as { version?: unknown; not_before?: unknown } | null;

    if (
      stored &&
      stored.version === SUBSCRIPTION_CACHE_VERSION &&
      typeof stored.not_before === "number" &&
      Number.isFinite(stored.not_before) &&
      stored.not_before - now <= SCAN_UPGRADE_JITTER_MS
    ) {
      return Math.max(0, stored.not_before - now);
    }
  } catch (caught) {
    ignore_error(
      "hooks/use_background_subscription_scan:upgrade_scan_delay_ms",
      caught,
    );
  }

  const delay = Math.floor(
    Math.min(Math.max(random(), 0), 1) * SCAN_UPGRADE_JITTER_MS,
  );

  safe_local_set(
    SCAN_UPGRADE_STORAGE_KEY,
    JSON.stringify({
      version: SUBSCRIPTION_CACHE_VERSION,
      not_before: now + delay,
    }),
  );

  return delay;
}

export function read_scan_progress(
  cached: SubscriptionCacheData,
): SubscriptionScanProgress | null {
  const progress: unknown = cached.scan_progress;

  if (!progress || typeof progress !== "object") return null;

  const { cursor, last_scan_ts, last_scan_message_ts, carried } =
    progress as Record<string, unknown>;

  if (
    typeof cursor !== "string" ||
    cursor.length === 0 ||
    cursor.length > SCAN_CURSOR_MAX_LENGTH
  ) {
    return null;
  }
  if (
    typeof last_scan_ts !== "string" ||
    typeof last_scan_message_ts !== "string"
  ) {
    return null;
  }
  if (
    !Array.isArray(carried) ||
    carried.some((email) => typeof email !== "string")
  ) {
    return null;
  }

  return { cursor, last_scan_ts, last_scan_message_ts, carried };
}

function prune_unseen_senders(
  subscriptions: Map<string, CachedSubscription>,
  carried: Set<string>,
  scanned: Map<string, ScannedSender>,
): void {
  for (const email of Array.from(carried)) {
    const existing = subscriptions.get(email);

    if (!existing) continue;

    if (existing.status !== "unsubscribed") {
      subscriptions.delete(email);
      continue;
    }

    const seen = scanned.get(email);

    subscriptions.set(email, {
      ...existing,
      email_count: seen?.count ?? 0,
      last_received: seen?.last_received ?? existing.last_received,
    });
  }
}

function merge_scanned_senders(
  scanned: Map<string, ScannedSender>,
  subscriptions: Map<string, CachedSubscription>,
  carried: Set<string>,
  is_full_scan: boolean,
): void {
  for (const [email, sender] of Array.from(scanned)) {
    const existing = subscriptions.get(email);
    const is_carried = carried.has(email);

    if (!sender.is_mailing_list && (!is_full_scan || !existing || is_carried)) {
      continue;
    }

    scanned.delete(email);

    if (existing && !is_carried) {
      const newer = is_full_scan ? existing : sender;
      const older = is_full_scan ? sender : existing;

      subscriptions.set(email, {
        ...existing,
        ...pick_unsubscribe_route(newer, older),
        email_count: existing.email_count + sender.count,
        last_received:
          sender.last_received > existing.last_received
            ? sender.last_received
            : existing.last_received,
        sender_name: is_full_scan
          ? existing.sender_name || sender.name
          : sender.name || existing.sender_name,
        category:
          existing.category === "unknown" ? sender.category : existing.category,
      });
      continue;
    }

    carried.delete(email);
    subscriptions.set(email, {
      sender_email: email,
      sender_name: sender.name,
      domain: sender.domain,
      email_count: sender.count,
      last_received: sender.last_received,
      routing_token: sender.routing_token,
      recipients: sender.recipients,
      unsubscribe_link: sender.unsubscribe_link,
      list_unsubscribe_header: sender.list_unsubscribe_header,
      list_unsubscribe_post: sender.list_unsubscribe_post,
      has_one_click: sender.has_one_click,
      category:
        existing && sender.category === "unknown"
          ? existing.category
          : sender.category,
      status: existing ? existing.status : "active",
      unsubscribed_at: existing?.unsubscribed_at,
    });
  }
}

const SYSTEM_DOMAINS = ["aster.me", "astermail.org", "astermail.com"];

const NEWSLETTER_DOMAINS = [
  "substack.com",
  "mailchimp.com",
  "sendgrid.net",
  "constantcontact.com",
  "mailgun.net",
  "sendinblue.com",
  "mailjet.com",
  "campaign-archive.com",
];

const MARKETING_DOMAINS = [
  "amazonses.com",
  "salesforce.com",
  "hubspot.com",
  "marketo.com",
  "pardot.com",
  "eloqua.com",
];

const SOCIAL_DOMAINS = [
  "facebookmail.com",
  "twitter.com",
  "linkedin.com",
  "instagram.com",
  "tiktok.com",
  "reddit.com",
  "discord.com",
];

const TRANSACTIONAL_KEYWORDS = [
  "receipt",
  "order",
  "confirmation",
  "shipping",
  "tracking",
  "invoice",
  "payment",
  "password",
  "verify",
  "security",
];

function is_system_email(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase() || "";

  return SYSTEM_DOMAINS.some((d) => domain === d);
}

function categorize_sender(
  domain: string,
  sender_name: string,
  has_list_unsubscribe: boolean,
): SubscriptionCacheCategory {
  const domain_lower = domain.toLowerCase();
  const name_lower = sender_name.toLowerCase();

  if (NEWSLETTER_DOMAINS.some((d) => domain_lower.includes(d)))
    return "newsletter";
  if (MARKETING_DOMAINS.some((d) => domain_lower.includes(d)))
    return "marketing";
  if (SOCIAL_DOMAINS.some((d) => domain_lower.includes(d))) return "social";
  if (TRANSACTIONAL_KEYWORDS.some((k) => name_lower.includes(k)))
    return "transactional";

  if (has_list_unsubscribe) {
    if (
      name_lower.includes("newsletter") ||
      name_lower.includes("digest") ||
      name_lower.includes("weekly")
    )
      return "newsletter";
    if (
      name_lower.includes("promo") ||
      name_lower.includes("offer") ||
      name_lower.includes("deal")
    )
      return "marketing";
  }

  return "unknown";
}

export function should_run_full_scan(
  cached: SubscriptionCacheData | null,
): boolean {
  if (!cached) return true;

  const has_watermark = !!(cached.last_scan_ts || cached.last_scan_message_ts);

  return !has_watermark && cached.subscriptions.length === 0;
}

export interface ScanPageSelection {
  fresh_items: MailItem[];
  stop: boolean;
}

export function select_fresh_scan_items(
  items: MailItem[],
  last_scan_ts: string,
  last_scan_message_ts: string,
): ScanPageSelection {
  if (!last_scan_ts) return { fresh_items: items, stop: false };

  const fresh_items: MailItem[] = [];
  let stop = false;

  for (const item of items) {
    const sort_ts = item.message_ts || item.created_at;

    if (
      last_scan_message_ts &&
      sort_ts <= last_scan_message_ts &&
      item.created_at <= last_scan_ts
    ) {
      stop = true;
      break;
    }

    if (item.created_at > last_scan_ts) fresh_items.push(item);
  }

  if (!last_scan_message_ts && fresh_items.length === 0) stop = true;

  return { fresh_items, stop };
}

export async function run_background_scan(
  vault: NonNullable<ReturnType<typeof use_auth>["vault"]>,
  options: BackgroundScanOptions = {},
): Promise<number> {
  const is_cancelled = options.is_cancelled ?? (() => false);
  const raw_cached = await load_subscription_cache(vault);

  if (is_cancelled()) return 0;

  const is_outdated =
    !!raw_cached && raw_cached.version !== SUBSCRIPTION_CACHE_VERSION;

  if (is_outdated && options.defer_upgrade) {
    const delay = upgrade_scan_delay_ms(
      (options.now ?? Date.now)(),
      options.random ?? Math.random,
    );

    if (delay > 0) return delay;
  }

  const progress =
    raw_cached && !is_outdated ? read_scan_progress(raw_cached) : null;
  const must_restart =
    !!raw_cached &&
    (is_outdated || (raw_cached.scan_progress !== undefined && !progress));

  const existing_map = new Map<string, CachedSubscription>();

  for (const sub of raw_cached?.subscriptions ?? []) {
    existing_map.set(sub.sender_email, sub);
  }

  const is_full_scan =
    must_restart || !!progress || should_run_full_scan(raw_cached);
  const last_scan_ts = is_full_scan ? "" : raw_cached?.last_scan_ts || "";
  const last_scan_message_ts = is_full_scan
    ? ""
    : raw_cached?.last_scan_message_ts || "";
  let max_processed_ts = progress?.last_scan_ts ?? "";
  let max_processed_message_ts = progress?.last_scan_message_ts ?? "";
  let carried = new Set<string>(
    progress ? progress.carried : must_restart ? existing_map.keys() : [],
  );

  const sender_counts = new Map<string, ScannedSender>();

  const persist = async (resume_cursor?: string): Promise<boolean> => {
    merge_scanned_senders(sender_counts, existing_map, carried, is_full_scan);

    if (is_full_scan) {
      const latest = await load_subscription_cache(vault);

      for (const sub of latest?.subscriptions ?? []) {
        const existing = existing_map.get(sub.sender_email);

        if (existing) {
          existing_map.set(sub.sender_email, {
            ...existing,
            status: sub.status,
            unsubscribed_at: sub.unsubscribed_at,
          });
        }
      }
    }

    if (is_full_scan && !resume_cursor) {
      prune_unseen_senders(existing_map, carried, sender_counts);
    }

    if (is_cancelled()) return false;

    const new_cache: SubscriptionCacheData = {
      subscriptions: Array.from(existing_map.values()),
      last_scan_ts:
        max_processed_ts ||
        (is_full_scan ? "" : raw_cached?.last_scan_ts) ||
        "",
      last_scan_message_ts:
        max_processed_message_ts ||
        (is_full_scan ? "" : raw_cached?.last_scan_message_ts) ||
        "",
      version: SUBSCRIPTION_CACHE_VERSION,
    };

    if (resume_cursor) {
      new_cache.scan_progress = {
        cursor: resume_cursor,
        last_scan_ts: max_processed_ts,
        last_scan_message_ts: max_processed_message_ts,
        carried: Array.from(carried),
      };
    }

    return save_subscription_cache(new_cache, vault);
  };

  let cursor: string | undefined = progress?.cursor;
  let has_next = true;
  let aborted = false;
  let can_restart = !!progress;
  let unsaved_pages = 0;
  let checkpoints_enabled = true;
  const slicer = create_background_slicer();

  while (has_next) {
    if (cursor) {
      if (is_full_scan) {
        await pace_walk_page();
      } else {
        await new Promise((resolve) => setTimeout(resolve, SCAN_PAGE_PAUSE_MS));
        await wait_until_visible();
      }
    }

    const { data, error, status } = await list_mail_items({
      ...SUBSCRIPTION_SCAN_PARAMS,
      limit: background_page_size(SCAN_PAGE_SIZE),
      cursor,
    });

    if (is_cancelled()) return 0;

    if (error || !data) {
      if (
        can_restart &&
        status !== undefined &&
        SCAN_REJECTED_CURSOR_STATUSES.includes(status)
      ) {
        can_restart = false;
        cursor = undefined;
        carried = new Set(existing_map.keys());
        max_processed_ts = "";
        max_processed_message_ts = "";
        continue;
      }

      aborted = true;
      break;
    }

    can_restart = false;

    const { items, has_more, next_cursor } = data;

    const { fresh_items, stop } = select_fresh_scan_items(
      items,
      last_scan_ts,
      last_scan_message_ts,
    );

    const scannable = fresh_items.filter(is_subscription_scan_item);

    for (const item of scannable) {
      if (item.created_at > max_processed_ts) {
        max_processed_ts = item.created_at;
      }

      const sort_ts = item.message_ts || item.created_at;

      if (sort_ts > max_processed_message_ts) {
        max_processed_message_ts = sort_ts;
      }
    }

    for (
      let start = 0;
      start < scannable.length;
      start += DECRYPT_CONCURRENCY
    ) {
      if (slicer.should_yield()) await slicer.yield();
      if (is_cancelled()) return 0;

      const batch = scannable.slice(start, start + DECRYPT_CONCURRENCY);
      const envelopes = await Promise.all(
        batch.map((item) =>
          decrypt_mail_envelope<ScanEnvelope>(
            item.encrypted_envelope,
            item.envelope_nonce,
            item.id,
          ).catch(() => null),
        ),
      );

      for (let index = 0; index < batch.length; index++) {
        const item = batch[index];
        const envelope = envelopes[index];

        try {
          if (!envelope?.from?.email) continue;

          const email = envelope.from.email.toLowerCase();

          if (is_system_email(email)) continue;

          const domain = get_sender_domain(email);

          const unsubscribe_info = detect_unsubscribe_info(
            envelope.body_html,
            envelope.body_text,
            {
              list_unsubscribe: envelope.list_unsubscribe,
              list_unsubscribe_post: envelope.list_unsubscribe_post,
            },
          );

          const is_mailing_list = is_mailing_list_mail(
            unsubscribe_info,
            envelope.body_html,
            envelope.body_text,
          );
          const existing = sender_counts.get(email);
          const message_route: UnsubscribeRoute = {
            routing_token: item.routing_token || undefined,
            recipients: envelope_recipient_addresses(envelope),
            unsubscribe_link: unsubscribe_info.unsubscribe_link,
            list_unsubscribe_header: unsubscribe_info.list_unsubscribe_header,
            list_unsubscribe_post: unsubscribe_info.list_unsubscribe_post,
            has_one_click: unsubscribe_info.method === "one-click",
          };
          const message_has_route = has_unsubscribe_route(message_route);

          if (existing) {
            existing.count++;
            if (is_mailing_list) existing.is_mailing_list = true;

            const newer_message = item.created_at > existing.last_received;
            const takes_route = message_has_route
              ? !existing.route_received ||
                item.created_at > existing.route_received
              : !existing.route_received && newer_message;

            if (newer_message) existing.last_received = item.created_at;
            if (takes_route) {
              Object.assign(existing, message_route);
              existing.route_received = message_has_route
                ? item.created_at
                : undefined;
            }
            if (!existing.name && envelope.from.name) {
              existing.name = envelope.from.name;
            }
            if (existing.category === "unknown") {
              existing.category = categorize_sender(
                domain,
                envelope.from.name || email,
                unsubscribe_info.has_unsubscribe,
              );
            }
          } else {
            const category = categorize_sender(
              domain,
              envelope.from.name || email,
              unsubscribe_info.has_unsubscribe,
            );

            sender_counts.set(email, {
              email,
              name: envelope.from.name || "",
              domain,
              count: 1,
              last_received: item.created_at,
              ...message_route,
              route_received: message_has_route ? item.created_at : undefined,
              is_mailing_list,
              category,
            });
          }
        } catch {
          continue;
        }
      }
    }

    if (is_cancelled()) return 0;
    if (stop) break;

    has_next = has_more && !!next_cursor && next_cursor !== cursor;
    cursor = next_cursor;
    unsaved_pages++;

    if (
      is_full_scan &&
      checkpoints_enabled &&
      has_next &&
      unsaved_pages >= SCAN_CHECKPOINT_PAGES
    ) {
      if (await persist(cursor)) {
        unsaved_pages = 0;
      } else {
        checkpoints_enabled = false;
      }
      if (is_cancelled()) return 0;
    }
  }

  if (aborted) {
    if (is_full_scan && checkpoints_enabled && cursor && unsaved_pages > 0) {
      await persist(cursor);
    }

    return 0;
  }

  merge_scanned_senders(sender_counts, existing_map, carried, is_full_scan);

  if (
    !max_processed_ts &&
    existing_map.size === 0 &&
    !raw_cached?.scan_progress
  ) {
    return 0;
  }

  await persist();

  return 0;
}

let scan_in_flight = false;
const scan_in_flight_subscribers = new Set<() => void>();

function set_scan_in_flight(value: boolean): void {
  if (scan_in_flight === value) return;
  scan_in_flight = value;
  scan_in_flight_subscribers.forEach((notify) => notify());
}

function subscribe_scan_in_flight(notify: () => void): () => void {
  scan_in_flight_subscribers.add(notify);

  return () => {
    scan_in_flight_subscribers.delete(notify);
  };
}

export function use_subscription_scan_in_flight(): boolean {
  return useSyncExternalStore(
    subscribe_scan_in_flight,
    () => scan_in_flight,
    () => false,
  );
}

export function use_background_subscription_scan(): void {
  const { vault } = use_auth();
  const has_started_ref = useRef(false);
  const is_scanning_ref = useRef(false);
  const last_scan_completed_at_ref = useRef(0);
  const deferred_scan_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active_identity_ref = useRef<string | null>(null);
  const identity_key = vault?.identity_key ?? null;

  useEffect(() => {
    active_identity_ref.current = identity_key;

    return () => {
      active_identity_ref.current = null;
      if (deferred_scan_ref.current !== null) {
        clearTimeout(deferred_scan_ref.current);
        deferred_scan_ref.current = null;
      }
    };
  }, [identity_key]);

  const trigger_scan = useCallback(
    (respect_cooldown = false, defer_upgrade = true) => {
      if (!vault || is_scanning_ref.current) return;
      if (
        respect_cooldown &&
        last_scan_completed_at_ref.current > 0 &&
        Date.now() - last_scan_completed_at_ref.current < SCAN_COOLDOWN_MS
      ) {
        return;
      }
      is_scanning_ref.current = true;
      set_scan_in_flight(true);

      run_in_single_tab(SUBSCRIPTION_SCAN_LOCK, () =>
        run_background_scan(vault, {
          defer_upgrade,
          is_cancelled: () =>
            get_vault_from_memory()?.identity_key !== vault.identity_key,
        }),
      )
        .then(({ value }) => {
          const delay = value ?? 0;

          if (delay <= 0 || deferred_scan_ref.current !== null) return;
          if (active_identity_ref.current !== vault.identity_key) return;

          deferred_scan_ref.current = setTimeout(() => {
            deferred_scan_ref.current = null;
            trigger_scan(false, false);
          }, delay);
        })
        .catch((caught) =>
          ignore_error(
            "hooks/use_background_subscription_scan:use_background_subscription_scan",
            caught,
          ),
        )
        .finally(() => {
          is_scanning_ref.current = false;
          set_scan_in_flight(false);
          last_scan_completed_at_ref.current = Date.now();
        });
    },
    [vault],
  );

  useEffect(() => {
    if (!vault) return;
    if (has_started_ref.current) return;
    set_scan_in_flight(true);

    let idle_handle: number | null = null;

    const start_scan = () => {
      has_started_ref.current = true;
      trigger_scan();
    };

    const timeout_id = setTimeout(() => {
      if (typeof requestIdleCallback === "function") {
        idle_handle = requestIdleCallback(() => start_scan(), {
          timeout: SCAN_IDLE_TIMEOUT_MS,
        });

        return;
      }

      start_scan();
    }, 3000);

    return () => {
      clearTimeout(timeout_id);
      if (idle_handle !== null && typeof cancelIdleCallback === "function") {
        cancelIdleCallback(idle_handle);
      }
      if (!is_scanning_ref.current) set_scan_in_flight(false);
    };
  }, [vault, trigger_scan]);

  useEffect(() => {
    if (!vault) return;

    let scan_timeout: ReturnType<typeof setTimeout> | null = null;

    const handle_new_email = () => {
      if (scan_timeout) clearTimeout(scan_timeout);
      scan_timeout = setTimeout(() => trigger_scan(true), 5000);
    };

    window.addEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_new_email);

    return () => {
      if (scan_timeout) clearTimeout(scan_timeout);
      window.removeEventListener(MAIL_EVENTS.EMAIL_RECEIVED, handle_new_email);
    };
  }, [vault, trigger_scan]);
}
