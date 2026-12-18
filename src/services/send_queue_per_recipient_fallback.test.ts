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
import { issue_post_quantum_grant } from "./crypto/post_quantum_grant";
import { PostQuantumUnavailableError } from "./send_queue_types";

const h = vi.hoisted(() => ({
  pgp_calls: [] as string[][],
  ratchet_for: [] as string[],
}));

const READY = "ready@astermail.org";
const LEGACY = "legacy@astermail.org";

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: () => undefined,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { email: "me@astermail.org", username: "me" },
  }),
}));

vi.mock("./api/keys", () => ({
  is_internal_email: () => true,
  get_recipient_public_key: async (username: string) => ({
    data: { public_key: `${username}-pgp-key` },
  }),
}));

vi.mock("./crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: async () => undefined,
}));

vi.mock("./crypto/key_manager", () => ({
  encrypt_message_multi: async (_body: string, keys: string[]) => {
    h.pgp_calls.push([...keys]);

    return `pgp:${keys.join(",")}`;
  },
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
          Object.keys(results).sort().map((address) => [
            address,
            { ciphertext: "c", nonce: "n", header: {} },
          ]),
        ),
      }),
    encrypt_for_ratchet_recipient: async (
      _sender: string,
      recipient: string,
    ) => {
      if (recipient === LEGACY) return null;
      h.ratchet_for.push(recipient);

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
  owner_key_pinned_before_send: async () => false,
  resolve_own_username_for_key_lookup: async () => "me",
  resolve_username_for_key_lookup: async (recipient: string) =>
    recipient.split("@")[0],
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: async () => "account-public-key",
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({}),
}));

describe("a group send where one recipient has no ratchet keys", () => {
  beforeEach(() => {
    h.pgp_calls = [];
    h.ratchet_for = [];
  });

  it("keeps ratchet recipients in the envelope and seals only the other one with PGP", async () => {
    const result = await encrypt_for_recipients(
      "body",
      [READY, LEGACY],
      "me@astermail.org",
      issue_post_quantum_grant([LEGACY], {}),
    );

    expect(
      Object.keys(JSON.parse(result.encrypted_body).recipients).sort(),
    ).toEqual(["me@astermail.org", "ready@astermail.org"]);
    expect(h.pgp_calls).toEqual([["legacy-pgp-key", "account-public-key"]]);
    expect(result.recipient_bodies).toEqual({
      [LEGACY]: "pgp:legacy-pgp-key,account-public-key",
    });
  });

  it("asks for consent for the legacy recipient only", async () => {
    const error = await encrypt_for_recipients(
      "body",
      [READY, LEGACY],
      "me@astermail.org",
    ).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(PostQuantumUnavailableError);
    expect((error as PostQuantumUnavailableError).recipients).toEqual([LEGACY]);
    expect(h.pgp_calls).toEqual([]);
  });
});
