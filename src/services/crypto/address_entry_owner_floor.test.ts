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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  enforced: false,
  owner_status: "first" as "ok" | "first" | "changed",
  pin: null as null | { fingerprint: string; address_rooted: boolean },
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ error: "x", status: 404 })),
    put: vi.fn(async () => ({ error: "x", status: 404 })),
  },
}));

vi.mock("./address_identity_entry", () => ({
  address_entry_forms: (address: string) => [address],
  matches_local_address_keys: () => false,
  sign_address_entry: () => null,
  verify_address_entry: () => ({ valid: true, endorsers: [] }),
}));

vi.mock("./address_lane_keys", () => ({
  ensure_address_lane_keys: vi.fn(async () => undefined),
}));

vi.mock("./address_sender_identity", () => ({
  normalize_identity_address: (address: string) =>
    address.trim().toLowerCase(),
}));

vi.mock("./address_entry_owner_binding", () => ({
  sign_entry_owner: vi.fn(),
  verify_entry_owner: vi.fn(async () => ({
    status: h.owner_status,
    owner_public_key: "owner-key",
  })),
}));

vi.mock("./ratchet_identity_pin", () => ({
  lookup_identity_pin_record: vi.fn(async () => h.pin),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(async () => null),
  fetch_prekey_bundle: vi.fn(
    async (_username: string, _email: string, address_scope: boolean) =>
      address_scope
        ? {
            kem_identity_key: "AAAA",
            signed_prekey: "scoped-spk",
            signed_prekey_signature: "sig",
            address_scoped: true,
            owner_signature: "owner-sig",
          }
        : {
            kem_identity_key: "BBBB",
            signed_prekey: "account-spk",
            signed_prekey_signature: "sig",
          },
  ),
}));

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_address_identity_mode_enabled: () => false,
  is_remembered_handshake_floor_enforced: () => h.enforced,
}));

import { resolve_recipient_bundle } from "./address_identity_directory";

const PEER = "peer@astermail.org";

beforeEach(() => {
  h.enforced = false;
  h.owner_status = "first";
  h.pin = { fingerprint: "pinned-elsewhere", address_rooted: false };
});

describe("address entry owner key with the remembered floor switch off", () => {
  it("accepts a new address key signed by an unpinned owner key", async () => {
    const resolved = await resolve_recipient_bundle("peer", PEER);

    expect(resolved?.scoped).toBe(true);
    expect(resolved?.trust).toBe("entry");
    expect(resolved?.entry.signed_prekey).toBe("scoped-spk");
  });
});

describe("address entry owner key with the remembered floor switch on", () => {
  beforeEach(() => {
    h.enforced = true;
  });

  it("does not let an unpinned owner key replace a remembered address key", async () => {
    const resolved = await resolve_recipient_bundle("peer", PEER);

    expect(resolved?.scoped).toBe(false);
    expect(resolved?.trust).toBe("account");
    expect(resolved?.entry.signed_prekey).toBe("account-spk");
  });

  it("refuses the new address key for an address rooted contact", async () => {
    h.pin = { fingerprint: "pinned-elsewhere", address_rooted: true };

    const resolved = await resolve_recipient_bundle("peer", PEER);

    expect(resolved?.trust).toBe("replaced");
  });

  it("accepts a new address key signed by the pinned owner key", async () => {
    h.owner_status = "ok";

    const resolved = await resolve_recipient_bundle("peer", PEER);

    expect(resolved?.scoped).toBe(true);
    expect(resolved?.trust).toBe("entry");
    expect(resolved?.owner_pin).toBe("ok");
  });

  it("still accepts an address entry on first contact", async () => {
    h.pin = null;

    const resolved = await resolve_recipient_bundle("peer", PEER);

    expect(resolved?.scoped).toBe(true);
    expect(resolved?.trust).toBe("entry");
  });
});
