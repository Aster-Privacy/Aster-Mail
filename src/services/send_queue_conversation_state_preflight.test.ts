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
import {
  RatchetStateLookupUnavailableError,
  RatchetStateMissingError,
  RatchetStateUnconfirmedError,
} from "./crypto/ratchet_sync";
import { SendError, recipient_not_on_aster_message } from "./send_queue_types";
import { BundleUnreadableError } from "./crypto/bundle_decode";
import { CrossTabLockTimeoutError } from "./crypto/ratchet_cross_tab_lock";
import { StaleRatchetStateError } from "./crypto/ratchet_state_revision";
import { RatchetSendIncompleteError } from "./crypto/ratchet_send_failure";
import {
  RatchetArchiveUnavailableError,
  RatchetLookupUnavailableError,
} from "./crypto/ratchet_lookup_outcome";

import { get_active_translations } from "@/lib/i18n/translations";

const h = vi.hoisted(() => ({
  pgp_calls: [] as string[][],
  ratchet_for: [] as string[],
  preflight_calls: [] as string[][],
  preflight_error: null as Error | null,
  preflight_failures: [] as Error[],
  ratchet_error: null as Error | null,
  ratchet_failures: [] as Error[],
  unregistered: [] as string[],
}));

const FIRST = "first@astermail.org";
const SECOND = "second@astermail.org";

vi.mock("./crypto/ratchet_conversation", async (import_original) => ({
  ...(await import_original<typeof import("./crypto/ratchet_conversation")>()),
  derive_conversation_id: async () => "conversation",
}));

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

vi.mock("./crypto/ratchet_send_io", () => ({
  preflight_server_state: async (sender: string, recipients: string[]) => {
    h.preflight_calls.push([sender, ...recipients]);

    const queued = h.preflight_failures.shift();

    if (queued) throw queued;
    if (h.preflight_error) throw h.preflight_error;
  },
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
  extract_username_from_email: (email: string) => email.split("@")[0],
  get_recipient_public_key: async (username: string) =>
    h.unregistered.includes(username)
      ? { error: "Not found", code: "NOT_FOUND" }
      : { data: { public_key: `${username}-pgp-key` } },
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
    RecipientVerificationUnreadableError:
      types.RecipientVerificationUnreadableError,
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
      h.ratchet_for.push(recipient);

      const queued = h.ratchet_failures.shift();

      if (queued) throw queued;
      if (h.ratchet_error) throw h.ratchet_error;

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

describe("a send whose conversation state cannot be confirmed", () => {
  beforeEach(() => {
    h.pgp_calls = [];
    h.ratchet_for = [];
    h.preflight_calls = [];
    h.preflight_error = null;
    h.preflight_failures = [];
    h.ratchet_error = null;
    h.ratchet_failures = [];
    h.unregistered = [];
  });

  it.each([
    new RatchetStateUnconfirmedError(),
    new RatchetStateMissingError(),
    new RatchetStateLookupUnavailableError(),
  ])(
    "names an address with no account instead of reporting %o",
    async (state_error) => {
      h.unregistered = ["first"];
      h.preflight_error = state_error;

      await expect(
        encrypt_for_recipients(
          "body",
          [FIRST],
          "me@astermail.org",
          issue_post_quantum_grant([], {}),
        ),
      ).rejects.toThrow(recipient_not_on_aster_message([FIRST]));
      expect(h.pgp_calls).toEqual([]);
      expect(h.ratchet_for).toEqual([]);
    },
  );

  it("waits and checks again when another tab holds the conversation lock", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    h.preflight_failures = [new CrossTabLockTimeoutError()];

    try {
      const sent = encrypt_for_recipients(
        "body",
        [FIRST],
        "me@astermail.org",
        issue_post_quantum_grant([], {}),
      );

      await vi.runAllTimersAsync();
      await expect(sent).resolves.toMatchObject({ is_encrypted: true });
      expect(h.preflight_calls).toHaveLength(2);
      expect(h.pgp_calls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("seals again instead of falling back when the saved state changed underneath", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    h.ratchet_failures = [new StaleRatchetStateError()];

    try {
      const sent = encrypt_for_recipients(
        "body",
        [FIRST],
        "me@astermail.org",
        issue_post_quantum_grant([], {}),
      );

      await vi.runAllTimersAsync();
      await expect(sent).resolves.toMatchObject({ is_encrypted: true });
      expect(h.ratchet_for.filter((r) => r === FIRST)).toHaveLength(2);
      expect(h.pgp_calls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("asks to send again when the saved state keeps changing underneath", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    h.ratchet_error = new StaleRatchetStateError();

    try {
      const sent = encrypt_for_recipients(
        "body",
        [FIRST],
        "me@astermail.org",
        issue_post_quantum_grant([], {}),
      ).catch((err: unknown) => err);

      await vi.runAllTimersAsync();

      const error = await sent;

      expect(error).toBeInstanceOf(SendError);
      expect((error as SendError).message).toMatch(
        /updated this conversation while you were sending/,
      );
      expect(h.pgp_calls).toEqual([]);
    } finally {
      vi.useRealTimers();
    }
  });

  it("fails without a classical copy when a seal stops after the state advanced", async () => {
    h.ratchet_error = new RatchetSendIncompleteError();

    const error = await encrypt_for_recipients(
      "body",
      [FIRST],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    ).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(SendError);
    expect(h.pgp_calls).toEqual([]);
  });

  it.each([
    ["the lookup is unavailable", new RatchetStateLookupUnavailableError()],
    ["the synced copy is missing or stale", new RatchetStateUnconfirmedError()],
  ])("stops before sealing anything when %s", async (_label, failure) => {
    h.preflight_error = failure;

    const error = await encrypt_for_recipients(
      "body",
      [FIRST, SECOND],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    ).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(SendError);
    expect((error as SendError).message).toMatch(
      /confirm the latest encryption state/,
    );
    expect(h.ratchet_for).toEqual([]);
    expect(h.pgp_calls).toEqual([]);
  });

  it.each<["preflight_error" | "ratchet_error"]>([
    ["preflight_error"],
    ["ratchet_error"],
  ])(
    "reports a storage fault as its own reason to try again when it is the %s",
    async (stage) => {
      const send = () =>
        encrypt_for_recipients(
          "body",
          [FIRST],
          "me@astermail.org",
          issue_post_quantum_grant([], {}),
        );
      const { errors } = get_active_translations();

      h[stage] = new RatchetArchiveUnavailableError();

      const error = await send().catch((err: unknown) => err);

      expect(error).toBeInstanceOf(SendError);
      expect((error as SendError).message).toBe(
        errors.conversation_state_storage_failed,
      );
      expect((error as SendError).message).not.toBe(
        errors.key_trust_check_failed,
      );
      expect(h.pgp_calls).toEqual([]);

      h[stage] = null;
      await expect(send()).resolves.toMatchObject({ is_encrypted: true });
    },
  );

  it("still reports a failed key lookup as a key check", async () => {
    h.ratchet_error = new RatchetLookupUnavailableError();

    const error = await encrypt_for_recipients(
      "body",
      [FIRST],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    ).catch((err: unknown) => err);

    expect((error as SendError).message).toBe(
      get_active_translations().errors.key_trust_check_failed,
    );
  });

  it("checks every recipient and the sender's own copy before sealing", async () => {
    await encrypt_for_recipients(
      "body",
      [FIRST, SECOND],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    );

    expect(h.preflight_calls).toEqual([
      ["me@astermail.org", FIRST, SECOND, "me@astermail.org"],
    ]);
    expect(h.ratchet_for).toEqual([FIRST, SECOND, "me@astermail.org"]);
  });

  it("explains an unreadable recipient bundle with its own message", async () => {
    h.ratchet_error = new BundleUnreadableError("kem_identity_key");

    const error = await encrypt_for_recipients(
      "body",
      [FIRST],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    ).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(SendError);
    expect((error as SendError).message).toMatch(
      /published encryption keys couldn't be read/,
    );
    expect((error as SendError).message).not.toMatch(
      /didn't pass verification/,
    );
  });

  it("asks the user to sign in again when the synced state is missing", async () => {
    h.ratchet_error = new RatchetStateMissingError();

    const error = await encrypt_for_recipients(
      "body",
      [FIRST],
      "me@astermail.org",
      issue_post_quantum_grant([], {}),
    ).catch((err: unknown) => err);

    expect(error).toBeInstanceOf(SendError);
    expect((error as SendError).message).toMatch(/sign in again/);
    expect((error as SendError).message).not.toMatch(/try again/i);
  });
});
