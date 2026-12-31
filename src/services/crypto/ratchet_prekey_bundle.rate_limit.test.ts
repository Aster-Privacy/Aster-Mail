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
      await expect(
        fetch_ratchet_identity(name, undefined, false, true),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    }

    expect(get).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(60_001);
    get.mockResolvedValue({ data: { user_id: "u" } });

    expect(await fetch_ratchet_identity("a", undefined, false, true)).toEqual({
      user_id: "u",
    });
    expect(get).toHaveBeenCalledTimes(2);
  });

  it("does not retry a rate limited background bundle request", async () => {
    get.mockResolvedValue(rate_limited());

    for (const name of ["a", "b"]) {
      await expect(
        fetch_prekey_bundle(name, undefined, false, true),
      ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
    }

    expect(get).toHaveBeenCalledTimes(1);
  });

  it("fetches a recipient bundle while background lookups are paused", async () => {
    get.mockResolvedValue(rate_limited(60));
    await expect(
      fetch_prekey_bundle("sender", undefined, false, true),
    ).rejects.toThrow();
    await expect(fetch_published_identity_history("sender")).rejects.toThrow();

    get.mockResolvedValue({ data: { kem_identity_key: "k" } });

    expect(await fetch_prekey_bundle("recipient")).toEqual({
      kem_identity_key: "k",
    });
  });

  it("fetches a recipient identity while background lookups are paused", async () => {
    get.mockResolvedValue(rate_limited(60));
    await expect(
      fetch_ratchet_identity("sender", undefined, false, true),
    ).rejects.toThrow();

    get.mockResolvedValue({ data: { user_id: "u" } });

    expect(await fetch_ratchet_identity("recipient")).toEqual({ user_id: "u" });
  });

  it("waits out a rate limit reply for a recipient bundle", async () => {
    get
      .mockResolvedValueOnce(rate_limited(60))
      .mockResolvedValue({ data: { kem_identity_key: "k" } });

    const bundle = fetch_prekey_bundle("recipient");

    await vi.advanceTimersByTimeAsync(5_001);

    expect(await bundle).toEqual({ kem_identity_key: "k" });
    expect(get).toHaveBeenCalledTimes(2);
  });

  it("gives up on a recipient bundle that stays rate limited", async () => {
    get.mockResolvedValue(rate_limited(60));

    const outcome = fetch_prekey_bundle("recipient").catch(
      (caught: unknown) => caught,
    );

    await vi.advanceTimersByTimeAsync(60_001);

    expect(await outcome).toBeInstanceOf(RatchetLookupUnavailableError);
    expect(get.mock.calls.length).toBeLessThanOrEqual(10);
  });

  it("shares one request between identical lookups", async () => {
    get.mockResolvedValue({ data: { entries: [] } });

    await Promise.all([
      fetch_published_identity_history("a"),
      fetch_published_identity_history("a"),
    ]);

    expect(get).toHaveBeenCalledTimes(1);
  });

  it("keeps each kind of lookup on its own cooldown", async () => {
    get.mockResolvedValue(rate_limited(60));
    await expect(
      fetch_ratchet_identity("a", undefined, false, true),
    ).rejects.toThrow();

    get.mockResolvedValue({ data: { entries: [] } });

    expect(await fetch_prekey_bundle("a")).not.toBeNull();
    expect(await fetch_published_identity_history("a")).not.toBeNull();
    expect(get).toHaveBeenCalledTimes(3);
  });
});
