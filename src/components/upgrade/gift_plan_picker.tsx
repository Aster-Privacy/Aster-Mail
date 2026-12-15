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
import type { SpecialOfferStatus } from "@/services/api/offers";

import { useCallback, useState } from "react";

import { Segmented } from "@/components/settings/billing/plan_card";
import {
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";
import { use_i18n } from "@/lib/i18n/context";
import { format_price } from "@/services/api/billing";
import {
  GIFT_TERMS,
  GIFT_TERM_MONTHS,
  type GiftTerm,
  gift_term_allowed,
  gift_term_label_key,
  gift_term_list_cents,
  gift_term_price_cents,
} from "@/lib/gift_checkout";
import { SPECIAL_OFFER_BILLED_CURRENCY } from "@/lib/special_offer";

export const GIFT_PLAN_ORDER = ["star", "nova", "supernova", "duo", "family"];

export function gift_campaign_plan_codes(
  status: Pick<
    SpecialOfferStatus,
    "gifts_enabled" | "gift_percent_off" | "gift_plan_codes"
  > | null,
): string[] {
  if (!status?.gifts_enabled || (status.gift_percent_off ?? 0) <= 0) return [];

  const offered = status.gift_plan_codes ?? [];

  return GIFT_PLAN_ORDER.filter((code) => offered.includes(code));
}

export function gift_plan_tier(code: string) {
  return (
    PLAN_TIERS.find((tier) => tier.id === code) ??
    FAMILY_PLAN_TIERS.find((tier) => tier.id === code)
  );
}

export function gift_price_labels(
  code: string,
  term_months: number,
  percent_off: number,
) {
  const tier = gift_plan_tier(code);

  if (!tier) return null;

  return {
    offer: format_price(
      gift_term_price_cents(
        tier.monthly_cents,
        tier.yearly_cents,
        term_months,
        percent_off,
      ),
      SPECIAL_OFFER_BILLED_CURRENCY,
    ),
    list: format_price(
      gift_term_list_cents(tier.monthly_cents, tier.yearly_cents, term_months),
      SPECIAL_OFFER_BILLED_CURRENCY,
    ),
  };
}

export function use_gift_selection(plan_codes: string[]) {
  const [term, set_term] = useState<GiftTerm>(GIFT_TERM_MONTHS);
  const [choice, set_choice] = useState<string | null>(null);
  const available = plan_codes.filter((code) => gift_term_allowed(code, term));
  const selected =
    choice && available.includes(choice) ? choice : (available[0] ?? null);

  const reset = useCallback(() => {
    set_term(GIFT_TERM_MONTHS);
    set_choice(null);
  }, []);

  return {
    term,
    set_term,
    selected,
    select: set_choice,
    reset,
  };
}

interface GiftPlanPickerProps {
  plan_codes: string[];
  percent_off: number;
  term: GiftTerm;
  on_term_change: (term: GiftTerm) => void;
  selected: string | null;
  on_select: (code: string) => void;
  id_prefix: string;
}

export function GiftPlanPicker({
  plan_codes,
  percent_off,
  term,
  on_term_change,
  selected,
  on_select,
  id_prefix,
}: GiftPlanPickerProps) {
  const { t } = use_i18n();
  const term_label = t(gift_term_label_key(term));
  const plan_label_id = `${id_prefix}_plan_label`;

  return (
    <>
      <div
        aria-label={t("settings.gift_length_label")}
        className="mt-5"
        role="group"
      >
        <Segmented
          compact
          class_name="max-w-none"
          on_change={(next: string) => on_term_change(Number(next) as GiftTerm)}
          options={GIFT_TERMS.map((value) => ({
            id: String(value),
            label: t(gift_term_label_key(value)),
          }))}
          value={String(term)}
        />
      </div>
      <p
        className="mt-4 text-[13px] font-medium text-txt-secondary"
        id={plan_label_id}
      >
        {t("settings.holiday_gift_choose_plan")}
      </p>
      <div
        aria-labelledby={plan_label_id}
        className="special_offer_plans mt-2"
        role="radiogroup"
      >
        {plan_codes.map((code) => {
          const tier = gift_plan_tier(code);
          const allowed = gift_term_allowed(code, term);
          const labels = gift_price_labels(code, term, percent_off);
          const is_selected = allowed && code === selected;

          return (
            <label
              key={code}
              className="special_offer_plan"
              data-disabled={!allowed || undefined}
              data-selected={is_selected || undefined}
            >
              <input
                checked={is_selected}
                className="sr-only"
                disabled={!allowed}
                name={`${id_prefix}_plan`}
                type="radio"
                value={code}
                onChange={() => on_select(code)}
              />
              <span aria-hidden="true" className="special_offer_radio" />
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold leading-5 text-txt-primary">
                  {tier?.name ?? code}
                </span>
                {!allowed && (
                  <span className="block text-[12px] leading-4 text-txt-tertiary">
                    {t("settings.gift_star_min_term")}
                  </span>
                )}
              </span>
              {labels && allowed && (
                <span className="flex shrink-0 items-baseline gap-2">
                  <span className="text-[12px] text-txt-tertiary line-through">
                    {labels.list}
                  </span>
                  <span className="text-[14px] font-semibold text-txt-primary">
                    {labels.offer}
                  </span>
                  <span className="text-[12px] font-medium text-txt-tertiary">
                    {t("settings.holiday_gift_for_term", { term: term_label })}
                  </span>
                </span>
              )}
            </label>
          );
        })}
      </div>
    </>
  );
}
