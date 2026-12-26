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
import { describe, it, expect, vi, afterEach } from "vitest";

import {
  ADVERTISE_HANDSHAKE_V5,
  ENABLE_PQXDH_TRANSCRIPT_BINDING,
  ENFORCE_AUTHENTICATED_RATCHET,
  ENFORCE_STRICT_RECIPIENT_BUNDLE,
  is_handshake_v5_advertised,
  is_verdict_flagged,
  is_remembered_handshake_floor_enforced,
  is_pqxdh_transcript_binding_enabled,
  is_ratchet_key_commitment_required,
  is_ratchet_key_commitment_sent,
  is_signed_ratchet_keys_required,
  is_strict_recipient_bundle_enforced,
  REQUIRE_RATCHET_KEY_COMMITMENT,
  RATCHET_KEY_COMMITMENT_CUTOFF_US,
  REQUIRE_SIGNED_RATCHET_KEYS,
  SEND_RATCHET_KEY_COMMITMENT,
} from "./crypto_enforcement_policy";

describe("crypto enforcement policy defaults", () => {
  it("binds the key agreement transcript by default", () => {
    expect(ENABLE_PQXDH_TRANSCRIPT_BINDING).toBe(true);
    expect(is_pqxdh_transcript_binding_enabled()).toBe(true);
  });

  it("flags incomplete signatures", () => {
    expect(is_verdict_flagged({ verdict: "verified", strict: false }, "owner")).toBe(true);
    expect(is_verdict_flagged({ verdict: "verified", strict: true }, "owner")).toBe(false);
  });

  it("enforces the remembered handshake version only when switched on", () => {
    expect(is_remembered_handshake_floor_enforced()).toBe(false);
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "1");
    expect(is_remembered_handshake_floor_enforced()).toBe(true);
    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "0");
    expect(is_remembered_handshake_floor_enforced()).toBe(false);
  });

  it("accepts keys from older app versions by default", () => {
    expect(REQUIRE_SIGNED_RATCHET_KEYS).toBe(false);
    expect(is_signed_ratchet_keys_required()).toBe(false);
  });

  it("advertises the v5 handshake by default", () => {
    expect(ADVERTISE_HANDSHAKE_V5).toBe(true);
    expect(is_handshake_v5_advertised()).toBe(true);
  });

  it("turns off the v5 handshake advertisement from the build environment", () => {
    vi.stubEnv("VITE_ADVERTISE_HANDSHAKE_V5", "false");
    expect(is_handshake_v5_advertised()).toBe(false);
    vi.stubEnv("VITE_ADVERTISE_HANDSHAKE_V5", "0");
    expect(is_handshake_v5_advertised()).toBe(false);
    vi.stubEnv("VITE_ADVERTISE_HANDSHAKE_V5", "true");
    expect(is_handshake_v5_advertised()).toBe(true);
    vi.unstubAllEnvs();
    expect(is_handshake_v5_advertised()).toBe(true);
  });

  it("requires signed keys only when the build environment asks for them", () => {
    vi.stubEnv("VITE_REQUIRE_SIGNED_RATCHET_KEYS", "1");
    expect(is_signed_ratchet_keys_required()).toBe(true);
    vi.unstubAllEnvs();
    expect(is_signed_ratchet_keys_required()).toBe(false);
  });

  it("keeps the authenticated ratchet enforced", () => {
    expect(ENFORCE_AUTHENTICATED_RATCHET).toBe(true);
  });

  it("requires a verified recipient bundle by default", () => {
    expect(ENFORCE_STRICT_RECIPIENT_BUNDLE).toBe(true);
    expect(is_strict_recipient_bundle_enforced()).toBe(true);
  });

  it("cannot turn off the verified bundle requirement from the build environment", () => {
    vi.stubEnv("VITE_ENFORCE_STRICT_RECIPIENT_BUNDLE", "0");
    expect(is_strict_recipient_bundle_enforced()).toBe(true);
    vi.stubEnv("VITE_ENFORCE_STRICT_RECIPIENT_BUNDLE", "false");
    expect(is_strict_recipient_bundle_enforced()).toBe(true);
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("ratchet key commitment switches", () => {
  it("sends commitments by default and requires them only when switched on", () => {
    expect(SEND_RATCHET_KEY_COMMITMENT).toBe(true);
    expect(REQUIRE_RATCHET_KEY_COMMITMENT).toBe(false);
    expect(RATCHET_KEY_COMMITMENT_CUTOFF_US).toBe(
      Date.parse("2027-01-15T00:00:00Z") * 1000,
    );
    expect(is_ratchet_key_commitment_sent()).toBe(true);
    expect(is_ratchet_key_commitment_required()).toBe(false);
  });

  it("keeps sending commitments despite legacy build flags", () => {
    vi.stubEnv("VITE_SEND_RATCHET_KEY_COMMITMENT", "0");
    expect(is_ratchet_key_commitment_sent()).toBe(true);

    vi.stubEnv("VITE_SEND_RATCHET_KEY_COMMITMENT", "false");
    expect(is_ratchet_key_commitment_sent()).toBe(true);

    vi.stubEnv("VITE_SEND_RATCHET_KEY_COMMITMENT", "yes");
    expect(is_ratchet_key_commitment_sent()).toBe(true);
  });

  it("requires commitments only for an explicit build flag", () => {
    vi.stubEnv("VITE_REQUIRE_RATCHET_KEY_COMMITMENT", "true");
    expect(is_ratchet_key_commitment_required()).toBe(true);

    vi.stubEnv("VITE_REQUIRE_RATCHET_KEY_COMMITMENT", "1");
    expect(is_ratchet_key_commitment_required()).toBe(true);

    for (const value of ["yes", "0", "false", ""]) {
      vi.stubEnv("VITE_REQUIRE_RATCHET_KEY_COMMITMENT", value);
      expect(is_ratchet_key_commitment_required()).toBe(false);
    }
  });
});
