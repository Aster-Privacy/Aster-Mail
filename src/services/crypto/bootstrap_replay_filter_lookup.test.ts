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
import { describe, it, expect, vi, beforeEach } from "vitest";

import {
  bootstrap_record_keys,
  claim_bootstrap_record,
  legacy_bootstrap_record_key,
} from "./bootstrap_replay";
import { MAX_LANE_REPLAY_ENTRIES } from "./lane_replay";
import * as evicted from "./bootstrap_evicted_filter";

vi.mock("./bootstrap_evicted_filter", async (import_original) => {
  const actual =
    await import_original<typeof import("./bootstrap_evicted_filter")>();

  return { ...actual, evicted_filters_have: vi.fn(actual.evicted_filters_have) };
});

const NOW = 1_800_000_000_000;
const IDENTITY =
  "BAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE=";
const OPENING = {
  ephemeral_key:
    "BAICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgI=",
  header: {
    dh_public:
      "BAMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwM=",
    message_number: 7,
  },
  nonce: "BQUFBQUFBQUFBQUF",
  ciphertext: "BgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgY=",
  pq_ciphertext: "CQkJ",
};

describe("evicted filter lookups for a session start", () => {
  beforeEach(() => {
    vi.mocked(evicted.evicted_filters_have).mockClear();
  });

  it("asks the evicted filter about the decoded key only", async () => {
    let record: unknown = null;

    for (let i = 0; i < MAX_LANE_REPLAY_ENTRIES + 10; i++) {
      record = claim_bootstrap_record(record, `k${i}`, `m${i}`, NOW + i).record;
    }

    const keys = await bootstrap_record_keys(IDENTITY, OPENING);
    const legacy = await legacy_bootstrap_record_key(IDENTITY, OPENING);

    expect(keys!.length).toBeGreaterThan(1);
    vi.mocked(evicted.evicted_filters_have).mockClear();

    expect(claim_bootstrap_record(record, keys!, "m-new", NOW + 9000).claim).toBe(
      "unknown",
    );

    const asked = vi
      .mocked(evicted.evicted_filters_have)
      .mock.calls.map(([, value]) => value);

    expect(asked.length).toBeGreaterThan(0);
    expect(new Set(asked)).toEqual(new Set([keys![0]]));
    expect(asked).not.toContain(legacy);
  });
});
