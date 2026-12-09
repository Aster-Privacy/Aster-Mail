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
import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowPathIcon,
  CheckIcon,
  ChevronRightIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import {
  Input,
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
  Button,
  SettingNote,
} from "@aster/ui";

import {
  domain_tld,
  filter_results,
  has_whois_privacy,
  is_unchecked,
  sort_results,
  paginate,
  type results_filter,
  type results_sort,
} from "../domain_results_utils";

import {
  DomainPurchaseFlowProps,
  option_card_class,
  PurchaseView,
  RadioMark,
  TERMINAL_ORDER_STATUSES,
  TermsSentence,
  checkout_error_key,
  read_checkout_draft,
  write_checkout_draft,
} from "./shared";
import {
  SEARCH_DEBOUNCE_MS,
  SEARCH_MAX_GAP_RETRIES,
  classify_search_failure,
  search_start_delay,
  throttle_wait_ms,
} from "./search_pacing";
import {
  DomainNotOffered,
  DomainPriceTable,
  DomainSearchNotice,
  DomainSpotlight,
  HERO_BAND,
  HERO_PRICE,
  SearchResultsSkeleton,
} from "./results_table";

import { apply_input_transform } from "@/utils/input_transform";
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { CardBrandMarks } from "@/components/settings/billing/payment_brand_marks";
import { app_locale } from "@/utils/date_format";
import {
  TurnstileWidget,
  type TurnstileWidgetRef,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import {
  normalize_domain_input,
  search_purchasable_domains,
  create_domain_checkout,
  get_domain_order,
  format_domain_price,
  type DomainSearchResult,
  type DomainOrder,
} from "@/services/api/domains";
import type {} from "@/services/api/client";
import { checked_payment_url } from "@/lib/payment_url";
import { format_price, open_payment_url } from "@/services/api/billing";
import { open_external } from "@/utils/open_link";
import { is_tauri_env } from "@/services/api/client/helpers";
import { show_toast } from "@/components/toast/simple_toast";
import { ignore_error } from "@/lib/ignore_error";

const CENTERED_STATE =
  "flex flex-col items-center px-2 py-6 text-center @lg:py-8";
const PURCHASE_STEP_KEYS = [
  "settings.domain_purchase_step_choose",
  "settings.domain_purchase_step_checkout",
  "settings.domain_purchase_step_activate",
] as const;

function PurchaseSteps({
  current,
  label,
  t,
  centered = false,
}: {
  centered?: boolean;
  current: number;
  label: string;
  t: (key: (typeof PURCHASE_STEP_KEYS)[number]) => string;
}) {
  return (
    <ol
      aria-label={label}
      className={`mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] ${
        centered ? "justify-center" : ""
      }`}
      data-testid="domain-purchase-steps"
    >
      {PURCHASE_STEP_KEYS.map((key, index) => {
        const done = index < current;
        const active = index === current;

        return (
          <li
            key={key}
            aria-current={active ? "step" : undefined}
            className="flex items-center gap-2"
          >
            {index > 0 && (
              <span aria-hidden="true" className="text-txt-muted">
                /
              </span>
            )}
            <span
              className={
                active
                  ? "font-medium text-txt-primary"
                  : done
                    ? "text-txt-secondary"
                    : "text-txt-muted"
              }
            >
              {t(key)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

const DONE_DIVIDER =
  "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)";

function format_done_day(value: string): string {
  return new Date(value).toLocaleDateString(app_locale(), {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const STATE_DOMAIN =
  "mt-2 max-w-full break-all text-[28px] font-semibold leading-tight tracking-tight text-txt-primary";

export function DomainPurchaseFlow({
  initial_order_id,
  initial_query,
  on_done,
  on_purchased,
  on_create_address,
  on_manage,
  hide_hero = false,
}: DomainPurchaseFlowProps) {
  const { t } = use_i18n();
  const [leave_url, set_leave_url] = useState<string | null>(null);
  const restored_checkout = useRef(
    initial_order_id || initial_query ? null : read_checkout_draft(),
  );
  const [view, set_view] = useState<PurchaseView>(() => {
    if (initial_order_id) return "progress";

    return restored_checkout.current ? "confirm" : "search";
  });
  const [query, set_query_state] = useState(() => {
    if (initial_query) return initial_query;
    try {
      return sessionStorage.getItem("alias_domains_purchase_query") ?? "";
    } catch {
      return "";
    }
  });
  const set_query = (q: string) => {
    set_query_state(q);
    try {
      sessionStorage.setItem("alias_domains_purchase_query", q);
    } catch (caught) {
      ignore_error(
        "components/settings/aliases/domain_purchase_flow/flow:set_query",
        caught,
      );
    }
  };
  const [searching, set_searching] = useState(false);
  const [results, set_results] = useState<DomainSearchResult[]>([]);
  const [suggestions, set_suggestions] = useState<DomainSearchResult[]>([]);
  const [results_query, set_results_query] = useState("");
  const [filter, set_filter] = useState<results_filter>("all");
  const [sort] = useState<results_sort>("relevance");
  const [active_tld, set_active_tld] = useState<string | null>(null);
  const [max_price, set_max_price] = useState<number | null>(null);
  const [visible_count, set_visible_count] = useState(10);
  const [has_more_suggestions, set_has_more_suggestions] = useState(false);
  const [suggest_pages, set_suggest_pages] = useState(1);
  const [loading_more_suggestions, set_loading_more_suggestions] =
    useState(false);
  const [error, set_error] = useState<string | null>(null);
  const [throttled_until, set_throttled_until] = useState<number | null>(null);
  const [rate_limited, set_rate_limited] = useState(false);
  const [unavailable, set_unavailable] = useState(false);
  const [selected, set_selected] = useState<DomainSearchResult | null>(
    restored_checkout.current?.selected ?? null,
  );
  const [years, set_years] = useState(restored_checkout.current?.years ?? 1);
  const [auto_renew, set_auto_renew] = useState(false);
  const [buying, set_buying] = useState(false);
  const [order, set_order] = useState<DomainOrder | null>(null);
  const [order_id, set_order_id] = useState<string | null>(
    initial_order_id ?? null,
  );
  const [checkout_url, set_checkout_url] = useState<string | null>(null);
  const [poll_count, set_poll_count] = useState(0);
  const [captcha_token, set_captcha_token] = useState<string | null>(null);
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);
  const debounce_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const retry_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const query_ref = useRef("");
  const rate_limit_retries = useRef(0);
  const in_flight_ref = useRef(false);
  const pending_query_ref = useRef<string | null>(null);
  const last_started_ref = useRef<number | null>(null);
  const blocked_until_ref = useRef(0);
  const auto_retried_query_ref = useRef<string | null>(null);
  const pump_ref = useRef<() => void>(() => {});
  const purchased_notified = useRef(false);
  const turnstile_required = !!TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (initial_order_id) {
      set_order_id(initial_order_id);
      set_view("progress");
    }
  }, [initial_order_id]);

  useEffect(() => {
    if (view === "confirm" && selected) {
      write_checkout_draft({ selected, years });
    } else if (view !== "confirm") {
      write_checkout_draft(null);
    }
  }, [view, selected, years]);

  const note_throttled = useCallback(
    (response: Parameters<typeof throttle_wait_ms>[0]) => {
      const now = Date.now();
      const until = now + throttle_wait_ms(response, now);

      blocked_until_ref.current = Math.max(blocked_until_ref.current, until);
      set_throttled_until(blocked_until_ref.current);
    },
    [],
  );

  const execute_search = useCallback(
    async (trimmed: string) => {
      const is_current_search = () =>
        query_ref.current.trim() === trimmed &&
        (pending_query_ref.current === null ||
          pending_query_ref.current === trimmed);

      in_flight_ref.current = true;
      last_started_ref.current = Date.now();
      set_searching(true);
      set_error(null);
      set_rate_limited(false);
      set_unavailable(false);
      set_throttled_until(null);
      let response: Awaited<ReturnType<typeof search_purchasable_domains>>;

      try {
        response = await search_purchasable_domains(trimmed);
      } catch {
        in_flight_ref.current = false;
        if (is_current_search()) {
          set_searching(false);
          set_error(t("settings.domain_purchase_search_failed"));
        }
        pump_ref.current();

        return;
      }
      in_flight_ref.current = false;
      const kind = response.data ? null : classify_search_failure(response);

      if (kind === "throttled") note_throttled(response);
      const current = is_current_search();

      if (current) pending_query_ref.current = null;

      if (current && response.data) {
        rate_limit_retries.current = 0;
        set_results(response.data.results);
        set_suggestions(response.data.suggestions ?? []);
        set_has_more_suggestions(response.data.has_more_suggestions ?? false);
        set_suggest_pages(response.data.next_suggest_page ?? 1);
        set_results_query(trimmed);
        set_searching(false);
      } else if (current && kind === "throttled") {
        set_searching(false);
        set_rate_limited(true);
        if (auto_retried_query_ref.current !== trimmed) {
          auto_retried_query_ref.current = trimmed;
          pending_query_ref.current = trimmed;
        }
      } else if (
        current &&
        kind === "slow_down" &&
        rate_limit_retries.current < SEARCH_MAX_GAP_RETRIES
      ) {
        rate_limit_retries.current += 1;
        pending_query_ref.current = trimmed;
      } else if (current && kind === "slow_down") {
        rate_limit_retries.current = 0;
        set_searching(false);
        set_rate_limited(true);
      } else if (current) {
        rate_limit_retries.current = 0;
        set_searching(false);
        if (kind === "not_released") {
          set_unavailable(true);
          set_error(t("settings.domain_purchase_not_released"));
        } else {
          set_error(t("settings.domain_purchase_search_failed"));
        }
      }
      pump_ref.current();
    },
    [t, note_throttled],
  );

  const pump_search = useCallback(() => {
    if (in_flight_ref.current) return;
    const next = pending_query_ref.current;

    if (next === null) return;
    const delay = search_start_delay(
      Date.now(),
      last_started_ref.current,
      blocked_until_ref.current,
    );

    if (retry_ref.current) clearTimeout(retry_ref.current);
    retry_ref.current = null;
    if (blocked_until_ref.current > Date.now()) {
      set_searching(false);
      set_error(null);
      set_rate_limited(true);
      set_throttled_until(blocked_until_ref.current);
    }
    if (delay > 0) {
      retry_ref.current = setTimeout(() => {
        retry_ref.current = null;
        pump_ref.current();
      }, delay);

      return;
    }
    pending_query_ref.current = null;
    void execute_search(next);
  }, [execute_search]);

  pump_ref.current = pump_search;

  const run_search = useCallback(
    (q: string) => {
      const trimmed = q.trim();

      if (trimmed.length < 3) {
        pending_query_ref.current = null;
        if (retry_ref.current) clearTimeout(retry_ref.current);
        retry_ref.current = null;
        set_results([]);
        set_suggestions([]);
        set_has_more_suggestions(false);
        set_suggest_pages(1);
        set_results_query("");
        set_searching(false);

        return;
      }
      pending_query_ref.current = trimmed;
      if (Date.now() >= blocked_until_ref.current) set_searching(true);
      pump_search();
    },
    [pump_search],
  );

  useEffect(() => {
    if (view !== "search") return;
    query_ref.current = query;
    rate_limit_retries.current = 0;
    pending_query_ref.current = null;
    if (debounce_ref.current) clearTimeout(debounce_ref.current);
    if (retry_ref.current) clearTimeout(retry_ref.current);
    retry_ref.current = null;
    debounce_ref.current = setTimeout(
      () => run_search(query),
      SEARCH_DEBOUNCE_MS,
    );

    return () => {
      if (debounce_ref.current) clearTimeout(debounce_ref.current);
      if (retry_ref.current) clearTimeout(retry_ref.current);
      retry_ref.current = null;
    };
  }, [query, view, run_search]);

  useEffect(() => {
    if (throttled_until === null) return;
    const timer = setTimeout(
      () => set_throttled_until(null),
      Math.max(0, throttled_until - Date.now()),
    );

    return () => clearTimeout(timer);
  }, [throttled_until]);

  useEffect(() => {
    if (view !== "progress" || !order_id) return;
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | null = null;
    const poll = async () => {
      try {
        const response = await get_domain_order(order_id);

        if (cancelled) return;
        if (response.data) {
          set_order(response.data);
          if (
            response.data.status === "complete" &&
            !purchased_notified.current
          ) {
            purchased_notified.current = true;
            on_purchased();
          }
          if (TERMINAL_ORDER_STATUSES.has(response.data.status) && timer) {
            clearInterval(timer);
            timer = null;
          }
        }
      } catch {
        return;
      }
    };

    poll();
    timer = setInterval(() => {
      set_poll_count((c) => c + 1);
      poll();
    }, 3000);

    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [view, order_id, on_purchased]);

  const handle_buy = async () => {
    if (!selected) return;
    set_buying(true);
    set_error(null);
    try {
      const response = await create_domain_checkout(
        selected.domain,
        years,
        captcha_token ?? undefined,
        auto_renew,
      );

      const next_checkout_url = checked_payment_url(
        response.data?.checkout_url,
      );

      if (response.data && next_checkout_url) {
        write_checkout_draft(null);
        try {
          sessionStorage.setItem(
            "aster_pending_domain_order",
            response.data.order_id,
          );
          sessionStorage.removeItem("alias_domains_purchase_query");
        } catch (caught) {
          ignore_error(
            "components/settings/aliases/domain_purchase_flow/flow:handle_buy",
            caught,
          );
        }
        await open_payment_url(next_checkout_url);
        if (is_tauri_env()) {
          set_checkout_url(next_checkout_url);
          set_order_id(response.data.order_id);
          set_order(null);
          set_view("progress");
          set_buying(false);
        }
      } else {
        set_error(t(checkout_error_key(response.code, response.server_code)));
        set_captcha_token(null);
        turnstile_ref.current?.reset();
        set_buying(false);
      }
    } catch {
      set_error(t("settings.domain_purchase_error"));
      set_captcha_token(null);
      turnstile_ref.current?.reset();
      set_buying(false);
    }
  };

  const progress_steps: { key: string; label: string }[] = [
    { key: "paid", label: t("settings.domain_purchase_step_payment") },
    {
      key: "registering",
      label: t("settings.domain_purchase_step_registering"),
    },
    { key: "configuring_dns", label: t("settings.domain_purchase_step_dns") },
    { key: "activating", label: t("settings.domain_purchase_step_activating") },
    { key: "complete", label: t("settings.domain_purchase_step_done") },
  ];

  const status = order?.status ?? "paid";
  const awaiting_payment = status === "pending_payment";
  const step_index =
    status === "complete"
      ? progress_steps.length
      : Math.max(
          progress_steps.findIndex((s) => s.key === status),
          status === "awaiting_funds" ? 1 : 0,
        );
  const failed =
    status === "refund_pending" || status === "refunded" || status === "failed";
  const closed = status === "expired" || status === "lapsed";
  const slow = poll_count > 20 && status !== "complete" && !failed && !closed;
  const complete = status === "complete" && order !== null;

  const selected_total =
    selected?.price_cents != null
      ? selected.price_cents +
        (selected.renewal_price_cents ?? selected.price_cents) *
          Math.max(0, years - 1)
      : null;
  const showing_stale = searching && results_query !== query.trim();
  const active_search = query.trim().length >= 3;
  const has_rows = results.length > 0 || suggestions.length > 0;
  const filtered_results = useMemo(
    () =>
      sort_results(
        filter_results(results, filter, active_tld, max_price),
        sort,
      ),
    [results, filter, active_tld, max_price, sort],
  );
  const visible_results = paginate(filtered_results, visible_count);
  const has_unchecked = results.some((r) => is_unchecked(r));
  const query_has_tld = results_query.includes(".");
  const exact_result = query_has_tld
    ? (visible_results.find((r) => r.domain === results_query) ?? null)
    : (visible_results[0] ?? null);
  const other_results = exact_result
    ? visible_results.filter((r) => r.domain !== exact_result.domain)
    : visible_results;
  const tld_not_offered =
    query_has_tld && results.length > 0 && exact_result === null;

  useEffect(() => {
    set_filter("all");
    set_active_tld(null);
    set_max_price(null);
    set_visible_count(10);
  }, [results_query]);

  const load_more_suggestions = async () => {
    const trimmed = results_query;

    if (!trimmed || loading_more_suggestions) return;
    if (Date.now() < blocked_until_ref.current) {
      show_toast(t("settings.domain_purchase_search_rate_limited"), "error");

      return;
    }
    set_loading_more_suggestions(true);
    try {
      const delay = search_start_delay(
        Date.now(),
        last_started_ref.current,
        blocked_until_ref.current,
      );

      if (delay > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
      last_started_ref.current = Date.now();
      const response = await search_purchasable_domains(trimmed, suggest_pages);

      if (!response.data && classify_search_failure(response) === "throttled") {
        note_throttled(response);
      }
      if (query_ref.current.trim() !== trimmed) return;
      if (response.data) {
        const incoming = response.data.suggestions ?? [];

        set_suggestions((prev) => {
          const seen = new Set(prev.map((s) => s.domain));

          return [...prev, ...incoming.filter((s) => !seen.has(s.domain))];
        });
        set_suggest_pages(response.data.next_suggest_page ?? suggest_pages + 1);
        set_has_more_suggestions(response.data.has_more_suggestions ?? false);
      } else if (classify_search_failure(response) === "throttled") {
        show_toast(t("settings.domain_purchase_search_rate_limited"), "error");
      } else {
        show_toast(t("settings.domain_purchase_search_failed"), "error");
      }
    } catch (caught) {
      show_toast(t("settings.domain_purchase_search_failed"), "error");
      ignore_error(
        "components/settings/aliases/domain_purchase_flow/flow:load_more_suggestions",
        caught,
      );
    } finally {
      set_loading_more_suggestions(false);
    }
  };

  const leave_modal = (
    <ConfirmationModal
      confirm_text={t("common.continue")}
      is_open={!!leave_url}
      message={t("settings.domain_purchase_leave_message", {
        host: (() => {
          try {
            return leave_url ? new URL(leave_url).host : "";
          } catch {
            return "";
          }
        })(),
      })}
      on_cancel={() => set_leave_url(null)}
      on_confirm={() => {
        if (leave_url) open_external(leave_url);
        set_leave_url(null);
      }}
      title={t("settings.domain_purchase_leave_title")}
      variant="info"
    />
  );

  const select_result = (result: DomainSearchResult) => {
    set_selected(result);
    set_error(null);
    set_view("confirm");
  };

  if (view === "progress") {
    return (
      <div className="mx-auto w-full max-w-[600px]">
        {!failed && !closed && (
          <PurchaseSteps
            current={awaiting_payment ? 1 : 2}
            label={t("settings.domain_purchase_steps_label")}
            t={t}
          />
        )}
        <Island
          className="mx-auto w-full max-w-[600px]"
          data-testid="domain-purchase-progress"
          padding="lg"
        >
          {failed || closed ? (
            <div className={CENTERED_STATE}>
              <p className="text-[13px] font-medium text-[var(--color-warning)]">
                {order?.domain}
              </p>
              <p className="mt-2 max-w-[48ch] text-sm text-txt-primary">
                {closed
                  ? status === "lapsed"
                    ? t("settings.domain_purchase_order_lapsed")
                    : t("settings.domain_purchase_order_expired")
                  : t("settings.domain_purchase_refunded")}
              </p>
              <div className="mt-6">
                <Button variant="outline" onClick={on_done}>
                  {t("common.close")}
                </Button>
              </div>
            </div>
          ) : complete && order ? (
            <motion.div
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              data-testid="domain-purchase-done"
              initial={{ opacity: 0, transform: "translateY(4px)" }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-success)]">
                <CheckIcon aria-hidden="true" className="h-4 w-4" />
                {t("settings.domain_purchase_step_done")}
              </p>
              <h2 className="mt-2 break-all text-[28px] font-semibold leading-tight tracking-tight text-txt-primary">
                {order.domain}
              </h2>
              <p className="mt-2 max-w-[52ch] text-sm text-txt-secondary">
                {t("settings.domain_purchase_done_note")}
              </p>

              <dl
                className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 py-4 @lg:grid-cols-3"
                style={{ borderTop: DONE_DIVIDER, borderBottom: DONE_DIVIDER }}
              >
                {order.expires_at && (
                  <div>
                    <dt className="text-[12px] text-txt-muted">
                      {t("settings.domain_purchase_manage_expires")}
                    </dt>
                    <dd className="mt-0.5 text-[14px] font-medium text-txt-primary">
                      {format_done_day(order.expires_at)}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-[12px] text-txt-muted">
                    {t("settings.domain_purchase_manage_term")}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium text-txt-primary">
                    {order.years === 1
                      ? t("settings.domain_purchase_one_year")
                      : t("settings.domain_purchase_n_years", {
                          count: order.years,
                        })}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-txt-muted">
                    {t("settings.domain_purchase_manage_paid")}
                  </dt>
                  <dd className="mt-0.5 text-[14px] font-medium tabular-nums text-txt-primary">
                    {format_price(order.price_cents, order.currency)}
                  </dd>
                </div>
              </dl>

              <h3 className="mt-6 text-[13px] font-semibold text-txt-primary">
                {t("settings.domain_purchase_done_next")}
              </h3>
              <ul className="mt-2">
                {[
                  on_create_address && {
                    key: "address",
                    title: t("settings.domain_purchase_create_first_address"),
                    hint: t("settings.domain_purchase_done_address_hint", {
                      domain: order.domain,
                    }),
                    action: on_create_address,
                  },
                  on_manage && {
                    key: "dns",
                    title: t("settings.domain_purchase_manage_dns"),
                    hint: t("settings.domain_purchase_done_dns_hint"),
                    action: () => on_manage(order.id, "dns"),
                  },
                  on_manage && {
                    key: "registration",
                    title: t("settings.domain_purchase_done_registration"),
                    hint: t("settings.domain_purchase_done_registration_hint"),
                    action: () => on_manage(order.id, "registration"),
                  },
                ]
                  .filter(
                    (
                      step,
                    ): step is {
                      key: string;
                      title: string;
                      hint: string;
                      action: () => void;
                    } => !!step,
                  )
                  .map((step, index) => (
                    <li
                      key={step.key}
                      style={{ borderTop: index > 0 ? DONE_DIVIDER : "none" }}
                    >
                      <button
                        className="group -mx-2 flex w-[calc(100%+16px)] items-center gap-3 rounded-[var(--aster-radius-control)] px-2 py-3 text-start outline-none transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--aster-field-hover)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-[var(--accent-color)]"
                        data-testid={`domain-purchase-next-${step.key}`}
                        type="button"
                        onClick={step.action}
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-medium text-txt-primary">
                            {step.title}
                          </span>
                          <span className="mt-0.5 block text-[12.5px] text-txt-muted">
                            {step.hint}
                          </span>
                        </span>
                        <ChevronRightIcon
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-txt-muted transition-colors group-hover:text-txt-primary"
                        />
                      </button>
                    </li>
                  ))}
              </ul>

              <p className="mt-4 text-xs leading-relaxed text-txt-muted">
                {t("settings.domain_purchase_done_warmup")}
              </p>
              <div className="mt-6 flex justify-end">
                <Button variant="secondary" onClick={on_done}>
                  {t("common.done")}
                </Button>
              </div>
            </motion.div>
          ) : !order ? (
            <div
              aria-busy="true"
              className="flex min-h-[180px] items-center justify-center"
              role="status"
            >
              <Spinner className="text-txt-muted" size="md" />
            </div>
          ) : awaiting_payment ? (
            <div className={CENTERED_STATE}>
              <p className="text-[13px] font-medium text-[var(--color-warning)]">
                {t("settings.domain_purchase_purchased_awaiting")}
              </p>
              <p className={STATE_DOMAIN}>{order.domain}</p>
              <p className="mt-3 max-w-[48ch] text-sm text-txt-secondary">
                {t("settings.domain_purchase_awaiting_note")}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                {checkout_url && (
                  <Button
                    variant="depth"
                    onClick={() => void open_payment_url(checkout_url)}
                  >
                    {t("settings.domain_purchase_open_checkout")}
                  </Button>
                )}
                <Button
                  variant={checkout_url ? "outline" : "depth"}
                  onClick={() => {
                    set_query(order.domain);
                    set_order(null);
                    set_checkout_url(null);
                    set_view("search");
                  }}
                >
                  {t("settings.domain_purchase_complete_cta")}
                </Button>
                <Button variant="ghost" onClick={on_done}>
                  {t("common.close")}
                </Button>
              </div>
            </div>
          ) : (
            <div className={CENTERED_STATE}>
              <p className="text-[13px] font-medium text-[var(--accent-color)]">
                {t("settings.domain_purchase_setting_up_label")}
              </p>
              <p className={STATE_DOMAIN}>{order.domain}</p>
              <p className="mt-3 max-w-[48ch] text-sm text-txt-secondary">
                {t("settings.domain_purchase_progress_note")}
              </p>
              <ol className="mt-6 space-y-0.5 text-start">
                {progress_steps.map((step, i) => {
                  const done = i < step_index;
                  const active = i === step_index;

                  return (
                    <li
                      key={step.key}
                      aria-current={active ? "step" : undefined}
                      className="flex items-center gap-3 py-2"
                    >
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center">
                        {done ? (
                          <CheckIcon
                            className="h-4 w-4 text-[var(--color-success)]"
                            strokeWidth={2.5}
                          />
                        ) : active ? (
                          <Spinner
                            className="text-[var(--accent-color)]"
                            size="sm"
                          />
                        ) : (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]" />
                        )}
                      </span>
                      <span
                        className={`text-sm ${
                          done
                            ? "text-txt-secondary"
                            : active
                              ? "font-medium text-txt-primary"
                              : "text-txt-muted"
                        }`}
                      >
                        {step.label}
                      </span>
                    </li>
                  );
                })}
              </ol>
              {slow && (
                <p className="mt-4 max-w-[48ch] text-xs text-txt-muted">
                  {t("settings.domain_purchase_slow_note")}
                </p>
              )}
            </div>
          )}
        </Island>
      </div>
    );
  }

  if (view === "confirm" && selected) {
    const year_total = (count: number) =>
      selected.price_cents != null
        ? selected.price_cents +
          (selected.renewal_price_cents ?? selected.price_cents) *
            Math.max(0, count - 1)
        : null;
    const renewal_price = format_domain_price(
      selected.renewal_price_cents ?? selected.price_cents,
      selected.currency,
    );
    const renew_date = (() => {
      const date = new Date();

      date.setFullYear(date.getFullYear() + years);

      return date.toLocaleDateString(app_locale(), {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    })();
    const whois_included = has_whois_privacy(selected);
    const summary_line = (label: string, value: string) => (
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="text-txt-muted">{label}</span>
        <span className="text-end tabular-nums text-txt-primary">{value}</span>
      </div>
    );

    return (
      <div className="max-w-[1040px]" data-testid="domain-purchase-checkout">
        <PurchaseSteps
          current={1}
          label={t("settings.domain_purchase_steps_label")}
          t={t}
        />
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-[var(--color-success)]">
              {t("settings.domain_purchase_status_available")}
            </p>
            <p className="mt-1 break-all text-[28px] font-semibold leading-tight tracking-tight text-txt-primary">
              {selected.domain}
            </p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              set_view("search");
              set_error(null);
            }}
          >
            {t("settings.domain_purchase_change_name")}
          </Button>
        </div>

        <div className="grid items-start gap-6 @3xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <IslandSections>
              <IslandSection
                bare
                description={
                  selected.price_cents != null &&
                  (selected.renewal_price_cents ?? selected.price_cents) !==
                    selected.price_cents
                    ? t("settings.domain_purchase_first_year_then", {
                        price: renewal_price,
                      })
                    : t("settings.domain_purchase_renews_at", {
                        price: renewal_price,
                      })
                }
                title={t("settings.domain_purchase_years")}
              >
                <div
                  aria-label={t("settings.domain_purchase_years")}
                  className="grid grid-cols-1 gap-2 @lg:grid-cols-3"
                  role="radiogroup"
                >
                  {[1, 2, 3].map((y) => {
                    const active = years === y;
                    const total = year_total(y);

                    return (
                      <button
                        key={y}
                        aria-checked={active}
                        className={option_card_class(active)}
                        data-testid="domain-period-option"
                        role="radio"
                        type="button"
                        onClick={() => set_years(y)}
                      >
                        <span className="flex w-full items-center justify-between gap-3">
                          <span className="text-[15px] font-semibold leading-6 text-txt-primary">
                            {y === 1
                              ? t("settings.domain_purchase_one_year")
                              : t("settings.domain_purchase_n_years", {
                                  count: y,
                                })}
                          </span>
                          <RadioMark checked={active} />
                        </span>
                        <span className={`mt-3 block ${HERO_PRICE}`}>
                          {total !== null
                            ? format_domain_price(total, selected.currency)
                            : "\u00a0"}
                        </span>
                        <span className="mt-0.5 block text-[12.5px] leading-5 tabular-nums text-txt-muted">
                          {total !== null
                            ? t("settings.domain_purchase_per_year", {
                                price: format_domain_price(
                                  Math.round(total / y),
                                  selected.currency,
                                ),
                              })
                            : "\u00a0"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </IslandSection>

              <IslandSection
                divided
                title={t("settings.domain_purchase_summary_included")}
              >
                <IslandRow
                  description={
                    whois_included
                      ? t("settings.domain_purchase_included_privacy_desc")
                      : t("settings.domain_purchase_whois_public_notice", {
                          tld: domain_tld(selected.domain),
                        })
                  }
                  label={t("settings.domain_purchase_summary_whois")}
                  value={
                    whois_included
                      ? t("settings.domain_purchase_summary_included")
                      : t("settings.domain_purchase_summary_not_available")
                  }
                />
                <IslandRow
                  description={t("settings.domain_purchase_included_dns_desc")}
                  label={t("settings.domain_purchase_summary_dns")}
                  value={t("settings.domain_purchase_summary_included")}
                />
              </IslandSection>

              <IslandSection
                divided
                title={t("settings.domain_purchase_renewal_heading")}
              >
                <IslandRow
                  description={t("settings.domain_purchase_auto_renew_hint")}
                  label={t("settings.domain_purchase_auto_renew_label")}
                  toggle={{
                    checked: auto_renew,
                    on_change: set_auto_renew,
                    aria_label: t("settings.domain_purchase_auto_renew_label"),
                  }}
                />
              </IslandSection>

              <IslandSection
                divided
                title={t("settings.domain_purchase_pay_with")}
              >
                <IslandRow
                  description={t("settings.domain_purchase_card_note")}
                  label={t("settings.domain_purchase_pay_card")}
                  trailing={<CardBrandMarks />}
                />
              </IslandSection>
            </IslandSections>
          </div>

          <aside className="min-w-0 @3xl:sticky @3xl:top-4">
            <Island
              className="flow-root"
              data-testid="domain-order-summary"
              padding="none"
            >
              <div className={`${HERO_BAND} !px-3 @lg:!px-3`}>
                <div className="min-w-0">
                  <h4 className="text-[13px] leading-5 text-txt-muted">
                    {t("settings.domain_purchase_order_summary")}
                  </h4>
                  <p className="break-all text-[17px] font-semibold leading-6 text-txt-primary">
                    {selected.domain}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-4">
                <div className="space-y-2">
                  {summary_line(
                    t("settings.domain_purchase_years_line", { count: years }),
                    format_domain_price(selected_total, selected.currency),
                  )}
                  {summary_line(
                    t("settings.domain_purchase_summary_whois"),
                    whois_included
                      ? t("settings.domain_purchase_summary_included")
                      : t("settings.domain_purchase_summary_not_available"),
                  )}
                  {summary_line(
                    t("settings.domain_purchase_summary_dns"),
                    t("settings.domain_purchase_summary_included"),
                  )}
                </div>
                <div className="mt-4 border-t border-[var(--aster-island-divider,var(--border-secondary))] pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] font-medium text-txt-primary">
                      {t("settings.domain_purchase_total_today")}
                    </span>
                    <span className={HERO_PRICE}>
                      {format_domain_price(selected_total, selected.currency)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-snug text-txt-muted">
                    {auto_renew
                      ? t("settings.domain_purchase_renews_on", {
                          date: renew_date,
                          price: renewal_price,
                        })
                      : t("settings.domain_purchase_expires_on", {
                          date: renew_date,
                          price: renewal_price,
                        })}
                  </p>
                </div>

                {turnstile_required && (
                  <div className="mt-4 flex origin-top justify-center">
                    <TurnstileWidget
                      ref={turnstile_ref}
                      on_expire={() => set_captcha_token(null)}
                      on_verify={set_captcha_token}
                    />
                  </div>
                )}

                {error && (
                  <div className="mt-4">
                    <SettingNote tone="warning">{error}</SettingNote>
                  </div>
                )}

                <Button
                  className="mt-4 w-full"
                  disabled={buying || (turnstile_required && !captcha_token)}
                  is_loading={buying}
                  size="lg"
                  variant="depth"
                  onClick={handle_buy}
                >
                  {t("settings.domain_purchase_buy", {
                    price: format_domain_price(
                      selected_total,
                      selected.currency,
                    ),
                  })}
                </Button>
                <div className="mt-3">
                  <TermsSentence on_external={set_leave_url} />
                </div>
              </div>
            </Island>
          </aside>
        </div>

        {leave_modal}
      </div>
    );
  }

  const included_items = [
    {
      title: t("settings.domain_purchase_summary_whois"),
      description: t("settings.domain_purchase_included_privacy_desc"),
    },
    {
      title: t("settings.domain_purchase_summary_dns"),
      description: t("settings.domain_purchase_included_dns_desc"),
    },
    {
      title: t("settings.domain_purchase_included_addresses_title"),
      description: t("settings.domain_purchase_included_addresses_desc"),
    },
    {
      title: t("settings.domain_purchase_renewal_heading"),
      description: t("settings.domain_purchase_included_renewal_desc"),
    },
  ];

  const table_footer = (
    <>
      {filtered_results.length > visible_count && (
        <div className="flex justify-center px-4 py-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => set_visible_count((c) => c + 10)}
          >
            {t("settings.domain_purchase_show_more")}
          </Button>
        </div>
      )}
    </>
  );

  return (
    <div className={hide_hero ? "w-full" : "mx-auto w-full max-w-[720px]"}>
      <PurchaseSteps
        centered={!active_search && !hide_hero}
        current={0}
        label={t("settings.domain_purchase_steps_label")}
        t={t}
      />
      {!active_search && !hide_hero && (
        <div className="mb-8 pt-4 text-center @lg:pt-10">
          <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-txt-primary @lg:text-[34px]">
            {t("settings.domain_purchase_hero_title")}
          </h1>
          <p className="mx-auto mt-3 max-w-[46ch] text-[15px] text-txt-secondary">
            {t("settings.domain_purchase_hero_sub")}
          </p>
        </div>
      )}
      <div className="relative">
        <MagnifyingGlassIcon className="absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-txt-muted" />
        <Input
          autoFocus
          aria-label={t("settings.domain_purchase_search_placeholder")}
          className="ps-11 pe-11"
          placeholder={t("settings.domain_purchase_search_placeholder")}
          size="xl"
          value={query}
          onChange={(e) =>
            set_query(apply_input_transform(e.target, (v) => v.toLowerCase()))
          }
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text");
            const cleaned = normalize_domain_input(pasted);

            if (!cleaned || cleaned === pasted) return;
            const target = e.currentTarget;
            const start = target.selectionStart ?? query.length;
            const end = target.selectionEnd ?? query.length;

            e.preventDefault();
            set_query(
              `${query.slice(0, start)}${cleaned}${query.slice(end)}`.slice(
                0,
                253,
              ),
            );
          }}
        />
        {searching && (
          <Spinner
            className="absolute end-4 top-1/2 -translate-y-1/2 text-txt-muted"
            size="sm"
          />
        )}
      </div>
      <p
        className={`mt-2.5 px-1 text-xs text-txt-muted ${
          active_search || hide_hero ? "" : "text-center"
        }`}
      >
        {t("settings.domain_purchase_search_hint")}
      </p>

      {active_search && (
        <div className="mt-8 min-h-[420px]" data-testid="domain-search-results">
          {error ? (
            <DomainSearchNotice
              action={
                !unavailable && throttled_until === null ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => run_search(query)}
                  >
                    <ArrowPathIcon className="h-4 w-4" />
                    {t("settings.domain_purchase_retry")}
                  </Button>
                ) : undefined
              }
              role="alert"
              title={error}
            />
          ) : rate_limited && !has_rows ? (
            <DomainSearchNotice
              role="status"
              title={t("settings.domain_purchase_search_rate_limited")}
            />
          ) : !has_rows ? (
            searching || !results_query ? (
              <SearchResultsSkeleton />
            ) : (
              <DomainSearchNotice
                hint={t("settings.domain_purchase_no_results_hint")}
                role="status"
                title={t("settings.domain_purchase_no_results")}
              />
            )
          ) : (
            <div
              className={`space-y-8 transition-opacity ${
                showing_stale ? "opacity-50" : "opacity-100"
              }`}
            >
              {rate_limited && (
                <SettingNote tone="warning">
                  {t("settings.domain_purchase_search_rate_limited")}
                </SettingNote>
              )}
              {!rate_limited && has_unchecked && (
                <SettingNote tone="warning">
                  {t("settings.domain_purchase_unchecked_hint")}
                </SettingNote>
              )}
              {exact_result ? (
                <DomainSpotlight
                  on_select={select_result}
                  result={exact_result}
                />
              ) : (
                tld_not_offered && (
                  <DomainNotOffered
                    domain={results_query}
                    label={t("settings.domain_purchase_not_offered")}
                    note={t("settings.domain_purchase_tld_not_offered", {
                      tld: domain_tld(results_query),
                    })}
                  />
                )
              )}
              {other_results.length > 0 && (
                <DomainPriceTable
                  footer={table_footer}
                  label={t("settings.domain_purchase_other_endings")}
                  on_select={select_result}
                  results={other_results}
                />
              )}
              {results.length > 0 && filtered_results.length === 0 && (
                <Island padding="lg">
                  <p className="text-sm text-txt-muted">
                    {t("settings.domain_purchase_no_results")}
                  </p>
                </Island>
              )}
              {(suggestions.length > 0 || has_more_suggestions) &&
                active_tld === null && (
                  <DomainPriceTable
                    footer={
                      has_more_suggestions ? (
                        <div className="flex justify-center px-4 py-2">
                          <Button
                            disabled={loading_more_suggestions}
                            is_loading={loading_more_suggestions}
                            size="sm"
                            variant="ghost"
                            onClick={load_more_suggestions}
                          >
                            {t("settings.domain_purchase_more_suggestions")}
                          </Button>
                        </div>
                      ) : undefined
                    }
                    label={t("settings.domain_purchase_try_instead")}
                    on_select={select_result}
                    results={suggestions}
                  />
                )}
            </div>
          )}
        </div>
      )}

      {!active_search && (
        <div className={hide_hero ? "mt-8" : "mt-14"}>
          <IslandSection
            divided
            title={t("settings.domain_purchase_included_heading")}
          >
            {included_items.map((item) => (
              <IslandRow
                key={item.title}
                description={item.description}
                label={item.title}
              />
            ))}
          </IslandSection>
        </div>
      )}
      {leave_modal}
    </div>
  );
}
