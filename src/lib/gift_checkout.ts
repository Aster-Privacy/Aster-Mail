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
import type { TranslationKey } from "@/lib/i18n/types";

import { payment_url_or_throw } from "@/lib/payment_url";
import { is_tauri_env } from "@/services/api/client/helpers";
import {
  type GiftErrorCode,
  gift_error_code,
  start_gift_checkout,
} from "@/services/api/gifts";
import { offer_price_cents } from "@/lib/special_offer";

export const GIFT_TERM_MONTHS = 12;

export const GIFT_TERMS = [1, 3, 6, 12] as const;

export type GiftTerm = (typeof GIFT_TERMS)[number];

const GIFT_TERM_LABEL_KEYS: Record<GiftTerm, TranslationKey> = {
  1: "settings.gift_term_1_month",
  3: "settings.gift_term_3_months",
  6: "settings.gift_term_6_months",
  12: "settings.gift_term_1_year",
};

export function gift_term_label_key(term_months: number): TranslationKey {
  return (
    GIFT_TERM_LABEL_KEYS[term_months as GiftTerm] ??
    GIFT_TERM_LABEL_KEYS[GIFT_TERM_MONTHS]
  );
}

export function gift_term_or_default(term_months?: number | null): GiftTerm {
  return (GIFT_TERMS as readonly number[]).includes(term_months ?? -1)
    ? (term_months as GiftTerm)
    : GIFT_TERM_MONTHS;
}

export function gift_term_allowed(
  plan_code: string,
  term_months: number,
): boolean {
  if (!(GIFT_TERMS as readonly number[]).includes(term_months)) return false;

  return !(plan_code === "star" && term_months === 1);
}

export function gift_term_list_cents(
  monthly_cents: number,
  yearly_cents: number,
  term_months: number,
): number {
  return term_months === GIFT_TERM_MONTHS
    ? yearly_cents
    : monthly_cents * term_months;
}

export function gift_price_cents(
  list_cents: number,
  percent_off: number,
): number {
  return offer_price_cents(list_cents, percent_off);
}

export function gift_term_price_cents(
  monthly_cents: number,
  yearly_cents: number,
  term_months: number,
  percent_off: number,
): number {
  return gift_price_cents(
    gift_term_list_cents(monthly_cents, yearly_cents, term_months),
    percent_off,
  );
}

const GIFT_ERROR_KEYS: Record<GiftErrorCode, TranslationKey> = {
  GIFT_LIMIT_REACHED: "settings.gift_error_limit_reached",
  GIFT_CHECKOUTS_OPEN: "settings.gift_error_checkouts_open",
  GIFTS_UNAVAILABLE: "settings.gift_error_unavailable",
  GIFT_ALREADY_REDEEMED: "settings.gift_error_already_redeemed",
  GIFT_VOID: "settings.gift_error_void",
  GIFT_NOT_FOUND: "settings.gift_error_not_found",
  GIFT_OWN_PURCHASE: "settings.gift_error_own_purchase",
  GIFT_RECIPIENT_HAS_PLAN: "settings.gift_error_recipient_has_plan",
};

export function gift_error_key(code: GiftErrorCode | null): TranslationKey {
  return code ? GIFT_ERROR_KEYS[code] : "settings.gift_error_generic";
}

export interface GiftCheckoutOutcome {
  ok: boolean;
  error_key?: TranslationKey;
}

export async function open_gift_checkout(
  plan_code: string,
  term_months: number = GIFT_TERM_MONTHS,
): Promise<GiftCheckoutOutcome> {
  const response = await start_gift_checkout(plan_code, term_months);
  const url = response.data?.url;

  if (!url) {
    return { ok: false, error_key: gift_error_key(gift_error_code(response)) };
  }

  try {
    const parsed = new URL(payment_url_or_throw(url));

    if (is_tauri_env()) {
      const core = await import("@tauri-apps/api/core");

      await core.invoke("open_external_url", { url: parsed.toString() });
    } else {
      window.location.href = parsed.toString();
    }

    return { ok: true };
  } catch {
    return { ok: false, error_key: "settings.gift_error_generic" };
  }
}
