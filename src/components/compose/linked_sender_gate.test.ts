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
  has_locked_outside_recipient,
  linked_sender_awaits_settings,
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

describe("has_locked_outside_recipient", () => {
  const inside = "friend@astermail.org";
  const outside = "bob@example.com";

  it("is true for a chosen padlock with any recipient outside Aster", () => {
    expect(has_locked_outside_recipient(true, [inside, outside])).toBe(true);
    expect(has_locked_outside_recipient(true, [inside])).toBe(false);
    expect(has_locked_outside_recipient(true, [])).toBe(false);
  });

  it("is false when the padlock was never chosen", () => {
    expect(has_locked_outside_recipient(null, [outside])).toBe(false);
    expect(has_locked_outside_recipient(undefined, [outside])).toBe(false);
  });
});
