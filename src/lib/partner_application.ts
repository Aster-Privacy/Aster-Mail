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
import type { AffiliateApplication } from "@/services/api/billing";

export const COMPANY_MAX = 120;
export const CONTACT_NAME_MAX = 100;
export const WEBSITE_MAX = 300;
export const PROMOTION_PLAN_MIN = 20;
export const PROMOTION_PLAN_MAX = 2000;

export const SITE_TYPES = [
  "review_site",
  "blog",
  "video",
  "agency",
  "other",
] as const;

export const AUDIENCES = [
  "under_10k",
  "10k_100k",
  "100k_1m",
  "over_1m",
] as const;

export const COMMISSIONS = ["20", "30", "higher"] as const;

export type PartnerField = keyof AffiliateApplication;

export type PartnerFieldErrors = Partial<Record<PartnerField, TranslationKey>>;

export const PARTNER_FIELD_ORDER: PartnerField[] = [
  "company",
  "website",
  "contact_name",
  "site_type",
  "audience",
  "commission",
  "promotion_plan",
];

const FIELD_ERROR_KEYS: Record<PartnerField, TranslationKey> = {
  company: "settings.partner_error_company",
  website: "settings.partner_error_website",
  contact_name: "settings.partner_error_contact_name",
  site_type: "settings.partner_error_choice",
  audience: "settings.partner_error_choice",
  commission: "settings.partner_error_choice",
  promotion_plan: "settings.partner_error_plan",
};

const SERVER_CODE_FIELDS: Record<string, PartnerField> = {
  AFFILIATE_COMPANY_INVALID: "company",
  AFFILIATE_WEBSITE_INVALID: "website",
  AFFILIATE_CONTACT_NAME_INVALID: "contact_name",
  AFFILIATE_PLAN_INVALID: "promotion_plan",
};

export function empty_partner_application(): AffiliateApplication {
  return {
    company: "",
    website: "",
    contact_name: "",
    site_type: "",
    audience: "",
    commission: "",
    promotion_plan: "",
  };
}

export function is_valid_partner_website(value: string): boolean {
  const trimmed = value.trim();

  if (!trimmed || trimmed.length > WEBSITE_MAX || /\s/.test(trimmed)) {
    return false;
  }

  try {
    const url = new URL(
      trimmed.includes("://") ? trimmed : `https://${trimmed}`,
    );

    if (url.protocol !== "http:" && url.protocol !== "https:") return false;
    if (url.username || url.password) return false;

    return /^[^.].*\.(?!\d+$)[^.]{2,}\.?$/.test(url.hostname);
  } catch {
    return false;
  }
}

export function validate_partner_application(
  application: AffiliateApplication,
): PartnerFieldErrors {
  const plan_length = [...application.promotion_plan.trim()].length;
  const is_valid: Record<PartnerField, boolean> = {
    company: application.company.trim().length > 0,
    website: is_valid_partner_website(application.website),
    contact_name: application.contact_name.trim().length > 0,
    site_type: application.site_type !== "",
    audience: application.audience !== "",
    commission: application.commission !== "",
    promotion_plan:
      plan_length >= PROMOTION_PLAN_MIN && plan_length <= PROMOTION_PLAN_MAX,
  };
  const errors: PartnerFieldErrors = {};

  for (const field of PARTNER_FIELD_ORDER) {
    if (!is_valid[field]) errors[field] = FIELD_ERROR_KEYS[field];
  }

  return errors;
}

export function partner_error_for_server_code(
  server_code: string | undefined,
): PartnerFieldErrors | null {
  const field = SERVER_CODE_FIELDS[server_code ?? ""];

  return field ? { [field]: FIELD_ERROR_KEYS[field] } : null;
}
