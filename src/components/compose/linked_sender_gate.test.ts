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
  linked_sender_awaits_settings,
  linked_sender_lacks_protection,
} from "./linked_sender_gate";

import {
  PREFERENCES_CACHE_KEY,
  seed_known_preferences,
} from "@/tests/known_preferences";

describe("linked_sender_awaits_settings", () => {
  beforeEach(() => {
    localStorage.removeItem(PREFERENCES_CACHE_KEY);
  });

  it("waits for a linked account until the setting is known", () => {
    expect(linked_sender_awaits_settings({ type: "external" }, false)).toBe(
      true,
    );

    seed_known_preferences();

    expect(linked_sender_awaits_settings({ type: "external" }, false)).toBe(
      false,
    );
  });

  it("never waits for an Aster sender", () => {
    expect(linked_sender_awaits_settings({ type: "primary" }, false)).toBe(
      false,
    );
    expect(linked_sender_awaits_settings(null, false)).toBe(false);
  });
});

describe("linked_sender_lacks_protection", () => {
  it.each([
    ["external", true, true],
    ["external", false, false],
    ["primary", true, false],
  ] as const)(
    "for the %s sender with a chosen padlock %s is %s",
    (type, locked_by_choice, expected) => {
      expect(
        linked_sender_lacks_protection({
          sender: { type },
          require_encryption: false,
          locked_by_choice,
        }),
      ).toBe(expected);
    },
  );
});
