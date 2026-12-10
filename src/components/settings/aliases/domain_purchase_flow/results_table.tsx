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
import type { ReactNode } from "react";
import type { DomainSearchResult } from "@/services/api/domains";

import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
} from "@heroicons/react/20/solid";
import { Button, Island, IslandSection, Skeleton } from "@aster/ui";

import {
  has_whois_privacy,
  is_purchasable,
  is_unchecked,
} from "../domain_results_utils";

import { use_i18n } from "@/lib/i18n/context";
import { format_domain_price } from "@/services/api/domains";

type result_state_kind = "available" | "taken" | "unchecked";

function result_state(result: DomainSearchResult): result_state_kind {
  if (is_purchasable(result)) return "available";
  if (is_unchecked(result)) return "unchecked";

  return "taken";
}

const STATE_COLOR: Record<result_state_kind, string> = {
  available: "var(--color-success)",
  taken: "var(--color-danger)",
  unchecked: "var(--color-warning)",
};

function renewal_cents(result: DomainSearchResult) {
  return result.renewal_price_cents ?? result.price_cents;
}

function has_intro_price(result: DomainSearchResult) {
  const renewal = renewal_cents(result);

  return renewal !== null && renewal !== result.price_cents;
}

const SPOTLIGHT_BODY =
  "flex flex-col items-center px-2 py-5 text-center @lg:py-8";
export const HERO_BAND =
  "mx-2 mt-2 flex min-h-[88px] flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[var(--aster-radius-field)] bg-[color-mix(in_srgb,var(--text-primary)_6%,transparent)] px-3 py-4 @lg:px-5";
const HERO_DOMAIN =
  "min-w-0 break-all text-[21px] font-bold leading-7 tracking-[-0.02em] @lg:text-[26px] @lg:leading-8";
export const HERO_PRICE =
  "text-[26px] font-semibold leading-8 tracking-tight tabular-nums text-txt-primary";
const SPOT_DIVIDER =
  "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)";

export function DomainSearchNotice({
  title,
  hint,
  action,
  role,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
  role: "alert" | "status";
}) {
  return (
    <Island data-testid="domain-search-notice" padding="lg" role={role}>
      <div className={SPOTLIGHT_BODY}>
        <p className="max-w-[48ch] text-[15px] font-medium text-txt-primary">
          {title}
        </p>
        {hint && (
          <p className="mt-2 max-w-[48ch] text-[13px] text-txt-muted">{hint}</p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </Island>
  );
}

function StateMark({ state }: { state: result_state_kind }) {
  const Icon =
    state === "available"
      ? CheckCircleIcon
      : state === "taken"
        ? XCircleIcon
        : ExclamationTriangleIcon;

  return (
    <Icon
      aria-hidden="true"
      className="h-4 w-4 flex-shrink-0"
      data-testid={`domain-state-icon-${state}`}
      style={{ color: STATE_COLOR[state] }}
    />
  );
}

function SpotFact({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <dt className="text-[12px] leading-5 text-txt-muted">{label}</dt>
      <dd className="mt-0.5 flex items-center gap-1.5 text-[13.5px] font-medium leading-5 text-txt-primary">
        {children}
      </dd>
    </div>
  );
}

export function DomainSpotlight({
  result,
  on_select,
}: {
  result: DomainSearchResult;
  on_select: (result: DomainSearchResult) => void;
}) {
  const { t } = use_i18n();
  const state = result_state(result);
  const available = state === "available";
  const intro = has_intro_price(result);
  const price = format_domain_price(result.price_cents, result.currency);
  const renewal = format_domain_price(renewal_cents(result), result.currency);
  const state_label = available
    ? t("settings.domain_purchase_status_available")
    : state === "unchecked"
      ? t("settings.domain_purchase_unchecked")
      : t("settings.domain_purchase_taken");

  return (
    <Island
      className="flow-root"
      data-state={state}
      data-testid="domain-spotlight"
      padding="none"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 px-5 py-5 @lg:px-6 @lg:py-6">
        <div className="min-w-0 flex-1 basis-[240px]">
          <p className="text-[12px] font-medium text-txt-muted">
            {t("settings.domain_purchase_exact_match")}
          </p>
          <p
            className={`${HERO_DOMAIN} mt-1 ${
              available ? "text-txt-primary" : "text-txt-secondary"
            }`}
          >
            {result.domain}
          </p>
          <p
            className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium"
            data-testid="domain-spotlight-state"
            style={{ color: STATE_COLOR[state] }}
          >
            <StateMark state={state} />
            {state_label}
          </p>
        </div>
        {available && (
          <div className="flex w-full items-center justify-between gap-5 @lg:w-auto @lg:justify-end">
            <div className="text-start @lg:text-end">
              <p className={HERO_PRICE}>
                {intro
                  ? price
                  : t("settings.domain_purchase_per_year", { price })}
              </p>
              <p className="mt-0.5 text-[12.5px] tabular-nums text-txt-muted">
                {intro
                  ? t("settings.domain_purchase_first_year_then", {
                      price: renewal,
                    })
                  : t("settings.domain_purchase_renews_at", { price: renewal })}
              </p>
            </div>
            <Button
              aria-label={t("settings.domain_purchase_buy_domain", {
                domain: result.domain,
              })}
              className="min-w-[120px] flex-shrink-0"
              size="lg"
              variant="depth"
              onClick={() => on_select(result)}
            >
              {t("settings.domain_purchase_buy_action")}
            </Button>
          </div>
        )}
      </div>
      {available ? (
        <dl
          className="grid grid-cols-2 gap-x-6 gap-y-4 px-5 py-4 @lg:grid-cols-4 @lg:px-6"
          data-testid="domain-spotlight-facts"
          style={{ borderTop: SPOT_DIVIDER }}
        >
          <SpotFact label={t("settings.domain_purchase_detail_renewal")}>
            <span className="tabular-nums">
              {t("settings.domain_purchase_per_year", { price: renewal })}
            </span>
          </SpotFact>
          <SpotFact label={t("settings.domain_purchase_detail_term")}>
            {t("settings.domain_purchase_detail_term_value")}
          </SpotFact>
          <SpotFact label={t("settings.domain_purchase_summary_whois")}>
            {has_whois_privacy(result)
              ? t("settings.domain_purchase_summary_included")
              : t("settings.domain_purchase_summary_not_available")}
          </SpotFact>
          <SpotFact label={t("settings.domain_purchase_detail_email")}>
            <img
              alt=""
              className="h-4 w-4 flex-shrink-0 object-contain"
              data-testid="domain-spotlight-aster-mark"
              draggable={false}
              src="/logo.png"
            />
            {t("settings.domain_purchase_detail_email_value")}
          </SpotFact>
        </dl>
      ) : (
        <p
          className="px-5 py-3 text-[12.5px] leading-5 text-txt-muted @lg:px-6"
          style={{ borderTop: SPOT_DIVIDER }}
        >
          {state === "taken"
            ? t("settings.domain_purchase_taken_note")
            : t("settings.domain_purchase_unchecked_hint")}
        </p>
      )}
    </Island>
  );
}

export function DomainNotOffered({
  domain,
  label,
  note,
}: {
  domain: string;
  label: string;
  note: string;
}) {
  return (
    <Island className="flow-root" data-testid="domain-spotlight" padding="none">
      <div className="px-5 py-5 @lg:px-6">
        <p className={`${HERO_DOMAIN} text-txt-secondary`}>{domain}</p>
        <p className="mt-1 text-[13px] font-medium text-txt-muted">{label}</p>
      </div>
      <p
        className="px-5 py-3 text-[12.5px] leading-5 text-txt-muted @lg:px-6"
        style={{ borderTop: SPOT_DIVIDER }}
      >
        {note}
      </p>
    </Island>
  );
}

export function DomainPriceTable({
  results,
  on_select,
  footer,
  label,
}: {
  results: DomainSearchResult[];
  on_select: (result: DomainSearchResult) => void;
  footer?: ReactNode;
  label: string;
}) {
  return (
    <IslandSection divided title={label}>
      {results.map((result) => (
        <PriceRow key={result.domain} on_select={on_select} result={result} />
      ))}
      {footer}
    </IslandSection>
  );
}

function PriceRow({
  result,
  on_select,
}: {
  result: DomainSearchResult;
  on_select: (result: DomainSearchResult) => void;
}) {
  const { t } = use_i18n();
  const state = result_state(result);
  const available = state === "available";
  const detail = available
    ? [
        t("settings.domain_purchase_renews_at", {
          price: format_domain_price(renewal_cents(result), result.currency),
        }),
        ...(has_whois_privacy(result)
          ? [t("settings.domain_purchase_summary_whois")]
          : []),
      ].join(" \u00b7 ")
    : state === "taken"
      ? t("settings.domain_purchase_taken_short")
      : t("settings.domain_purchase_unchecked_short");

  return (
    <div
      className="flex min-h-[68px] items-center gap-4 border-t border-[var(--aster-island-divider,var(--border-secondary))] px-4 py-3 first:border-t-0"
      data-state={state}
      data-testid="domain-price-row"
      title={
        state === "unchecked"
          ? t("settings.domain_purchase_unchecked_hint")
          : undefined
      }
    >
      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-[15px] ${
            available ? "font-medium text-txt-primary" : "text-txt-muted"
          }`}
        >
          {result.domain}
        </p>
        <p className="mt-0.5 truncate text-xs tabular-nums text-txt-muted">
          {detail}
        </p>
      </div>
      {available ? (
        <>
          <div className="flex-shrink-0 text-end">
            <p className="text-[15px] font-semibold leading-tight tabular-nums text-txt-primary">
              {format_domain_price(result.price_cents, result.currency)}
            </p>
            <p className="mt-0.5 text-xs text-txt-muted">
              {has_intro_price(result)
                ? t("settings.domain_purchase_first_year")
                : t("settings.domain_purchase_per_year_note")}
            </p>
          </div>
          <Button
            aria-label={t("settings.domain_purchase_buy_domain", {
              domain: result.domain,
            })}
            className="min-w-[84px] flex-shrink-0"
            size="md"
            variant="depth"
            onClick={() => on_select(result)}
          >
            {t("settings.domain_purchase_buy_action")}
          </Button>
        </>
      ) : (
        <span
          className="flex flex-shrink-0 items-center gap-1.5 text-[13px] font-medium"
          data-testid="domain-price-row-state"
          style={{ color: STATE_COLOR[state] }}
        >
          <StateMark state={state} />
          {state === "unchecked"
            ? t("settings.domain_purchase_unchecked")
            : t("settings.domain_purchase_taken")}
        </span>
      )}
    </div>
  );
}

export function SearchResultsSkeleton() {
  return (
    <div aria-busy="true" className="space-y-8" role="status">
      <Island className="flow-root" padding="none">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-5 @lg:px-6">
          <div className="space-y-2.5">
            <Skeleton className="h-3 w-20 rounded-full" />
            <Skeleton className="h-7 w-64 max-w-full rounded-full" />
            <Skeleton className="h-3 w-16 rounded-full" />
          </div>
          <div className="flex items-center gap-5">
            <div className="space-y-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-3 w-32 rounded-full" />
            </div>
            <Skeleton className="h-11 w-[120px] rounded-full" />
          </div>
        </div>
        <div className="px-5 py-3 @lg:px-6" style={{ borderTop: SPOT_DIVIDER }}>
          <Skeleton className="h-3 w-72 max-w-full rounded-full" />
        </div>
      </Island>
      <div>
        <Skeleton className="mb-3 ms-1 h-3 w-28 rounded-full" />
        <Island divided>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="flex min-h-[68px] items-center justify-between gap-4 border-t border-[var(--aster-island-divider,var(--border-secondary))] px-4 first:border-t-0"
            >
              <div className="space-y-2">
                <Skeleton
                  className="h-3.5 rounded-full"
                  style={{ width: `${120 + (i % 3) * 36}px` }}
                />
                <Skeleton className="h-2.5 w-24 rounded-full" />
              </div>
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
          ))}
        </Island>
      </div>
    </div>
  );
}
