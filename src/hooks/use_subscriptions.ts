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
} from "@/services/subscription_cache";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import {
  load_subscription_cache,
  save_subscription_cache,
  SUBSCRIPTION_CACHE_SAVED_EVENT,
  SUBSCRIPTION_CACHE_VERSION,
  with_deleted_senders,
} from "@/services/subscription_cache";
import { delete_subscriptions_by_sender } from "@/services/api/subscriptions";
import { build_listed_unsubscribe_delivery } from "@/utils/unsubscribe_delivery";
import {
  perform_unsubscribe,
  execute_unsubscribe,
  get_manual_unsubscribe_url,
  unsubscribe_info_from_stored,
  UnsubscribeError,
} from "@/utils/unsubscribe_detector";
import { confirm_unsubscribe } from "@/components/modals/unsubscribe_confirmation_modal";
import {
  UNSUBSCRIBE_EVENT,
  persist_resubscribe,
  persist_unsubscribe,
} from "@/hooks/use_unsubscribed_senders";
import {
  BLOCKED_SENDERS_CHANGED_EVENT,
  list_blocked_senders,
} from "@/services/api/blocked_senders";
import {
  EMPTY_BLOCKED_SENDER_INDEX,
  build_blocked_sender_index,
  without_blocked_senders,
  type BlockedSenderIndex,
} from "@/utils/blocked_subscriptions";
import { use_auth } from "@/contexts/auth_context";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { ignore_error } from "@/lib/ignore_error";

const REVALIDATE_INTERVAL_MS = 5 * 60 * 1000;
const FOCUS_REVALIDATE_MIN_MS = 30 * 1000;
const DELETE_BATCH_SIZE = 500;
const BULK_CONCURRENCY = 4;
const BULK_SAVE_EVERY = 8;

export interface BulkUnsubscribeSummary {
  unsubscribed: string[];
  needs_page: string[];
  failed: string[];
}

function with_subscriptions(
  previous: SubscriptionCacheData | null,
  subscriptions: CachedSubscription[],
): SubscriptionCacheData {
  const last_scan_ts = previous?.last_scan_ts || new Date().toISOString();

  if (!previous) {
    return { subscriptions, last_scan_ts, version: SUBSCRIPTION_CACHE_VERSION };
  }

  return { ...previous, subscriptions, last_scan_ts };
}

export function use_subscriptions() {
  const { vault } = use_auth();
  const { t } = use_i18n();
  const cached_view = use_cached_view<{
    data: SubscriptionCacheData;
    blocked: BlockedSenderIndex;
  }>("subscriptions");
  const [subscriptions, set_subscriptions] = useState<CachedSubscription[]>(
    () => cached_view?.data.subscriptions ?? [],
  );
  const [is_loading, set_is_loading] = useState(!cached_view);
  const [blocked_index, set_blocked_index] = useState<BlockedSenderIndex>(
    () => cached_view?.blocked ?? EMPTY_BLOCKED_SENDER_INDEX,
  );
  const [is_blocked_list_ready, set_is_blocked_list_ready] =
    useState(!!cached_view);
  const cache_ref = useRef<SubscriptionCacheData | null>(
    cached_view?.data ?? null,
  );
  const mounted_ref = useRef(false);
  const poll_ref = useRef<ReturnType<typeof setInterval> | null>(null);
  const mutating_ref = useRef(0);
  const last_load_at_ref = useRef(0);
  const reload_pending_ref = useRef(false);

  const view_snapshot = useMemo(
    () => ({
      data: with_subscriptions(cache_ref.current, subscriptions),
      blocked: blocked_index,
    }),
    [subscriptions, blocked_index],
  );

  use_remember_view(
    "subscriptions",
    view_snapshot,
    !is_loading && is_blocked_list_ready,
  );

  useEffect(() => {
    mounted_ref.current = true;

    return () => {
      mounted_ref.current = false;
      if (poll_ref.current) clearInterval(poll_ref.current);
    };
  }, []);

  const load_cache = useCallback(async () => {
    if (!vault) return;
    if (mutating_ref.current > 0) {
      reload_pending_ref.current = true;

      return;
    }

    reload_pending_ref.current = false;
    last_load_at_ref.current = Date.now();

    const cached = await load_subscription_cache(vault);

    if (!mounted_ref.current) return;
    if (mutating_ref.current > 0) {
      reload_pending_ref.current = true;

      return;
    }

    if (cached) {
      cache_ref.current = cached;
      set_subscriptions(cached.subscriptions);
    }

    set_is_loading(false);
  }, [vault]);

  const load_blocked = useCallback(async () => {
    if (!vault) return;

    const result = await list_blocked_senders().catch(() => null);

    if (!mounted_ref.current) return;

    if (result?.data) {
      set_blocked_index(build_blocked_sender_index(result.data));
    }

    set_is_blocked_list_ready(true);
  }, [vault]);

  const end_mutation = useCallback(() => {
    mutating_ref.current = Math.max(0, mutating_ref.current - 1);

    if (mutating_ref.current > 0 || !reload_pending_ref.current) return;
    if (!mounted_ref.current) return;

    reload_pending_ref.current = false;
    load_cache();
  }, [load_cache]);

  useEffect(() => {
    load_cache();
    load_blocked();

    poll_ref.current = setInterval(() => {
      if (document.visibilityState !== "visible") return;

      load_cache();
      load_blocked();
    }, REVALIDATE_INTERVAL_MS);

    const handle_blocked_changed = () => {
      load_blocked();
    };

    const handle_saved = () => {
      load_cache();
    };

    const handle_visibility = () => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() - last_load_at_ref.current < FOCUS_REVALIDATE_MIN_MS) {
        return;
      }

      load_cache();
      load_blocked();
    };

    window.addEventListener(SUBSCRIPTION_CACHE_SAVED_EVENT, handle_saved);
    window.addEventListener(
      BLOCKED_SENDERS_CHANGED_EVENT,
      handle_blocked_changed,
    );
    document.addEventListener("visibilitychange", handle_visibility);

    return () => {
      if (poll_ref.current) clearInterval(poll_ref.current);
      window.removeEventListener(SUBSCRIPTION_CACHE_SAVED_EVENT, handle_saved);
      window.removeEventListener(
        BLOCKED_SENDERS_CHANGED_EVENT,
        handle_blocked_changed,
      );
      document.removeEventListener("visibilitychange", handle_visibility);
    };
  }, [load_cache, load_blocked]);

  useEffect(() => {
    const handle_external_unsub = (e: Event) => {
      const sender_email = (e as CustomEvent).detail?.sender_email;

      if (!sender_email || !vault || mutating_ref.current > 0) return;

      const current_subs = cache_ref.current?.subscriptions || subscriptions;
      const already_tracked = current_subs.some(
        (s) => s.sender_email === sender_email,
      );

      if (!already_tracked) return;

      const updated = current_subs.map((s) =>
        s.sender_email === sender_email
          ? {
              ...s,
              status: "unsubscribed" as const,
              unsubscribed_at: new Date().toISOString(),
            }
          : s,
      );

      cache_ref.current = with_subscriptions(cache_ref.current, updated);
      set_subscriptions(updated);
      save_subscription_cache(cache_ref.current, vault);
    };

    window.addEventListener(UNSUBSCRIBE_EVENT, handle_external_unsub);

    return () => {
      window.removeEventListener(UNSUBSCRIBE_EVENT, handle_external_unsub);
    };
  }, [subscriptions, vault]);

  const persist_cache = useCallback(async (): Promise<boolean> => {
    if (!cache_ref.current) return false;

    const saved = await save_subscription_cache(cache_ref.current, vault!);

    if (!saved) {
      show_toast(t("common.save_failed"), "error");
    }

    return saved;
  }, [vault, t]);

  const revert_sender = useCallback((sender_email: string) => {
    const reverted = (cache_ref.current?.subscriptions || []).map((s) =>
      s.sender_email === sender_email
        ? { ...s, status: "active" as const, unsubscribed_at: undefined }
        : s,
    );

    cache_ref.current = with_subscriptions(cache_ref.current, reverted);
    set_subscriptions(reverted);
  }, []);

  const unsubscribe_sender = useCallback(
    async (
      sender_email: string,
    ): Promise<"success" | "manual" | "failed" | "cancelled"> => {
      const current_subs = cache_ref.current?.subscriptions || subscriptions;
      const sub = current_subs.find((s) => s.sender_email === sender_email);

      if (!sub) {
        return "failed";
      }

      const unsub_info = unsubscribe_info_from_stored(sub);
      const confirm_kind =
        unsub_info.method === "one-click"
          ? "one_click"
          : unsub_info.method === "mailto"
            ? "mailto"
            : "url";
      const confirm_destination =
        unsub_info.method === "mailto"
          ? unsub_info.unsubscribe_mailto || ""
          : unsub_info.unsubscribe_link || "";

      const confirmed = await confirm_unsubscribe(
        confirm_kind,
        confirm_destination,
        sub.sender_name,
      );

      if (!confirmed) {
        return "cancelled";
      }

      mutating_ref.current++;

      const optimistic = current_subs.map((s) =>
        s.sender_email === sender_email
          ? {
              ...s,
              status: "unsubscribed" as const,
              unsubscribed_at: new Date().toISOString(),
            }
          : s,
      );

      cache_ref.current = with_subscriptions(cache_ref.current, optimistic);
      set_subscriptions(optimistic);

      try {
        const result = await perform_unsubscribe(
          sub.sender_email,
          sub.sender_name,
          unsub_info,
          build_listed_unsubscribe_delivery(sub.routing_token, sub.recipients),
          { skip_confirm: true },
        );

        if (result !== "api") {
          revert_sender(sender_email);
          end_mutation();
          show_toast(
            t(
              result === "failed"
                ? "mail.unsubscribe_not_confirmed"
                : "mail.unsubscribe_on_website",
            ),
            result === "failed" ? "error" : "info",
          );

          return "manual";
        }

        show_toast(t("mail.successfully_unsubscribed"), "success");
        await persist_cache();
        end_mutation();
        persist_unsubscribe(sub.sender_email, sub.sender_name, {
          unsubscribe_link: sub.unsubscribe_link,
          list_unsubscribe_header: sub.list_unsubscribe_header,
        });

        return "success";
      } catch (err) {
        if (err instanceof UnsubscribeError && err.code !== "cancelled") {
          show_toast(t(err.i18n_key), "error");
        } else if (!(err instanceof UnsubscribeError)) {
          show_toast(t("mail.unsubscribe_failed"), "error");
        }

        revert_sender(sender_email);
        end_mutation();

        return err instanceof UnsubscribeError && err.code === "cancelled"
          ? "cancelled"
          : "failed";
      }
    },
    [subscriptions, vault, t, persist_cache, revert_sender, end_mutation],
  );

  const apply_unsubscribed = useCallback((sender_emails: string[]) => {
    const targets = new Set(sender_emails);
    const unsubscribed_at = new Date().toISOString();
    const updated = (cache_ref.current?.subscriptions || []).map((s) =>
      targets.has(s.sender_email)
        ? { ...s, status: "unsubscribed" as const, unsubscribed_at }
        : s,
    );

    cache_ref.current = with_subscriptions(cache_ref.current, updated);
    set_subscriptions(updated);
  }, []);

  const bulk_unsubscribe = useCallback(
    async (
      sender_emails: string[],
      on_progress?: (done: number, total: number) => void,
      signal?: AbortSignal,
    ): Promise<BulkUnsubscribeSummary> => {
      const summary: BulkUnsubscribeSummary = {
        unsubscribed: [],
        needs_page: [],
        failed: [],
      };
      const total = sender_emails.length;

      if (total === 0) return summary;

      mutating_ref.current++;

      const current_subs = cache_ref.current?.subscriptions || subscriptions;
      const by_email = new Map(current_subs.map((s) => [s.sender_email, s]));
      const automatic: CachedSubscription[] = [];
      const outcome = new Map<string, keyof BulkUnsubscribeSummary>();
      let done = 0;
      let unsaved = 0;

      const settle = (
        sender_email: string,
        bucket: keyof BulkUnsubscribeSummary,
      ) => {
        outcome.set(sender_email, bucket);
        done++;
        on_progress?.(done, total);
      };

      const manual_bucket = (
        sub: CachedSubscription,
      ): keyof BulkUnsubscribeSummary =>
        get_manual_unsubscribe_url(unsubscribe_info_from_stored(sub))
          ? "needs_page"
          : "failed";

      try {
        for (const sender_email of sender_emails) {
          const sub = by_email.get(sender_email);

          if (!sub) {
            settle(sender_email, "failed");
            continue;
          }

          const info = unsubscribe_info_from_stored(sub);
          const can_run_automatically =
            (info.method === "one-click" && Boolean(info.unsubscribe_link)) ||
            Boolean(info.unsubscribe_mailto);

          if (can_run_automatically) {
            automatic.push(sub);
          } else {
            settle(sender_email, manual_bucket(sub));
          }
        }

        let next_index = 0;

        const run_worker = async () => {
          while (next_index < automatic.length && !signal?.aborted) {
            const sub = automatic[next_index++];
            let bucket: keyof BulkUnsubscribeSummary;

            try {
              const result = await execute_unsubscribe(
                unsubscribe_info_from_stored(sub),
                build_listed_unsubscribe_delivery(
                  sub.routing_token,
                  sub.recipients,
                ),
                { retry_on_rate_limit: true, signal },
              );

              bucket = result === "api" ? "unsubscribed" : manual_bucket(sub);
            } catch (caught) {
              ignore_error("hooks/use_subscriptions:bulk_unsubscribe", caught);
              bucket = manual_bucket(sub);
            }

            if (bucket === "unsubscribed" && mounted_ref.current) {
              apply_unsubscribed([sub.sender_email]);
              unsaved++;
              if (unsaved >= BULK_SAVE_EVERY) {
                unsaved = 0;
                await save_subscription_cache(cache_ref.current!, vault!);
              }
            }

            settle(sub.sender_email, bucket);
          }
        };

        await Promise.all(
          Array.from(
            { length: Math.min(BULK_CONCURRENCY, automatic.length) },
            run_worker,
          ),
        );

        if (unsaved > 0 && cache_ref.current) {
          await persist_cache();
        }

        for (const sender_email of sender_emails) {
          const bucket = outcome.get(sender_email);

          if (bucket) {
            summary[bucket].push(sender_email);
          } else {
            const sub = by_email.get(sender_email);

            summary[sub ? manual_bucket(sub) : "failed"].push(sender_email);
          }
        }

        void (async () => {
          for (const sender_email of summary.unsubscribed) {
            const sub = by_email.get(sender_email);

            if (!sub) continue;

            await persist_unsubscribe(sub.sender_email, sub.sender_name, {
              unsubscribe_link: sub.unsubscribe_link,
              list_unsubscribe_header: sub.list_unsubscribe_header,
            });
          }
        })();

        return summary;
      } finally {
        end_mutation();
      }
    },
    [subscriptions, vault, persist_cache, apply_unsubscribed, end_mutation],
  );

  const mark_unsubscribed = useCallback(
    async (sender_email: string): Promise<boolean> => {
      const current_subs = cache_ref.current?.subscriptions || subscriptions;
      const sub = current_subs.find((s) => s.sender_email === sender_email);

      if (!sub || !vault) return false;

      mutating_ref.current++;

      try {
        apply_unsubscribed([sender_email]);

        const saved = await persist_cache();

        if (!saved) {
          revert_sender(sender_email);

          return false;
        }

        persist_unsubscribe(sub.sender_email, sub.sender_name, {
          unsubscribe_link: sub.unsubscribe_link,
          list_unsubscribe_header: sub.list_unsubscribe_header,
        });

        return true;
      } finally {
        end_mutation();
      }
    },
    [
      subscriptions,
      vault,
      apply_unsubscribed,
      persist_cache,
      revert_sender,
      end_mutation,
    ],
  );

  const reactivate = useCallback(
    async (sender_email: string) => {
      mutating_ref.current++;

      try {
        const current_subs = cache_ref.current?.subscriptions || subscriptions;
        const previous_cache = cache_ref.current;
        const updated = current_subs.map((s) =>
          s.sender_email === sender_email
            ? { ...s, status: "active" as const, unsubscribed_at: undefined }
            : s,
        );

        cache_ref.current = with_subscriptions(cache_ref.current, updated);
        set_subscriptions(updated);

        const saved = await persist_cache();

        if (!saved) {
          cache_ref.current = previous_cache;
          set_subscriptions(current_subs);
        } else {
          persist_resubscribe(sender_email);
        }
      } finally {
        end_mutation();
      }
    },
    [subscriptions, persist_cache, end_mutation],
  );

  const delete_senders = useCallback(
    async (sender_emails: string[]): Promise<boolean> => {
      const targets = Array.from(new Set(sender_emails.filter(Boolean)));

      if (targets.length === 0 || !vault) return false;

      mutating_ref.current++;

      const previous_cache = cache_ref.current;
      const previous_subs = previous_cache?.subscriptions || subscriptions;

      try {
        const target_set = new Set(targets);
        const base = with_subscriptions(
          previous_cache,
          previous_subs.filter((s) => !target_set.has(s.sender_email)),
        );
        const next = with_deleted_senders(base, targets);

        cache_ref.current = next;
        set_subscriptions(next.subscriptions);

        const saved = await save_subscription_cache(next, vault);

        if (!saved) {
          cache_ref.current = previous_cache;
          set_subscriptions(previous_subs);
          show_toast(t("settings.delete_subscriptions_failed"), "error");

          return false;
        }

        for (let i = 0; i < targets.length; i += DELETE_BATCH_SIZE) {
          await delete_subscriptions_by_sender(
            targets.slice(i, i + DELETE_BATCH_SIZE),
          ).catch((caught) =>
            ignore_error("hooks/use_subscriptions:delete_senders", caught),
          );
        }

        show_toast(
          t("settings.subscriptions_deleted", { count: targets.length }),
          "success",
        );

        return true;
      } finally {
        end_mutation();
      }
    },
    [subscriptions, vault, t, end_mutation],
  );

  const visible_subscriptions = useMemo(
    () => without_blocked_senders(subscriptions, blocked_index),
    [subscriptions, blocked_index],
  );

  return {
    subscriptions: visible_subscriptions,
    is_loading: is_loading || !is_blocked_list_ready,
    unsubscribe: unsubscribe_sender,
    bulk_unsubscribe,
    mark_unsubscribed,
    reactivate,
    delete_senders,
  };
}
