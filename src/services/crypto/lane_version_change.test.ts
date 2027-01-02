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

const h = vi.hoisted(() => ({
  user: "user-a" as string | null,
  owner: "user-a" as string | null,
  vault: { ratchet_identity_key: "key" } as object | null,
  reports: [] as string[],
  results: [] as boolean[],
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_vault_owner_id: () => h.owner,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => (h.user ? { user: { id: h.user } } : null),
}));

vi.mock("./envelope_capability", () => ({
  report_lane_version_if_changed: async (user_id: string) => {
    h.reports.push(user_id);

    return h.results.shift() ?? true;
  },
}));

import { report_lane_version_change } from "./lane_version_change";

const HOUR_MS = 60 * 60 * 1000;

describe("report_lane_version_change", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    h.user = "user-a";
    h.owner = "user-a";
    h.vault = { ratchet_identity_key: "key" };
    h.reports = [];
    h.results = [];
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("sends one report for several changes at once", async () => {
    void report_lane_version_change();
    void report_lane_version_change();
    void report_lane_version_change();
    await vi.advanceTimersByTimeAsync(HOUR_MS);

    expect(h.reports).toEqual(["user-a"]);
  });

  it("sends again for a later change", async () => {
    void report_lane_version_change();
    await vi.advanceTimersByTimeAsync(HOUR_MS);
    void report_lane_version_change();
    await vi.advanceTimersByTimeAsync(HOUR_MS);

    expect(h.reports).toHaveLength(2);
  });

  it("tries a failed report three times and then stops", async () => {
    h.results = [false, false, false, false];
    void report_lane_version_change();
    await vi.advanceTimersByTimeAsync(24 * HOUR_MS);

    expect(h.reports).toHaveLength(3);
  });

  it.each([
    { vault: null },
    { user: "user-b" },
    { owner: "user-b" },
    { user: null },
  ])("sends nothing after the account changed: %o", async (change) => {
    void report_lane_version_change();
    await vi.advanceTimersByTimeAsync(1_000);
    Object.assign(h, change);
    await vi.advanceTimersByTimeAsync(HOUR_MS);

    expect(h.reports).toEqual([]);
  });
});
