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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  undecided: false,
}));

vi.mock("./ratchet_plaintext_cache", () => ({
  read_cached_opening: vi.fn(async () => {
    return { undecided: h.undecided };
  }),
}));

const BINDING = { sender: "sender@example.com" } as never;

describe("undecided openings", () => {
  beforeEach(async () => {
    h.undecided = false;
    vi.resetModules();
    localStorage.clear();
    (await import("./opening_claims")).clear_undecided_openings();
    vi.resetModules();
  });

  it("keeps a replayed opening held after a reload", async () => {
    const first = await import("./opening_claims");

    first.note_opening_claim("m1:dh:0", "replayed");

    expect(first.is_undecided_opening("m1:dh:0")).toBe(true);

    vi.resetModules();

    const reloaded = await import("./undecided_openings");

    expect(await reloaded.opening_undecided("m1:dh:0", BINDING)).toBe(true);
    expect(await reloaded.opening_undecided("m2:dh:0", BINDING)).toBe(false);
  });

  it("stores only digests of the opening keys", async () => {
    (await import("./opening_claims")).note_opening_claim(
      "m1:dh:0",
      "unknown",
    );

    const stored = Object.keys(localStorage)
      .map((key) => localStorage.getItem(key) ?? "")
      .join("");

    expect(stored).not.toContain("m1:dh:0");
    expect(stored.length).toBeGreaterThan(0);
  });

  it("releases a settled opening", async () => {
    const { opening_undecided } = await import("./undecided_openings");

    expect(await opening_undecided("m4:dh:0", BINDING)).toBe(false);

    h.undecided = true;

    expect(await opening_undecided("m4:dh:0", BINDING)).toBe(true);
  });

  it("keeps at most the newest openings", async () => {
    const claims = await import("./opening_claims");

    for (let index = 0; index <= 2048; index++) {
      claims.note_opening_claim(`k${index}`, "disputed");
    }

    expect(claims.is_undecided_opening("k0")).toBe(false);
    expect(claims.is_undecided_opening("k2048")).toBe(true);

    vi.resetModules();

    const reloaded = await import("./opening_claims");

    expect(reloaded.is_undecided_opening("k0")).toBe(false);
    expect(reloaded.is_undecided_opening("k1")).toBe(true);
  });
});
