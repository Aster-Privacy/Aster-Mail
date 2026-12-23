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
import {
  FAMILY_PLAN_TIERS,
  PLAN_TIERS,
} from "@/components/settings/billing/billing_constants";

export type PlanAudience = "individual" | "family";

export type PlanBillingPeriod = "monthly" | "yearly";

export type PlanCode =
  "free" | "star" | "nova" | "supernova" | "duo" | "family";

export type PlanApp = "mail" | "calendar" | "messages" | "domains" | "bridge";

export interface PlanRow {
  id: string;
  key: string;
  strong?: string;
  params?: Record<string, string>;
}

export interface PlanCard {
  code: PlanCode;
  name: string;
  monthly_cents: number;
  yearly_cents: number;
  is_premium: boolean;
  previous_name?: string;
  apps: PlanApp[];
  rows: PlanRow[];
}

const UNLIMITED = "plan_pricing.unlimited";

const FREE_APPS: PlanApp[] = ["mail", "calendar", "messages", "domains"];
const PAID_APPS: PlanApp[] = [...FREE_APPS, "bridge"];

const storage = (strong: string): PlanRow => ({
  id: "storage",
  key: "plan_pricing.storage",
  strong,
});

const shared_storage = (strong: string): PlanRow => ({
  id: "storage",
  key: "plan_pricing.shared_storage",
  strong,
});

const counted = (
  id: string,
  strong: string,
  one_key: string,
  many_key: string,
): PlanRow => ({
  id,
  strong,
  key: `plan_pricing.${strong === "1" ? one_key : many_key}`,
});

const aliases = (strong: string) =>
  counted("aliases", strong, "alias_one", "aliases");

const domains = (strong: string) =>
  counted("domains", strong, "domain_one", "domains");

const external = (strong: string) =>
  counted("external", strong, "external_account_one", "external_accounts");

const attachments = (strong: string): PlanRow => ({
  id: "attachments",
  key: "plan_pricing.attachments",
  strong,
});

const calendars = (strong: string, booking: string): PlanRow =>
  booking === "1"
    ? { id: "calendar", key: "plan_pricing.calendar_one_booking", strong }
    : {
        id: "calendar",
        key: "plan_pricing.calendar_bookings",
        strong,
        params: { booking },
      };

const family_aliases: PlanRow = {
  id: "family_aliases",
  key: "plan_pricing.family_aliases",
};

const plain = (id: string): PlanRow => ({ id, key: `plan_pricing.${id}` });

const tier_prices = (code: PlanCode) => {
  const tier = [...PLAN_TIERS, ...FAMILY_PLAN_TIERS].find(
    (entry) => entry.id === code,
  );

  return {
    name: tier?.name ?? "Free",
    monthly_cents: tier?.monthly_cents ?? 0,
    yearly_cents: tier?.yearly_cents ?? 0,
  };
};

export const INDIVIDUAL_CARDS: PlanCard[] = [
  {
    code: "free",
    ...tier_prices("free"),
    is_premium: false,
    apps: FREE_APPS,
    rows: [
      storage("10 GB"),
      aliases("5"),
      domains("1"),
      external("1"),
      calendars("3", "1"),
      plain("privacy"),
    ],
  },
  {
    code: "star",
    ...tier_prices("star"),
    is_premium: false,
    previous_name: "Free",
    apps: PAID_APPS,
    rows: [
      storage("50 GB"),
      aliases("15"),
      domains("5"),
      external("2"),
      { id: "folders", key: "plan_pricing.folders", strong: UNLIMITED },
      plain("bridge"),
    ],
  },
  {
    code: "nova",
    ...tier_prices("nova"),
    is_premium: true,
    previous_name: "Star",
    apps: PAID_APPS,
    rows: [
      storage("500 GB"),
      aliases(UNLIMITED),
      domains("30"),
      external("5"),
      attachments("100 MB"),
      plain("vanguard"),
    ],
  },
  {
    code: "supernova",
    ...tier_prices("supernova"),
    is_premium: false,
    previous_name: "Nova",
    apps: PAID_APPS,
    rows: [
      storage("5 TB"),
      domains(UNLIMITED),
      external("20"),
      attachments("250 MB"),
      calendars("50", "25"),
      plain("display_address"),
    ],
  },
];

export const FAMILY_CARDS: PlanCard[] = [
  {
    code: "duo",
    ...tier_prices("duo"),
    is_premium: false,
    apps: PAID_APPS,
    rows: [
      shared_storage("1 TB"),
      { id: "accounts", key: "plan_pricing.accounts", strong: "2" },
      aliases(UNLIMITED),
      domains("30"),
      external("15"),
      family_aliases,
    ],
  },
  {
    code: "family",
    ...tier_prices("family"),
    is_premium: true,
    apps: PAID_APPS,
    rows: [
      shared_storage("3 TB"),
      {
        id: "accounts",
        key: "plan_pricing.accounts",
        strong: "plan_pricing.up_to",
        params: { number: "6" },
      },
      aliases(UNLIMITED),
      domains(UNLIMITED),
      external(UNLIMITED),
      family_aliases,
    ],
  },
];

export function yearly_save_percent(cards: PlanCard[]): number {
  return Math.max(
    0,
    ...cards
      .filter((card) => card.monthly_cents > 0)
      .map((card) =>
        Math.floor((1 - card.yearly_cents / (card.monthly_cents * 12)) * 100),
      ),
  );
}
