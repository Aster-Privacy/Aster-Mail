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

import { encrypt_for_recipients } from "./send_queue_body_encryption";

const h = vi.hoisted(() => ({
  own_failure: "missing" as "missing" | "unreadable" | "unavailable",
  encrypted_for: [] as string[],
  toasts: [] as { message: string; kind: string }[],
}));

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (message: string, kind: string) => {
    h.toasts.push({ message, kind });
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { email: "me@astermail.org", username: "me" },
  }),
}));

vi.mock("./api/keys", () => ({
  is_internal_email: () => true,
  get_recipient_public_key: async () => ({
    data: { public_key: "recipient-public-key" },
  }),
}));

vi.mock("./crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: async () => undefined,
}));

vi.mock("./crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "account-secret-key",
    ratchet_identity_key: "ratchet-secret",
    ratchet_identity_public: "ratchet-public",
    previous_keys: [],
  }),
  get_passphrase_from_memory: () => "passphrase",
  has_passphrase_in_memory: () => true,
}));

vi.mock("./crypto/address_sender_identity", () => ({
  account_sender_identity: () => ({ identity_public: "ratchet-public" }),
  derive_address_sender_identity: () => null,
}));

vi.mock("./crypto/address_identity_entry", () => ({
  is_primary_address: (sender: string, primary?: string) => sender === primary,
  local_account_bundle: () => null,
  local_address_bundle: () => null,
}));

vi.mock("./crypto/ratchet_manager", async () => {
  const types = await import("./crypto/ratchet_types");

  return {
    KeyPinUnavailableError: types.KeyPinUnavailableError,
    RecipientPinUnreadableError: types.RecipientPinUnreadableError,
    RecipientKeyUntrustedError: types.RecipientKeyUntrustedError,
    RecoveryLaneUnavailableError: class extends Error {},
    build_ratchet_envelope: (_identity: string, results: object) =>
      JSON.stringify({
        type: "double_ratchet_v2",
        sender_identity_key: "identity",
        recipients: Object.fromEntries(
          Object.keys(results).map((address) => [
            address,
            { ciphertext: "c", nonce: "n", header: {} },
          ]),
        ),
      }),
    encrypt_for_ratchet_recipient: async (
      _sender: string,
      recipient: string,
    ) => {
      if (recipient === "me@astermail.org") {
        if (h.own_failure === "missing") {
          throw new types.PublishedEntryMissingError(recipient);
        }

        throw h.own_failure === "unavailable"
          ? new types.KeyPinUnavailableError(recipient)
          : new types.RecipientPinUnreadableError(recipient);
      }

      h.encrypted_for.push(recipient);

      return { recipient };
    },
    is_post_quantum_recipient_data: () => true,
    is_authenticated_post_quantum_recipient_data: () => true,
    recipient_post_quantum_status: async () => "supported",
  };
});

vi.mock("./send_queue_recipients", () => ({
  assert_owner_key_trusted: async () => undefined,
  assert_pgp_fallback_allowed: async () => undefined,
  identity_pin_before_send: async () => "absent",
  known_sender_refusal: async () => null,
  owner_key_pinned_before_send: async () => true,
  resolve_own_username_for_key_lookup: async () => "me",
  resolve_username_for_key_lookup: async () => "friend",
  sender_history_before_send: async () => null,
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: async () => "account-public-key",
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({}),
}));

describe("encrypt_for_recipients when the sender's own entry is missing", () => {
  beforeEach(() => {
    h.own_failure = "missing";
    h.encrypted_for = [];
    h.toasts = [];
  });

  it("sends to the recipients without the sender's ratchet copy", async () => {
    const result = await encrypt_for_recipients(
      "body",
      ["friend@astermail.org"],
      "me@astermail.org",
    );

    expect(h.encrypted_for).toEqual(["friend@astermail.org"]);
    expect(result).toEqual({
      encrypted_body: expect.stringContaining("friend@astermail.org"),
      is_encrypted: true,
    });
    expect(h.toasts).toHaveLength(1);
    expect(h.toasts[0].kind).toBe("warning");
  });

  it("blocks the send when the pin store fails for the sender's own copy", async () => {
    h.own_failure = "unavailable";

    await expect(
      encrypt_for_recipients(
        "body",
        ["friend@astermail.org"],
        "me@astermail.org",
      ),
    ).rejects.toThrow();
    expect(h.toasts).toEqual([]);
  });

  it("still refuses when the sender's own pin cannot be read", async () => {
    h.own_failure = "unreadable";

    await expect(
      encrypt_for_recipients(
        "body",
        ["friend@astermail.org"],
        "me@astermail.org",
      ),
    ).rejects.toThrow();
  });
});
