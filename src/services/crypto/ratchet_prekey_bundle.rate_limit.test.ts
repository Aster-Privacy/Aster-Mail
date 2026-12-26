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

const get = vi.fn();

vi.mock("../api/client", () => ({
  api_client: { get: (...args: unknown[]) => get(...args), put: vi.fn() },
}));

const {
  clear_ratchet_lookup_cooldowns,
  fetch_prekey_bundle,
  fetch_published_identity_history,
  fetch_ratchet_identity,
} = await import("./ratchet_prekey_bundle");
const { RatchetLookupUnavailableError } =
  await import("./ratchet_lookup_outcome");

function rate_limited(retry_after_secs?: number) {
  return {
    error: "rate limited",
    code: "RATE_LIMIT_EXCEEDED",
    status: 429,
    retry_after_secs,
  };
}

describe("ratchet lookups after a rate limit reply", () => {
  beforeEach(() => {
    get.mockReset();
    clear_ratchet_lookup_cooldowns();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("stops asking for other names until retry-after passes", async () => {
    get.mockResolvedValue(rate_limited(60));

    for (const name of ["a", "b", "c"]) {
      await expect(fetch_ratchet_identity(name)).rejects.toBeInstanceOf(
        RatchetLookupUnavailableError,
      );
    }

    expect(get).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(60_001);
    get.mockResolvedValue({ data: { user_id: "u" } });

    expect(await fetch_ratchet_identity("a")).toEqual({ user_id: "u" });
    expect(get).toHaveBeenCalledTimes(2);
  });

  it("does not retry a rate limited prekey bundle request", async () => {
    get.mockResolvedValue(rate_limited());

    await expect(fetch_prekey_bundle("a")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
    await expect(fetch_prekey_bundle("b")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );

    expect(get).toHaveBeenCalledTimes(1);
  });

  it("keeps each kind of lookup on its own cooldown", async () => {
    get.mockResolvedValue(rate_limited(60));
    await expect(fetch_ratchet_identity("a")).rejects.toThrow();

    get.mockResolvedValue({ data: { entries: [] } });

    expect(await fetch_prekey_bundle("a")).not.toBeNull();
    expect(await fetch_published_identity_history("a")).not.toBeNull();
    expect(get).toHaveBeenCalledTimes(3);
  });
});
