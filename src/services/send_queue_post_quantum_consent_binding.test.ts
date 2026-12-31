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
import {
  issue_post_quantum_grant,
  revoke_post_quantum_grants,
} from "./crypto/post_quantum_grant";

const h = vi.hoisted(() => ({
  shown_identity: "kem-shown" as string | null,
  session_identity: "kem-shown",
  prompts: 0,
  owner_pending: false,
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

vi.mock("@/services/crypto/ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(async () => 0),
  read_known_sync_counter: vi.fn(async () => 0),
  raise_sync_counter: vi.fn(async () => undefined),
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
      const data = { recipient };

      if (h.owner_pending) {
        types.mark_post_quantum_owner_pending(data as never);
      }

      return data;
    },
    is_post_quantum_recipient_data: () => false,
    is_authenticated_post_quantum_recipient_data: () => false,
    recipient_post_quantum_status: async (
      _sender: string,
      recipient: string,
      _username: string,
      observed?: Record<string, string>,
    ) => {
      if (recipient === "me@astermail.org") return "supported";

      if (observed && h.shown_identity) {
        observed[recipient.toLowerCase()] = h.shown_identity;
      }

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

  expect(consent.proceed).toBe(true);

  return encrypt_for_recipients(
    "body",
    [FRIEND],
    "me@astermail.org",
    consent.post_quantum_grant,
  );
}

describe("consent to send without post-quantum protection", () => {
  beforeEach(() => {
    revoke_post_quantum_grants();
    h.shown_identity = "kem-shown";
    h.session_identity = "kem-shown";
    h.prompts = 0;
    h.owner_pending = false;
    set_post_quantum_prompt_handler(async () => {
      h.prompts += 1;

      return true;
    });
  });

  it("sends without a new prompt while the owner key is unconfirmed", async () => {
    h.owner_pending = true;

    await expect(
      encrypt_for_recipients("body", [FRIEND], "me@astermail.org"),
    ).resolves.toMatchObject({ is_encrypted: true });
    expect(h.prompts).toBe(0);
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

  it("refuses a recipient whose identity the prompt never bound", async () => {
    h.shown_identity = null;

    await expect(consent_then_send()).rejects.toThrow();
  });

  it("does not let one send's consent cover another send", async () => {
    await ensure_post_quantum_consent([FRIEND], "me@astermail.org");

    await expect(
      encrypt_for_recipients("body", [FRIEND], "me@astermail.org"),
    ).rejects.toThrow();
  });

  it("refuses a granted recipient that has no bound identity", async () => {
    await expect(
      encrypt_for_recipients(
        "body",
        [FRIEND],
        "me@astermail.org",
        issue_post_quantum_grant([FRIEND], {}),
      ),
    ).rejects.toThrow();
  });

  it("does not let a grant issued for other recipients cover this one", async () => {
    await expect(
      encrypt_for_recipients(
        "body",
        [FRIEND],
        "me@astermail.org",
        issue_post_quantum_grant([FRIEND], { [FRIEND]: "kem-shown" }),
      ),
    ).resolves.toMatchObject({ is_encrypted: true });

    await expect(
      encrypt_for_recipients(
        "body",
        [FRIEND],
        "me@astermail.org",
        issue_post_quantum_grant(["other@astermail.org"], {
          "other@astermail.org": "kem-other",
        }),
      ),
    ).rejects.toThrow();
  });

  it("drops consent when the account changes", async () => {
    const consent = await ensure_post_quantum_consent(
      [FRIEND],
      "me@astermail.org",
    );

    revoke_post_quantum_grants();

    await expect(
      encrypt_for_recipients(
        "body",
        [FRIEND],
        "me@astermail.org",
        consent.post_quantum_grant,
      ),
    ).rejects.toThrow();
  });

  it("records nothing when the prompt is declined", async () => {
    set_post_quantum_prompt_handler(async () => false);

    const declined = await ensure_post_quantum_consent(
      [FRIEND],
      "me@astermail.org",
    );

    expect(declined).toMatchObject({ proceed: false });
    expect(declined.post_quantum_grant).toBeUndefined();
    expect(declined.blocked_by).toBeUndefined();
    await expect(
      encrypt_for_recipients("body", [FRIEND], "me@astermail.org"),
    ).rejects.toThrow();
  });
});
