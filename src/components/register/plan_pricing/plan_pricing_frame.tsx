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

import {
  FAMILY_CARDS,
  INDIVIDUAL_CARDS,
  yearly_save_percent,
  type PlanApp,
  type PlanAudience,
  type PlanBillingPeriod,
  type PlanCard,
  type PlanCode,
  type PlanRow,
} from "./plan_pricing_data";
import icon_mail from "./icons/nav_mail_mark.png";
import icon_calendar from "./icons/nav_calendar_mark.png";
import icon_messages from "./icons/nav_messages_mark.png";
import icon_domains from "./icons/nav_domains_mark.svg";
import icon_bridge from "./icons/nav_bridge_mark.png";
import "./plan_pricing_frame.css";

import { convert_cents } from "@/components/settings/billing/billing_constants";
import { format_price } from "@/services/api/billing";
import { use_i18n } from "@/lib/i18n/context";
import { pricing_comparison_url } from "@/lib/canonical_urls";
import { marketing_url } from "@/lib/site_hosts";

const APPS: Record<PlanApp, { name: string; src: string }> = {
  mail: { name: "Aster Mail", src: icon_mail },
  calendar: { name: "Aster Calendar", src: icon_calendar },
  messages: { name: "Aster Messages", src: icon_messages },
  domains: { name: "Aster Domains", src: icon_domains },
  bridge: { name: "Aster Bridge", src: icon_bridge },
};

interface PlanPricingFrameProps {
  audience: PlanAudience;
  billing_period: PlanBillingPeriod;
  currency: string;
  currency_control?: ReactNode;
  disabled?: boolean;
  loading_slot?: ReactNode;
  notice_slot?: ReactNode;
  discount_percent?: number | null;
  discounted_cents?: (cents: number) => number;
  on_audience_change: (audience: PlanAudience) => void;
  on_billing_change: (period: PlanBillingPeriod) => void;
  on_select_plan: (code: PlanCode) => void;
  on_continue_free: () => void;
}

type Translate = ReturnType<typeof use_i18n>["t"];

function translate(
  t: Translate,
  key: string,
  params?: Record<string, string | number>,
): string {
  return t(key as Parameters<Translate>[0], params);
}

export function format_plan_price(cents: number, currency: string): string {
  if (cents % 100 !== 0) return format_price(cents, currency);

  return new Intl.NumberFormat(document.documentElement.lang || "en", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function PlanPricingFrame({
  audience,
  billing_period,
  currency,
  currency_control,
  disabled = false,
  loading_slot,
  notice_slot,
  discount_percent,
  discounted_cents = (cents) => cents,
  on_audience_change,
  on_billing_change,
  on_select_plan,
  on_continue_free,
}: PlanPricingFrameProps) {
  const { t } = use_i18n();
  const is_yearly = billing_period === "yearly";
  const cards = audience === "family" ? FAMILY_CARDS : INDIVIDUAL_CARDS;
  const price = (usd_cents: number) =>
    format_plan_price(convert_cents(usd_cents, currency), currency);

  const row_strong = (row: PlanRow) =>
    row.strong?.startsWith("plan_pricing.")
      ? translate(t, row.strong, row.params)
      : row.strong;

  const render_card = (card: PlanCard) => {
    const is_free = card.code === "free";
    const base_month_cents = is_yearly
      ? Math.round(card.yearly_cents / 12)
      : card.monthly_cents;
    const yearly_cents = discounted_cents(card.yearly_cents);
    const shown_cents = is_yearly
      ? Math.round(yearly_cents / 12)
      : discounted_cents(card.monthly_cents);
    const save_cents = card.monthly_cents * 12 - card.yearly_cents;

    return (
      <article
        key={card.code}
        className={`pp_col ${card.is_premium ? "pp_col_premium" : ""}`}
        data-plan={card.code}
      >
        {card.is_premium && (
          <span aria-hidden="true" className="pp_ring">
            <span className="pp_ring_fluid" />
          </span>
        )}
        <div className="pp_panel">
          <h3 className="pp_name">
            {card.name}
            {card.is_premium && (
              <span className="pp_flag">{t("plan_pricing.most_popular")}</span>
            )}
          </h3>
          <p className="pp_price">
            {price(shown_cents)}
            {!!discount_percent && shown_cents !== base_month_cents && (
              <s className="pp_was">{price(base_month_cents)}</s>
            )}
          </p>
          {is_free ? (
            <p className="pp_per">{t("plan_pricing.free_no_card")}</p>
          ) : (
            <p className="pp_per">
              {is_yearly ? (
                <>
                  <span>
                    {t("plan_pricing.per_month_annual", {
                      amount: price(yearly_cents),
                    })}
                  </span>
                  <span className="pp_saving">
                    {t("plan_pricing.save_per_year", {
                      amount: price(save_cents),
                    })}
                  </span>
                </>
              ) : (
                <>
                  <span>{t("plan_pricing.per_month_monthly")}</span>
                  <button
                    className="pp_hint"
                    type="button"
                    onClick={() => on_billing_change("yearly")}
                  >
                    {t("plan_pricing.save_if_annual", {
                      amount: price(save_cents),
                    })}
                  </button>
                </>
              )}
            </p>
          )}
          <div className="pp_cta_wrap">
            <button
              className={`aster_btn aster_btn_xl pp_cta ${card.is_premium ? "aster_btn_depth" : "aster_btn_secondary"}`}
              disabled={disabled}
              type="button"
              onClick={() =>
                is_free ? on_continue_free() : on_select_plan(card.code)
              }
            >
              {is_free
                ? t("plan_pricing.cta_free")
                : t("plan_pricing.cta_plan", { plan: card.name })}
            </button>
            {!is_free && (
              <p className="pp_guarantee">{t("plan_pricing.card_guarantee")}</p>
            )}
          </div>
        </div>
        <div className="pp_body">
          <ul aria-label={t("plan_pricing.apps_label")} className="pp_apps">
            {card.apps.map((app) => (
              <li key={app}>
                <img
                  alt={APPS[app].name}
                  draggable={false}
                  height={24}
                  src={APPS[app].src}
                  title={APPS[app].name}
                  width={24}
                />
              </li>
            ))}
          </ul>
          <p className="pp_lead">
            {card.previous_name
              ? t("plan_pricing.list_next", { plan: card.previous_name })
              : t("plan_pricing.list_first", { plan: card.name })}
          </p>
          <ul className="pp_rows">
            {card.rows.map((row) => (
              <li key={row.id} className="pp_row">
                <svg
                  aria-hidden="true"
                  className="pp_check"
                  viewBox="0 0 20 20"
                >
                  <path
                    d="M4.5 10.5l3.6 3.6L15.5 6.4"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                  />
                </svg>
                <span className="pp_row_text">
                  {row.strong && <strong>{row_strong(row)}</strong>}
                  {row.strong ? " " : ""}
                  {translate(t, row.key, row.params)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  };

  return (
    <div className="pp_section">
      <div className="pp_head">
        <h1 className="pp_title">{t("plan_pricing.title")}</h1>
        <p className="pp_sub">{t("plan_pricing.subtitle")}</p>
        {notice_slot}
      </div>

      <div className="pp_frame">
        <div className="pp_bar">
          <div
            aria-label={t("plan_pricing.tabs_label")}
            className="pp_switch pp_tabs"
            data-second={audience === "family"}
            role="group"
          >
            <span aria-hidden="true" className="pp_thumb" />
            {(["individual", "family"] as const).map((type) => (
              <button
                key={type}
                aria-pressed={audience === type}
                type="button"
                onClick={() => on_audience_change(type)}
              >
                {type === "individual"
                  ? t("plan_pricing.tab_personal")
                  : t("plan_pricing.tab_family")}
              </button>
            ))}
          </div>
          <div className="pp_billing">
            <p className="pp_save">
              {t("plan_pricing.save_note", {
                percent: yearly_save_percent(cards),
              })}
            </p>
            <div
              aria-label={t("plan_pricing.billing_label")}
              className="pp_switch pp_seg"
              data-second={is_yearly}
              role="group"
            >
              <span aria-hidden="true" className="pp_thumb" />
              {(["monthly", "yearly"] as const).map((period) => (
                <button
                  key={period}
                  aria-pressed={billing_period === period}
                  type="button"
                  onClick={() => on_billing_change(period)}
                >
                  {period === "yearly"
                    ? t("plan_pricing.annual")
                    : t("plan_pricing.monthly")}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading_slot ?? (
          <div className={`pp_grid pp_grid_${cards.length}`}>
            {cards.map(render_card)}
          </div>
        )}

        <p className="pp_note">
          {currency === "usd"
            ? t("plan_pricing.notes_line")
            : t("settings.prices_converted_note")}
        </p>
        {currency_control && (
          <div className="pp_currency">{currency_control}</div>
        )}
      </div>

      <div className="pp_after">
        <a
          className="pp_compare_link"
          href={`${pricing_comparison_url()}#comparison`}
          rel="noopener noreferrer"
          target="_blank"
        >
          {t("plan_pricing.compare_all")}
        </a>
        <p className="pp_offer">
          {t("plan_pricing.discounts_line")}{" "}
          <a
            className="pp_offer_link"
            href={marketing_url("/discounts")}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("plan_pricing.discounts_link")}
          </a>
        </p>
        <p className="pp_offer pp_shared">
          {t("plan_pricing.shared_line")}{" "}
          <button
            className="pp_offer_link"
            type="button"
            onClick={() => on_audience_change("family")}
          >
            {t("plan_pricing.shared_link")}
          </button>
        </p>
        {audience === "family" && (
          <button
            className="pp_continue_free"
            disabled={disabled}
            type="button"
            onClick={on_continue_free}
          >
            {t("auth.plan_continue_as_free")}
          </button>
        )}
      </div>
    </div>
  );
}
