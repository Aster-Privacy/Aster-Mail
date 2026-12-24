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
import { beforeEach, describe, expect, it } from "vitest";

import {
  assert_encryption_setting_known,
  send_awaits_settings,
  settings_unavailable_message,
} from "./send_encryption_setting";

import {
  PREFERENCES_CACHE_KEY,
  seed_known_preferences,
} from "@/tests/known_preferences";

const outside = ["pal@example.com"];

describe("send_awaits_settings", () => {
  beforeEach(() => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
  });

  it.each([
    ["nothing is stored", null],
    ["the stored settings omit it", "{}"],
    ["the stored value is not a boolean", '{"require_encryption":"no"}'],
    ["the stored settings cannot be read", "{"],
  ])("waits when %s", (_, stored) => {
    if (stored !== null) localStorage.setItem(PREFERENCES_CACHE_KEY, stored);

    expect(send_awaits_settings(false)).toBe(true);
    expect(send_awaits_settings(undefined)).toBe(true);
  });

  it("does not wait when the setting is known to be off", () => {
    seed_known_preferences();

    expect(send_awaits_settings(false)).toBe(false);
  });

  it("waits when the caller reads off but the stored setting is on", () => {
    seed_known_preferences({ require_encryption: true });

    expect(send_awaits_settings(false)).toBe(true);
  });

  it("leaves a send that already requires encryption to its own checks", () => {
    expect(send_awaits_settings(true)).toBe(false);
  });
});

describe("assert_encryption_setting_known", () => {
  beforeEach(() => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
  });

  it("refuses unencrypted outside mail while the setting is unknown", () => {
    expect(() =>
      assert_encryption_setting_known({
        outside_recipients: outside,
        client_copies: undefined,
      }),
    ).toThrow(settings_unavailable_message());
  });

  it("allows mail that needs no answer", () => {
    expect(() => {
      assert_encryption_setting_known({
        outside_recipients: [],
        client_copies: undefined,
      });
      assert_encryption_setting_known({
        outside_recipients: outside,
        client_copies: { "pal@example.com": "armored" },
      });
      assert_encryption_setting_known({
        outside_recipients: outside,
        client_copies: undefined,
        is_password_protected: true,
      });
    }).not.toThrow();
  });

  it("allows outside mail when the setting is off", () => {
    seed_known_preferences();

    expect(() =>
      assert_encryption_setting_known({
        outside_recipients: outside,
        client_copies: undefined,
        require_encryption: false,
      }),
    ).not.toThrow();
  });
});
