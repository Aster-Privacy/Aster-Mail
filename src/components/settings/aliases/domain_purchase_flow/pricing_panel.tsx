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
import type { TldPriceEntry } from "@/services/api/domains";

import { useEffect, useMemo, useState } from "react";
import { PageLoadingNotice } from "@/components/common/page_loading_notice";
import { CurrencyDollarIcon, XMarkIcon } from "@heroicons/react/20/solid";
import {
  ArrowsUpDownIcon,
  MagnifyingGlassIcon,
} from "@/components/icons/theme_icons";
import { Button, IslandEmpty } from "@aster/ui";

import { TldPriceTable } from "./domain_rows";
import { DomainsWordmark } from "./domains_wordmark";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { use_i18n } from "@/lib/i18n/context";
import {
  get_domain_price_list,
  search_purchasable_domains,
} from "@/services/api/domains";
import { clean_tld } from "./shared";

const SAMPLE_NAME = "aster-price-example";

async function sample_prices(): Promise<TldPriceEntry[]> {
  const response = await search_purchasable_domains(SAMPLE_NAME);
  const prices = new Map<string, TldPriceEntry>();

  if (response.error || !Array.isArray(response.data?.results)) return [];

  for (const result of response.data.results) {
    if (
      !result?.available ||
      result.availability_unknown ||
      typeof result.domain !== "string" ||
      !result.domain.startsWith(SAMPLE_NAME + ".")
    )
      continue;
    const tld = clean_tld(result.domain.slice(SAMPLE_NAME.length + 1));
    const { price_cents, renewal_price_cents, currency } = result;

    if (
      !tld ||
      prices.has(tld) ||
      typeof price_cents !== "number" ||
      !Number.isSafeInteger(price_cents) ||
      price_cents <= 0 ||
      typeof renewal_price_cents !== "number" ||
      !Number.isSafeInteger(renewal_price_cents) ||
      renewal_price_cents <= 0 ||
      typeof currency !== "string" ||
      !/^[a-z]{3}$/i.test(currency)
    )
      continue;
    prices.set(tld, {
      tld,
      price_cents,
      renewal_price_cents,
      currency,
      whois_privacy: result.whois_privacy === true,
    });
  }

  return Array.from(prices.values());
}

type pricing_sort =
  "relevance" | "price_low" | "price_high" | "az" | "discount";

const PRICING_SORTS = [
  { value: "relevance", key: "settings.domain_purchase_sort_relevance" },
  { value: "price_low", key: "settings.domain_purchase_sort_price_low" },
  { value: "price_high", key: "settings.domain_purchase_sort_price_high" },
  { value: "az", key: "settings.domain_purchase_sort_az" },
  { value: "discount", key: "settings.domain_purchase_sort_discount" },
] as const;

function saving(entry: TldPriceEntry): number {
  if (entry.renewal_price_cents <= 0) return 0;

  return 1 - entry.price_cents / entry.renewal_price_cents;
}

export function sort_price_list(
  prices: TldPriceEntry[],
  sort: pricing_sort,
): TldPriceEntry[] {
  const sorted = [...prices];

  if (sort === "price_low")
    sorted.sort((a, b) => a.price_cents - b.price_cents);
  if (sort === "price_high")
    sorted.sort((a, b) => b.price_cents - a.price_cents);
  if (sort === "az") sorted.sort((a, b) => a.tld.localeCompare(b.tld));
  if (sort === "discount") sorted.sort((a, b) => saving(b) - saving(a));

  return sorted;
}

let cached_price_list: {
  entries: TldPriceEntry[];
  is_sample: boolean;
} | null = null;

export function clear_domain_price_cache(): void {
  cached_price_list = null;
}

export function DomainPricingPanel({
  on_pick,
}: {
  on_pick: (tld: string) => void;
}) {
  const { t } = use_i18n();
  const [prices, set_prices] = useState<TldPriceEntry[] | null>(
    () => cached_price_list?.entries ?? null,
  );
  const [attempt, retry] = useState(0);
  const [is_sample, set_is_sample] = useState(
    () => cached_price_list?.is_sample ?? false,
  );
  const [failed, set_failed] = useState(false);
  const [filter, set_filter] = useState("");
  const [sort, set_sort] = useState<pricing_sort>("relevance");

  useEffect(() => {
    let active = true;

    get_domain_price_list()
      .then(async (response) => {
        if (!active) return;
        const errored =
          response.status !== 404 &&
          (Boolean(response.error) ||
            (response.status ?? 0) >= 400 ||
            !response.data);

        if (errored) {
          if (!cached_price_list) set_failed(true);

          return;
        }
        const missing =
          response.status === 404 ||
          !Array.isArray(response.data?.prices) ||
          response.data.prices.length === 0;
        const entries = missing ? await sample_prices() : response.data?.prices;

        if (!active) return;
        if (!Array.isArray(entries) || !entries.length) {
          set_failed(true);

          return;
        }
        cached_price_list = { entries, is_sample: missing };
        set_is_sample(missing);
        set_prices(entries);
      })
      .catch(() => {
        if (active && !cached_price_list) set_failed(true);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  const visible = useMemo(() => {
    const needle = filter.trim().toLowerCase().replace(/^\./, "");

    if (!prices) return [];
    const matched = needle
      ? prices.filter((entry) => entry.tld.includes(needle))
      : prices;

    return sort_price_list(matched, sort);
  }, [prices, filter, sort]);

  if (failed) {
    return (
      <IslandEmpty
        icon={<CurrencyDollarIcon />}
        action={
          <Button
            size="md"
            variant="outline"
            onClick={() => {
              set_failed(false);
              retry((n) => n + 1);
            }}
          >
            {t("common.try_again_action")}
          </Button>
        }
        description={t("settings.domain_purchase_prices_failed")}
        title={t("settings.domain_purchase_nav_pricing")}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4" data-testid="domain-pricing-panel">
      <DomainsWordmark className="h-7" />
      {is_sample && (
        <p className="text-sm text-txt-muted" role="status">
          {t("settings.domain_purchase_sample_prices", { name: SAMPLE_NAME })}
        </p>
      )}
      <div className="flex items-center gap-3">
        <div className="relative min-w-0 flex-1" role="search">
          <MagnifyingGlassIcon
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2"
            style={{ color: "var(--icon-muted)" }}
          />
          <input
            aria-label={t("settings.domain_purchase_pricing_filter")}
            autoComplete="off"
            className="aster_search_field h-11 w-full rounded-full border-0 pe-11 ps-11 text-sm text-txt-primary outline-none placeholder:text-[var(--text-secondary)] focus:outline-none focus:ring-0"
            data-testid="domain-pricing-filter"
            maxLength={63}
            placeholder={t("settings.domain_purchase_pricing_filter")}
            spellCheck={false}
            type="text"
            value={filter}
            onChange={(e) => set_filter(e.target.value)}
          />
          {filter.length > 0 && (
            <button
              aria-label={t("common.clear")}
              className="absolute end-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-surf-hover hover:text-txt-primary"
              data-testid="domain-pricing-filter-clear"
              type="button"
              onClick={() => set_filter("")}
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          )}
        </div>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button
              aria-label={t("settings.domain_purchase_sort_by")}
              className="!h-11 flex-shrink-0"
              data-testid="domain-pricing-sort"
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
                const next = PRICING_SORTS.find((o) => o.value === value);

                if (next) set_sort(next.value);
              }}
            >
              {PRICING_SORTS.map((option) => (
                <DropdownMenuRadioItem key={option.value} value={option.value}>
                  {t(option.key)}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {prices === null ? (
        <PageLoadingNotice />
      ) : visible.length === 0 ? (
        <IslandEmpty title={t("settings.domain_purchase_pricing_empty")} />
      ) : (
        <TldPriceTable heading={false} prices={visible} on_pick={on_pick} />
      )}
    </div>
  );
}
