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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const MINUTE = 60 * 1000;

interface Published {
  kem_identity_key: string;
  signed_prekey: string;
  signed_prekey_signature: string;
  address_scoped: boolean;
  owner_signature?: string;
}

const h = vi.hoisted(() => ({
  puts: [] as { signed_prekey: string; owner_signature: string | null }[],
  published: null as unknown,
  lookup_fails: false,
  signature: null as string | null,
  held: ["new", "old"],
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => {
      if (h.lookup_fails) return { error: "x", status: 500 };

      return h.published
        ? { data: h.published, status: 200 }
        : { error: "x", status: 404 };
    }),
    put: vi.fn(async (_path: string, body: (typeof h.puts)[number]) => {
      h.puts.push(body);

      return { data: { success: true, active: true }, status: 200 };
    }),
  },
}));

vi.mock("@/services/crypto/address_identity_entry", () => ({
  address_entry_forms: (address: string) => [address],
  holds_address_keys: (
    _vault: unknown,
    _address: string,
    entry: { signed_prekey: string },
  ) => h.held.includes(entry.signed_prekey),
  matches_local_address_keys: (
    _vault: unknown,
    _address: string,
    entry: { signed_prekey: string },
  ) => entry.signed_prekey === "new",
  sign_address_entry: (_vault: unknown, form: string) => ({
    address: form,
    kem_identity_key: "identity",
    signed_prekey: "new",
    signed_prekey_signature: "s",
  }),
  verify_address_entry: () => ({ valid: false, endorsers: [] }),
}));

vi.mock("@/services/crypto/address_entry_owner_binding", () => ({
  sign_entry_owner: vi.fn(async () => h.signature),
  verify_entry_owner: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/address_lane_keys", () => ({
  ensure_address_lane_keys: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  lookup_identity_pin_record: vi.fn(async () => null),
  lookup_owner_key_pin: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_prekey_bundle: vi.fn(async () => null),
  fetch_ratchet_identity: vi.fn(async () => null),
}));

const ADDRESS = "alias@example.com";
const VAULT = {
  identity_key: "account",
  ratchet_identity_key: "secret",
  ratchet_identity_public: "public",
  ratchet_signed_prekey_public: "prekey",
} as unknown as EncryptedVault;

function published(changes: Partial<Published> = {}): Published {
  return {
    kem_identity_key: "identity",
    signed_prekey: "old",
    signed_prekey_signature: "s",
    address_scoped: true,
    owner_signature: "signed",
    ...changes,
  };
}

async function publish(): Promise<string> {
  vi.resetModules();

  const mod = await import("./address_identity_directory");

  return mod.address_entry_state(VAULT, ADDRESS);
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  h.puts.length = 0;
  h.published = published();
  h.lookup_fails = false;
  h.signature = null;
  h.held = ["new", "old"];
  localStorage.clear();
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("changed keys without an account signature", () => {
  it("keeps the signed entry and tries again with longer waits", async () => {
    for (const minutes of [1, 5, 30, 120]) {
      expect(await publish()).toBe("active");
      vi.advanceTimersByTime(minutes * MINUTE - 1000);
      expect(await publish()).toBe("active");
      expect(h.puts).toEqual([]);
      vi.advanceTimersByTime(1000);
    }

    expect(await publish()).toBe("active");
    expect(h.puts).toHaveLength(1);
    expect(h.puts[0].owner_signature).toBeNull();
  });

  it("publishes as soon as signing works", async () => {
    await publish();
    h.signature = "signed";
    await publish();

    expect(h.puts).toMatchObject([
      { signed_prekey: "new", owner_signature: "signed" },
    ]);
  });

  it("keeps the signed entry while the account key is missing", async () => {
    vi.resetModules();

    const { address_entry_state } =
      await import("./address_identity_directory");

    expect(
      await address_entry_state({ ...VAULT, identity_key: "" }, ADDRESS),
    ).toBe("active");
    expect(h.puts).toEqual([]);

    h.signature = "signed";

    expect(await address_entry_state(VAULT, ADDRESS)).toBe("active");
    expect(h.puts).toMatchObject([
      { signed_prekey: "new", owner_signature: "signed" },
    ]);
  });

  it("keeps counting the same waits when the account key returns", async () => {
    vi.resetModules();

    const { address_entry_state } =
      await import("./address_identity_directory");

    await address_entry_state({ ...VAULT, identity_key: "" }, ADDRESS);
    await address_entry_state(VAULT, ADDRESS);

    const saved = JSON.parse(
      localStorage.getItem("aster_address_entry_waits") ?? "{}",
    );

    expect(Object.values(saved)).toMatchObject([{ attempts: 1 }]);
  });

  it("moves on when the clock is set back", async () => {
    await publish();
    vi.setSystemTime(Date.now() - 30 * 24 * 60 * MINUTE);

    for (const minutes of [5, 30, 120]) {
      expect(await publish()).toBe("active");
      expect(h.puts).toEqual([]);
      vi.advanceTimersByTime(minutes * MINUTE);
    }

    await publish();

    expect(h.puts).toHaveLength(1);
  });

  it("leaves an entry that already has these keys and a signature", async () => {
    h.published = published({ signed_prekey: "new" });

    for (let day = 0; day < 10; day += 1) {
      expect(await publish()).toBe("active");
      vi.advanceTimersByTime(24 * 60 * MINUTE);
    }

    expect(h.puts).toEqual([]);
  });

  it.each([
    ["there is no entry", null],
    ["the entry has no signature", published({ owner_signature: undefined })],
    ["the identity changed", published({ kem_identity_key: "other" })],
    ["this device lacks its keys", published({ signed_prekey: "unknown" })],
    ["it is an account entry", published({ address_scoped: false })],
  ])("publishes at once when %s", async (_name, entry) => {
    h.published = entry;

    expect(await publish()).toBe("active");
    expect(h.puts).toHaveLength(1);
  });

  it("publishes at once when the lookup fails", async () => {
    h.lookup_fails = true;

    expect(await publish()).toBe("active");
    expect(h.puts).toHaveLength(1);
  });

  it("publishes at once when waits can't be saved", async () => {
    vi.stubGlobal("localStorage", {
      getItem: () => null,
      setItem: () => {
        throw new Error("full");
      },
    });

    expect(await publish()).toBe("active");
    expect(h.puts).toHaveLength(1);
  });
});
