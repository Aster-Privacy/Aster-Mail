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

import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: "verified" as const,
    format: "v2" as const,
    strict: true,
  }),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async () => ({
    data: { public_key: "owner-public-key" },
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  check_owner_key_pin: async () => "ok" as const,
}));

vi.mock(
  "@/services/crypto/handshake_keys/bundle_signing",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/services/crypto/handshake_keys/bundle_signing")
    >()),
    own_owner_fingerprint: async () => new Uint8Array(20).fill(1),
    owner_fingerprint_bytes: async () => new Uint8Array(20).fill(2),
  }),
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => "user-1",
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      url.includes("prekey-bundle") && h.bundle
        ? { data: h.bundle }
        : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import { sha256 } from "@noble/hashes/sha2.js";

import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import {
  derive_bundle_signing_key,
  sign_one_time_prekey,
} from "@/services/crypto/handshake_keys/bundle_signing";
import {
  check_and_pin_identity,
  read_peer_downgrade_floor,
} from "@/services/crypto/ratchet_identity_pin";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
} from "@/services/crypto/ratchet_manager";
import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
} from "@/services/crypto/ratchet_verification_status";

const SENDER = "sender@astermail.org";
const RECIPIENT = "recipient@astermail.org";

function to_base64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

async function make_vault(): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
  } as unknown as EncryptedVault;
}

async function bundle_for(
  vault: EncryptedVault,
  version: number,
  one_time = true,
): Promise<Record<string, unknown>> {
  const signing_key = derive_bundle_signing_key(vault.ratchet_identity_key)!;
  const public_key = (await generate_ratchet_keys())!.signed_prekey_public;

  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "signature",
    one_time_prekey: null,
    ec_one_time_prekey: one_time
      ? {
          key_id: 41,
          public_key,
          signature: sign_one_time_prekey(signing_key, "ec", 41, public_key),
        }
      : null,
    pq_prekey: null,
    pq_kem_public_key: to_base64(ml_kem768.keygen().publicKey),
    signing_public_key: signing_key.public_key,
    account_signature: "account-signature",
    x3dh_max_version: version,
  };
}

async function send(sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  return encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    "hello",
    sender_vault,
  );
}

async function pin_recipient(vault: EncryptedVault, seen: number) {
  await check_and_pin_identity(
    RECIPIENT,
    vault.ratchet_identity_public!,
    true,
    true,
    false,
    seen,
    true,
    null,
    false,
  );
}

function note_own_report(vault: EncryptedVault, version?: number) {
  const marker = array_to_base64(
    sha256(base64_to_array(vault.ratchet_identity_public!)),
  );

  localStorage.setItem(
    "astermail_envelope_capability_reported_user-1",
    [Date.now(), marker, "", "1", "1", "1", "1", "1", version]
      .filter((part) => part !== undefined)
      .join("|"),
  );
}

function completed_pins(): unknown[] {
  return [...h.store.values()].filter(
    (value) => (value as { x3dh_completed?: true } | null)?.x3dh_completed,
  );
}

let sender: EncryptedVault;
let recipient: EncryptedVault;

beforeEach(async () => {
  h.vault = null;
  h.bundle = null;
  h.store.clear();
  localStorage.clear();
  clear_ratchet_verification_status();
  sender = await make_vault();
  recipient = await make_vault();
  h.vault = sender;
});

describe("completed handshake after a send", () => {
  it("is noted when the session starts account bound", async () => {
    h.bundle = await bundle_for(recipient, 5);

    expect((await send(sender))?.x3dh_v).toBe(5);
    expect(completed_pins()).toHaveLength(1);
  });

  it("is not noted when the session starts lower", async () => {
    await pin_recipient(recipient, 5);
    h.bundle = await bundle_for(recipient, 4);

    expect((await send(sender))?.x3dh_v).toBe(4);
    expect(completed_pins()).toHaveLength(0);
  });

  it("takes the send floor from the started version and not from the served number", async () => {
    h.bundle = await bundle_for(recipient, 4);

    expect((await send(sender))?.x3dh_v).toBe(4);

    expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
      x3dh_send_floor: 3,
      x3dh_version: 4,
    });
  });
});

describe("contact served a lower version than remembered", () => {
  it("is not judged while the own report is missing or lower", async () => {
    await pin_recipient(recipient, 5);
    h.bundle = await bundle_for(recipient, 4);

    expect(await send(sender)).not.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)).toBeNull();

    h.store.clear();
    await pin_recipient(recipient, 5);
    note_own_report(sender);

    expect(await send(sender)).not.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)).toBeNull();
  });

  it("still sends with a warning once the own report is account bound", async () => {
    await pin_recipient(recipient, 5);
    note_own_report(sender, 5);
    h.bundle = await bundle_for(recipient, 4);

    expect((await send(sender))?.x3dh_v).toBe(4);
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });
});
