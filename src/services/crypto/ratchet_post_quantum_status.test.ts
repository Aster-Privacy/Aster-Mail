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
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  bundle: null as Record<string, unknown> | null,
  verification: { verdict: "verified", format: "v2", strict: true } as {
    verdict: string;
    format: string;
    strict: boolean;
  },
  bootstrap: null as Record<string, unknown> | null,
  owner_pin: "ok" as "first" | "ok" | "changed" | "unknown",
  accepted: false,
  flagged: [] as string[],
  identity: null as Record<string, unknown> | null,
  signed_pq_seen: false,
  pq_seen: false,
  identity_down: false,
  identity_error: false,
  x3dh_seen: 0,
}));

vi.mock("../api/keys", () => ({
  get_recipient_public_key: vi.fn(async () => ({
    data: { public_key: "pgp-public-key" },
  })),
}));

vi.mock("./ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<typeof import("./ratchet_identity_pin")>()),
  check_owner_key_pin: vi.fn(async () => h.owner_pin),
  is_recipient_flagged_untrusted: vi.fn(async () => false),
  is_recipient_bundle_accepted: vi.fn(async () => h.accepted),
  read_peer_downgrade_floor: vi.fn(async () => ({
    x3dh_version: h.x3dh_seen,
    bound_at: {},
    pq_seen: h.pq_seen || h.signed_pq_seen,
    pq_signed_seen: h.signed_pq_seen,
  })),
  flag_recipient_untrusted: vi.fn(async (pin_id: string) => {
    h.flagged.push(pin_id);
  }),
}));

vi.mock("./key_manager_pgp", () => ({
  verify_ratchet_prekey_bundle_detailed: vi.fn(async () => h.verification),
}));

vi.mock("./ratchet_conversation", () => ({
  derive_conversation_id: vi.fn(async () => "conversation"),
  get_sync_encryption_key: vi.fn(async () => null),
  run_serialized_for_conversation: vi.fn((_id: string, fn: () => unknown) =>
    fn(),
  ),
}));

vi.mock("./ratchet_state_store", () => ({
  archive_ratchet_state: vi.fn(),
  load_ratchet_state: vi.fn(async () =>
    h.bootstrap ? { get_bootstrap: () => h.bootstrap } : null,
  ),
  save_ratchet_state: vi.fn(),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  fetch_prekey_bundle: vi.fn(async () => h.bundle),
  fetch_ratchet_identity: vi.fn(async () => {
    if (h.identity_down) {
      const { RatchetLookupUnavailableError } =
        await import("./ratchet_lookup_outcome");

      throw new RatchetLookupUnavailableError();
    }

    if (h.identity_error) throw new Error("unreadable identity");

    return h.identity;
  }),
}));

import { recipient_post_quantum_status } from "./ratchet_encrypt";
import { check_owner_key_pin } from "./ratchet_identity_pin";
import { fetch_prekey_bundle } from "./ratchet_prekey_bundle";

const pq_key = btoa(String.fromCharCode(...new Uint8Array(1184).fill(7)));

function pq_bundle(): Record<string, unknown> {
  return {
    kem_identity_key: "kem",
    signed_prekey: "spk",
    signed_prekey_signature: "sig",
    pq_kem_public_key: pq_key,
  };
}

function signed_session(): Record<string, unknown> {
  return {
    pq_ciphertext: "pq",
    pq_key_id: -1,
    recipient_identity_key: "kem",
    recipient_pq_identity_key: pq_key,
  };
}

describe("recipient_post_quantum_status", () => {
  beforeEach(() => {
    vi.mocked(fetch_prekey_bundle).mockClear();
    h.owner_pin = "ok";
    h.accepted = false;
    h.bundle = pq_bundle();
    h.verification = { verdict: "verified", format: "v2", strict: true };
    h.bootstrap = null;
    h.flagged = [];
    h.identity = null;
    h.signed_pq_seen = false;
    h.pq_seen = false;
    h.identity_down = false;
    h.identity_error = false;
    h.x3dh_seen = 0;
  });

  it("does not report an existing session as lacking post-quantum when the identity lookup fails", async () => {
    h.bootstrap = signed_session();
    h.identity_down = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).rejects.toThrow("ratchet key lookup unavailable");
  });

  it("reports downgraded when a peer that used a post-quantum key publishes a bundle without one", async () => {
    h.verification = { verdict: "legacy", format: "hash", strict: false };
    h.bundle = {
      kem_identity_key: "kem",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
    };
    h.pq_seen = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("downgraded");
  });

  it("reports unsupported for a peer that never used a post-quantum key", async () => {
    h.verification = { verdict: "legacy", format: "hash", strict: false };
    h.bundle = {
      kem_identity_key: "kem",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
    };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("reports supported for a verified bundle whose signature covers the post-quantum key", async () => {
    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("reports downgraded when an account bound contact is served a bundle without its binding", async () => {
    h.x3dh_seen = 5;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("downgraded");
  });

  it("keeps a contact remembered below the account bound handshake supported", async () => {
    h.x3dh_seen = 4;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("reports unverified, not downgraded, for a verified v1 bundle that carries an uncovered post-quantum key", async () => {
    h.verification = { verdict: "verified", format: "v1", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("reports downgraded for a v1 bundle from a peer that previously signed its post-quantum key", async () => {
    h.verification = { verdict: "verified", format: "v1", strict: false };
    h.signed_pq_seen = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("downgraded");
  });

  it("reports downgraded on first contact when the published post-quantum key is unusable", async () => {
    h.bundle = { ...pq_bundle(), pq_kem_public_key: btoa("short") };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("downgraded");
  });

  it("reports unsupported for a bundle whose only post-quantum key is an unsigned one-time prekey", async () => {
    h.bundle = {
      kem_identity_key: "kem",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
      pq_prekey: { key_id: 77, public_key: pq_key },
    };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("reports supported when the signed post-quantum key sits next to a one-time prekey", async () => {
    h.bundle = {
      ...pq_bundle(),
      pq_prekey: { key_id: 77, public_key: pq_key },
    };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("reports unverified for a v1 bundle with an unknown signer", async () => {
    h.verification = { verdict: "unknown", format: "v1", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("reports unverified for a legacy hash-bound bundle that carries post-quantum keys", async () => {
    h.verification = { verdict: "legacy", format: "hash", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("reports unsupported for a legacy bundle whose only post-quantum key is a server-supplied one-time prekey", async () => {
    h.verification = { verdict: "legacy", format: "hash", strict: false };
    h.bundle = {
      kem_identity_key: "kem",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
      pq_prekey: { key_id: 77, public_key: pq_key },
    };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("reports unsupported for a legacy hash-bound bundle without post-quantum keys", async () => {
    h.verification = { verdict: "legacy", format: "hash", strict: false };
    h.bundle = {
      kem_identity_key: "kem",
      signed_prekey: "spk",
      signed_prekey_signature: "sig",
    };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("reads the owner key pin without writing it during a status check", async () => {
    vi.mocked(check_owner_key_pin).mockClear();
    h.owner_pin = "first";

    await recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b");

    expect(vi.mocked(check_owner_key_pin)).toHaveBeenCalled();
    for (const call of vi.mocked(check_owner_key_pin).mock.calls) {
      expect(call[3]).toBe(false);
    }
  });

  it("reports untrusted when the owner key differs from the pinned one", async () => {
    h.owner_pin = "changed";

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("untrusted");
  });

  it("reports untrusted for a tampered bundle", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("untrusted");
  });

  it("reports unverified, never supported, for a tampered bundle the user accepted", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };
    h.accepted = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("reports untrusted for an accepted bundle once the owner key changes", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };
    h.accepted = true;
    h.owner_pin = "changed";

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("untrusted");
  });

  it("ignores an acceptance for a bundle that verifies", async () => {
    h.accepted = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("reports unsupported when no bundle is published", async () => {
    h.bundle = null;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("does not count an existing session whose post-quantum key the owner never signed", async () => {
    h.bootstrap = { pq_ciphertext: "pq" };
    h.verification = { verdict: "legacy", format: "hash", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("counts an existing session built on the signed post-quantum identity key", async () => {
    h.bootstrap = signed_session();
    h.identity = { ...pq_bundle(), user_id: "u" };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("does not count a signed-key session once the owner signature no longer covers the key", async () => {
    h.bootstrap = signed_session();
    h.identity = { ...pq_bundle(), user_id: "u" };
    h.verification = { verdict: "verified", format: "v1", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("does not count a session built on an unsigned one-time prekey", async () => {
    h.bootstrap = { ...signed_session(), pq_key_id: 77 };
    h.identity = { ...pq_bundle(), user_id: "u" };
    h.verification = { verdict: "verified", format: "v1", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it("counts a one-time prekey session that the next send restarts on the signed key", async () => {
    h.bootstrap = { ...signed_session(), pq_key_id: 77 };
    h.identity = { ...pq_bundle(), user_id: "u" };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
  });

  it("counts a session built on a signed one-time prekey", async () => {
    h.bootstrap = {
      ...signed_session(),
      pq_key_id: 77,
      recipient_pq_signed: true,
    };
    h.identity = { ...pq_bundle(), user_id: "u" };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("supported");
    expect(fetch_prekey_bundle).not.toHaveBeenCalled();
  });

  it("flags a recipient whose bundle does not verify so compose can offer trust", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };

    await expect(
      recipient_post_quantum_status(
        "hello@astermail.org",
        "Tej-Berlin@astermail.org",
        "Tej-Berlin",
      ),
    ).resolves.toBe("untrusted");
    expect(h.flagged).toEqual(["tej-berlin@astermail.org"]);
  });

  it("does not flag a recipient after the user accepted the bundle", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };
    h.accepted = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
    expect(h.flagged).toEqual([]);
  });

  it("keeps an existing session without claiming post-quantum while the published identity fails to verify", async () => {
    h.bootstrap = signed_session();
    h.identity = { ...pq_bundle(), user_id: "u" };
    h.verification = { verdict: "tampered", format: "v2", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
    expect(h.flagged).toEqual([]);
  });

  it("checks the new bundle when the published identity moved past the session", async () => {
    h.bootstrap = { pq_ciphertext: "pq", recipient_identity_key: "old-kem" };
    h.identity = { kem_identity_key: "kem" };
    h.verification = { verdict: "tampered", format: "v2", strict: false };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("untrusted");
    expect(h.flagged).toEqual(["b@aster.cx"]);
  });

  it("asks before sending without post-quantum once a moved identity was accepted", async () => {
    h.bootstrap = { pq_ciphertext: "pq", recipient_identity_key: "old-kem" };
    h.identity = { kem_identity_key: "kem" };
    h.verification = { verdict: "tampered", format: "v2", strict: false };
    h.accepted = true;

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unverified");
  });

  it.each([
    ["comes back empty", false],
    ["cannot be read", true],
  ])(
    "reports unverified for an existing session when the identity lookup %s",
    async (_name, identity_error) => {
      h.bootstrap = signed_session();
      h.identity_error = identity_error;

      await expect(
        recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
      ).resolves.toBe("unverified");
    },
  );

  it("reports unsupported for an existing session whose peer advertises no post-quantum key", async () => {
    h.bootstrap = { recipient_identity_key: "kem" };
    h.identity = { kem_identity_key: "kem" };

    await expect(
      recipient_post_quantum_status("a@astermail.org", "b@aster.cx", "b"),
    ).resolves.toBe("unsupported");
  });

  it("does not flag the recipient when the caller only wants the reason", async () => {
    h.verification = { verdict: "tampered", format: "v2", strict: false };

    await expect(
      recipient_post_quantum_status(
        "a@astermail.org",
        "b@aster.cx",
        "b",
        undefined,
        false,
      ),
    ).resolves.toBe("untrusted");
    expect(h.flagged).toEqual([]);
  });
});
