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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  current: null as string | null,
  history: null as {
    identity_keys: string[];
    entries: {
      kem_identity_key: string;
      first_published_at: string;
      last_published_at: string;
    }[];
    history_complete: boolean;
  } | null,
  identity_calls: 0,
  address_calls: 0,
  history_calls: 0,
  fail_identity: false,
  gate: null as Promise<void> | null,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
}));

vi.mock(
  "@/services/crypto/crypto_enforcement_policy",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/services/crypto/crypto_enforcement_policy")
    >()),
    is_address_identity_mode_enabled: () => false,
  }),
);

vi.mock("@/services/api/keys", () => ({
  extract_username_from_email: (email: string) => email.split("@")[0],
  is_internal_email: (email: string) =>
    email.toLowerCase().endsWith("@astermail.org"),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(
    async (_username: string, _address: string, address_scoped?: boolean) => {
    if (address_scoped) h.address_calls += 1;
    else h.identity_calls += 1;
    if (h.gate) await h.gate;
    if (h.fail_identity) throw new Error("lookup unavailable");

    return h.current ? { kem_identity_key: h.current } : null;
  }),
  fetch_prekey_bundle: vi.fn(async () => null),
  fetch_published_identity_history: vi.fn(async () => {
    h.history_calls += 1;

    return h.history;
  }),
}));

import {
  clear_sender_identity_authentication_cache,
  sender_key_standing,
} from "@/services/crypto/sender_identity_authentication";
import { invalidate_sender_lookups } from "@/services/crypto/sender_lookup_cache";

const SENDER = "someone@astermail.org";
const OLD_KEY = btoa("old-identity-key-aaaaaaaaaaaaaaa");
const NEW_KEY = btoa("new-identity-key-bbbbbbbbbbbbbbb");
const FIRST_SEEN = "2026-01-01T00:00:00Z";
const ROTATED_AT = "2026-06-01T00:00:00Z";
const SENT_LONG_AFTER = Date.parse("2026-07-01T00:00:00Z");
const TTL_MS = 5 * 60 * 1000;

function only_old(): NonNullable<typeof h.history> {
  return {
    identity_keys: [OLD_KEY],
    entries: [
      {
        kem_identity_key: OLD_KEY,
        first_published_at: FIRST_SEEN,
        last_published_at: ROTATED_AT,
      },
    ],
    history_complete: true,
  };
}

function rotated(): NonNullable<typeof h.history> {
  return {
    identity_keys: [NEW_KEY, OLD_KEY],
    entries: [
      {
        kem_identity_key: NEW_KEY,
        first_published_at: ROTATED_AT,
        last_published_at: ROTATED_AT,
      },
      {
        kem_identity_key: OLD_KEY,
        first_published_at: FIRST_SEEN,
        last_published_at: ROTATED_AT,
      },
    ],
    history_complete: true,
  };
}

function standing(key: string) {
  return sender_key_standing(SENDER, key, SENT_LONG_AFTER);
}

describe("sender key lookups", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(Date.parse("2026-12-08T00:00:00Z"));
    h.current = OLD_KEY;
    h.history = only_old();
    h.identity_calls = 0;
    h.address_calls = 0;
    h.history_calls = 0;
    h.fail_identity = false;
    h.gate = null;
    clear_sender_identity_authentication_cache();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("looks a sender up once for many messages", async () => {
    for (let index = 0; index < 25; index += 1) {
      expect(await standing(NEW_KEY)).toBe("unlisted");
    }

    expect(h.identity_calls).toBe(1);
    expect(h.address_calls).toBe(1);
    expect(h.history_calls).toBe(1);
  });

  it("shares one request between concurrent checks for a sender", async () => {
    let open: () => void = () => {};

    h.gate = new Promise<void>((resolve) => {
      open = resolve;
    });

    const checks = Array.from({ length: 20 }, () => standing(OLD_KEY));

    open();

    expect(await Promise.all(checks)).toEqual(Array(20).fill("current"));
    expect(h.identity_calls).toBe(1);
  });

  it("does not let a lookup that started before sign-out fill the cache", async () => {
    let open: () => void = () => {};

    h.gate = new Promise<void>((resolve) => {
      open = resolve;
    });

    const stale = standing(OLD_KEY);

    clear_sender_identity_authentication_cache();
    open();
    await stale;
    h.gate = null;
    h.current = NEW_KEY;
    h.history = rotated();

    expect(await standing(OLD_KEY)).toBe("retired");
  });

  it("drops cached lookups when this account publishes new keys", async () => {
    expect(await standing(OLD_KEY)).toBe("current");

    h.current = NEW_KEY;
    h.history = rotated();
    invalidate_sender_lookups();

    expect(await standing(OLD_KEY)).toBe("retired");
    expect(h.identity_calls).toBe(2);
  });

  it("catches a rotated key once the cache expires", async () => {
    expect(await standing(OLD_KEY)).toBe("current");

    h.current = NEW_KEY;
    h.history = rotated();
    vi.setSystemTime(Date.now() + TTL_MS + 1);

    expect(await standing(OLD_KEY)).toBe("retired");
  });

  it("retries a failed lookup after a short wait instead of the full time limit", async () => {
    h.fail_identity = true;
    h.history = null;

    expect(await standing(OLD_KEY)).toBe("unavailable");
    expect(await standing(OLD_KEY)).toBe("unavailable");
    expect(h.identity_calls).toBe(1);
    expect(h.address_calls).toBe(1);

    h.fail_identity = false;
    h.history = only_old();
    vi.setSystemTime(Date.now() + 30 * 1000 + 1);

    expect(await standing(OLD_KEY)).toBe("current");
    expect(h.identity_calls).toBe(2);
  });
});
