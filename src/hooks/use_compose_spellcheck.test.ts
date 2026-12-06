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
import { afterEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  context: null as null | { preferences: { compose_spellcheck?: boolean } },
}));

vi.mock("@/contexts/preferences_context/provider", () => ({
  use_preferences_optional: () => h.context,
}));

const { use_compose_spellcheck } = await import("./use_compose_spellcheck");

afterEach(() => {
  h.context = null;
});

describe("use_compose_spellcheck", () => {
  it("checks spelling when no preferences are loaded", () => {
    expect(use_compose_spellcheck()).toBe(true);
  });

  it("checks spelling when the preference was never set", () => {
    h.context = { preferences: {} };

    expect(use_compose_spellcheck()).toBe(true);
  });

  it("stops checking spelling once the user turns it off", () => {
    h.context = { preferences: { compose_spellcheck: false } };

    expect(use_compose_spellcheck()).toBe(false);
  });
});
