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
  confirmation_covers,
  quote_allowed_by_default,
  quote_may_be_sent,
  quote_recipient_set,
} from "@/lib/reply_quote";

const signed = { kind: "pgp", signed_by: "sam@example.com" } as const;
const own_addresses = ["Me@Example.com"];

describe("quote_allowed_by_default", () => {
  const allowed = (
    overrides: Partial<Parameters<typeof quote_allowed_by_default>[0]>,
  ) =>
    quote_allowed_by_default({
      basis: signed,
      body_shown: true,
      recipients: ["sam@example.com"],
      own_addresses,
      ...overrides,
    });

  it("allows ordinary mail for anyone", () => {
    expect(
      allowed({
        basis: { kind: "open" },
        body_shown: false,
        recipients: ["a@example.com", "b@example.com"],
      }),
    ).toBe(true);
  });

  it("allows a shown encrypted message back to its signer", () => {
    expect(allowed({})).toBe(true);
    expect(allowed({ recipients: [" SAM@example.com", "me@example.com"] })).toBe(
      true,
    );
  });

  it("holds back everything else", () => {
    expect(allowed({ body_shown: false })).toBe(false);
    expect(allowed({ basis: { kind: "pgp", signed_by: null } })).toBe(false);
    expect(allowed({ basis: { kind: "unproven" } })).toBe(false);
    expect(allowed({ recipients: [] })).toBe(false);
    expect(allowed({ recipients: ["other@example.com"] })).toBe(false);
    expect(
      allowed({ recipients: ["sam@example.com", "other@example.com"] }),
    ).toBe(false);
  });
});

describe("confirmed recipients", () => {
  it("covers the confirmed people and any smaller set", () => {
    const confirmed = quote_recipient_set(
      ["b@example.com", "A@example.com", "a@example.com", "me@example.com"],
      own_addresses,
    );

    expect(confirmed).toEqual(["a@example.com", "b@example.com"]);
    expect(
      confirmation_covers(confirmed, ["a@example.com"], own_addresses),
    ).toBe(true);
    expect(
      confirmation_covers(confirmed, ["c@example.com"], own_addresses),
    ).toBe(false);
    expect(confirmation_covers(null, [], own_addresses)).toBe(false);
  });

  it("lets a confirmed quote go out", () => {
    const input = {
      basis: { kind: "unproven" } as const,
      body_shown: false,
      recipients: ["a@example.com"],
      own_addresses,
    };

    expect(quote_may_be_sent({ ...input, confirmed_for: null })).toBe(false);
    expect(
      quote_may_be_sent({ ...input, confirmed_for: ["a@example.com"] }),
    ).toBe(true);
  });
});
