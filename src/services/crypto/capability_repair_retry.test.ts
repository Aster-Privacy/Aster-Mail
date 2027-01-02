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
  ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS,
  report_again_after,
  report_envelope_capability_if_due,
} from "./envelope_capability";

const USER_ID = "user-a";
const KEY = `astermail_envelope_capability_reported_${USER_ID}`;

describe("report_again_after", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const report = async (wait_ms: number) => {
    let posts = 0;
    const deps = {
      now: () => Date.now() + wait_ms,
      new_client_id: () => "client-a",
      read: (key: string) => localStorage.getItem(key),
      write: (key: string, value: string) => localStorage.setItem(key, value),
      post: async () => {
        posts += 1;

        return {
          success: true,
          min_supported_marker: 4,
          pq_hybrid_enabled: true,
          identity_verified: false,
          pq_identity_attested: true,
        };
      },
      platform: () => "web",
      identity_fingerprint: async () => "fingerprint",
      pq_identity_fingerprint: async () => "pq-fingerprint",
      recovery_lane_version: async () => 3,
    };

    await report_envelope_capability_if_due(USER_ID, false, deps);

    return posts;
  };

  it("makes the next report due after the wait and not before", async () => {
    expect(await report(0)).toBe(1);
    report_again_after(USER_ID, 600_000);

    expect(await report(590_000)).toBe(0);
    expect(await report(610_000)).toBe(1);
  });

  it("returns to the normal interval once the repair is done", async () => {
    expect(await report(0)).toBe(1);
    report_again_after(USER_ID, 600_000);
    report_again_after(USER_ID, ENVELOPE_CAPABILITY_REPORT_INTERVAL_MS);

    expect(await report(610_000)).toBe(0);
  });

  it("stores nothing for an account that never reported", () => {
    report_again_after(USER_ID, 600_000);

    expect(localStorage.getItem(KEY)).toBeNull();
  });
});
