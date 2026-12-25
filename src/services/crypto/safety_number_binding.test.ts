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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  pin: null as { fingerprint: string } | "unreadable" | null,
  server_owner: "OWNER-K" as string | null,
  scoped: null as Record<string, unknown> | null,
  account: null as Record<string, unknown> | null,
  entry_signer: "OWNER-K",
  entry_valid: true,
  account_signer: "OWNER-K",
  owner_lookups: 0,
  history: { state: "absent" } as { state: string; value?: string[] },
  has_slot: true,
}));

vi.mock("./contact_entries", () => ({
  open_contact: vi.fn(async () => (h.has_slot ? { contact: {} } : null)),
}));

vi.mock("./key_manager_core", async () => ({
  base64_to_array: (await import("./base64")).base64_to_array,
  compute_hash: vi.fn(
    async (bytes: Uint8Array) => `fp-${new TextDecoder().decode(bytes)}`,
  ),
}));

vi.mock("./ratchet_identity_pin", () => ({
  lookup_identity_pin_record: vi.fn(async () => h.pin),
  read_sender_history: vi.fn(async () => h.history),
  owner_key_fingerprint: vi.fn(
    async (armored: string) => `owner-${armored.toLowerCase()}`,
  ),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(
    async (_username: string, _email: string, scoped: boolean) =>
      scoped ? h.scoped : h.account,
  ),
}));

vi.mock("./address_identity_entry", () => ({
  verify_address_entry: vi.fn(() => ({ valid: h.entry_valid, endorsers: [] })),
}));

vi.mock("./address_entry_owner_binding", () => ({
  is_entry_signed_by_owner: vi.fn(
    async (_pin_id: string, _entry: unknown, owner: string) =>
      owner === h.entry_signer,
  ),
}));

vi.mock("./key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: vi.fn(
    async (
      _signature: string,
      _identity: string,
      _prekey: string,
      owner: string,
    ) => ({
      verdict: owner === h.account_signer ? "verified" : "invalid",
      format: "v2",
      strict: true,
    }),
  ),
}));

vi.mock("@/services/api/keys", () => ({
  extract_username_from_email: (email: string) => email.split("@")[0],
  get_recipient_public_key: vi.fn(async () => {
    h.owner_lookups += 1;

    return { data: h.server_owner ? { public_key: h.server_owner } : null };
  }),
}));

const { check_pinned_identity } = await import("./safety_number_binding");

const SASHA = "sasha@astermail.org";
const ENTRY_KEY = btoa("entry-key");
const ACCOUNT_KEY = btoa("account-key");
const CONFIRMED = "owner-owner-k";

function pin_on(key: string): { fingerprint: string } {
  return { fingerprint: `fp-${atob(key)}` };
}

beforeEach(() => {
  h.pin = pin_on(ENTRY_KEY);
  h.server_owner = "OWNER-K";
  h.scoped = {
    address_scoped: true,
    kem_identity_key: ENTRY_KEY,
    signed_prekey: "spk",
    signed_prekey_signature: "",
  };
  h.account = {
    kem_identity_key: ACCOUNT_KEY,
    signed_prekey: "spk",
    signed_prekey_signature: "sig",
  };
  h.entry_signer = "OWNER-K";
  h.entry_valid = true;
  h.account_signer = "OWNER-K";
  h.owner_lookups = 0;
  h.history = { state: "absent" };
  h.has_slot = true;
});

describe("safety number owner binding", () => {
  it("accepts a pinned entry signed by the confirmed owner key", async () => {
    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: true,
      pin_fingerprint: pin_on(ENTRY_KEY).fingerprint,
    });
  });

  it("accepts a pinned account identity signed by the confirmed owner key", async () => {
    h.pin = pin_on(ACCOUNT_KEY);

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: true,
      pin_fingerprint: pin_on(ACCOUNT_KEY).fingerprint,
    });
  });

  it("refuses a pinned entry signed by a different owner key", async () => {
    h.entry_signer = "OWNER-SUBSTITUTE";

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses an entry whose own signature does not verify", async () => {
    h.entry_valid = false;

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses when the pinned identity is no longer published", async () => {
    h.pin = pin_on(btoa("earlier-key"));

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses an account identity that the confirmed key did not sign", async () => {
    h.pin = pin_on(ACCOUNT_KEY);
    h.account_signer = "OWNER-SUBSTITUTE";

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses when the server key is not the one on screen", async () => {
    expect(await check_pinned_identity(SASHA, "owner-other", null)).toEqual({
      bound: false,
    });
  });

  it("checks the key shown in the dialog instead of fetching a new one", async () => {
    h.server_owner = "OWNER-SUBSTITUTE";

    expect(await check_pinned_identity(SASHA, CONFIRMED, "OWNER-K")).toEqual({
      bound: true,
      pin_fingerprint: pin_on(ENTRY_KEY).fingerprint,
    });
    expect(h.owner_lookups).toBe(0);
  });

  it("allows verification before any identity is pinned", async () => {
    h.pin = null;

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: true,
      pin_fingerprint: null,
    });
  });

  it.each([
    ["address entry", ENTRY_KEY],
    ["account identity", ACCOUNT_KEY],
  ])("covers the only received key when it is the %s", async (_name, key) => {
    h.pin = null;
    h.history = { state: "found", value: [key] };

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: true,
      pin_fingerprint: null,
      received_fingerprint: pin_on(key).fingerprint,
    });
  });

  it("refuses when two keys were received and none is pinned", async () => {
    h.pin = null;
    h.history = { state: "found", value: [ENTRY_KEY, ACCOUNT_KEY] };

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses a received key signed by a different owner key", async () => {
    h.pin = null;
    h.history = { state: "found", value: [ENTRY_KEY] };
    h.entry_signer = "OWNER-SUBSTITUTE";

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("refuses a received key that is not published", async () => {
    h.pin = null;
    h.history = { state: "found", value: [btoa("earlier-key")] };

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });

  it("reports a failure when the received keys cannot be read", async () => {
    h.pin = null;
    h.history = { state: "unreadable" };
    await expect(
      check_pinned_identity(SASHA, CONFIRMED, null),
    ).rejects.toThrow();

    h.has_slot = false;
    await expect(
      check_pinned_identity(SASHA, CONFIRMED, null),
    ).rejects.toThrow();
  });

  it("refuses when the pin cannot be read", async () => {
    h.pin = "unreadable";

    expect(await check_pinned_identity(SASHA, CONFIRMED, null)).toEqual({
      bound: false,
    });
  });
});
