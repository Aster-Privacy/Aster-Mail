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
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { SpecialOfferStatus } from "@/services/api/offers";

import {
  SPECIAL_OFFER_PERCENT_OFF,
  offer_covers,
  offer_covers_crypto_term,
  offer_is_live,
  offer_plan_codes,
  offer_price_cents,
  is_special_offer_available,
  is_special_offer_pill_visible,
  special_offer_checkout,
  special_offer_checkout_total_cents,
  special_offer_interval_months,
  special_offer_crypto_total_cents,
  special_offer_discounted_cents,
  special_offer_pricing,
  special_offer_promo_code,
  special_offer_term_months,
} from "@/lib/special_offer";

const special_offer_source = readFileSync(
  join(process.cwd(), "src/lib/special_offer.ts"),
  "utf8",
);

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-11-20T08:00:00Z"));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("special_offer_pricing", () => {
  it("matches the monthly card charge", () => {
    const pricing = special_offer_pricing();

    expect(pricing).not.toBeNull();
    expect(pricing?.list_cents).toBe(899);
    expect(pricing?.offer_cents).toBe(539);
  });

  it("matches the yearly card charge", () => {
    const pricing = special_offer_pricing("year");

    expect(pricing?.list_cents).toBe(8699);
    expect(pricing?.offer_cents).toBe(5219);
    expect(special_offer_interval_months("year")).toBe(12);
    expect(special_offer_interval_months("month")).toBe(1);
  });

  it("applies the declared discount", () => {
    const pricing = special_offer_pricing();
    const list_cents = pricing?.list_cents ?? 0;
    const discount_cents = Math.floor(
      (list_cents * SPECIAL_OFFER_PERCENT_OFF + 50) / 100,
    );

    expect(pricing?.offer_cents).toBe(list_cents - discount_cents);
  });
});

describe("special_offer_discounted_cents", () => {
  it("rounds the discount half up before subtracting it", () => {
    expect(special_offer_discounted_cents(899, 50)).toBe(449);
    expect(special_offer_discounted_cents(2697, 50)).toBe(1348);
    expect(special_offer_discounted_cents(900, 50)).toBe(450);
    expect(special_offer_discounted_cents(899)).toBe(539);
    expect(special_offer_discounted_cents(2697)).toBe(1618);
    expect(special_offer_discounted_cents(900)).toBe(540);
  });

  it("never drops below the minimum charge", () => {
    expect(special_offer_discounted_cents(60)).toBe(50);
  });
});

describe("special_offer_crypto_total_cents", () => {
  it("matches what the crypto checkout charges on the server", () => {
    expect(special_offer_crypto_total_cents("nova", 1, 899)).toBe(539);
    expect(special_offer_crypto_total_cents("nova", 3, 2697)).toBe(1618);
    expect(special_offer_crypto_total_cents("nova", 6, 5394)).toBe(3236);
    expect(special_offer_crypto_total_cents("nova", 12, 8699)).toBe(5219);
  });

  it("charges full price beyond the offer duration", () => {
    expect(special_offer_crypto_total_cents("nova", 24, 14999)).toBeNull();
  });

  it("only discounts the offer plan", () => {
    expect(special_offer_crypto_total_cents("star", 1, 299)).toBeNull();
    expect(special_offer_crypto_total_cents("supernova", 12, 17399)).toBeNull();
  });

  it("never drops below the minimum charge", () => {
    expect(special_offer_crypto_total_cents("nova", 1, 60)).toBe(50);
  });
});

describe("special_offer_term_months", () => {
  it("maps checkout term ids to months", () => {
    expect(special_offer_term_months("monthly")).toBe(1);
    expect(special_offer_term_months("yearly")).toBe(12);
    expect(special_offer_term_months("biennial")).toBe(24);
    expect(special_offer_term_months("weekly")).toBeNull();
  });
});

describe("special_offer_checkout_total_cents", () => {
  it("discounts card on monthly and yearly billing", () => {
    expect(special_offer_checkout_total_cents("card", "nova", 1, 899)).toBe(
      539,
    );
    expect(special_offer_checkout_total_cents("card", "nova", 12, 8699)).toBe(
      5219,
    );
    expect(
      special_offer_checkout_total_cents("card", "nova", 3, 2697),
    ).toBeNull();
    expect(
      special_offer_checkout_total_cents("card", "nova", 24, 14999),
    ).toBeNull();
  });

  it("discounts crypto for terms up to twelve months", () => {
    expect(special_offer_checkout_total_cents("crypto", "nova", 12, 8699)).toBe(
      5219,
    );
    expect(
      special_offer_checkout_total_cents("crypto", "nova", 24, 14999),
    ).toBeNull();
  });
});

describe("special_offer_checkout", () => {
  it("prices nothing while the offer is unavailable", () => {
    const checkout = special_offer_checkout(false);

    expect(checkout.percent_off).toBeUndefined();
    expect(checkout.plan_pricing("nova")).toBeUndefined();
    expect(checkout.crypto_price("nova")).toBeUndefined();
  });

  it("prices only the offer plan", () => {
    const checkout = special_offer_checkout(true);

    expect(checkout.percent_off).toBe(SPECIAL_OFFER_PERCENT_OFF);
    expect(checkout.plan_pricing("star")).toBeUndefined();
    expect(checkout.plan_pricing(null)).toBeUndefined();
    expect(checkout.crypto_price("supernova")).toBeUndefined();
  });

  it("applies the card and crypto rules for each term", () => {
    const checkout = special_offer_checkout(true);
    const pricing = checkout.plan_pricing("nova");
    const crypto_price = checkout.crypto_price("nova");

    expect(pricing?.percent_off).toBe(SPECIAL_OFFER_PERCENT_OFF);
    expect(pricing?.discounted_total_cents("card", "monthly", 899)).toBe(539);
    expect(pricing?.discounted_total_cents("card", "yearly", 8699)).toBe(5219);
    expect(pricing?.discounted_total_cents("crypto", "yearly", 8699)).toBe(
      5219,
    );
    expect(
      pricing?.discounted_total_cents("crypto", "biennial", 14999),
    ).toBeNull();
    expect(crypto_price?.(3, 2697)).toBe(1618);
    expect(crypto_price?.(24, 14999)).toBeNull();
  });
});

describe("is_special_offer_available", () => {
  it("offers to a free account", () => {
    expect(
      is_special_offer_available({
        plan_code: "free",
        is_dismissed: false,
        is_onion: false,
      }),
    ).toBe(true);
  });

  it("never offers to a paid account", () => {
    for (const plan_code of ["star", "nova", "supernova", "duo", "family"]) {
      expect(
        is_special_offer_available({
          plan_code,
          is_dismissed: false,
          is_onion: false,
        }),
      ).toBe(false);
    }
  });

  it("stays hidden once dismissed", () => {
    expect(
      is_special_offer_available({
        plan_code: "free",
        is_dismissed: true,
        is_onion: false,
      }),
    ).toBe(false);
  });

  it("stays hidden on an onion host that cannot pay", () => {
    expect(
      is_special_offer_available({
        plan_code: "free",
        is_dismissed: false,
        is_onion: true,
      }),
    ).toBe(false);
  });

  it("stays hidden while the plan is unknown", () => {
    expect(
      is_special_offer_available({
        plan_code: null,
        is_dismissed: false,
        is_onion: false,
      }),
    ).toBe(false);
  });
});

describe("special_offer_promo_code", () => {
  it("sends nothing until a code is configured", () => {
    const source = special_offer_source;

    expect(source).toContain('const SPECIAL_OFFER_PROMO_CODE = ""');
    expect(special_offer_promo_code()).toBeNull();
  });

  it("never reads a code from the page URL or from storage", () => {
    const source = special_offer_source;

    expect(source).not.toContain("location.search");
    expect(source).not.toContain("URLSearchParams");
    expect(special_offer_promo_code()).toBeNull();
  });
});

const bf_terms = [
  "star:year",
  "nova:month",
  "nova:year",
  "supernova:month",
  "supernova:year",
  "duo:month",
  "duo:year",
  "family:month",
  "family:year",
];

const bf_status: SpecialOfferStatus = {
  available: true,
  auto_show: true,
  shown: false,
  dismissed: false,
  plan_code: "nova",
  percent_off: 50,
  duration_months: 12,
  ends_at: "2026-12-02T07:59:59Z",
  eligible_terms: bf_terms,
  theme: "black_friday",
};

const legacy_status: SpecialOfferStatus = {
  available: true,
  auto_show: true,
  shown: false,
  dismissed: false,
  plan_code: "nova",
  percent_off: 50,
  duration_months: 12,
};

describe("offer_covers", () => {
  it("covers every Black Friday term except star monthly", () => {
    expect(offer_covers(bf_status, "star", "month")).toBe(false);
    expect(offer_covers(bf_status, "star", "year")).toBe(true);
    expect(offer_covers(bf_status, "family", "month")).toBe(true);
  });

  it("falls back to nova only when eligible_terms is missing", () => {
    expect(offer_covers(legacy_status, "nova", "year")).toBe(true);
    expect(offer_covers(legacy_status, "nova", "month")).toBe(true);
    expect(offer_covers(legacy_status, "supernova", "year")).toBe(false);
  });

  it("covers nothing without a status", () => {
    expect(offer_covers(null, "nova", "month")).toBe(false);
  });
});

describe("offer_covers_crypto_term", () => {
  it("maps 12 months to year and 1 to 11 months to month", () => {
    expect(offer_covers_crypto_term(bf_status, "star", 12)).toBe(true);
    expect(offer_covers_crypto_term(bf_status, "star", 6)).toBe(false);
    expect(offer_covers_crypto_term(bf_status, "duo", 6)).toBe(true);
    expect(offer_covers_crypto_term(bf_status, "duo", 24)).toBe(false);
    expect(offer_covers_crypto_term(bf_status, "duo", 0)).toBe(false);
  });
});

describe("offer_price_cents", () => {
  it("rounds like the server", () => {
    expect(offer_price_cents(899, 50)).toBe(449);
    expect(offer_price_cents(2899, 50)).toBe(1449);
    expect(offer_price_cents(17399, 50)).toBe(8699);
    expect(offer_price_cents(26399, 50)).toBe(13199);
  });
});

describe("offer_is_live", () => {
  it("is not live after ends_at", () => {
    expect(offer_is_live(bf_status, new Date("2026-12-02T08:00:00Z"))).toBe(
      false,
    );
    expect(offer_is_live(bf_status, new Date("2026-11-20T08:00:00Z"))).toBe(
      true,
    );
  });

  it("is live without ends_at and not live without a status", () => {
    expect(offer_is_live(legacy_status, new Date("2030-01-01T00:00:00Z"))).toBe(
      true,
    );
    expect(offer_is_live(null, new Date())).toBe(false);
  });
});

describe("special_offer_checkout with a status", () => {
  it("prices nothing once the offer window has closed", () => {
    const expired = { ...bf_status, ends_at: "2020-01-01T00:00:00Z" };
    const checkout = special_offer_checkout(true, expired);

    expect(checkout.plan_pricing("nova")).toBeUndefined();
    expect(checkout.crypto_price("nova")).toBeUndefined();
  });

  it("prices every covered plan and term", () => {
    const checkout = special_offer_checkout(true, bf_status);

    expect(
      checkout
        .plan_pricing("family")
        ?.discounted_total_cents("card", "monthly", 2699),
    ).toBe(1349);
    expect(
      checkout
        .plan_pricing("star")
        ?.discounted_total_cents("card", "monthly", 299),
    ).toBeNull();
    expect(
      checkout
        .plan_pricing("star")
        ?.discounted_total_cents("card", "yearly", 2899),
    ).toBe(1449);
    expect(checkout.crypto_price("duo")?.(6, 7794)).toBe(3897);
  });
});

describe("offer_plan_codes", () => {
  it("lists covered plans in display order", () => {
    expect(offer_plan_codes(bf_status)).toEqual([
      "star",
      "nova",
      "supernova",
      "duo",
      "family",
    ]);
  });

  it("lists only nova for a legacy status", () => {
    expect(offer_plan_codes(legacy_status)).toEqual(["nova"]);
  });

  it("lists nothing without a status", () => {
    expect(offer_plan_codes(null)).toEqual([]);
  });
});

describe("special_offer_checkout covers", () => {
  it("covers a term only when the status lists it", () => {
    const checkout = special_offer_checkout(true, bf_status);

    expect(checkout.covers("star", "month")).toBe(false);
    expect(checkout.covers("star", "year")).toBe(true);
    expect(checkout.covers("family", "year")).toBe(true);
    expect(checkout.covers(null, "year")).toBe(false);
  });

  it("covers nothing when the offer is unavailable or expired", () => {
    const expired = { ...bf_status, ends_at: "2020-01-01T00:00:00Z" };

    expect(
      special_offer_checkout(false, bf_status).covers("nova", "year"),
    ).toBe(false);
    expect(special_offer_checkout(true, expired).covers("nova", "year")).toBe(
      false,
    );
  });
});

describe("special_offer_pricing for family plans", () => {
  it("prices duo and family from the family tiers", () => {
    expect(special_offer_pricing("year", "family")).not.toBeNull();
    expect(special_offer_pricing("month", "duo")).not.toBeNull();
  });

  it("returns null for an unknown plan", () => {
    expect(special_offer_pricing("month", "unknown")).toBeNull();
  });
});

describe("is_special_offer_pill_visible", () => {
  it("shows for a free user while the offer is live", () => {
    expect(is_special_offer_pill_visible(bf_status, "free")).toBe(true);
  });

  it("hides once the offer window has closed", () => {
    const expired = { ...bf_status, ends_at: "2020-01-01T00:00:00Z" };

    expect(is_special_offer_pill_visible(expired, "free")).toBe(false);
  });

  it("hides for paid plans, unavailable offers, and a missing status", () => {
    expect(is_special_offer_pill_visible(bf_status, "nova")).toBe(false);
    expect(
      is_special_offer_pill_visible({ ...bf_status, available: false }, "free"),
    ).toBe(false);
    expect(is_special_offer_pill_visible(null, "free")).toBe(false);
  });
});

describe("special_offer_defaults", () => {
  it("falls back to the 40% holiday sale when the server sends no percent", () => {
    expect(SPECIAL_OFFER_PERCENT_OFF).toBe(40);
  });
});
