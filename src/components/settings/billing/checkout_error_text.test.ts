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
import { describe, expect, it } from "vitest";

import {
  checkout_error_text,
  needs_payment_method_update,
} from "./checkout_error_text";

describe("needs_payment_method_update", () => {
  it("opens payment methods for a declined or uncollected payment", () => {
    expect(needs_payment_method_update("CARD_DECLINED")).toBe(true);
    expect(needs_payment_method_update("COLLECTION_FAILED")).toBe(true);
    expect(needs_payment_method_update("UNPAID_SUBSCRIPTION")).toBe(true);
  });

  it("keeps payment methods closed for other failures", () => {
    expect(needs_payment_method_update("SCA_REQUIRED")).toBe(false);
    expect(needs_payment_method_update("PROMO_CODE_INVALID")).toBe(false);
    expect(needs_payment_method_update("STRIPE_ERROR")).toBe(false);
    expect(needs_payment_method_update(undefined)).toBe(false);
    expect(needs_payment_method_update(null)).toBe(false);
  });
});

describe("checkout_error_text", () => {
  it("tells the user to approve the payment with their bank", () => {
    const t = (key: string) => key;

    expect(checkout_error_text(t, "SCA_REQUIRED")).toBe(
      "settings.checkout_sca_required",
    );
  });

  it("explains a declined card with the reason the bank gave", () => {
    const t = (key: string) => key;

    expect(checkout_error_text(t, "CARD_DECLINED", "insufficient_funds")).toBe(
      "settings.checkout_decline_insufficient_funds",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "expired_card")).toBe(
      "settings.checkout_decline_expired_card",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "card_details")).toBe(
      "settings.checkout_decline_card_details",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "card_not_supported")).toBe(
      "settings.checkout_decline_card_not_supported",
    );
    expect(
      checkout_error_text(t, "CARD_DECLINED", "authentication_required"),
    ).toBe("settings.checkout_sca_required");
    expect(checkout_error_text(t, "CARD_DECLINED", "try_again")).toBe(
      "settings.checkout_decline_try_again",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "limit_exceeded")).toBe(
      "settings.checkout_decline_limit_exceeded",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "contact_bank")).toBe(
      "settings.checkout_decline_contact_bank",
    );
  });

  it("keeps the general decline text when the reason is missing or unknown", () => {
    const t = (key: string) => key;

    expect(checkout_error_text(t, "CARD_DECLINED")).toBe(
      "settings.checkout_card_declined",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "lost_card")).toBe(
      "settings.checkout_card_declined",
    );
    expect(checkout_error_text(t, "CARD_DECLINED", "toString")).toBe(
      "settings.checkout_card_declined",
    );
  });

  it("ignores a decline reason on other errors", () => {
    const t = (key: string) => key;

    expect(checkout_error_text(t, "SCA_REQUIRED", "insufficient_funds")).toBe(
      "settings.checkout_sca_required",
    );
  });
});
