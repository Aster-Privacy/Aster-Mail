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

import { en } from "@/lib/i18n/translations/en";

const h = vi.hoisted(() => ({
  pgp_calls: [] as string[][],
  ratchet_for: [] as string[],
  status: "unsupported",
  status_by: {} as Record<string, string>,
  classical: [] as string[],
  untrusted: [] as string[],
  status_calls: [] as unknown[][],
}));

const READY = "ready@astermail.org";
const LEGACY = "legacy@astermail.org";

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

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
          Object.keys(results)
            .sort()
            .map((address) => [
              address,
              { ciphertext: "c", nonce: "n", header: {} },
            ]),
        ),
      }),
    encrypt_for_ratchet_recipient: async (
      _sender: string,
      recipient: string,
    ) => {
      if (h.untrusted.includes(recipient)) {
        throw new types.RecipientKeyUntrustedError(recipient);
      }
      if (recipient === LEGACY) return null;
      h.ratchet_for.push(recipient);

      return { recipient };
    },
    is_post_quantum_recipient_data: () => true,
    is_authenticated_post_quantum_recipient_data: (data: {
      recipient: string;
    }) => !h.classical.includes(data.recipient),
    recipient_post_quantum_status: async (...args: unknown[]) => {
      h.status_calls.push(args);
      if (h.status === "throw") throw new Error("offline");

      return h.status_by[args[1] as string] ?? h.status;
    },
  };
});

vi.mock("./send_queue_recipients", () => ({
  assert_account_key_proven: async () => undefined,
  assert_owner_key_trusted: async () => undefined,
  assert_pgp_fallback_allowed: async () => undefined,
  identity_pin_before_send: async () => "absent",
  known_sender_refusal: async () => null,
  owner_key_pinned_before_send: async () => false,
  resolve_own_username_for_key_lookup: async () => "me",
  resolve_username_for_key_lookup: async (recipient: string) =>
    recipient.split("@")[0],
  sender_history_before_send: async () => null,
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
    h.status = "unsupported";
    h.status_by = {};
    h.classical = [];
    h.untrusted = [];
    h.status_calls = [];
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

  it.each([
    ["unsupported", "post_quantum_unavailable", [], []],
    ["unverified", "post_quantum_unverified", [], [LEGACY]],
    ["untrusted", "post_quantum_unverified", [], [LEGACY]],
    ["throw", "post_quantum_unverified", [], [LEGACY]],
    ["downgraded", "post_quantum_downgraded", [LEGACY], []],
  ] as const)(
    "gives the reason for a refused send when the key check says %s",
    async (status, text, downgraded, unverified) => {
      h.status = status;

      const error = (await encrypt_for_recipients(
        "body",
        [READY, LEGACY],
        "me@astermail.org",
      ).catch((err: unknown) => err)) as PostQuantumUnavailableError;

      expect(error).toBeInstanceOf(PostQuantumUnavailableError);
      expect(error.recipients).toEqual([LEGACY]);
      expect(h.pgp_calls).toEqual([]);
      expect(error.downgraded).toEqual(downgraded);
      expect(error.unverified).toEqual(unverified);
      expect(error.message).toBe(
        en.errors[text].replace("{{recipients}}", LEGACY),
      );
      expect(h.status_calls).toEqual([
        ["me@astermail.org", LEGACY, "legacy", undefined, false],
      ]);
    },
  );

  it("refuses an unverified recipient whose session is not post-quantum", async () => {
    h.classical = [READY];
    h.status = "unverified";

    const error = (await encrypt_for_recipients(
      "body",
      [READY],
      "me@astermail.org",
    ).catch((err: unknown) => err)) as PostQuantumUnavailableError;

    expect(error).toBeInstanceOf(PostQuantumUnavailableError);
    expect(error.recipients).toEqual([READY]);
    expect(error.unverified).toEqual([READY]);
    expect(h.pgp_calls).toEqual([]);
  });

  it.each([
    [
      { "old@astermail.org": "downgraded", "odd@astermail.org": "unverified" },
      "post_quantum_downgraded",
      "old@astermail.org",
    ],
    [
      { "old@astermail.org": "unverified", "odd@astermail.org": "unverified" },
      "post_quantum_unverified",
      "old@astermail.org, odd@astermail.org",
    ],
  ] as const)(
    "names only the recipients its reason applies to in case %#",
    async (status_by, text, named) => {
      const group = [
        "new@astermail.org",
        "old@astermail.org",
        "odd@astermail.org",
      ];

      h.classical = group;
      h.status_by = status_by;

      const error = (await encrypt_for_recipients(
        "body",
        group,
        "me@astermail.org",
      ).catch((err: unknown) => err)) as PostQuantumUnavailableError;

      expect(error.recipients).toEqual(group);
      expect(error.message).toBe(
        en.errors[text].replace("{{recipients}}", named),
      );
      expect(error.message).not.toContain("new@astermail.org");
    },
  );

  it("blocks an untrusted recipient even when the group has consent", async () => {
    h.untrusted = [READY];

    const error = await encrypt_for_recipients(
      "body",
      [LEGACY, READY],
      "me@astermail.org",
      issue_post_quantum_grant([LEGACY, READY], {}),
    ).catch((err: unknown) => err);

    expect(error).toMatchObject({
      type: "encryption_failed",
      message: en.errors.recipient_key_untrusted,
    });
    expect(h.pgp_calls).toEqual([]);
  });
});
