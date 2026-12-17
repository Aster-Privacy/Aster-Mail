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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  claim_bootstrap_record,
  claim_synced_bootstrap_record,
} from "./bootstrap_replay";

const NOW = 1_800_000_000_000;
const FILTER_BYTES = 4096;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
});

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

function dense_filter(fill: number, seed: number): string {
  const bytes = new Uint8Array(FILTER_BYTES);
  const target = Math.floor(fill * FILTER_BYTES * 8);
  let state = seed >>> 0;
  let set = 0;

  while (set < target) {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
    const position = state % (FILTER_BYTES * 8);
    const bit = 1 << (position & 7);

    if ((bytes[position >>> 3] & bit) === 0) {
      bytes[position >>> 3] |= bit;
      set += 1;
    }
  }

  let text = "";

  for (const byte of bytes) text += String.fromCharCode(byte);

  return btoa(text);
}

describe("session start filter saturation", () => {
  it.each([0.45, 0.6, 0.95])(
    "never refuses fresh session starts with a filter %s full",
    (fill) => {
      const stored = { f: 0, e: [], x: dense_filter(fill, 7) };
      const claims = new Set<string>();

      for (let i = 0; i < 2000; i++) {
        claims.add(
          claim_bootstrap_record(stored, digest(`k${i}`), digest(`m${i}`), NOW)
            .claim,
        );
        claims.add(
          claim_synced_bootstrap_record(
            null,
            stored,
            digest(`s${i}`),
            digest(`n${i}`),
            NOW,
          ).claim,
        );
      }

      expect(claims.has("replayed")).toBe(false);
    },
  );

  it("keeps false matches rare after many evictions", () => {
    let record: unknown = null;

    for (let i = 0; i < 6000; i++) {
      record = claim_bootstrap_record(
        record,
        digest(`k${i}`),
        digest(`m${i}`),
        NOW + i,
      ).record;
    }

    let matches = 0;

    for (let i = 0; i < 1000; i++) {
      const claim = claim_bootstrap_record(
        record,
        digest(`fresh${i}`),
        digest(`other${i}`),
        NOW + 9000,
      ).claim;

      if (claim !== "unknown") matches += 1;
    }

    expect(matches).toBeLessThanOrEqual(5);
  });
});
