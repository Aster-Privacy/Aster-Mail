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
  owner: {} as Record<string, unknown>,
  owner_throws: false,
  identity: null as Record<string, unknown> | null,
  identity_error: null as Error | null,
  trust: vi.fn(async (..._args: unknown[]) => "trusted"),
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: vi.fn(async () => ({
    verdict: "verified",
    format: "v2",
    strict: true,
  })),
}));

vi.mock("@/services/crypto/key_manager_core", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_core")
  >()),
  base64_to_array: (value: string) => new TextEncoder().encode(value),
  compute_hash: async (bytes: Uint8Array) => new TextDecoder().decode(bytes),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(async () => {
    if (h.identity_error) throw h.identity_error;

    return h.identity;
  }),
  fetch_prekey_bundle: vi.fn(async () => {
    if (h.identity_error) throw h.identity_error;

    return null;
  }),
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: vi.fn(async () => {
    if (h.owner_throws) throw new Error("offline");

    return h.owner;
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  read_recipient_pins: vi.fn(async () => ({
    health: "settled",
    identity_fingerprint: "key-one",
    owner_fingerprint: "fp:old",
    identity_unreviewed: false,
    owner_unreviewed: false,
    flagged: false,
    change: null,
    retired: [],
  })),
  is_recipient_bundle_accepted: vi.fn(async () => false),
  owner_key_fingerprint: vi.fn(async (armored: string) => `fp:${armored}`),
  trust_recipient_keys: h.trust,
}));

import { RatchetLookupUnavailableError } from "@/services/crypto/ratchet_lookup_outcome";
import { KeyPinUnavailableError } from "@/services/crypto/ratchet_types";
import {
  describe_recipient_identity_change,
  trust_recipient_identity,
} from "@/services/crypto/recipient_identity_check";

const contact = "alice@astermail.org";
const not_found = { error: "x", code: "NOT_FOUND", status: 404 };

beforeEach(() => {
  h.owner = not_found;
  h.owner_throws = false;
  h.identity = {
    kem_identity_key: "key-two",
    signed_prekey: "spk",
    signed_prekey_signature: "sig",
    pq_kem_public_key: "pq",
  };
  h.identity_error = null;
  h.trust.mockClear();
});

describe("reviewing a contact while a key lookup fails", () => {
  for (const [name, owner] of [
    ["a server error", { error: "x", status: 503 }],
    ["no connection", { error: "x", code: "NETWORK_ERROR" }],
    ["too many requests", { error: "x", status: 429 }],
  ] as const) {
    it(`does not describe the account key as missing after ${name}`, async () => {
      h.owner = owner;

      await expect(
        describe_recipient_identity_change(contact),
      ).rejects.toBeInstanceOf(KeyPinUnavailableError);
    });
  }

  it("does not describe the account key as missing when the lookup throws", async () => {
    h.owner_throws = true;

    await expect(
      describe_recipient_identity_change(contact),
    ).rejects.toBeInstanceOf(KeyPinUnavailableError);
  });

  it("does not describe the message key as missing when its lookup fails", async () => {
    h.owner = { data: { public_key: "new" } };
    h.identity_error = new RatchetLookupUnavailableError();

    await expect(
      describe_recipient_identity_change(contact),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
  });

  it("accepts nothing when the lookup fails after the review", async () => {
    const { keys } = await describe_recipient_identity_change(contact);

    h.owner = { error: "x", status: 503 };

    await expect(
      trust_recipient_identity(contact, keys),
    ).rejects.toBeInstanceOf(KeyPinUnavailableError);
    expect(h.trust).not.toHaveBeenCalled();
  });
});

describe("reviewing a contact whose lookups settle", () => {
  it("accepts a contact that publishes no account key", async () => {
    const { keys } = await describe_recipient_identity_change(contact);

    expect(keys.owner_public_key).toBeNull();
    expect(await trust_recipient_identity(contact, keys)).toBe("trusted");
    expect(h.trust).toHaveBeenCalledTimes(1);
  });

  it("accepts a contact that publishes no message key", async () => {
    h.owner = { data: { public_key: "new" } };
    h.identity = null;

    const { keys } = await describe_recipient_identity_change(contact);

    expect(keys.binding).toBeNull();
    expect(await trust_recipient_identity(contact, keys)).toBe("trusted");
    expect(h.trust.mock.calls[0].slice(0, 3)).toEqual([contact, null, "new"]);
  });
});
