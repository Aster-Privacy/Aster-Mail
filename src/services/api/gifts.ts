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
import type { ApiResponse } from "./client/helpers";

import { api_client } from "./client";

export type GiftStatus = "ready" | "redeemed" | "void";

export interface GiftSummary {
  id: string;
  code: string;
  plan_code: string;
  status: GiftStatus;
  created_at: string;
  redeemed_at: string | null;
  link: string;
  term_months?: number;
}

export interface GiftPreview {
  plan_code: string;
  status: GiftStatus;
  term_months?: number;
}

export interface GiftRedeemResult {
  plan_code: string;
  term_months: number;
}

export const GIFT_ERROR_CODES = [
  "GIFT_LIMIT_REACHED",
  "GIFT_CHECKOUTS_OPEN",
  "GIFTS_UNAVAILABLE",
  "GIFT_ALREADY_REDEEMED",
  "GIFT_VOID",
  "GIFT_NOT_FOUND",
  "GIFT_OWN_PURCHASE",
  "GIFT_RECIPIENT_HAS_PLAN",
] as const;

export type GiftErrorCode = (typeof GIFT_ERROR_CODES)[number];

export function gift_error_code(
  response: Pick<ApiResponse<unknown>, "server_code">,
): GiftErrorCode | null {
  const code = response.server_code ?? "";

  return (GIFT_ERROR_CODES as readonly string[]).includes(code)
    ? (code as GiftErrorCode)
    : null;
}

export function list_gifts(): Promise<ApiResponse<GiftSummary[]>> {
  return api_client.get<GiftSummary[]>("/payments/v1/gifts", {
    skip_cache: true,
  });
}

export function start_gift_checkout(
  plan_code: string,
  term_months: number,
): Promise<ApiResponse<{ url: string }>> {
  return api_client.post<{ url: string }>("/payments/v1/gifts/checkout", {
    plan_code,
    term_months,
  });
}

export function preview_gift(code: string): Promise<ApiResponse<GiftPreview>> {
  return api_client.get<GiftPreview>(
    `/payments/v1/gifts/preview/${encodeURIComponent(code)}`,
    { skip_cache: true },
  );
}

export function redeem_gift(
  code: string,
): Promise<ApiResponse<GiftRedeemResult>> {
  return api_client.post<GiftRedeemResult>("/payments/v1/gifts/redeem", {
    code,
  });
}
