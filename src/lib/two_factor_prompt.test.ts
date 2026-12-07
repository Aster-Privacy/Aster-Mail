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
  TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS,
  TWO_FACTOR_PROMPT_NEVER,
  TWO_FACTOR_PROMPT_SNOOZE_MS,
  next_two_factor_snooze,
  normalize_two_factor_snooze,
  parse_created_at_ms,
  should_show_two_factor_prompt,
} from "./two_factor_prompt";

const NOW = Date.parse("2026-12-02T12:00:00Z");

function inputs(
  overrides: Partial<Parameters<typeof should_show_two_factor_prompt>[0]>,
) {
  return {
    now_ms: NOW,
    created_at_ms: NOW - 3 * TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS,
    totp_enabled: false,
    hardware_key_count: 0,
    snoozed_until_ms: 0,
    ...overrides,
  };
}

describe("should_show_two_factor_prompt", () => {
  it("shows for a settled account without a second factor", () => {
    expect(should_show_two_factor_prompt(inputs({}))).toBe(true);
  });

  it("waits until the account is a day old", () => {
    expect(
      should_show_two_factor_prompt(
        inputs({
          created_at_ms: NOW - TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS + 1,
        }),
      ),
    ).toBe(false);
    expect(
      should_show_two_factor_prompt(
        inputs({ created_at_ms: NOW - TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS }),
      ),
    ).toBe(true);
  });

  it("stays away when an authenticator app is on", () => {
    expect(should_show_two_factor_prompt(inputs({ totp_enabled: true }))).toBe(
      false,
    );
  });

  it("stays away when a security key is registered", () => {
    expect(
      should_show_two_factor_prompt(inputs({ hardware_key_count: 1 })),
    ).toBe(false);
  });

  it("respects an active snooze and returns after it ends", () => {
    expect(
      should_show_two_factor_prompt(inputs({ snoozed_until_ms: NOW + 1 })),
    ).toBe(false);
    expect(
      should_show_two_factor_prompt(inputs({ snoozed_until_ms: NOW - 1 })),
    ).toBe(true);
  });

  it("fails closed when any input is unknown", () => {
    expect(should_show_two_factor_prompt(inputs({ created_at_ms: null }))).toBe(
      false,
    );
    expect(should_show_two_factor_prompt(inputs({ totp_enabled: null }))).toBe(
      false,
    );
    expect(
      should_show_two_factor_prompt(inputs({ hardware_key_count: null })),
    ).toBe(false);
  });
});

describe("next_two_factor_snooze", () => {
  it("snoozes two weeks after the first dismissal", () => {
    expect(next_two_factor_snooze(NOW, 0)).toBe(
      NOW + TWO_FACTOR_PROMPT_SNOOZE_MS,
    );
  });

  it("stops asking after the second dismissal", () => {
    expect(next_two_factor_snooze(NOW, NOW - 1)).toBe(TWO_FACTOR_PROMPT_NEVER);
  });

  it("treats a malformed stored value as never snoozed", () => {
    expect(next_two_factor_snooze(NOW, Number.NaN as unknown as number)).toBe(
      NOW + TWO_FACTOR_PROMPT_SNOOZE_MS,
    );
    expect(normalize_two_factor_snooze("soon")).toBe(0);
    expect(normalize_two_factor_snooze(-5)).toBe(0);
  });
});

describe("parse_created_at_ms", () => {
  it("parses RFC 3339 timestamps", () => {
    expect(parse_created_at_ms("2026-12-01T12:00:00Z")).toBe(
      Date.parse("2026-12-01T12:00:00Z"),
    );
  });

  it("rejects missing or unreadable values", () => {
    expect(parse_created_at_ms("")).toBeNull();
    expect(parse_created_at_ms("yesterday")).toBeNull();
    expect(parse_created_at_ms(undefined)).toBeNull();
  });
});
