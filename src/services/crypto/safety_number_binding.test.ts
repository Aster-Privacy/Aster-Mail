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
}));

vi.mock("./key_manager_core", () => ({
  compute_hash: vi.fn(
    async (bytes: Uint8Array) => `fp-${new TextDecoder().decode(bytes)}`,
  ),
}));

vi.mock("./ratchet_identity_pin", () => ({
  lookup_identity_pin_record: vi.fn(async () => h.pin),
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

const { is_pinned_identity_bound_to_owner } =
  await import("./safety_number_binding");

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
});

describe("safety number owner binding", () => {
  it("accepts a pinned entry signed by the confirmed owner key", async () => {
    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(true);
  });

  it("accepts a pinned account identity signed by the confirmed owner key", async () => {
    h.pin = pin_on(ACCOUNT_KEY);

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(true);
  });

  it("refuses a pinned entry signed by a different owner key", async () => {
    h.entry_signer = "OWNER-SUBSTITUTE";

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(false);
  });

  it("refuses an entry whose own signature does not verify", async () => {
    h.entry_valid = false;

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(false);
  });

  it("refuses when the pinned identity is no longer published", async () => {
    h.pin = pin_on(btoa("earlier-key"));

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(false);
  });

  it("refuses an account identity that the confirmed key did not sign", async () => {
    h.pin = pin_on(ACCOUNT_KEY);
    h.account_signer = "OWNER-SUBSTITUTE";

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(false);
  });

  it("refuses when the server key is not the one on screen", async () => {
    expect(
      await is_pinned_identity_bound_to_owner(SASHA, "owner-other", null),
    ).toBe(false);
  });

  it("checks the key shown in the dialog instead of fetching a new one", async () => {
    h.server_owner = "OWNER-SUBSTITUTE";

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, "OWNER-K"),
    ).toBe(true);
    expect(h.owner_lookups).toBe(0);
  });

  it("allows verification before any identity is pinned", async () => {
    h.pin = null;

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(true);
  });

  it("refuses when the pin cannot be read", async () => {
    h.pin = "unreadable";

    expect(
      await is_pinned_identity_bound_to_owner(SASHA, CONFIRMED, null),
    ).toBe(false);
  });
});
