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

export function gift_price_cents(
  yearly_cents: number,
  percent_off: number,
): number {
  return offer_price_cents(yearly_cents, percent_off);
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
): Promise<GiftCheckoutOutcome> {
  const response = await start_gift_checkout(plan_code);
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
