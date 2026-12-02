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

import {
  ensure_post_quantum_consent,
  set_post_quantum_prompt_handler,
} from "./post_quantum_consent";
import { encrypt_for_recipients } from "./send_queue_body_encryption";
import { clear_post_quantum_consent } from "./crypto/post_quantum_consent_binding";

const h = vi.hoisted(() => ({
  shown_identity: "kem-shown",
  session_identity: "kem-shown",
  prompts: 0,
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

vi.mock("./crypto/ratchet_state_store", () => ({
  load_ratchet_state: async () => ({
    get_bootstrap: () => ({ recipient_identity_key: h.session_identity }),
    get_remote_identity_key: () => null,
  }),
}));

vi.mock("./crypto/ratchet_manager", async () => {
  const types = await import("./crypto/ratchet_types");
  const binding = await import("./crypto/post_quantum_consent_binding");

  return {
    KeyPinUnavailableError: types.KeyPinUnavailableError,
    RecipientPinUnreadableError: types.RecipientPinUnreadableError,
    RecipientKeyUntrustedError: types.RecipientKeyUntrustedError,
    RecoveryLaneUnavailableError: class extends Error {},
    build_ratchet_envelope: (_identity: string, results: object) =>
      JSON.stringify(Object.keys(results)),
    encrypt_for_ratchet_recipient: async (
      _sender: string,
      recipient: string,
    ) => ({ recipient }),
    is_post_quantum_recipient_data: () => false,
    recipient_post_quantum_status: async (
      _sender: string,
      recipient: string,
    ) => {
      if (recipient === "me@astermail.org") return "supported";

      binding.note_evaluated_identity(recipient, h.shown_identity);

      return "unsupported";
    },
  };
});

vi.mock("./key_trust_consent", () => ({
  confirm_internal_key_trust: async () => "accepted",
}));

vi.mock("./recipient_existence", () => ({
  find_unregistered_aster_addresses: async () => [],
  missing_recipient_key_error: () => new Error("missing key"),
}));

vi.mock("./send_queue_recipients", () => ({
  assert_owner_key_trusted: async () => undefined,
  assert_pgp_fallback_allowed: async () => undefined,
  identity_pin_before_send: async () => "absent",
  owner_key_pinned_before_send: async () => true,
  resolve_own_username_for_key_lookup: async () => "me",
  resolve_username_for_key_lookup: async () => "friend",
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: async () => "account-public-key",
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({}),
}));

const FRIEND = "friend@astermail.org";

async function consent_then_send() {
  const consent = await ensure_post_quantum_consent([FRIEND], "me@astermail.org");

  expect(consent.allow_non_post_quantum).toBe(true);

  return encrypt_for_recipients(
    "body",
    [FRIEND],
    "me@astermail.org",
    consent.allow_non_post_quantum,
  );
}

describe("consent to send without post-quantum protection", () => {
  beforeEach(() => {
    clear_post_quantum_consent();
    h.shown_identity = "kem-shown";
    h.session_identity = "kem-shown";
    h.prompts = 0;
    set_post_quantum_prompt_handler(async () => {
      h.prompts += 1;

      return true;
    });
  });

  it("sends to the identity the prompt showed", async () => {
    await expect(consent_then_send()).resolves.toMatchObject({
      is_encrypted: true,
    });
    expect(h.prompts).toBe(1);
  });

  it("refuses a session built on an identity the prompt never showed", async () => {
    h.session_identity = "kem-swapped";

    await expect(consent_then_send()).rejects.toThrow();
  });
});
