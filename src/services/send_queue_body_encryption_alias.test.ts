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

import { beforeEach, describe, expect, it, vi } from "vitest";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";

const h = vi.hoisted(() => ({
  primary: "me@astermail.org" as string | null,
  vault: null as unknown,
  encrypt_calls: [] as Array<{ keys: string[]; signed: boolean }>,
  entry_state: "active" as "active" | "inactive" | "mismatch" | "unavailable",
}));

vi.mock("@/services/crypto/address_identity_directory", () => ({
  resolve_address_send_state: vi.fn(async () => h.entry_state),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () =>
    h.primary ? { user: { email: h.primary } } : null,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "passphrase",
  has_passphrase_in_memory: () => true,
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(
    async (_body: string, keys: string[], signing: unknown) => {
      h.encrypt_calls.push({ keys: [...keys], signed: Boolean(signing) });

      return "ciphertext";
    },
  ),
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  KeyPinUnavailableError: class extends Error {},
  RecipientPinUnreadableError: class extends Error {},
  RecipientKeyUntrustedError: class extends Error {},
  RecoveryLaneUnavailableError: class extends Error {},
  build_ratchet_envelope: vi.fn(),
  encrypt_for_ratchet_recipient: vi.fn(),
  is_post_quantum_recipient_data: vi.fn(() => false),
  is_authenticated_post_quantum_recipient_data: vi.fn(() => false),
  recipient_post_quantum_status: vi.fn(),
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: vi.fn(async () => ({
    data: { public_key: "PEER_KEY" },
  })),
}));

vi.mock("@/services/send_queue_recipients", () => ({
  assert_account_key_proven: vi.fn(async () => {}),
  assert_owner_key_trusted: vi.fn(async () => {}),
  assert_pgp_fallback_allowed: vi.fn(async () => {}),
  identity_pin_before_send: vi.fn(async () => "absent"),
  owner_key_pinned_before_send: vi.fn(async () => true),
  resolve_own_username_for_key_lookup: vi.fn(async () => "me"),
  resolve_username_for_key_lookup: vi.fn(async () => "peer"),
}));

vi.mock("@/services/recipient_classification", () => ({
  is_internal_recipient: () => true,
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: vi.fn(async () => "OWN_KEY"),
}));

import { ensure_ratchet_keys } from "./crypto/ensure_ratchet_keys";
import {
  encrypt_for_recipients,
  resolve_sender_identity,
} from "./send_queue_body_encryption";
import { assert_account_key_proven } from "./send_queue_recipients";
import { SendError } from "./send_queue_types";

import { is_permanent_failure } from "@/native/offline_queue";

const PGP_ONLY_VAULT = {
  identity_key: "SECRET_KEY",
} as unknown as EncryptedVault;

describe("classic encryption for another Aster address", () => {
  beforeEach(() => {
    h.primary = "me@astermail.org";
    h.vault = PGP_ONLY_VAULT;
    h.encrypt_calls.length = 0;
  });

  it("adds and signs with the account key for the primary address", async () => {
    const result = await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "me@astermail.org",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(result.encrypted_body).toBe("ciphertext");
    expect(h.encrypt_calls).toEqual([
      { keys: ["PEER_KEY", "OWN_KEY"], signed: true },
    ]);
  });

  it("seals nothing when one recipient's key needs a review", async () => {
    vi.mocked(assert_account_key_proven).mockImplementation(async (address) => {
      if (address === "new@astermail.org") throw new Error("needs a review");
    });

    await expect(
      encrypt_for_recipients(
        "body",
        ["peer@astermail.org", "new@astermail.org"],
        "me@astermail.org",
        issue_post_quantum_grant(
          ["peer@astermail.org", "new@astermail.org"],
          {},
        ),
      ),
    ).rejects.toThrow("needs a review");
    expect(h.encrypt_calls).toEqual([]);
    vi.mocked(assert_account_key_proven).mockReset();
  });

  it("sends while an account key repair waits for its next try", async () => {
    vi.mocked(ensure_ratchet_keys).mockResolvedValueOnce(false);

    const result = await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "me@astermail.org",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(result.encrypted_body).toBe("ciphertext");
    expect(h.encrypt_calls).toEqual([
      { keys: ["PEER_KEY", "OWN_KEY"], signed: true },
    ]);
  });

  it("uses only recipient keys for an alias", async () => {
    await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "shop@astermail.org",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toEqual([{ keys: ["PEER_KEY"], signed: false }]);
  });

  it("uses only recipient keys for a custom domain address", async () => {
    await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "me@my-domain.example",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toEqual([{ keys: ["PEER_KEY"], signed: false }]);
  });

  it("treats the sender as the primary when the primary address is unknown", async () => {
    h.primary = null;

    await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "me@astermail.org",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toEqual([
      { keys: ["PEER_KEY", "OWN_KEY"], signed: true },
    ]);
  });

  it("signs with the account key for a dotted or tagged primary", async () => {
    h.primary = "first.last@astermail.org";

    await encrypt_for_recipients(
      "body",
      ["peer@astermail.org"],
      "firstlast+news@astermail.org",
      issue_post_quantum_grant(["peer@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toEqual([
      { keys: ["PEER_KEY", "OWN_KEY"], signed: true },
    ]);
  });
});

describe("resolve_sender_identity", () => {
  const vault = {
    ratchet_identity_key: JSON.stringify({
      kty: "EC",
      crv: "P-256",
      d: "AQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQE",
    }),
    ratchet_identity_public: "ACCOUNT_PUBLIC",
  } as unknown as EncryptedVault;

  beforeEach(() => {
    h.primary = "me@astermail.org";
    h.entry_state = "active";
  });

  it("keeps the account key for the primary address", async () => {
    const identity = await resolve_sender_identity("me@astermail.org", vault);

    expect(identity?.identity_public).toBe("ACCOUNT_PUBLIC");
  });

  it("uses a separate key for each other address", async () => {
    const shop = await resolve_sender_identity("shop@astermail.org", vault);
    const domain = await resolve_sender_identity("me@my-domain.example", vault);

    expect(shop?.identity_public).toBeTruthy();
    expect(shop?.identity_public).not.toBe("ACCOUNT_PUBLIC");
    expect(domain?.identity_public).not.toBe("ACCOUNT_PUBLIC");
    expect(domain?.identity_public).not.toBe(shop?.identity_public);
  });

  it("keeps the account key while the address has no active entry", async () => {
    h.entry_state = "inactive";

    const shop = await resolve_sender_identity("shop@astermail.org", vault);

    expect(shop?.identity_public).toBe("ACCOUNT_PUBLIC");
  });

  it("refuses the send when the published entry has other keys", async () => {
    h.entry_state = "mismatch";

    const error = await resolve_sender_identity(
      "shop@astermail.org",
      vault,
    ).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(SendError);
    expect((error as SendError).type).toBe("encryption_failed");
    expect(is_permanent_failure(error)).toBe(true);
  });

  it("fails with a retryable error when neither upload nor lookup answers", async () => {
    h.entry_state = "unavailable";

    const error = await resolve_sender_identity(
      "shop@astermail.org",
      vault,
    ).catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(SendError);
    expect((error as SendError).type).toBe("encryption_failed");
    expect((error as SendError).status).toBeUndefined();
    expect(is_permanent_failure(error)).toBe(false);
  });

  it("keeps the account key for a dotted primary", async () => {
    h.primary = "me.you@astermail.org";

    const identity = await resolve_sender_identity(
      "meyou@astermail.org",
      vault,
    );

    expect(identity.identity_public).toBe("ACCOUNT_PUBLIC");
  });
});
