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
import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  ArrowsUpDownIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { Button, Island, IslandEmpty, Skeleton } from "@aster/ui";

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
import { get_domain_price_list } from "@/services/api/domains";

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

export function DomainPricingPanel({
  on_pick,
}: {
  on_pick: (tld: string) => void;
}) {
  const { t } = use_i18n();
  const [prices, set_prices] = useState<TldPriceEntry[] | null>(null);
  const [failed, set_failed] = useState(false);
  const [filter, set_filter] = useState("");
  const [sort, set_sort] = useState<pricing_sort>("relevance");

  useEffect(() => {
    let active = true;

    get_domain_price_list()
      .then((response) => {
        if (!active) return;
        if (response.data) set_prices(response.data.prices);
        else set_failed(true);
      })
      .catch(() => {
        if (active) set_failed(true);
      });

    return () => {
      active = false;
    };
  }, []);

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
        description={t("settings.domain_purchase_prices_failed")}
        title={t("settings.domain_purchase_nav_pricing")}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4" data-testid="domain-pricing-panel">
      <DomainsWordmark className="h-7" />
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
              className="flex-shrink-0"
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
        <Island className="space-y-4 px-5 py-5" padding="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-4 w-full rounded-full" />
          ))}
        </Island>
      ) : visible.length === 0 ? (
        <IslandEmpty title={t("settings.domain_purchase_pricing_empty")} />
      ) : (
        <TldPriceTable heading={false} prices={visible} on_pick={on_pick} />
      )}
    </div>
  );
}
