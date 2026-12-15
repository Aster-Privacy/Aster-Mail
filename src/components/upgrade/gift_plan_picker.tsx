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
import { IslandRow, IslandSection } from "@aster/ui";

import { Segmented } from "@/components/settings/billing/plan_card";
import {
  PLAN_FEATURE_ICONS,
  type PlanFeatureIcon,
} from "@/components/settings/billing/plan_feature_icons";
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
import { checkout_tier_highlights } from "@/components/settings/billing/checkout_highlights";
import { app_locale } from "@/utils/date_format";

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

const GIFT_OFFER_TIME_ZONE = "America/Los_Angeles";

export function gift_offer_end_date(
  status:
    Pick<SpecialOfferStatus, "gift_ends_at" | "ends_at"> | null | undefined,
) {
  const ends_at = status?.gift_ends_at ?? status?.ends_at;

  if (!ends_at) return null;

  const ends_ms = Date.parse(ends_at);

  if (Number.isNaN(ends_ms) || ends_ms <= Date.now()) return null;

  return new Intl.DateTimeFormat(app_locale(), {
    month: "long",
    day: "numeric",
    timeZone: GIFT_OFFER_TIME_ZONE,
  }).format(new Date(ends_ms));
}

type translate = ReturnType<typeof use_i18n>["t"];

function row_label(text: string): string {
  const trimmed = text.trim();

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export interface GiftFeatureRow {
  icon: PlanFeatureIcon;
  value?: string;
  label: string;
}

export function gift_plan_features(
  code: string,
  t: translate,
): GiftFeatureRow[] {
  const shared: GiftFeatureRow[] = [
    { icon: "lock", label: t("settings.f_e2ee") },
    { icon: "shield", label: t("settings.f_zero_knowledge") },
  ];

  if (code === "duo" || code === "family") {
    const is_duo = code === "duo";

    return [
      {
        icon: "members",
        label: t(
          is_duo
            ? "settings.family_feat_members_2"
            : "settings.family_feat_members_6",
        ),
      },
      {
        icon: "storage",
        label: t(
          is_duo
            ? "settings.family_feat_pool_1tb"
            : "settings.family_feat_pool_3tb",
        ),
      },
      {
        icon: "everything",
        label: t(
          is_duo
            ? "settings.family_feat_everything_nova"
            : "settings.family_feat_everything_supernova",
        ),
      },
      ...shared,
    ];
  }

  const tier = checkout_tier_highlights(code);

  if (!tier) return [];

  const unlimited = t("settings.unlimited");

  return [
    {
      icon: "storage",
      value: tier.storage,
      label: row_label(t("settings.plan_f_storage", { value: "" })),
    },
    {
      icon: "alias",
      value: tier.aliases ?? unlimited,
      label: row_label(t("settings.plan_f_aliases", { value: "" })),
    },
    {
      icon: "domain",
      value: tier.domains ?? unlimited,
      label: row_label(t("settings.plan_f_domains", { value: "" })),
    },
    {
      icon: "attachment",
      value: tier.attachments,
      label: row_label(t("settings.attachments_suffix")),
    },
    ...shared,
    { icon: "apps", label: t("settings.plan_f_imap_smtp_bridge") },
    { icon: "support", label: t("settings.plan_f_support_priority") },
  ];
}

export function GiftPlanFeatures({ code }: { code: string }) {
  const { t } = use_i18n();
  const tier = gift_plan_tier(code);
  const rows = gift_plan_features(code, t);

  if (!tier || rows.length === 0) return null;

  return (
    <IslandSection
      divided
      title={t("settings.gift_features_title", { plan: tier.name })}
    >
      {rows.map((row) => {
        const Icon = PLAN_FEATURE_ICONS[row.icon];

        return (
          <IslandRow
            key={row.label}
            icon={<Icon aria-hidden="true" />}
            label={row.label}
            value={row.value}
          />
        );
      })}
    </IslandSection>
  );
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
          neutral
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
        className="mt-5 text-[13px] font-medium text-txt-secondary"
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
