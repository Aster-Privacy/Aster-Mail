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

import { XMarkIcon } from "@heroicons/react/20/solid";
import {
  ChevronRightIcon,
  GlobeAltIcon,
  InformationCircleIcon,
  LockClosedIcon,
  MapPinIcon,
  ShoppingCartIcon,
} from "@/components/icons/theme_icons";
import {
  Badge,
  Button,
  Island,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@aster/ui";

import {
  has_whois_privacy,
  is_purchasable,
  is_unchecked,
} from "../domain_results_utils";

import { discount_percent } from "./cart";
import { DomainName } from "./results_table";
import { get_tld_info, region_name, type tld_info } from "./tld_info";

import { use_i18n } from "@/lib/i18n/context";
import { format_domain_price } from "@/services/api/domains";
import { app_locale } from "@/utils/date_format";

const ACCENT = "text-[var(--accent-color,var(--color-primary))]";

export function PerYear({ price }: { price: string }) {
  const { t } = use_i18n();
  const text = t("settings.domain_purchase_per_year", { price });
  const at = text.indexOf(price);

  if (at < 0) return <>{text}</>;

  return (
    <>
      {text.slice(0, at)}
      {price}
      <span className="text-[12px] font-normal text-txt-muted">
        {text.slice(at + price.length)}
      </span>
    </>
  );
}

export function TldGlyph({ info, muted }: { info: tld_info; muted: boolean }) {
  const Icon =
    info.kind === "https"
      ? LockClosedIcon
      : info.kind === "generic"
        ? GlobeAltIcon
        : MapPinIcon;

  return (
    <Icon
      aria-hidden="true"
      className={`h-5 w-5 flex-shrink-0 ${muted ? "text-txt-muted" : "text-txt-secondary"}`}
      data-testid="domain-row-tld-icon"
      data-tld-kind={info.kind}
    />
  );
}

export function tld_description(
  info: tld_info,
  t: ReturnType<typeof use_i18n>["t"],
): string {
  const country = info.region ? region_name(info.region, app_locale()) : "";

  switch (info.kind) {
    case "https":
      return t("settings.domain_purchase_tld_kind_https");
    case "country_open":
      return t("settings.domain_purchase_tld_kind_country_open", { country });
    case "country_local":
      return t("settings.domain_purchase_tld_kind_country_local", { country });
    default:
      return t("settings.domain_purchase_tld_kind_generic");
  }
}

export function TldInfoButton({
  result,
  info,
  price,
  renewal,
}: {
  result: DomainSearchResult;
  info: tld_info;
  price: string | null;
  renewal: string | null;
}) {
  const { t } = use_i18n();
  const privacy = has_whois_privacy(result);
  const label = t("settings.domain_purchase_tld_info_label", { tld: info.tld });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label={label}
          className="inline-flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-txt-muted transition-colors duration-150 hover:text-txt-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,var(--color-primary))]"
          data-testid="domain-row-info"
          type="button"
        >
          <InformationCircleIcon
            aria-hidden="true"
            className="h-[18px] w-[18px]"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-[300px] max-w-[calc(100vw-32px)] p-4"
        data-testid="domain-row-info-panel"
        sideOffset={6}
      >
        <p className="text-[14px] font-semibold text-txt-primary">{label}</p>
        <p className="mt-1 text-[13px] leading-5 text-txt-secondary">
          {tld_description(info, t)}
        </p>
        <dl className="mt-3 space-y-1.5 text-[13px]">
          {price && (
            <div className="flex items-center justify-between gap-3">
              <dt className="text-txt-muted">
                {t("settings.domain_purchase_first_year")}
              </dt>
              <dd className="text-txt-primary">
                <PerYear price={price} />
              </dd>
            </div>
          )}
          {renewal && (
            <div className="flex items-center justify-between gap-3">
              <dt className="text-txt-muted">
                {t("settings.domain_purchase_renewal_heading")}
              </dt>
              <dd className="text-txt-primary">
                <PerYear price={renewal} />
              </dd>
            </div>
          )}
          <div className="flex items-center justify-between gap-3">
            <dt className="text-txt-muted">
              {t("settings.domain_purchase_summary_whois")}
            </dt>
            <dd
              className={privacy ? ACCENT : "text-txt-muted"}
              data-testid="domain-row-info-privacy"
            >
              {privacy
                ? t("settings.domain_purchase_summary_included")
                : t("settings.domain_purchase_summary_not_available")}
            </dd>
          </div>
        </dl>
      </PopoverContent>
    </Popover>
  );
}

export function ResultAction({
  result,
  in_cart,
  cart_mode,
  large = false,
  on_toggle,
}: {
  result: DomainSearchResult;
  in_cart: boolean;
  cart_mode: boolean;
  large?: boolean;
  on_toggle: (result: DomainSearchResult) => void;
}) {
  const { t } = use_i18n();

  if (cart_mode) {
    return (
      <Button
        aria-label={
          in_cart
            ? t("settings.domain_purchase_remove_from_cart", {
                domain: result.domain,
              })
            : t("settings.domain_purchase_add_to_cart", {
                domain: result.domain,
              })
        }
        aria-pressed={in_cart}
        className={`flex-shrink-0 gap-1.5 ${
          large ? "w-full @xl:w-[168px]" : "w-9 !px-0 @sm:w-[132px] @sm:!px-3"
        }`}
        data-testid="domain-row-cart"
        size="lg"
        variant={in_cart ? "secondary" : "primary"}
        onClick={() => on_toggle(result)}
      >
        {in_cart ? (
          <XMarkIcon
            aria-hidden="true"
            className="h-4 w-4 flex-shrink-0 @sm:hidden"
          />
        ) : (
          <ShoppingCartIcon
            aria-hidden="true"
            className="h-4 w-4 flex-shrink-0 @sm:hidden"
          />
        )}
        <span className={large ? "" : "hidden @sm:inline"}>
          {in_cart
            ? t("common.remove")
            : t("settings.domain_purchase_add_to_cart_short")}
        </span>
      </Button>
    );
  }

  return (
    <Button
      aria-label={t("settings.domain_purchase_buy_domain", {
        domain: result.domain,
      })}
      className={`h-11 flex-shrink-0 text-[15px] font-semibold ${
        large ? "w-full @xl:w-[168px]" : "w-[120px]"
      }`}
      data-testid="domain-row-buy"
      size="lg"
      variant="depth"
      onClick={() => on_toggle(result)}
    >
      {t("settings.domain_purchase_buy_action")}
    </Button>
  );
}

export function DomainResultRow({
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
  const badge =
    save !== null
      ? t("settings.domain_purchase_save_percent", { percent: save })
      : null;

  return (
    <Island
      className={`@container ${available ? "" : "bg-[color-mix(in_srgb,var(--text-primary)_2%,transparent)]"}`}
      data-in-cart={in_cart ? "true" : undefined}
      data-state={state}
      data-testid="domain-price-row"
      padding="none"
      selected={in_cart}
    >
      <div className="flex min-h-[64px] items-center gap-3 px-4 py-2.5">
        <TldGlyph info={tld} muted={!available} />
        <div className="min-w-0 flex-1">
          <p className="flex min-w-0 items-center gap-x-1.5">
            <DomainName
              className={`text-[15px] leading-6 ${
                available ? "text-txt-primary" : "text-txt-muted"
              }`}
              domain={result.domain}
            />
            <TldInfoButton
              info={tld}
              price={available ? price : null}
              renewal={available ? renewal : null}
              result={result}
            />
            {badge && available && (
              <Badge
                className="hidden flex-shrink-0 whitespace-nowrap @sm:inline-flex"
                color="green"
                data-testid="domain-row-save"
              >
                {badge}
              </Badge>
            )}
          </p>
          <p
            className={`text-[12px] leading-5 tabular-nums text-txt-muted ${
              available ? "@sm:hidden" : ""
            }`}
          >
            {available
              ? t("settings.domain_purchase_renews_at", { price: renewal })
              : unchecked
                ? t("settings.domain_purchase_unchecked")
                : t("settings.domain_purchase_taken")}
          </p>
          {available && (
            <p
              className="hidden truncate text-[12px] leading-5 text-txt-muted @sm:block"
              data-testid="domain-row-about"
            >
              {tld_description(tld, t)}
              {has_whois_privacy(result) &&
                ` · ${t("settings.domain_purchase_summary_whois")}`}
            </p>
          )}
        </div>
        {available && (
          <div className="flex-shrink-0 text-end">
            <p
              className="flex flex-col items-end @sm:flex-row @sm:items-baseline @sm:justify-end @sm:gap-2"
              data-testid="domain-row-price"
            >
              {save !== null && (
                <span
                  className="text-[13px] text-txt-muted line-through"
                  data-testid="domain-row-regular"
                >
                  {renewal}
                </span>
              )}
              <span className="text-[16px] font-medium leading-6 tracking-[-0.01em] text-txt-primary">
                <PerYear price={price} />
              </span>
            </p>
            <p className="hidden text-[12px] leading-5 text-txt-muted @sm:block">
              {t("settings.domain_purchase_renews_at", { price: renewal })}
            </p>
          </div>
        )}
        {available && (
          <ResultAction
            cart_mode={cart_mode}
            in_cart={in_cart}
            result={result}
            on_toggle={on_toggle}
          />
        )}
      </div>
    </Island>
  );
}

export function CartPopover({
  items,
  total,
  on_remove,
  on_checkout,
}: {
  items: DomainSearchResult[];
  total: string;
  on_remove: (domain: string) => void;
  on_checkout: () => void;
}) {
  const { t } = use_i18n();
  const count = items.length;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          aria-label={t("settings.domain_purchase_cart_aria", { count })}
          className="flex-1 gap-2 px-4 @lg:flex-none"
          data-testid="domain-cart-button"
          size="xl"
          variant="outline"
        >
          <ShoppingCartIcon aria-hidden="true" className="h-[18px] w-[18px]" />
          <span>{t("settings.domain_purchase_cart")}</span>
          {count > 0 && (
            <span
              className={`tabular-nums font-semibold ${ACCENT}`}
              data-testid="domain-cart-count"
            >
              {count}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-[340px] max-w-[calc(100vw-32px)] p-0"
        data-testid="domain-cart-panel"
        sideOffset={8}
      >
        {count === 0 ? (
          <div className="px-5 py-6 text-center">
            <ShoppingCartIcon
              aria-hidden="true"
              className="mx-auto h-6 w-6 text-txt-muted"
            />
            <p className="mt-2 text-[14px] font-medium text-txt-primary">
              {t("settings.domain_purchase_cart_empty")}
            </p>
            <p className="mt-1 text-[13px] text-txt-muted">
              {t("settings.domain_purchase_cart_empty_hint")}
            </p>
          </div>
        ) : (
          <>
            <ul className="max-h-[280px] overflow-y-auto py-1">
              {items.map((item) => (
                <li
                  key={item.domain}
                  className="flex items-center gap-3 px-4 py-2.5"
                  data-testid="domain-cart-item"
                >
                  <DomainName
                    className="min-w-0 flex-1 truncate text-[14px] text-txt-primary"
                    domain={item.domain}
                  />
                  <span className="flex-shrink-0 text-[13px] tabular-nums text-txt-secondary">
                    <PerYear
                      price={format_domain_price(
                        item.price_cents,
                        item.currency,
                      )}
                    />
                  </span>
                  <button
                    aria-label={t("settings.domain_purchase_remove_from_cart", {
                      domain: item.domain,
                    })}
                    className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-txt-muted hover:bg-surf-hover hover:text-txt-primary"
                    data-testid="domain-cart-remove"
                    type="button"
                    onClick={() => on_remove(item.domain)}
                  >
                    <XMarkIcon aria-hidden="true" className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="border-t border-[var(--aster-island-divider,var(--border-secondary))] px-4 py-3">
              <div className="flex items-baseline justify-between text-[14px]">
                <span className="text-txt-secondary">
                  {t("settings.domain_purchase_cart_first_year")}
                </span>
                <span
                  className="font-semibold tabular-nums text-txt-primary"
                  data-testid="domain-cart-total"
                >
                  {total}
                </span>
              </div>
              <Button
                className="mt-3 w-full"
                data-testid="domain-cart-checkout"
                size="lg"
                variant="primary"
                onClick={on_checkout}
              >
                {t("settings.domain_purchase_checkout")}
              </Button>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

export function TldPriceLinks({
  prices,
  selected = null,
  on_pick,
}: {
  prices: TldPriceEntry[];
  selected?: string | null;
  on_pick: (tld: string) => void;
}) {
  const { t } = use_i18n();

  if (prices.length === 0) return null;

  return (
    <div className="mt-6" data-testid="domain-tld-links">
      <p className="sr-only">{t("settings.domain_purchase_popular_endings")}</p>
      <ul className="mx-auto grid max-w-[760px] grid-cols-2 gap-2 @md:grid-cols-4">
        {prices.map((entry) => {
          const price = format_domain_price(entry.price_cents, entry.currency);
          const regular = format_domain_price(
            entry.renewal_price_cents,
            entry.currency,
          );
          const promo = entry.price_cents < entry.renewal_price_cents;

          return (
            <li key={entry.tld}>
              <button
                aria-pressed={selected === entry.tld}
                className={`aster_island aster_island_interactive flex h-full w-full flex-col items-start gap-1 px-4 py-3 text-start tabular-nums ${
                  selected === entry.tld
                    ? "ring-2 ring-inset ring-[var(--accent-color,var(--color-primary))]"
                    : ""
                }`}
                data-testid="domain-tld-link"
                type="button"
                onClick={() => on_pick(entry.tld)}
              >
                <span className="text-[16px] font-semibold leading-6 text-txt-primary">
                  .{entry.tld}
                </span>
                <span className="flex flex-wrap items-baseline gap-x-1.5 text-[13px] leading-5">
                  <span className="font-medium text-txt-primary">
                    <PerYear price={price} />
                  </span>
                  {promo && (
                    <span className="text-[12px] text-txt-muted line-through">
                      {regular}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LandingSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-6 text-center text-[22px] font-semibold leading-tight tracking-tight text-txt-primary @lg:text-[26px]">
        {title}
      </h3>
      {children}
    </section>
  );
}

export function LandingItem({
  icon,
  title,
  description,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      {icon && (
        <span
          aria-hidden="true"
          className="mt-0.5 flex shrink-0 text-txt-primary"
        >
          {icon}
        </span>
      )}
      <div className="min-w-0">
        <p className="text-[15px] font-semibold text-txt-primary">{title}</p>
        <p className="mt-1 text-[14px] leading-relaxed text-txt-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}

export function TldPriceTable({
  prices,
  on_pick,
  heading = true,
}: {
  prices: TldPriceEntry[];
  on_pick: (tld: string) => void;
  heading?: boolean;
}) {
  const { t } = use_i18n();

  if (prices.length === 0) return null;

  return (
    <section data-testid="domain-tld-pricing">
      {heading && (
        <h3 className="mb-6 text-center text-[22px] font-semibold leading-tight tracking-tight text-txt-primary @lg:text-[26px]">
          {t("settings.domain_purchase_pricing_heading")}
        </h3>
      )}
      <Island className="overflow-hidden !bg-transparent" padding="none">
        <ul className="grid gap-0.5">
          {prices.map((entry) => {
            const info = get_tld_info(`x.${entry.tld}`);
            const promo = entry.price_cents < entry.renewal_price_cents;
            const percent = promo
              ? Math.round(
                  (1 - entry.price_cents / entry.renewal_price_cents) * 100,
                )
              : 0;
            const regular = format_domain_price(
              entry.renewal_price_cents,
              entry.currency,
            );

            return (
              <li
                key={entry.tld}
                className="overflow-hidden rounded-[4px] bg-[var(--settings-surface,var(--bg-secondary))] first:rounded-t-[20px] last:rounded-b-[20px]"
              >
                <button
                  className="group flex w-full items-center gap-4 px-4 py-4 text-start transition-colors hover:bg-[var(--bg-hover)] focus-visible:bg-[var(--bg-hover)] focus-visible:outline-none @lg:px-5"
                  data-testid="domain-pricing-row"
                  type="button"
                  onClick={() => on_pick(entry.tld)}
                >
                  <TldGlyph info={info} muted={false} />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="text-[17px] font-semibold leading-6 text-txt-primary">
                        .{entry.tld}
                      </span>
                      {percent > 0 && (
                        <Badge
                          className="flex-shrink-0 whitespace-nowrap"
                          color="blue"
                          data-testid="domain-pricing-save"
                        >
                          {t("settings.domain_purchase_save_percent", {
                            percent,
                          })}
                        </Badge>
                      )}
                    </span>
                    <span className="mt-0.5 hidden text-[13px] leading-5 text-txt-muted @lg:block">
                      {tld_description(info, t)}
                    </span>
                  </span>
                  <span className="flex flex-shrink-0 flex-col items-end tabular-nums">
                    <span className="flex items-baseline gap-2">
                      {promo && (
                        <span className="text-[13px] text-txt-muted line-through">
                          {regular}
                        </span>
                      )}
                      <span className="text-[17px] font-semibold leading-6 text-txt-primary">
                        <PerYear
                          price={format_domain_price(
                            entry.price_cents,
                            entry.currency,
                          )}
                        />
                      </span>
                    </span>
                    <span className="text-[12.5px] leading-5 text-txt-muted">
                      {t("settings.domain_purchase_renews_at", {
                        price: regular,
                      })}
                    </span>
                  </span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="h-4 w-4 flex-shrink-0 text-txt-muted transition-colors group-hover:text-txt-primary rtl:rotate-180"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </Island>
    </section>
  );
}
