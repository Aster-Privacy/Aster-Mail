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

import { check_post_quantum_status } from "./send_queue_body_encryption";

const h = vi.hoisted(() => ({
  status: {} as Record<string, string>,
  floors: {} as Record<
    string,
    { pq_seen: boolean; pq_signed_seen: boolean } | "unreadable"
  >,
  username: "friend" as string | null,
}));

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_state_store")
  >()),
  has_ratchet_state: async () => false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { email: "me@astermail.org" } }),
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
  encrypt_message_multi: async () => "ciphertext",
}));

vi.mock("./crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({
    identity_key: "account-secret-key",
    previous_keys: [],
  }),
  get_passphrase_from_memory: () => "passphrase",
  has_passphrase_in_memory: () => true,
}));

vi.mock("./crypto/ratchet_identity_pin", () => ({
  read_peer_downgrade_floor: async (pin_id: string) =>
    h.floors[pin_id] ?? {
      x3dh_version: null,
      bound_at: null,
      pq_seen: false,
      pq_signed_seen: false,
    },
}));

vi.mock("./account_key_standing", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  is_account_key_unproven: vi.fn(async () => false),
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
  recipient_post_quantum_status: async (_sender: string, recipient: string) =>
    h.status[recipient] ?? "supported",
}));

vi.mock("./send_queue_recipients", () => ({
  assert_owner_key_trusted: async () => undefined,
  assert_pgp_fallback_allowed: async () => undefined,
  identity_pin_before_send: async () => "absent",
  known_sender_refusal: async () => null,
  owner_key_pinned_before_send: async () => true,
  resolve_own_username_for_key_lookup: async () => "me",
  resolve_username_for_key_lookup: async () => h.username,
  sender_history_before_send: async () => null,
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: async () => "account-public-key",
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({}),
}));

const friend = "friend@astermail.org";

describe("check_post_quantum_status for a remembered post-quantum peer", () => {
  beforeEach(() => {
    h.status = {};
    h.floors = {};
    h.username = "friend";
  });

  it("names a remembered post-quantum peer as downgraded when its bundle cannot be used", async () => {
    h.status = { [friend]: "unsupported" };
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: true } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([friend]);
    expect(coverage.downgraded).toEqual([friend]);
  });

  it("names a peer seen with post-quantum keys as downgraded even if they were unsigned", async () => {
    h.status = { [friend]: "unsupported" };
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: false } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.downgraded).toEqual([friend]);
  });

  it("names a remembered peer as downgraded when its username lookup fails", async () => {
    h.username = null;
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: true } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([friend]);
    expect(coverage.downgraded).toEqual([friend]);
  });

  it("keeps the plain wording for a peer never seen with post-quantum keys", async () => {
    h.status = { [friend]: "unsupported" };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([friend]);
    expect(coverage.downgraded).toEqual([]);
  });

  it("keeps the plain wording when the remembered state cannot be read", async () => {
    h.status = { [friend]: "unsupported" };
    h.floors = { [friend]: "unreadable" };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.downgraded).toEqual([]);
  });

  it("does not touch a supported peer", async () => {
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: true } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([]);
    expect(coverage.downgraded).toEqual([]);
  });

  it("names a peer whose advertised key was never confirmed as unverified", async () => {
    h.status = { [friend]: "unverified" };
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: false } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([friend]);
    expect(coverage.unverified).toEqual([friend]);
    expect(coverage.downgraded).toEqual([]);
  });

  it("names an unverified peer as downgraded when its key was confirmed before", async () => {
    h.status = { [friend]: "unverified" };
    h.floors = { [friend]: { pq_seen: true, pq_signed_seen: true } };

    const coverage = await check_post_quantum_status(
      [friend],
      "me@astermail.org",
    );

    expect(coverage.missing).toEqual([friend]);
    expect(coverage.unverified ?? []).toEqual([]);
    expect(coverage.downgraded).toEqual([friend]);
  });
});
