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
import type { TranslationKey } from "@/lib/i18n/types";

import { promo_server_code_key } from "./plan_change_discount_text";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

const SERVER_CODE_KEYS: Record<string, TranslationKey> = {
  NOT_FOUND: "settings.plan_not_available",
  BILLING_NOT_CONFIGURED: "settings.billing_unavailable",
  STRIPE_ERROR: "settings.billing_unavailable",
  RATE_LIMIT_EXCEEDED: "settings.checkout_rate_limited",
  CONFLICT: "settings.checkout_already_active",
  FINGERPRINT_MISMATCH: "settings.checkout_session_mismatch",
  FAMILY_GROUP_MEMBER: "settings.checkout_family_group_member",
  FAMILY_PLAN_ACTIVE: "settings.checkout_family_plan_active",
  CRYPTO_OPEN_INVOICE_LIMIT: "settings.checkout_crypto_open_invoice_limit",
  CRYPTO_ACTIVE_CARD_SUBSCRIPTION: "settings.checkout_crypto_active_card",
  UNPAID_SUBSCRIPTION: "settings.checkout_unpaid_subscription",
  PENDING_CANCELLATION: "settings.checkout_pending_cancellation",
  DUPLICATE_SUBSCRIPTION: "settings.checkout_duplicate_subscription",
  PROVIDER_UNREACHABLE: "settings.checkout_provider_unreachable",
  SCA_REQUIRED: "settings.checkout_sca_required",
  CARD_DECLINED: "settings.checkout_card_declined",
  COLLECTION_FAILED: "settings.checkout_collection_failed",
  SPECIAL_OFFER_UNAVAILABLE: "settings.special_offer_unavailable",
};

const DECLINE_REASON_KEYS: Record<string, TranslationKey> = {
  insufficient_funds: "settings.checkout_decline_insufficient_funds",
  expired_card: "settings.checkout_decline_expired_card",
  card_details: "settings.checkout_decline_card_details",
  card_not_supported: "settings.checkout_decline_card_not_supported",
  authentication_required: "settings.checkout_sca_required",
  try_again: "settings.checkout_decline_try_again",
  limit_exceeded: "settings.checkout_decline_limit_exceeded",
  contact_bank: "settings.checkout_decline_contact_bank",
};

export function checkout_error_text(
  t: Translate,
  server_code?: string | null,
  decline_reason?: string | null,
): string {
  if (server_code === "CARD_DECLINED" && decline_reason) {
    const decline_key = Object.prototype.hasOwnProperty.call(
      DECLINE_REASON_KEYS,
      decline_reason,
    )
      ? DECLINE_REASON_KEYS[decline_reason]
      : undefined;

    if (decline_key) return t(decline_key);
  }

  const key = server_code
    ? (SERVER_CODE_KEYS[server_code] ?? promo_server_code_key(server_code))
    : undefined;

  return t(key ?? "settings.failed_checkout");
}

const PAYMENT_METHOD_CODES = new Set([
  "CARD_DECLINED",
  "COLLECTION_FAILED",
  "UNPAID_SUBSCRIPTION",
]);

export function needs_payment_method_update(
  server_code?: string | null,
): boolean {
  return !!server_code && PAYMENT_METHOD_CODES.has(server_code);
}
