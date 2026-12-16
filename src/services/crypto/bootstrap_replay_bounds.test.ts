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
import { merge_bootstrap_replay_maps } from "./bootstrap_replay_map";
import { MAX_LANE_REPLAY_ENTRIES } from "./lane_replay";

const NOW = 1_800_000_000_000;
const DAY = 24 * 60 * 60 * 1000;
const SYNC_BUDGET = 64 * 1024;
const FILTER_BYTES = 4096;

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
});

function sealed_size(map: unknown): number {
  return Math.ceil(JSON.stringify(map).length / 3) * 4 + 28;
}

function long_sender(index: number): string {
  const local = `sender${index}`.padEnd(64, "x");
  const domain = `${"d".repeat(60)}.${"e".repeat(60)}.${"f".repeat(60)}.org`;

  return `${local}@${domain}`.slice(0, 254);
}

function digest(label: string): string {
  return btoa(label.padEnd(16, "#").slice(-16));
}

function crowded_map(round: number, senders: number, per_sender: number) {
  const map: Record<string, unknown> = {};

  for (let sender = 0; sender < senders; sender++) {
    map[long_sender(sender)] = {
      f: 0,
      e: Array.from({ length: per_sender }, (_, index) => ({
        k: digest(`${round}k${sender}.${index}`),
        m: digest(`${round}m${sender}.${index}`),
        t: NOW - DAY + round * 10_000 + index,
      })),
    };
  }

  return map;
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

describe("synced session start record size", () => {
  it("stays far under the backup limit with every sender at its limit", () => {
    let map = merge_bootstrap_replay_maps(
      crowded_map(0, 300, MAX_LANE_REPLAY_ENTRIES + 80),
      {},
    );

    expect(sealed_size(map)).toBeLessThanOrEqual(SYNC_BUDGET);

    for (let round = 1; round < 4; round++) {
      map = merge_bootstrap_replay_maps(
        map,
        crowded_map(round, 300, MAX_LANE_REPLAY_ENTRIES + 80),
      );

      expect(sealed_size(map)).toBeLessThanOrEqual(SYNC_BUDGET);
    }
  });
});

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

describe("synced session start times", () => {
  it("clamps far-future times when synced copies merge", () => {
    const merged = merge_bootstrap_replay_maps(
      {
        "*": { f: NOW + 365 * DAY, e: [] },
        "a@example.org": {
          f: NOW + 365 * DAY,
          e: [{ k: "k1", m: "m1", t: NOW + 365 * DAY }],
        },
      },
      {},
    );

    expect(merged["*"].f).toBe(NOW + DAY);
    expect(merged["a@example.org"].f).toBe(NOW + DAY);
    expect(merged["a@example.org"].e).toEqual([
      { k: "k1", m: "m1", t: NOW + DAY },
    ]);
  });
});
