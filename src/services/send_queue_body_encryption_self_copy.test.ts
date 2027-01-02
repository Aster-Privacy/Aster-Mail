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
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";

import {
  check_post_quantum_status,
  encrypt_for_recipients,
} from "./send_queue_body_encryption";

import { forget_own_addresses } from "./own_address_registry";

const h = vi.hoisted(() => ({
  primary: "me@astermail.org" as string | null,
  encrypt_calls: [] as { keys: string[]; signing: unknown }[],
  status: {} as Record<string, string>,
  status_calls: [] as string[],
  status_senders: [] as string[],
  aliases: [] as string[],
}));

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () =>
    h.primary ? { user: { email: h.primary } } : null,
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: async () => ({ aliases: h.aliases, error: null }),
  decrypt_aliases: async (list: string[]) =>
    list.map((full_address) => ({ full_address })),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: async () => ({ data: { domains: [] } }),
  list_domain_addresses: async () => ({ data: { addresses: [] } }),
  decrypt_domain_addresses: async () => [],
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

vi.mock("./crypto/key_manager", () => ({
  encrypt_message_multi: async (
    _body: string,
    keys: string[],
    signing: unknown,
  ) => {
    h.encrypt_calls.push({ keys: [...keys], signing });

    return "ciphertext";
  },
}));

vi.mock("./crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "account-secret-key",
    previous_keys: [],
  }),
  get_passphrase_from_memory: () => "passphrase",
  has_passphrase_in_memory: () => true,
}));

vi.mock("./crypto/ratchet_identity_pin", async (original) => ({
  ...(await original<typeof import("./crypto/ratchet_identity_pin")>()),
  read_recipient_pins: async () => ({
    health: "settled",
    identity_fingerprint: null,
    owner_fingerprint: null,
    flagged: false,
    change: null,
  }),
}));

vi.mock("./crypto/ratchet_manager", () => ({
  KeyPinUnavailableError: class extends Error {},
  RecipientPinUnreadableError: class extends Error {},
  RecipientKeyUntrustedError: class extends Error {},
  RecoveryLaneUnavailableError: class extends Error {},
  build_ratchet_envelope: () => "",
  encrypt_for_ratchet_recipient: async () => null,
  is_post_quantum_recipient_data: () => false,
  is_authenticated_post_quantum_recipient_data: () => false,
  recipient_post_quantum_status: async (sender: string, recipient: string) => {
    h.status_calls.push(recipient);
    h.status_senders.push(sender);

    return h.status[recipient] ?? "missing";
  },
}));

vi.mock("./send_queue_recipients", () => ({
  assert_account_key_proven: async () => undefined,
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

describe("encrypt_for_recipients without a ratchet session", () => {
  beforeEach(() => {
    h.primary = "me@astermail.org";
    h.encrypt_calls = [];
  });

  it("adds the account key and signs when the primary address sends", async () => {
    await encrypt_for_recipients(
      "body",
      ["friend@astermail.org"],
      "me@astermail.org",
      issue_post_quantum_grant(["friend@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toHaveLength(1);
    expect(h.encrypt_calls[0].keys).toEqual([
      "recipient-public-key",
      "account-public-key",
    ]);
    expect(h.encrypt_calls[0].signing).toBeDefined();
  });

  it("uses only recipient keys and no signature when an alias sends", async () => {
    await encrypt_for_recipients(
      "body",
      ["friend@astermail.org"],
      "shop@astermail.org",
      issue_post_quantum_grant(["friend@astermail.org"], {}),
    );

    expect(h.encrypt_calls).toHaveLength(1);
    expect(h.encrypt_calls[0].keys).toEqual(["recipient-public-key"]);
    expect(h.encrypt_calls[0].signing).toBeUndefined();
  });

  it("uses only recipient keys when a custom domain address sends", async () => {
    await encrypt_for_recipients(
      "body",
      ["friend@astermail.org"],
      "me@my-domain.example",
      issue_post_quantum_grant(["friend@astermail.org"], {}),
    );

    expect(h.encrypt_calls[0].keys).toEqual(["recipient-public-key"]);
    expect(h.encrypt_calls[0].signing).toBeUndefined();
  });
});

describe("check_post_quantum_status for the sender's own copy", () => {
  beforeEach(() => {
    h.primary = "me@astermail.org";
    h.status = {};
    h.status_calls = [];
    h.status_senders = [];
    h.aliases = [];
    forget_own_addresses();
  });

  it("checks each recipient from the same normalized sender the send uses", async () => {
    h.status = { "friend@astermail.org": "supported" };

    await check_post_quantum_status(
      ["friend@astermail.org"],
      "M.E@astermail.org",
    );

    expect(h.status_calls[0]).toBe("friend@astermail.org");
    expect(h.status_senders[0]).toBe("me@astermail.org");
  });

  it("reports the sender's own address when its key is untrusted", async () => {
    h.status = {
      "friend@astermail.org": "supported",
      "me@astermail.org": "untrusted",
    };

    const coverage = await check_post_quantum_status(
      ["friend@astermail.org"],
      "m.e@astermail.org",
    );

    expect(coverage.untrusted).toEqual(["me@astermail.org"]);
    expect(coverage.missing).toEqual([]);
  });

  it("does not ask about post-quantum coverage for the sender's own copy", async () => {
    h.status = { "friend@astermail.org": "supported" };

    const coverage = await check_post_quantum_status(
      ["friend@astermail.org"],
      "me@astermail.org",
    );

    expect(coverage).toEqual({
      missing: [],
      downgraded: [],
      untrusted: [],
      unverified: [],
      unreadable: [],
      identities: {},
    });
  });

  it("does not ask about post-quantum keys for another address you own", async () => {
    h.aliases = ["shop@my-domain.example"];
    h.status = { "me@astermail.org": "supported" };

    const coverage = await check_post_quantum_status(
      ["shop@my-domain.example"],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([]);
    expect(h.status_calls).toEqual(["me@astermail.org"]);
  });

  it("does not ask when you write to the address you send from", async () => {
    const coverage = await check_post_quantum_status(
      ["shop@my-domain.example"],
      "shop@my-domain.example",
    );

    expect(coverage.missing).toEqual([]);
  });

  it("still asks about other recipients next to your own address", async () => {
    h.aliases = ["shop@my-domain.example"];

    const coverage = await check_post_quantum_status(
      ["shop@my-domain.example", "friend@astermail.org"],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual(["friend@astermail.org"]);
  });

  it("checks the sender only once when they are also a recipient", async () => {
    h.status = { "me@astermail.org": "supported" };

    await check_post_quantum_status(["me@astermail.org"], "me@astermail.org");

    expect(h.status_calls).toEqual(["me@astermail.org"]);
  });
});
