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
import type { PrekeyBundle } from "@/services/crypto/x3dh";

import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  trust_result: "trusted" as string,
  trust_calls: 0,
}));

vi.mock("@/services/crypto/key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => null,
}));

vi.mock("@/services/crypto/own_address_served_key", () => ({
  refuse_unheld_own_address_key: vi.fn(),
}));

vi.mock("@/services/crypto/own_key_refresh", () => ({
  refresh_own_keys_once: async () => false,
}));

vi.mock("@/services/crypto/own_identity_keys", () => ({
  is_repairable_own_address: async () => true,
  read_own_identity_keys: async () => ({
    public_key: "own-public-key",
    fingerprints: new Set(["own-fingerprint"]),
    current: "own-fingerprint",
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  owner_key_fingerprint: async () => "own-fingerprint",
  read_recipient_pins: async () => ({
    health: "settled",
    identity_fingerprint: "identity-fingerprint",
    owner_fingerprint: "own-fingerprint",
    flagged: false,
    change: null,
  }),
  trust_recipient_keys: async () => {
    h.trust_calls += 1;

    return h.trust_result;
  },
}));

import {
  is_bundle_untrusted,
  settle_own_bundle,
  type BundleVerification,
} from "@/services/crypto/ratchet_own_bundle";

const BUNDLE = {
  kem_identity_key: "own-identity",
  signed_prekey: "own-prekey",
  signed_prekey_signature: "signature",
  pq_kem_public_key: "own-pq",
} as unknown as PrekeyBundle;

const VAULT = {
  ratchet_identity_public: "own-identity",
  ratchet_signed_prekey_public: "own-prekey",
  ratchet_pq_identity_public: "own-pq",
} as unknown as EncryptedVault;

function untrusted(): BundleVerification {
  return {
    verdict: "verified",
    format: "v2",
    strict: true,
    owner_pin: "changed",
    flagged_untrusted: false,
    accepted_by_user: false,
    owner_public_key: "own-public-key",
  } as unknown as BundleVerification;
}

describe("own bundle when saving the own keys is refused", () => {
  beforeEach(() => {
    h.trust_result = "trusted";
    h.trust_calls = 0;
  });

  it("settles the own keys once they are saved", async () => {
    const settled = await settle_own_bundle(
      "me@astermail.org",
      BUNDLE,
      untrusted(),
      VAULT,
    );

    expect(h.trust_calls).toBe(1);
    expect(is_bundle_untrusted(settled)).toBe(false);
  });

  for (const refusal of ["retired", "unreadable"]) {
    it(`stays untrusted when the save is refused as ${refusal}`, async () => {
      h.trust_result = refusal;

      const verification = untrusted();
      const settled = await settle_own_bundle(
        "me@astermail.org",
        BUNDLE,
        verification,
        VAULT,
      );

      expect(h.trust_calls).toBe(1);
      expect(settled).toBe(verification);
      expect(is_bundle_untrusted(settled)).toBe(true);
    });
  }
});
