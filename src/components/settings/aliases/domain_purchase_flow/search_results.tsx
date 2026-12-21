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
import type { DomainSearchResult, TldPriceEntry } from "@/services/api/domains";

import { Badge, Island, Skeleton } from "@aster/ui";
import { ChevronRightIcon } from "@/components/icons/theme_icons";

import {
  has_whois_privacy,
  is_purchasable,
  is_unchecked,
} from "../domain_results_utils";

import { discount_percent } from "./cart";
import {
  PerYear,
  ResultAction,
  TldGlyph,
  TldInfoButton,
  tld_description,
} from "./domain_rows";
import { AvailabilityLine, DomainName } from "./results_table";
import { DomainsWordmark } from "./domains_wordmark";
import { get_tld_info } from "./tld_info";

import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { format_domain_price } from "@/services/api/domains";
import { FLOATING_ROW_CLASS } from "./shared";

const PREVIEW_ROWS = 6;

const PANEL_NAME =
  "text-[24px] leading-8 tracking-[-0.02em] @xl:text-[30px] @xl:leading-10";

const PANEL_PRICE =
  "text-[26px] font-semibold leading-8 tracking-[-0.02em] tabular-nums text-txt-primary";

const PANEL_BODY =
  "flex min-h-[148px] flex-col gap-5 px-5 py-5 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-8 @xl:px-7 @xl:py-6";

function PanelPrice({ entry }: { entry: TldPriceEntry }) {
  const { t } = use_i18n();

  return (
    <div className="@xl:text-end">
      <p className={PANEL_PRICE}>
        <PerYear
          price={format_domain_price(entry.price_cents, entry.currency)}
        />
      </p>
      <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
        {t("settings.domain_purchase_renews_at", {
          price: format_domain_price(entry.renewal_price_cents, entry.currency),
        })}
      </p>
    </div>
  );
}

export function ExactResultPanel({
  result,
  in_cart,
  cart_mode,
  on_toggle,
}: {
  result: DomainSearchResult;
  in_cart: boolean;
  cart_mode: boolean;
  on_toggle: (result: DomainSearchResult) => void;
}) {
  const { t } = use_i18n();
  const available = is_purchasable(result);
  const unchecked = !available && is_unchecked(result);
  const state = available ? "available" : unchecked ? "unchecked" : "taken";
  const price = format_domain_price(result.price_cents, result.currency);
  const renewal = format_domain_price(
    result.renewal_price_cents ?? result.price_cents,
    result.currency,
  );
  const save = available ? discount_percent(result) : null;
  const tld = get_tld_info(result.domain);
  const included = [
    ...(has_whois_privacy(result)
      ? [t("settings.domain_purchase_summary_whois")]
      : []),
    t("settings.domain_purchase_summary_dns"),
    t("settings.domain_purchase_included_addresses_title"),
  ];

  return (
    <Island
      className="@container"
      data-exact="true"
      data-in-cart={in_cart ? "true" : undefined}
      data-state={state}
      data-testid="domain-price-row"
      padding="none"
      selected={in_cart}
    >
      <div className={PANEL_BODY}>
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
            <DomainName
              className={`${PANEL_NAME} ${
                available ? "text-txt-primary" : "text-txt-muted"
              }`}
              domain={result.domain}
            />
            <AvailabilityLine
              label={
                available
                  ? t("settings.domain_purchase_status_available")
                  : unchecked
                    ? t("settings.domain_purchase_unchecked")
                    : t("settings.domain_purchase_taken_short")
              }
              state={state}
            />
            <Badge
              className="flex-shrink-0 whitespace-nowrap"
              color="blue"
              data-testid="domain-row-exact"
            >
              {t("settings.domain_purchase_exact_match")}
            </Badge>
            <TldInfoButton
              info={tld}
              price={available ? price : null}
              renewal={available ? renewal : null}
              result={result}
            />
          </div>
          <p className="mt-2 text-[14px] leading-5 text-txt-secondary">
            {state === "taken"
              ? t("settings.domain_purchase_taken_note")
              : tld_description(tld, t)}
          </p>
          {available && (
            <p className="mt-1 text-[13px] leading-5 text-txt-muted">
              {t("settings.domain_purchase_included_with")}{" "}
              {included.join(", ")}
            </p>
          )}
        </div>
        {available && (
          <div className="flex flex-shrink-0 flex-col gap-3 @xl:items-end">
            <div className="@xl:text-end">
              <p
                className="flex flex-wrap items-baseline gap-x-2 @xl:justify-end"
                data-testid="domain-row-price"
              >
                {save !== null && (
                  <span
                    className="text-[15px] tabular-nums text-txt-muted line-through"
                    data-testid="domain-row-regular"
                  >
                    {renewal}
                  </span>
                )}
                <span className={PANEL_PRICE}>
                  <PerYear price={price} />
                </span>
              </p>
              <p className="mt-0.5 text-[13px] leading-5 text-txt-muted">
                {t("settings.domain_purchase_renews_at", { price: renewal })}
              </p>
            </div>
            <ResultAction
              large
              cart_mode={cart_mode}
              in_cart={in_cart}
              result={result}
              on_toggle={on_toggle}
            />
          </div>
        )}
      </div>
    </Island>
  );
}

export function preview_domains(query: string, endings: string[]): string[] {
  const parts = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}.-]/gu, "")
    .split(".")
    .filter(Boolean);
  const name = (parts[0] ?? "").replace(/^-+|-+$/g, "").slice(0, 63);

  if (!name) return [];
  const typed = parts.slice(1).join(".");
  const ordered = typed
    ? [typed, ...endings.filter((tld) => tld !== typed)]
    : endings;

  return ordered.slice(0, PREVIEW_ROWS + 1).map((tld) => `${name}.${tld}`);
}

export function SearchingResults({
  domains,
  prices,
}: {
  domains: string[];
  prices: TldPriceEntry[];
}) {
  const { t } = use_i18n();
  const [first, ...rest] = domains;
  const price_for = (domain: string) =>
    prices.find((entry) => domain.endsWith(`.${entry.tld}`)) ?? null;
  const first_price = first ? price_for(first) : null;

  return (
    <div
      aria-busy="true"
      className="grid grid-cols-1 gap-2"
      data-testid="domain-searching"
    >
      <Island className="@container" padding="none">
        <div className={PANEL_BODY}>
          <div className="min-w-0 flex-1">
            {first ? (
              <DomainName
                className={`${PANEL_NAME} text-txt-primary`}
                domain={first}
              />
            ) : (
              <Skeleton className="h-8 w-56 rounded-full" />
            )}
            <p
              className="mt-2 flex items-center gap-2 text-[14px] leading-5 text-txt-secondary"
              role="status"
            >
              <Spinner size="sm" />
              {t("settings.checking_availability")}
            </p>
          </div>
          {first_price && <PanelPrice entry={first_price} />}
        </div>
      </Island>
      <ul aria-hidden="true" className="grid grid-cols-1 gap-2">
        {rest.map((domain) => {
          const entry = price_for(domain);

          return (
            <li key={domain} className="min-w-0">
              <Island padding="none">
                <div className="flex min-h-[64px] items-center gap-3 px-4 py-2.5">
                  <TldGlyph muted info={get_tld_info(domain)} />
                  <DomainName
                    className="flex-1 text-[15px] leading-6 text-txt-secondary"
                    domain={domain}
                  />
                  {entry ? (
                    <span className="text-[16px] font-medium leading-6 tabular-nums text-txt-secondary">
                      <PerYear
                        price={format_domain_price(
                          entry.price_cents,
                          entry.currency,
                        )}
                      />
                    </span>
                  ) : (
                    <Skeleton className="h-4 w-16 rounded-full" />
                  )}
                  <Skeleton className="h-11 w-[120px] rounded-full" />
                </div>
              </Island>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function ResultsAside({
  included,
  prices,
  on_pick,
}: {
  included: { title: string; description: string }[];
  prices: TldPriceEntry[];
  on_pick: (tld: string) => void;
}) {
  const { t } = use_i18n();

  return (
    <aside
      className="flex flex-col gap-3 @5xl:sticky @5xl:top-4 @5xl:self-start"
      data-testid="domain-results-aside"
    >
      {prices.length > 0 && (
        <AsideBlock title={t("settings.domain_purchase_popular_endings")}>
          <ul className="grid gap-0.5">
            {prices.map((entry) => (
              <li
                key={entry.tld}
                className={`overflow-hidden ${FLOATING_ROW_CLASS}`}
              >
                <button
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-start text-[14px] leading-6 hover:bg-[var(--bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent-color,var(--color-primary))]"
                  data-testid="domain-aside-ending"
                  type="button"
                  onClick={() => on_pick(entry.tld)}
                >
                  <TldGlyph
                    info={get_tld_info(`x.${entry.tld}`)}
                    muted={false}
                  />
                  <span className="min-w-0 flex-1 font-semibold text-txt-primary">
                    .{entry.tld}
                  </span>
                  <span className="tabular-nums text-txt-primary">
                    <PerYear
                      price={format_domain_price(
                        entry.price_cents,
                        entry.currency,
                      )}
                    />
                  </span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="h-4 w-4 flex-shrink-0"
                    style={{ color: "var(--icon-muted)" }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </AsideBlock>
      )}
      <AsideBlock
        lead={<DomainsWordmark className="h-6" />}
        title={t("settings.domain_purchase_included_heading")}
      >
        <dl className="grid gap-0.5">
          {included.map((item) => (
            <div key={item.title} className={`px-4 py-3 ${FLOATING_ROW_CLASS}`}>
              <dt className="text-[14px] font-medium leading-5 text-txt-primary">
                {item.title}
              </dt>
              <dd className="mt-0.5 text-[13px] leading-5 text-txt-secondary">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </AsideBlock>
    </aside>
  );
}

function AsideBlock({
  title,
  lead,
  children,
}: {
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Island className="overflow-hidden !bg-transparent" padding="none">
      <section className="grid gap-0.5">
        <div className="flex flex-col items-start gap-2 px-1 pb-2.5">
          {lead}
          <h3 className="text-[14px] font-semibold leading-5 text-txt-primary">
            {title}
          </h3>
        </div>
        {children}
      </section>
    </Island>
  );
}
