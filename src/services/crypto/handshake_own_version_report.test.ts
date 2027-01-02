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
import { sha256 } from "@noble/hashes/sha2.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  owner: "user-1" as string | null,
  identity_public: null as string | null,
}));

vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<typeof import("@/services/crypto/memory_key_store")>()),
  get_vault_owner_id: () => h.owner,
  get_vault_from_memory: () =>
    h.identity_public ? { ratchet_identity_public: h.identity_public } : null,
}));

import {
  forget_reported_capability,
  report_envelope_capability_if_due,
} from "@/services/crypto/envelope_capability";
import {
  is_account_bound_reported,
  is_own_version_settled,
  settle_own_report,
  track_own_report,
} from "@/services/crypto/handshake_keys/own_version_report";

function identity(fill: number): { public_key: string; fingerprint: string } {
  const point = new Uint8Array(65).fill(fill);

  point[0] = 4;

  return {
    public_key: btoa(String.fromCharCode(...point)),
    fingerprint: btoa(String.fromCharCode(...sha256(point))),
  };
}

async function report(
  user_id: string,
  fingerprint: string,
  published: boolean,
  success = true,
  until: Promise<void> = Promise.resolve(),
) {
  await report_envelope_capability_if_due(user_id, true, {
    now: () => Date.now(),
    new_client_id: () => "client",
    read: (key) => localStorage.getItem(key),
    write: (key, value) => localStorage.setItem(key, value),
    post: async () => {
      await until;

      return {
        success,
        min_supported_marker: 4,
        pq_hybrid_enabled: true,
        identity_verified: true,
        pq_identity_attested: true,
      };
    },
    platform: () => "web",
    recovery_lane_version: async () => 3,
    identity_fingerprint: async () => fingerprint,
    pq_identity_fingerprint: async () => null,
    one_time_prekeys_readable: async () => true,
    account_bound_published: async () => published,
  });
}

const own = identity(9);

beforeEach(() => {
  localStorage.clear();
  h.owner = "user-1";
  h.identity_public = own.public_key;
});

afterEach(() => {
  vi.useRealTimers();
});

describe("own account bound report", () => {
  it("is missing until a report went through", async () => {
    expect(is_account_bound_reported()).toBe(false);

    await report("user-1", own.fingerprint, true, false);
    expect(is_account_bound_reported()).toBe(false);
  });

  it("does not count a lower report", async () => {
    await report("user-1", own.fingerprint, false);
    expect(is_account_bound_reported()).toBe(false);
  });

  it("counts an account bound report for the current keys", async () => {
    await report("user-1", own.fingerprint, true);
    expect(is_account_bound_reported()).toBe(true);
  });

  it("does not count a report for older keys or another account", async () => {
    await report("user-1", identity(8).fingerprint, true);
    expect(is_account_bound_reported()).toBe(false);

    await report("user-1", own.fingerprint, true);
    h.owner = "user-2";
    expect(is_account_bound_reported()).toBe(false);
  });

  it("is missing without an account or keys in memory", async () => {
    await report("user-1", own.fingerprint, true);

    h.owner = null;
    expect(is_account_bound_reported()).toBe(false);

    h.owner = "user-1";
    h.identity_public = null;
    expect(is_account_bound_reported()).toBe(false);
  });
});

describe("own report of an earlier session", () => {
  it("no longer counts after it is forgotten", async () => {
    await report("user-1", own.fingerprint, true);
    await report("user-2", own.fingerprint, true);

    forget_reported_capability("user-1");
    expect(is_account_bound_reported()).toBe(false);

    h.owner = "user-2";
    expect(is_account_bound_reported()).toBe(true);
  });

  it("does not count when it finishes after it is forgotten", async () => {
    let finish = () => {};
    const until = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const late = report("user-1", own.fingerprint, true, true, until);

    await new Promise((resolve) => setTimeout(resolve, 20));
    forget_reported_capability("user-1");
    finish();
    await late;
    expect(is_account_bound_reported()).toBe(false);
  });
});

describe("own version that is settled", () => {
  it("is open while the first week runs and no report went through", async () => {
    h.owner = "user-first-week";
    expect(is_own_version_settled()).toBe(false);

    await report(h.owner, own.fingerprint, true);
    expect(is_own_version_settled()).toBe(true);
  });

  it("counts the week from a failed account bound report", async () => {
    const start = Date.now();

    h.owner = "user-failed-report";
    vi.useFakeTimers({ toFake: ["Date"] });
    await report(h.owner, own.fingerprint, true, false);
    vi.setSystemTime(start + 8 * 24 * 60 * 60 * 1000);
    expect(is_own_version_settled()).toBe(true);
  });

  it("is settled without an account in memory", () => {
    h.owner = null;
    expect(is_own_version_settled()).toBe(true);
  });
});

describe("waiting for a report in progress", () => {
  it("ends with the report", async () => {
    let done = false;

    track_own_report(
      new Promise<void>((resolve) =>
        setTimeout(() => {
          done = true;
          resolve();
        }, 30),
      ),
    );
    await settle_own_report();
    expect(done).toBe(true);
  });

  it("ends after five seconds and only once when the report never answers", async () => {
    vi.useFakeTimers();
    track_own_report(new Promise<void>(() => {}));

    const ended = vi.fn();
    const waiting = settle_own_report().then(ended);

    await vi.advanceTimersByTimeAsync(4_900);
    expect(ended).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(200);
    await waiting;
    expect(ended).toHaveBeenCalledOnce();

    await settle_own_report();
  });

  it("does not wait when the report already went through", async () => {
    await report("user-1", own.fingerprint, true);
    track_own_report(new Promise<void>(() => {}));
    await settle_own_report();
    expect(is_account_bound_reported()).toBe(true);
  });
});
