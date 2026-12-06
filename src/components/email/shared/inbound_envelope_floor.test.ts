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

const recorded = vi.hoisted(() => vi.fn(async () => true));

vi.mock("@/services/format_retirement", () => ({
  record_format_floor: recorded,
}));

import { settle_inbound_floor } from "./inbound_envelope_floor";

import {
  reset_format_retirements,
  sync_format_retirements,
  with_format_retired,
} from "@/services/format_retirement/record";

function set_floor(): void {
  sync_format_retirements({
    format_retirements: with_format_retired({}, "inbound_pq_floor", 1, 0),
  });
}

function opened(): Record<string, unknown> {
  return { subject: "Hello" };
}

afterEach(() => {
  vi.unstubAllEnvs();
  reset_format_retirements();
  recorded.mockClear();
});

describe("inbound envelope floor", () => {
  it("records the floor when a bound post-quantum envelope opens", async () => {
    for (const marker of [0x06, 0x07]) {
      expect(settle_inbound_floor(marker, opened())).toEqual(opened());
    }

    await vi.waitFor(() => expect(recorded).toHaveBeenCalledTimes(2));
    expect(recorded).toHaveBeenCalledWith("inbound_pq_floor");
  });

  it("does not record the floor again once it is set", async () => {
    set_floor();
    settle_inbound_floor(0x07, opened());
    await Promise.resolve();

    expect(recorded).not.toHaveBeenCalled();
  });

  it("does not record the floor for older envelopes", async () => {
    for (const marker of [0x02, 0x03, 0x04, 0x05]) {
      settle_inbound_floor(marker, opened());
    }
    await Promise.resolve();

    expect(recorded).not.toHaveBeenCalled();
  });

  it("opens older envelopes unchanged before the floor", () => {
    for (const marker of [0x02, 0x03, 0x04, 0x05]) {
      expect(settle_inbound_floor(marker, opened())).toEqual(opened());
    }
  });

  it("opens older envelopes after the floor but marks them unsigned", () => {
    set_floor();

    for (const marker of [0x02, 0x03, 0x04, 0x05]) {
      expect(settle_inbound_floor(marker, opened())).toEqual({
        subject: "Hello",
        sender_verification: "unsigned",
      });
    }
  });

  it("leaves bound post-quantum envelopes unmarked after the floor", () => {
    set_floor();

    expect(settle_inbound_floor(0x06, opened())).toEqual(opened());
    expect(settle_inbound_floor(0x07, opened())).toEqual(opened());
  });

  it("stops marking when the switch accepts older envelopes", () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PQ_FLOOR", "accept");
    set_floor();

    expect(settle_inbound_floor(0x04, opened())).toEqual(opened());
  });
});
