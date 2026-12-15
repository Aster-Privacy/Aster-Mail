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
import type { SpecialOfferStatus } from "@/services/api/offers";

export const DEFAULT_OFFER_COPY_PERCENT_OFF = 50;
export const DEFAULT_OFFER_COPY_DURATION_MONTHS = 12;

export type SpecialOfferCopyKey =
  | "settings.special_offer_title"
  | "settings.special_offer_subtitle"
  | "settings.special_offer_button"
  | "settings.special_offer_terms"
  | "settings.special_offer_black_friday_title"
  | "settings.special_offer_black_friday_body"
  | "settings.holiday_offer_title"
  | "settings.holiday_offer_body";

export interface SpecialOfferCopy {
  title_key: SpecialOfferCopyKey;
  body_key: SpecialOfferCopyKey;
  tip_key: SpecialOfferCopyKey;
  params: { percent: string; months: string };
}

type SpecialOfferCopyInput = Partial<
  Pick<SpecialOfferStatus, "theme" | "percent_off" | "duration_months">
>;

export function special_offer_copy(
  status: SpecialOfferCopyInput | null | undefined,
): SpecialOfferCopy {
  const percent_off = status?.percent_off ?? DEFAULT_OFFER_COPY_PERCENT_OFF;
  const duration_months =
    status?.duration_months ?? DEFAULT_OFFER_COPY_DURATION_MONTHS;
  const params = {
    percent: String(percent_off),
    months: String(duration_months),
  };

  if (status?.theme === "black_friday") {
    return {
      title_key: "settings.special_offer_black_friday_title",
      body_key: "settings.special_offer_black_friday_body",
      tip_key: "settings.special_offer_black_friday_title",
      params,
    };
  }

  if (status?.theme === "holiday") {
    return {
      title_key: "settings.holiday_offer_title",
      body_key: "settings.holiday_offer_body",
      tip_key: "settings.holiday_offer_title",
      params,
    };
  }

  const matches_default_copy =
    (!status?.theme || status.theme === "default") &&
    percent_off === DEFAULT_OFFER_COPY_PERCENT_OFF &&
    duration_months === DEFAULT_OFFER_COPY_DURATION_MONTHS;

  if (matches_default_copy) {
    return {
      title_key: "settings.special_offer_title",
      body_key: "settings.special_offer_subtitle",
      tip_key: "settings.special_offer_subtitle",
      params,
    };
  }

  return {
    title_key: "settings.special_offer_button",
    body_key: "settings.special_offer_terms",
    tip_key: "settings.special_offer_terms",
    params,
  };
}
