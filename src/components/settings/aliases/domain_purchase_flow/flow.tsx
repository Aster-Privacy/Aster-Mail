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
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type ChangeEvent,
} from "react";
import {
  ArrowPathIcon,
  ArrowsUpDownIcon,
  AtSymbolIcon,
  CheckIcon,
  ChevronDownIcon,
  CreditCardIcon,
  InformationCircleIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  ServerStackIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  Input,
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
  Button,
  Checkbox,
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
  FLOATING_ROW_CLASS,
  DomainPurchaseFlowProps,
  option_card_class,
  PurchaseView,
  RadioMark,
  TERMINAL_ORDER_STATUSES,
  TermsSentence,
  checkout_error_key,
  clean_tld,
  clear_pending_order,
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
  AvailabilityLine,
  DomainName,
  DomainSearchNotice,
  HERO_PRICE,
  PriceWithUnit,
} from "./results_table";
import {
  cart_limit,
  cart_total,
  item_total as item_total_cents,
  read_cart,
  toggle_cart_item,
  write_cart,
} from "./cart";
import {
  CartPopover,
  DomainResultRow,
  LandingItem,
  LandingSection,
  TldPriceLinks,
  TldPriceTable,
} from "./domain_rows";
import { DomainsWordmark } from "./domains_wordmark";
import { QUERY_KEY } from "./purchase_storage";
import { AfterPaySteps, DomainFaq, DomainSpecSheet } from "./checkout_details";
import {
  ExactResultPanel,
  ResultsAside,
  SearchingResults,
  preview_domains,
} from "./search_results";

import { apply_input_transform } from "@/utils/input_transform";
import { Spinner } from "@/components/ui/spinner";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { CardBrandMarks } from "@/components/settings/billing/payment_brand_marks";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { format_registry_day } from "@/components/settings/aliases/registry_date";
import {
  TurnstileWidget,
  type TurnstileWidgetRef,
  TURNSTILE_SITE_KEY,
} from "@/components/auth/turnstile_widget";
import {
  normalize_domain_input,
  search_purchasable_domains,
  create_domain_checkout,
  create_domain_bulk_checkout,
  get_domain_order,
  get_domain_price_list,
  format_domain_price,
  type DomainSearchResult,
  type DomainOrder,
  type TldPriceEntry,
} from "@/services/api/domains";
import type {} from "@/services/api/client";
import { checked_payment_url } from "@/lib/payment_url";
import { open_payment_url } from "@/services/api/billing";
import { open_external } from "@/utils/open_link";
import { is_tauri_env } from "@/services/api/client/helpers";
import { show_toast } from "@/components/toast/simple_toast";
import { ignore_error } from "@/lib/ignore_error";

const TLD_PATTERN = /^[a-z0-9][a-z0-9-]{0,22}[a-z0-9]$/;

function is_price_entry(value: unknown): value is TldPriceEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  const cents = (n: unknown) =>
    typeof n === "number" && Number.isInteger(n) && n > 0 && n < 10_000_000;

  return (
    typeof entry.tld === "string" &&
    TLD_PATTERN.test(entry.tld) &&
    cents(entry.price_cents) &&
    cents(entry.renewal_price_cents) &&
    typeof entry.currency === "string" &&
    /^[A-Z]{3}$/i.test(entry.currency)
  );
}

const POPULAR_TLDS = ["com", "net", "org", "io", "co", "me", "xyz", "app"];

const MAX_PRICE_STEPS = [1000, 2000, 5000, 10000];

const SORT_OPTIONS: { value: results_sort; key: string }[] = [
  { value: "relevance", key: "settings.domain_purchase_sort_relevance" },
  { value: "price_low", key: "settings.domain_purchase_sort_price_low" },
  { value: "price_high", key: "settings.domain_purchase_sort_price_high" },
  { value: "az", key: "settings.domain_purchase_sort_az" },
  { value: "discount", key: "settings.domain_purchase_sort_discount" },
];

const PURCHASE_STEP_KEYS = [
  "settings.domain_purchase_step_choose",
  "settings.domain_purchase_step_checkout",
  "settings.domain_purchase_step_activate",
] as const;

function PurchaseSteps({
  current,
  label,
  t,
}: {
  current: number;
  label: string;
  t: (key: (typeof PURCHASE_STEP_KEYS)[number]) => string;
}) {
  return (
    <ol
      aria-label={label}
      className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]"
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

function AccentTitle({ text, accent }: { text: string; accent: string }) {
  const at = accent ? text.indexOf(accent) : -1;

  if (at < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, at)}
      <span className="text-[#2563eb]" data-testid="domain-hero-accent">
        {accent}
      </span>
      {text.slice(at + accent.length)}
    </>
  );
}

export function DomainPurchaseFlow({
  initial_order_id,
  initial_query,
  initial_tld,
  on_done,
  on_purchased,
  on_create_address,
  on_manage,
}: DomainPurchaseFlowProps) {
  const { t } = use_i18n();
  const [leave_url, set_leave_url] = useState<string | null>(null);
  const restored_checkout = useRef(
    initial_order_id || initial_query || initial_tld
      ? null
      : read_checkout_draft(),
  );
  const [view, set_view] = useState<PurchaseView>(() => {
    if (initial_order_id) return "progress";

    return restored_checkout.current ? "confirm" : "search";
  });
  const [query, set_query_state] = useState(() => {
    if (initial_query) return initial_query;
    try {
      return sessionStorage.getItem(QUERY_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const set_query = (q: string) => {
    set_query_state(q);
    try {
      sessionStorage.setItem(QUERY_KEY, q);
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
  const [sort, set_sort] = useState<results_sort>("relevance");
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
  const [invalid_input, set_invalid_input] = useState(false);
  const [checkout_items, set_checkout_items] = useState<DomainSearchResult[]>(
    restored_checkout.current?.items ?? [],
  );
  const [cart, set_cart] = useState<DomainSearchResult[]>(() =>
    initial_order_id ? [] : read_cart(),
  );
  const [price_list, set_price_list] = useState<TldPriceEntry[]>([]);
  const [cart_max, set_cart_max] = useState(1);
  const [hint_tld, set_hint_tld] = useState<string | null>(() =>
    clean_tld(initial_tld),
  );
  const input_ref = useRef<HTMLInputElement>(null);
  const [years, set_years] = useState(restored_checkout.current?.years ?? 1);
  const [auto_renew, set_auto_renew] = useState(false);
  const [agreed, set_agreed] = useState(false);
  const [buying, set_buying] = useState(false);
  const buy_in_flight = useRef(false);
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
    if (view === "confirm" && checkout_items.length > 0) {
      write_checkout_draft({ items: checkout_items, years });
    } else if (view !== "confirm") {
      write_checkout_draft(null);
    }
  }, [view, checkout_items, years]);

  useEffect(() => {
    write_cart(cart);
  }, [cart]);

  useEffect(() => {
    let cancelled = false;

    get_domain_price_list()
      .then((response) => {
        if (cancelled || !response.data) return;
        const entries = Array.isArray(response.data.prices)
          ? response.data.prices.filter(is_price_entry)
          : [];

        set_price_list(entries);
        set_cart_max(cart_limit(response.data.cart_max));
      })
      .catch((caught) =>
        ignore_error(
          "components/settings/aliases/domain_purchase_flow/flow:price_list",
          caught,
        ),
      );

    return () => {
      cancelled = true;
    };
  }, []);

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
      set_invalid_input(false);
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
        } else if (kind === "invalid") {
          set_invalid_input(true);
          set_error(t("errors.domain_invalid_chars"));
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

      if (debounce_ref.current) clearTimeout(debounce_ref.current);
      debounce_ref.current = null;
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
          if (response.data.status !== "pending_payment") {
            clear_pending_order(order_id);
          }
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
    if (checkout_items.length === 0 || !agreed || buy_in_flight.current) {
      return;
    }
    buy_in_flight.current = true;
    set_buying(true);
    set_error(null);
    const domains = checkout_items.map((item) => item.domain);

    try {
      const response =
        domains.length > 1
          ? await create_domain_bulk_checkout(
              domains,
              years,
              captcha_token ?? undefined,
              auto_renew,
            )
          : await create_domain_checkout(
              domains[0],
              years,
              captcha_token ?? undefined,
              auto_renew,
            );
      const first_order = response.data
        ? "order_ids" in response.data
          ? response.data.order_ids[0]
          : response.data.order_id
        : undefined;

      const next_checkout_url = checked_payment_url(
        response.data?.checkout_url,
      );

      if (response.data && first_order && next_checkout_url) {
        write_checkout_draft(null);
        set_cart((current) =>
          current.filter((item) => !domains.includes(item.domain)),
        );
        try {
          sessionStorage.setItem("aster_pending_domain_order", first_order);
          sessionStorage.removeItem(QUERY_KEY);
        } catch (caught) {
          ignore_error(
            "components/settings/aliases/domain_purchase_flow/flow:handle_buy",
            caught,
          );
        }
        await open_payment_url(next_checkout_url);
        if (is_tauri_env()) {
          set_checkout_url(next_checkout_url);
          set_order_id(first_order);
          set_order(null);
          set_view("progress");
          buy_in_flight.current = false;
          set_buying(false);
        }
      } else {
        const taken =
          domains.length > 1 && response.code === "CONFLICT"
            ? domains.find((name) =>
                (response.error ?? "").split(/\s+/).includes(name),
              )
            : undefined;

        set_error(
          taken
            ? t("settings.domain_purchase_error_item_taken", { domain: taken })
            : t(
                checkout_error_key(
                  response.code,
                  response.server_code,
                  domains.length > 1,
                ),
              ),
        );
        set_captcha_token(null);
        turnstile_ref.current?.reset();
        buy_in_flight.current = false;
        set_buying(false);
      }
    } catch {
      set_error(t("settings.domain_purchase_error"));
      set_captcha_token(null);
      turnstile_ref.current?.reset();
      buy_in_flight.current = false;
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

  const checkout_total =
    checkout_items.length > 0 ? cart_total(checkout_items, years) : null;
  const cart_mode = cart_max > 1;
  const cart_domains = useMemo(
    () => new Set(cart.map((item) => item.domain)),
    [cart],
  );
  const active_search = query.trim().length >= 3;
  const awaiting_results =
    active_search && !error && !rate_limited && results_query !== query.trim();
  const has_rows = results.length > 0 || suggestions.length > 0;
  const merged_results = useMemo(() => {
    const seen = new Set(results.map((r) => r.domain));

    return [...results, ...suggestions.filter((s) => !seen.has(s.domain))];
  }, [results, suggestions]);
  const filtered_results = useMemo(
    () =>
      sort_results(
        filter_results(merged_results, filter, active_tld, max_price),
        sort,
      ),
    [merged_results, filter, active_tld, max_price, sort],
  );
  const has_unchecked = results.some((r) => is_unchecked(r));
  const query_has_tld = results_query.includes(".");
  const exact_domain = query_has_tld
    ? results_query
    : hint_tld &&
        results.some((r) => r.domain === `${results_query}.${hint_tld}`)
      ? `${results_query}.${hint_tld}`
      : (results[0]?.domain ?? null);
  const exact_result =
    filtered_results.find((r) => r.domain === exact_domain) ?? null;
  const other_all = exact_result
    ? filtered_results.filter((r) => r.domain !== exact_result.domain)
    : filtered_results;
  const other_results = paginate(other_all, visible_count);
  const tld_not_offered =
    query_has_tld &&
    results.length > 0 &&
    !results.some((r) => r.domain === results_query);
  const popular_prices = useMemo(() => {
    const by_tld = new Map(price_list.map((p) => [p.tld, p]));
    const popular = POPULAR_TLDS.map((tld) => by_tld.get(tld)).filter(
      (p): p is TldPriceEntry => !!p,
    );

    return popular.length > 0 ? popular : price_list.slice(0, 8);
  }, [price_list]);

  const searching_domains = useMemo(
    () =>
      preview_domains(query, [
        ...(hint_tld ? [hint_tld] : []),
        ...POPULAR_TLDS.filter((tld) => tld !== hint_tld),
      ]),
    [query, hint_tld],
  );
  const result_endings = useMemo(
    () =>
      [...new Set(merged_results.map((r) => domain_tld(r.domain)))].filter(
        Boolean,
      ),
    [merged_results],
  );
  const result_currency =
    merged_results.find((r) => r.price_cents !== null)?.currency ?? null;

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

  const open_checkout = (items: DomainSearchResult[]) => {
    if (items.length === 0) return;
    set_checkout_items(items);
    set_agreed(false);
    set_error(null);
    set_view("confirm");
  };

  const toggle_result = (result: DomainSearchResult) => {
    if (!cart_mode) {
      open_checkout([result]);

      return;
    }
    const next = toggle_cart_item(cart, result, cart_max);

    if (next.full) {
      show_toast(
        t("settings.domain_purchase_cart_full", { count: cart_max }),
        "error",
      );

      return;
    }
    set_cart(next.items);
  };

  const remove_checkout_item = (domain: string) => {
    const next = checkout_items.filter((item) => item.domain !== domain);

    set_cart((current) => current.filter((item) => item.domain !== domain));
    if (next.length === 0) {
      set_view("search");
      set_checkout_items([]);
    } else {
      set_checkout_items(next);
    }
  };

  const pick_tld = (tld: string) => {
    const name = query.trim().split(".")[0];

    if (name.length === 0 && hint_tld === tld) {
      set_hint_tld(null);
      input_ref.current?.focus();

      return;
    }
    set_hint_tld(tld);
    if (name.length > 0) set_query(`${name}.${tld}`.slice(0, 253));
    input_ref.current?.focus();
  };

  if (view === "progress") {
    if (complete && order) {
      const more_options = on_manage
        ? [
            {
              key: "dns",
              label: t("settings.domain_purchase_manage_dns"),
              description: t("settings.domain_purchase_done_dns_hint"),
              action: () => on_manage(order.id, "dns"),
            },
            {
              key: "registration",
              label: t("settings.domain_purchase_done_registration"),
              description: order.expires_at
                ? t("settings.domain_purchase_done_renews", {
                    date: format_registry_day(order.expires_at),
                  })
                : t("settings.domain_purchase_done_registration_hint"),
              action: () => on_manage(order.id, "registration"),
            },
          ]
        : [];

      return (
        <div
          className="mx-auto w-full max-w-[560px]"
          data-testid="domain-purchase-done"
        >
          <IslandSections>
            <Island padding="lg">
              <p className="flex items-center gap-1.5 text-[13px] font-medium text-green-700 dark:text-green-400">
                <CheckIcon aria-hidden="true" className="h-4 w-4" />
                {t("settings.domain_purchase_done_eyebrow")}
              </p>
              <h2 className="mt-2 break-all text-[24px] font-semibold leading-tight tracking-tight text-txt-primary">
                {order.domain}
              </h2>
              <p className="mt-1.5 text-sm text-txt-secondary">
                {t("settings.domain_purchase_done_note")}
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {on_create_address && (
                  <Button
                    className="w-full"
                    data-testid="domain-purchase-next-address"
                    size="lg"
                    variant="primary"
                    onClick={on_create_address}
                  >
                    {t("settings.domain_purchase_create_first_address")}
                  </Button>
                )}
                <Button
                  className="w-full"
                  size="lg"
                  variant={on_create_address ? "ghost" : "primary"}
                  onClick={on_done}
                >
                  {t("common.done")}
                </Button>
              </div>
            </Island>
            {more_options.length > 0 && (
              <IslandSection
                divided
                title={t("settings.domain_purchase_done_next")}
              >
                {more_options.map((option) => (
                  <IslandRow
                    key={option.key}
                    chevron
                    data-testid={`domain-purchase-next-${option.key}`}
                    description={option.description}
                    label={option.label}
                    on_press={option.action}
                  />
                ))}
              </IslandSection>
            )}
          </IslandSections>
        </div>
      );
    }

    return (
      <div className="mx-auto w-full max-w-[560px]">
        <Island
          className="w-full"
          data-testid="domain-purchase-progress"
          padding="lg"
        >
          {failed || closed ? (
            <div>
              <h2 className="break-all text-[20px] font-semibold leading-tight text-txt-primary">
                {order?.domain}
              </h2>
              <p className="mt-2 text-sm text-txt-secondary">
                {closed
                  ? status === "lapsed"
                    ? t("settings.domain_purchase_order_lapsed")
                    : t("settings.domain_purchase_order_expired")
                  : t("settings.domain_purchase_refunded")}
              </p>
              <Button
                className="mt-6 w-full"
                size="lg"
                variant="outline"
                onClick={on_done}
              >
                {t("common.close")}
              </Button>
            </div>
          ) : !order ? (
            <div
              aria-busy="true"
              className="flex min-h-[180px] items-center justify-center"
              role="status"
            >
              <Spinner className="text-txt-muted" size="md" />
            </div>
          ) : awaiting_payment ? (
            <div>
              <p className="text-[13px] font-medium text-amber-700 dark:text-[var(--color-warning)]">
                {t("settings.domain_purchase_purchased_awaiting")}
              </p>
              <h2 className="mt-2 break-all text-[24px] font-semibold leading-tight tracking-tight text-txt-primary">
                {order.domain}
              </h2>
              <p className="mt-1.5 text-sm text-txt-secondary">
                {t("settings.domain_purchase_awaiting_note")}
              </p>
              <div className="mt-6 flex flex-col gap-2">
                {checkout_url && (
                  <Button
                    className="w-full"
                    size="lg"
                    variant="primary"
                    onClick={() => void open_payment_url(checkout_url)}
                  >
                    {t("settings.domain_purchase_open_checkout")}
                  </Button>
                )}
                <Button
                  className="w-full"
                  size="lg"
                  variant={checkout_url ? "outline" : "primary"}
                  onClick={() => {
                    set_query(order.domain);
                    set_order(null);
                    set_checkout_url(null);
                    set_view("search");
                  }}
                >
                  {t("settings.domain_purchase_complete_cta")}
                </Button>
                <Button
                  className="w-full"
                  size="lg"
                  variant="ghost"
                  onClick={on_done}
                >
                  {t("common.close")}
                </Button>
              </div>
            </div>
          ) : (
            <div aria-live="polite">
              <h2 className="text-[20px] font-semibold leading-tight text-txt-primary">
                {t("settings.domain_purchase_setting_up_label")}
              </h2>
              <p className="mt-1 break-all text-sm text-txt-secondary">
                {t("settings.domain_purchase_progress_note", {
                  domain: order.domain,
                })}
              </p>
              <ol className="mt-5">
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
                <div className="mt-4">
                  <SettingNote>
                    {t("settings.domain_purchase_slow_note")}
                  </SettingNote>
                </div>
              )}
            </div>
          )}
        </Island>
      </div>
    );
  }

  if (view === "confirm" && checkout_items.length > 0) {
    const currency = checkout_items[0].currency;
    const multi = checkout_items.length > 1;
    const year_total = (count: number) => cart_total(checkout_items, count);
    const renewal_sum = checkout_items.reduce(
      (sum, item) => sum + (item.renewal_price_cents ?? item.price_cents ?? 0),
      0,
    );
    const first_sum = checkout_items.reduce(
      (sum, item) => sum + (item.price_cents ?? 0),
      0,
    );
    const renewal_price = format_domain_price(renewal_sum, currency);
    const renew_date = (() => {
      const date = new Date();

      date.setFullYear(date.getFullYear() + years);

      return date.toLocaleDateString(app_locale(), {
        timeZone: get_display_time_zone(),
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    })();
    const whois_included = checkout_items.every((item) =>
      has_whois_privacy(item),
    );
    const public_tld = checkout_items.find((item) => !has_whois_privacy(item));
    const domain_names = new Intl.ListFormat(app_locale(), {
      type: "conjunction",
    }).format(checkout_items.map((item) => item.domain));
    const summary_line = (label: string, value: string, key?: string) => (
      <div
        key={key}
        className="flex items-baseline justify-between gap-3 text-[13px]"
      >
        <span className="min-w-0 break-all text-txt-muted">{label}</span>
        <span className="flex-shrink-0 text-end tabular-nums text-txt-primary">
          {value}
        </span>
      </div>
    );

    return (
      <div className="max-w-[1040px]" data-testid="domain-purchase-checkout">
        <PurchaseSteps
          current={1}
          label={t("settings.domain_purchase_steps_label")}
          t={t}
        />
        <div className="mb-8 flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="break-all text-[28px] font-semibold leading-tight tracking-tight text-txt-primary">
              {multi
                ? t("settings.domain_purchase_n_domains", {
                    count: checkout_items.length,
                  })
                : checkout_items[0].domain}
            </p>
            {!multi && (
              <AvailabilityLine
                label={t("settings.domain_purchase_status_available")}
                state="available"
              />
            )}
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              set_view("search");
              set_error(null);
            }}
          >
            {multi
              ? t("common.back")
              : t("settings.domain_purchase_change_name")}
          </Button>
        </div>

        <div className="grid items-start gap-6 @3xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <IslandSections>
              {multi && (
                <IslandSection
                  bare
                  title={t("settings.domain_purchase_nav_group")}
                >
                  <Island
                    className="grid gap-0.5 !bg-transparent"
                    data-testid="domain-checkout-items"
                    padding="none"
                  >
                    {checkout_items.map((item) => (
                      <div
                        key={item.domain}
                        className={`flex items-center gap-3 px-4 py-3 ${FLOATING_ROW_CLASS}`}
                        data-testid="domain-checkout-item"
                      >
                        <div className="min-w-0 flex-1">
                          <DomainName
                            className="text-[15px] text-txt-primary"
                            domain={item.domain}
                          />
                          <p className="text-[12px] tabular-nums text-txt-muted">
                            {t("settings.domain_purchase_renews_at", {
                              price: format_domain_price(
                                item.renewal_price_cents ?? item.price_cents,
                                item.currency,
                              ),
                            })}
                          </p>
                        </div>
                        <span className="flex-shrink-0 text-[14px] font-medium tabular-nums text-txt-primary">
                          {format_domain_price(
                            item_total_cents(item, years),
                            item.currency,
                          )}
                        </span>
                        <Button
                          aria-label={t(
                            "settings.domain_purchase_remove_from_cart",
                            { domain: item.domain },
                          )}
                          className="h-8 w-8 flex-shrink-0 !px-0"
                          data-testid="domain-checkout-remove"
                          disabled={buying}
                          size="sm"
                          variant="ghost"
                          onClick={() => remove_checkout_item(item.domain)}
                        >
                          <XMarkIcon aria-hidden="true" className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </Island>
                </IslandSection>
              )}
              <IslandSection
                bare
                description={
                  first_sum !== renewal_sum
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
                  className="grid grid-cols-3 gap-2"
                  role="radiogroup"
                >
                  {[1, 2, 3].map((y) => {
                    const active = years === y;
                    const total = year_total(y);
                    const yearly = format_domain_price(
                      Math.round(total / y),
                      currency,
                    );

                    return (
                      <button
                        key={y}
                        aria-checked={active}
                        className={`${option_card_class(active)} !px-3 !py-3 @lg:!px-4 @lg:!py-4`}
                        data-testid="domain-period-option"
                        role="radio"
                        type="button"
                        onClick={() => set_years(y)}
                      >
                        <span className="flex w-full items-center justify-between gap-3">
                          <span className="text-[13.5px] font-semibold leading-6 text-txt-primary @lg:text-[15px]">
                            {y === 1
                              ? t("settings.domain_purchase_one_year")
                              : t("settings.domain_purchase_n_years", {
                                  count: y,
                                })}
                          </span>
                          <RadioMark checked={active} />
                        </span>
                        <span className="mt-2 block text-[17px] font-semibold leading-6 tracking-tight tabular-nums text-txt-primary @lg:mt-3 @lg:text-[20px] @lg:leading-7">
                          <PriceWithUnit
                            price={yearly}
                            text={t("settings.domain_purchase_per_year", {
                              price: yearly,
                            })}
                          />
                        </span>
                        <span className="mt-0.5 block text-[11.5px] leading-5 tabular-nums text-txt-muted @lg:text-[12.5px]">
                          {t("settings.domain_purchase_term_total", {
                            price: format_domain_price(total, currency),
                          })}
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
                    public_tld
                      ? t("settings.domain_purchase_whois_public_notice", {
                          tld: domain_tld(public_tld.domain),
                        })
                      : t("settings.domain_purchase_included_privacy_desc")
                  }
                  icon={<ShieldCheckIcon />}
                  label={t("settings.domain_purchase_summary_whois")}
                  value={
                    whois_included
                      ? t("settings.domain_purchase_summary_included")
                      : t("settings.domain_purchase_summary_not_available")
                  }
                />
                <IslandRow
                  description={t("settings.domain_purchase_included_dns_desc")}
                  icon={<ServerStackIcon />}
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
                  icon={<ArrowPathIcon />}
                  label={t("settings.domain_purchase_auto_renew_label")}
                  toggle={{
                    size: "lg",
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
                  icon={<CreditCardIcon />}
                  label={t("settings.domain_purchase_pay_card")}
                  trailing={<CardBrandMarks />}
                />
              </IslandSection>

              <IslandSection
                bare
                title={t("settings.domain_purchase_spec_heading")}
              >
                <DomainSpecSheet
                  expires={renew_date}
                  items={checkout_items}
                  renewal={renewal_price}
                  term={
                    years === 1
                      ? t("settings.domain_purchase_one_year")
                      : t("settings.domain_purchase_n_years", { count: years })
                  }
                  whois_included={whois_included}
                />
              </IslandSection>

              <IslandSection
                bare
                title={t("settings.domain_purchase_after_heading")}
              >
                <AfterPaySteps />
              </IslandSection>

              <IslandSection
                bare
                title={t("settings.domain_purchase_faq_heading")}
              >
                <DomainFaq />
              </IslandSection>
            </IslandSections>
          </div>

          <aside className="min-w-0 @3xl:sticky @3xl:top-4">
            <Island
              className="flow-root !bg-transparent"
              data-testid="domain-order-summary"
              padding="none"
            >
              <div className="grid gap-0.5">
                <div className={`px-5 py-5 ${FLOATING_ROW_CLASS}`}>
                  <h4 className="text-[15px] font-semibold leading-6 text-txt-primary">
                    {t("settings.domain_purchase_order_summary")}
                  </h4>
                  <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
                    {years === 1
                      ? t("settings.domain_purchase_one_year")
                      : t("settings.domain_purchase_n_years", { count: years })}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {checkout_items.map((item) =>
                      summary_line(
                        item.domain,
                        format_domain_price(
                          item_total_cents(item, years),
                          item.currency,
                        ),
                        item.domain,
                      ),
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
                </div>
                <div className={`px-5 py-4 ${FLOATING_ROW_CLASS}`}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[13px] font-medium text-txt-primary">
                      {t("settings.domain_purchase_total_today")}
                    </span>
                    <span className={HERO_PRICE}>
                      {format_domain_price(checkout_total, currency)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-snug text-txt-muted">
                    {auto_renew
                      ? t("settings.domain_purchase_renews_on", {
                          date: renew_date,
                          price: renewal_price,
                        })
                      : t(
                          checkout_items.length > 1
                            ? "settings.domain_purchase_expires_on_many"
                            : "settings.domain_purchase_expires_on",
                          {
                            date: renew_date,
                            price: renewal_price,
                          },
                        )}
                  </p>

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
                </div>

                <div className={`px-5 py-5 ${FLOATING_ROW_CLASS}`}>
                  <div data-testid="domain-purchase-agreement">
                    <label className="flex cursor-pointer items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0">
                        <Checkbox
                          aria-describedby="domain-purchase-agreement-details"
                          checked={agreed}
                          data-testid="domain-purchase-agree"
                          disabled={buying}
                          onChange={(e: ChangeEvent<HTMLInputElement>) =>
                            set_agreed(e.target.checked)
                          }
                        />
                      </span>
                      <TermsSentence
                        on_external={set_leave_url}
                        variant="agreement"
                      />
                    </label>
                    <p
                      className="mt-2.5 ps-8 text-xs leading-relaxed text-txt-muted"
                      id="domain-purchase-agreement-details"
                    >
                      {t("settings.domain_purchase_agree_details", {
                        domain: domain_names,
                      })}{" "}
                      <span data-testid="domain-purchase-withdrawal">
                        {t("settings.domain_purchase_withdrawal_notice")}
                      </span>
                      {auto_renew && (
                        <>
                          {" "}
                          <span data-testid="domain-purchase-renew-consent">
                            {t("settings.domain_purchase_auto_renew_consent", {
                              price: renewal_price,
                            })}
                          </span>
                        </>
                      )}
                    </p>
                  </div>

                  <Button
                    className="mt-5 w-full"
                    data-testid="domain-purchase-buy"
                    disabled={
                      buying ||
                      !agreed ||
                      (turnstile_required && !captcha_token)
                    }
                    is_loading={buying}
                    size="lg"
                    variant="primary"
                    onClick={handle_buy}
                  >
                    {t("settings.domain_purchase_buy", {
                      price: format_domain_price(checkout_total, currency),
                    })}
                  </Button>
                  {!agreed && (
                    <p
                      className="mt-2 text-center text-xs text-txt-muted"
                      data-testid="domain-purchase-agree-hint"
                    >
                      {t("settings.domain_purchase_agree_required")}
                    </p>
                  )}
                  <p
                    className="mt-4 flex items-center justify-center gap-1.5 text-xs text-txt-muted"
                    data-testid="domain-purchase-secure"
                  >
                    <LockClosedIcon
                      aria-hidden="true"
                      className="h-3.5 w-3.5"
                    />
                    {t("settings.domain_purchase_secure_checkout")}
                  </p>
                  <p className="mt-1 text-center text-xs text-txt-muted">
                    {t("settings.domain_settings_registrar")}:{" "}
                    {t("settings.domain_purchase_spec_registrar_value")}
                  </p>
                </div>
              </div>
            </Island>
          </aside>
        </div>

        {leave_modal}
      </div>
    );
  }

  const how_items = [
    {
      title: t("settings.domain_purchase_how_search_title"),
      description: t("settings.domain_purchase_how_search_desc"),
    },
    {
      title: t("settings.domain_purchase_how_pay_title"),
      description: t("settings.domain_purchase_how_pay_desc"),
    },
    {
      title: t("settings.domain_purchase_how_live_title"),
      description: t("settings.domain_purchase_how_live_desc"),
    },
  ];

  const included_items = [
    {
      icon: <ShieldCheckIcon className="h-6 w-6" />,
      title: t("settings.domain_purchase_summary_whois"),
      description: t("settings.domain_purchase_included_privacy_desc"),
    },
    {
      icon: <ServerStackIcon className="h-6 w-6" />,
      title: t("settings.domain_purchase_summary_dns"),
      description: t("settings.domain_purchase_included_dns_desc"),
    },
    {
      icon: <AtSymbolIcon className="h-6 w-6" />,
      title: t("settings.domain_purchase_included_addresses_title"),
      description: t("settings.domain_purchase_included_addresses_desc"),
    },
    {
      icon: <ArrowPathIcon className="h-6 w-6" />,
      title: t("settings.domain_purchase_renewal_heading"),
      description: t("settings.domain_purchase_included_renewal_desc"),
    },
  ];

  const cart_count = cart.length;
  const cart_sum =
    cart_count > 0
      ? format_domain_price(cart_total(cart, 1), cart[0].currency)
      : "";
  const landing = !active_search;

  const show_ending_suffix =
    landing && hint_tld !== null && !query.includes(".");
  const search_input = (
    <div className="relative min-w-0 flex-1 basis-full @lg:basis-0">
      {show_ending_suffix && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute end-[100px] top-1/2 -translate-y-1/2 text-[16px] font-semibold leading-6 text-[var(--accent-color,var(--color-primary))]"
          data-testid="domain-search-ending"
        >
          .{hint_tld}
        </span>
      )}
      <MagnifyingGlassIcon
        aria-hidden="true"
        className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-txt-muted"
      />
      <Input
        ref={input_ref}
        autoFocus
        aria-label={t("settings.domain_purchase_search_placeholder")}
        className={
          landing
            ? show_ending_suffix
              ? "ps-11 pe-[168px]"
              : "ps-11 pe-[92px]"
            : "ps-11 pe-11"
        }
        data-testid="domain-search-input"
        enterKeyHint="search"
        placeholder={
          hint_tld && query.trim().length === 0
            ? t("settings.domain_purchase_placeholder_tld", {
                tld: `.${hint_tld}`,
              })
            : t("settings.domain_purchase_search_placeholder")
        }
        size="xl"
        value={query}
        onChange={(e) =>
          set_query(apply_input_transform(e.target, (v) => v.toLowerCase()))
        }
        onKeyDown={(e) => {
          if (e.key === "Enter" && query.trim().length >= 3) {
            e.preventDefault();
            run_search(query);
          }
        }}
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
      {landing ? (
        <Button
          className="absolute end-1.5 top-1/2 -translate-y-1/2"
          data-testid="domain-search-submit"
          size="md"
          variant="primary"
          onClick={() => {
            if (query.trim().length >= 3) run_search(query);
            else input_ref.current?.focus();
          }}
        >
          {t("settings.domain_purchase_search_button")}
        </Button>
      ) : (
        searching && (
          <Spinner
            className="absolute end-4 top-1/2 -translate-y-1/2 text-txt-muted"
            size="sm"
          />
        )
      )}
    </div>
  );

  const sort_menu = (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={t("settings.domain_purchase_sort_by")}
          data-testid="domain-sort-trigger"
          size="md"
          variant="outline"
        >
          <ArrowsUpDownIcon aria-hidden="true" className="h-4 w-4" />
          <span>{t("settings.domain_purchase_sort_label")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[220px]">
        <DropdownMenuLabel>
          {t("settings.domain_purchase_sort_by")}
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={sort}
          onValueChange={(value) => {
            const next = SORT_OPTIONS.find((o) => o.value === value);

            if (next) set_sort(next.value);
          }}
        >
          {SORT_OPTIONS.map((option) => (
            <DropdownMenuRadioItem key={option.value} value={option.value}>
              {t(option.key as Parameters<typeof t>[0])}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem
          checked={filter === "available"}
          data-testid="domain-filter-available"
          onCheckedChange={(checked) =>
            set_filter(checked === true ? "available" : "all")
          }
        >
          {t("settings.domain_purchase_filter_available")}
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const filter_menus = (
    <>
      {result_endings.length > 1 && (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              data-testid="domain-ending-trigger"
              size="md"
              variant="outline"
            >
              <span>
                {active_tld
                  ? `.${active_tld}`
                  : t("settings.domain_purchase_col_ending")}
              </span>
              <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="max-h-[320px] min-w-[160px] overflow-y-auto"
          >
            <DropdownMenuRadioGroup
              value={active_tld ?? ""}
              onValueChange={(value) => set_active_tld(value || null)}
            >
              <DropdownMenuRadioItem value="">
                {t("settings.domain_purchase_filter_all")}
              </DropdownMenuRadioItem>
              {result_endings.map((tld) => (
                <DropdownMenuRadioItem key={tld} value={tld}>
                  .{tld}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {result_currency && (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              data-testid="domain-price-trigger"
              size="md"
              variant="outline"
            >
              <span>
                {t("settings.domain_purchase_filter_price")}
                {max_price !== null &&
                  ` ${format_domain_price(max_price, result_currency)}`}
              </span>
              <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[160px]">
            <DropdownMenuRadioGroup
              value={max_price === null ? "" : String(max_price)}
              onValueChange={(value) =>
                set_max_price(value ? Number(value) : null)
              }
            >
              <DropdownMenuRadioItem value="">
                {t("settings.domain_purchase_filter_price_any")}
              </DropdownMenuRadioItem>
              {MAX_PRICE_STEPS.map((cents) => (
                <DropdownMenuRadioItem key={cents} value={String(cents)}>
                  {format_domain_price(cents, result_currency)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </>
  );

  const cart_button = cart_mode && (
    <div
      className={`flex-shrink-0 ${landing && cart_count === 0 ? "hidden @lg:block" : ""}`}
    >
      <CartPopover
        items={cart}
        total={cart_sum}
        on_checkout={() => open_checkout(cart)}
        on_remove={(domain) =>
          set_cart((current) =>
            current.filter((item) => item.domain !== domain),
          )
        }
      />
    </div>
  );

  return (
    <div
      className={`mx-auto w-full ${landing ? "max-w-[1040px]" : "max-w-[1200px]"}`}
    >
      {landing && (
        <div className="mb-8 pt-4 text-center @lg:pt-10">
          <div className="mb-6 flex justify-center">
            <DomainsWordmark className="h-8 @lg:h-9" />
          </div>
          <h2 className="text-[30px] font-semibold leading-[1.1] tracking-[-0.025em] text-txt-primary @lg:text-[46px]">
            <AccentTitle
              accent={t("settings.domain_purchase_hero_title_accent")}
              text={t("settings.domain_purchase_hero_title")}
            />
          </h2>
          <p className="mx-auto mt-4 max-w-[50ch] text-[15px] leading-relaxed text-txt-secondary @lg:text-[16px]">
            {t("settings.domain_purchase_hero_sub")}
          </p>
        </div>
      )}

      <div
        className={`flex flex-wrap items-center gap-2 ${
          landing ? "mx-auto max-w-[760px]" : ""
        }`}
        data-testid="domain-search-bar"
      >
        {search_input}
        {cart_button}
      </div>
      {landing && (
        <p className="mt-2.5 flex items-center justify-center gap-1.5 px-1 text-center text-xs text-txt-muted">
          <InformationCircleIcon
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />
          {t("settings.domain_purchase_search_hint")}
        </p>
      )}
      {landing && (
        <TldPriceLinks
          prices={popular_prices}
          selected={query.includes(".") ? null : hint_tld}
          on_pick={pick_tld}
        />
      )}

      {active_search && (
        <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-12 @5xl:grid-cols-[minmax(0,1fr)_272px]">
          <div
            className="min-h-[420px] min-w-0"
            data-testid="domain-search-results"
          >
            {error ? (
              <DomainSearchNotice
                action={
                  !unavailable && !invalid_input && throttled_until === null ? (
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
            ) : awaiting_results ? (
              <>
                <div className="mb-3 flex min-h-9 items-center px-1">
                  <h3 className="text-[18px] font-semibold leading-7 text-txt-primary">
                    {t("settings.domain_purchase_results_heading")}
                  </h3>
                </div>
                <SearchingResults
                  domains={searching_domains}
                  prices={price_list}
                />
              </>
            ) : !has_rows ? (
              <DomainSearchNotice
                hint={t("settings.domain_purchase_no_results_hint")}
                role="status"
                title={t("settings.domain_purchase_no_results")}
              />
            ) : (
              <>
                <div className="mb-3 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2 px-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-[18px] font-semibold leading-7 text-txt-primary">
                      {t("settings.domain_purchase_results_heading")}
                    </h3>
                    <p
                      className="text-[13px] tabular-nums text-txt-muted"
                      data-testid="domain-results-total"
                    >
                      {t("settings.domain_purchase_total_results", {
                        count: filtered_results.length,
                      })}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {filter_menus}
                    {sort_menu}
                  </div>
                </div>
                {(rate_limited || has_unchecked) && (
                  <div className="mb-4">
                    <SettingNote tone="warning">
                      {rate_limited
                        ? t("settings.domain_purchase_search_rate_limited")
                        : t("settings.domain_purchase_unchecked_hint")}
                    </SettingNote>
                  </div>
                )}
                {tld_not_offered && (
                  <div className="mb-4" data-testid="domain-not-offered">
                    <SettingNote>
                      {t("settings.domain_purchase_tld_not_offered", {
                        tld: domain_tld(results_query),
                      })}
                    </SettingNote>
                  </div>
                )}
                {filtered_results.length === 0 ? (
                  <Island padding="lg">
                    <p className="text-sm text-txt-muted">
                      {t("settings.domain_purchase_no_results")}
                    </p>
                  </Island>
                ) : (
                  <ul
                    aria-label={t("settings.domain_purchase_results_heading")}
                    className="grid grid-cols-1 gap-2"
                    data-testid="domain-results-list"
                  >
                    {exact_result && (
                      <li>
                        <ExactResultPanel
                          cart_mode={cart_mode}
                          in_cart={cart_domains.has(exact_result.domain)}
                          result={exact_result}
                          on_toggle={toggle_result}
                        />
                      </li>
                    )}
                    {other_results.map((result) => (
                      <li key={result.domain} className="min-w-0">
                        <DomainResultRow
                          cart_mode={cart_mode}
                          in_cart={cart_domains.has(result.domain)}
                          result={result}
                          on_toggle={toggle_result}
                        />
                      </li>
                    ))}
                  </ul>
                )}
                {other_all.length > visible_count ? (
                  <div className="mt-5 flex justify-center">
                    <Button
                      data-testid="domain-show-more"
                      size="md"
                      variant="outline"
                      onClick={() => set_visible_count((c) => c + 20)}
                    >
                      {t("settings.domain_purchase_show_more")}
                    </Button>
                  </div>
                ) : (
                  has_more_suggestions &&
                  active_tld === null && (
                    <div className="mt-5 flex justify-center">
                      <Button
                        disabled={loading_more_suggestions}
                        is_loading={loading_more_suggestions}
                        size="md"
                        variant="outline"
                        onClick={load_more_suggestions}
                      >
                        {t("settings.domain_purchase_more_suggestions")}
                      </Button>
                    </div>
                  )
                )}
              </>
            )}
          </div>
          <ResultsAside
            included={included_items}
            prices={popular_prices}
            on_pick={pick_tld}
          />
        </div>
      )}

      {!landing && results !== null && (
        <div
          className="mt-14 flex flex-col gap-12"
          data-testid="domain-results-explainer"
        >
          <LandingSection title={t("settings.domain_purchase_after_heading")}>
            <AfterPaySteps />
          </LandingSection>
          <LandingSection title={t("settings.domain_purchase_faq_heading")}>
            <DomainFaq />
          </LandingSection>
        </div>
      )}

      {landing && (
        <div
          className="mt-16 flex flex-col gap-16 @lg:mt-20"
          data-testid="domain-purchase-explainer"
        >
          <LandingSection
            title={t("settings.domain_purchase_included_heading")}
          >
            <Island padding="none">
              <ul className="grid grid-cols-1 @lg:grid-cols-2">
                {included_items.map((item, index) => (
                  <li
                    key={item.title}
                    className={`px-5 py-4 ${index > 0 ? "border-t border-[var(--aster-divider,var(--border-secondary))]" : ""} ${index === 1 ? "@lg:border-t-0" : ""}`}
                  >
                    <LandingItem {...item} />
                  </li>
                ))}
              </ul>
            </Island>
          </LandingSection>
          <TldPriceTable prices={price_list} on_pick={pick_tld} />
          <LandingSection title={t("settings.domain_purchase_how_heading")}>
            <Island padding="none">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-5 px-5 py-5 @2xl:grid-cols-3">
                {how_items.map((item) => (
                  <li key={item.title}>
                    <LandingItem
                      description={item.description}
                      title={item.title}
                    />
                  </li>
                ))}
              </ul>
            </Island>
          </LandingSection>
          <LandingSection title={t("settings.domain_purchase_faq_heading")}>
            <DomainFaq />
          </LandingSection>
        </div>
      )}
      {leave_modal}
    </div>
  );
}
