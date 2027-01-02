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
import { beforeEach, describe, expect, it, vi } from "vitest";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";

const h = vi.hoisted(() => ({
  presence: "absent" as "present" | "absent" | "unreadable" | "unavailable",
  owner_pin: null as { fingerprint: string; conflict: boolean } | null,
  owner_status: "first" as "first" | "ok" | "changed",
  sealed: 0,
  floor: {
    x3dh_version: 1,
    bound_at: {},
    pq_seen: false,
    pq_signed_seen: false,
  } as unknown,
}));

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: vi.fn(async () => ({
    data: { public_key: "SERVER_CHOSEN_KEY" },
  })),
}));

vi.mock("@/services/crypto/address_identity_directory", () => ({
  resolve_address_send_state: vi.fn(async () => "active"),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { email: "hello@astermail.org", username: "hello" },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => ({
    identity_key: "SECRET_KEY",
    ratchet_identity_key: "RATCHET_SECRET",
    ratchet_identity_public: "RATCHET_PUBLIC",
  }),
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
  encrypt_message_multi: vi.fn(async () => {
    h.sealed += 1;

    return "ciphertext";
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  check_owner_key_pin: vi.fn(async () => h.owner_status),
  flag_recipient_untrusted: vi.fn(async () => {}),
  identity_pin_presence: vi.fn(async () => h.presence),
  is_recipient_flagged_untrusted: vi.fn(async () => false),
  lookup_owner_key_pin: vi.fn(async () => h.owner_pin),
  read_peer_downgrade_floor: vi.fn(async () => h.floor),
}));

vi.mock("@/services/account_key_standing", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  is_account_key_unproven: vi.fn(async () => false),
}));

vi.mock("@/services/crypto/sender_history_refusal", () => ({
  is_account_key_only_from_mail: vi.fn(async () => false),
  note_account_key_used: vi.fn(async () => undefined),
  unpinned_sender_refusal: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  KeyPinUnavailableError: class extends Error {},
  RecipientPinUnreadableError: class extends Error {},
  RecipientVerificationUnreadableError: class extends Error {},
  RecipientKeyUntrustedError: class extends Error {},
  RecoveryLaneUnavailableError: class extends Error {},
  build_ratchet_envelope: vi.fn(),
  encrypt_for_ratchet_recipient: vi.fn(async () => null),
  is_post_quantum_recipient_data: vi.fn(() => false),
  is_authenticated_post_quantum_recipient_data: vi.fn(() => false),
  recipient_post_quantum_status: vi.fn(async () => "unsupported"),
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: vi.fn(async () => "OWN_KEY"),
}));

import { encrypt_for_recipients } from "./send_queue_body_encryption";
import { HandshakeFloorRefusedError } from "./crypto/handshake_version_memory";
import { CrossTabLockTimeoutError } from "./crypto/ratchet_cross_tab_lock";
import { RATCHET_LOCK_RETRY_DELAYS_MS } from "./send_queue_ratchet_lock_retry";

import { encrypt_for_ratchet_recipient } from "@/services/crypto/ratchet_manager";

import { en } from "@/lib/i18n/translations/en";

const PEER = "friend@astermail.org";

async function run_timers_until_settled(task: Promise<unknown>) {
  let settled = false;

  task.then(
    () => (settled = true),
    () => (settled = true),
  );

  while (!settled) {
    await new Promise((resolve) => setImmediate(resolve));
    await vi.advanceTimersByTimeAsync(100);
  }
}

function send(): Promise<unknown> {
  return encrypt_for_recipients(
    "body",
    [PEER],
    "hello@astermail.org",
    issue_post_quantum_grant([PEER], {}),
  );
}

describe("the legacy key fallback for a peer the sender already knows", () => {
  beforeEach(() => {
    h.presence = "absent";
    h.owner_pin = null;
    h.owner_status = "first";
    h.sealed = 0;
    h.floor = {
      x3dh_version: 1,
      bound_at: {},
      pq_seen: false,
      pq_signed_seen: false,
    };
  });

  it("keeps the fallback for a first contact", async () => {
    await expect(send()).resolves.toMatchObject({ is_encrypted: true });
    expect(h.sealed).toBe(1);
  });

  it("refuses a server-chosen key for a peer with a pinned identity", async () => {
    h.presence = "present";

    await expect(send()).rejects.toThrow(en.errors.recipient_key_untrusted);
    expect(h.sealed).toBe(0);
  });

  it("refuses when the identity pin cannot be read", async () => {
    h.presence = "unreadable";

    await expect(send()).rejects.toThrow(en.errors.recipient_key_unreadable);
    expect(h.sealed).toBe(0);
  });

  it("refuses when the identity pin store is unavailable", async () => {
    h.presence = "unavailable";

    await expect(send()).rejects.toThrow(en.errors.key_trust_check_failed);
    expect(h.sealed).toBe(0);
  });

  it("allows the fallback when the key matches the owner pin", async () => {
    h.presence = "present";
    h.owner_pin = { fingerprint: "pinned", conflict: false };
    h.owner_status = "ok";

    await expect(send()).resolves.toMatchObject({ is_encrypted: true });
    expect(h.sealed).toBe(1);
  });

  it("falls back to the legacy key after a transient ratchet failure for a peer with a floor", async () => {
    for (const floor of [
      { x3dh_version: 5, pq_seen: false, pq_signed_seen: false },
      { x3dh_version: 3, pq_seen: true, pq_signed_seen: true },
    ]) {
      h.floor = { ...floor, bound_at: {} };
      h.sealed = 0;

      await expect(send()).resolves.toMatchObject({ is_encrypted: true });
      expect(h.sealed).toBe(1);
    }
  });

  it("refuses without the legacy key when the ratchet path reports a downgrade", async () => {
    vi.mocked(encrypt_for_ratchet_recipient).mockRejectedValueOnce(
      new HandshakeFloorRefusedError(PEER),
    );

    await expect(send()).rejects.toThrow(en.errors.recipient_handshake_weaker);
    expect(h.sealed).toBe(0);
  });

  it("keeps the legacy key for a peer that only ever offered older handshakes", async () => {
    for (const x3dh_version of [2, 3, 4]) {
      h.floor = {
        x3dh_version,
        bound_at: {},
        pq_seen: false,
        pq_signed_seen: false,
      };
      h.sealed = 0;

      await expect(send()).resolves.toMatchObject({ is_encrypted: true });
      expect(h.sealed).toBe(1);
    }
  });

  it("waits and retries the ratchet when another tab holds its lock", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    vi.mocked(encrypt_for_ratchet_recipient)
      .mockClear()
      .mockRejectedValueOnce(new CrossTabLockTimeoutError());

    try {
      const sent = send();

      await run_timers_until_settled(sent);
      await expect(sent).resolves.toMatchObject({ is_encrypted: true });
      expect(encrypt_for_ratchet_recipient).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("stops with a readable error and no legacy key when the lock never frees", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    vi.mocked(encrypt_for_ratchet_recipient)
      .mockClear()
      .mockRejectedValue(new CrossTabLockTimeoutError());

    try {
      const sent = send();

      sent.catch(() => undefined);
      await run_timers_until_settled(sent);
      await expect(sent).rejects.toMatchObject({
        message: en.common.something_went_wrong_try_again,
      });
      expect(encrypt_for_ratchet_recipient).toHaveBeenCalledTimes(
        RATCHET_LOCK_RETRY_DELAYS_MS.length + 1,
      );
      expect(h.sealed).toBe(0);
    } finally {
      vi.mocked(encrypt_for_ratchet_recipient).mockImplementation(
        async () => null,
      );
      vi.useRealTimers();
    }
  });
});
