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
import * as openpgp from "openpgp";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const PASSPHRASE = "sender key history passphrase";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  published: new Map<string, { current: string; previous: string[] }>(),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  check_owner_key_pin: vi.fn(async () => "ok"),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => PASSPHRASE,
  get_passphrase_bytes: () => new TextEncoder().encode(PASSPHRASE),
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  wait_for_keys_ready: async () => false,
}));

vi.mock("@/services/crypto/external_pgp_key", () => ({
  get_external_decryption_keys: () => [],
  get_external_unlocked_armored_keys: () => [],
  is_external_pgp_key_loading: () => false,
  settle_external_pgp_key_load: async () => {},
  get_external_signing_key: () => null,
}));

vi.mock("@/utils/unsubscribe_detector", () => ({
  detect_unsubscribe_info: () => undefined,
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => {
    const entry = h.published.get(email.toLowerCase());

    return entry
      ? {
          data: {
            public_key: entry.current,
            previous_public_keys: entry.previous,
          },
        }
      : { error: "not found" };
  }),
}));

import { resolve_inbound_pgp_body } from "@/utils/email_crypto";

interface ArmoredPair {
  privateKey: string;
  publicKey: string;
}

let own: ArmoredPair;
let current: ArmoredPair;
let rotated: ArmoredPair;
let unrelated: ArmoredPair;
let sender_counter = 0;

async function make_key(email: string, passphrase?: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ email }],
    ...(passphrase ? { passphrase } : {}),
    format: "armored",
  });
}

async function open_signed_mail(signer: ArmoredPair, previous: ArmoredPair[]) {
  sender_counter++;
  const sender = `sender${sender_counter}@astermail.org`;

  h.published.set(sender, {
    current: current.publicKey,
    previous: previous.map((key) => key.publicKey),
  });

  const body = (await openpgp.encrypt({
    message: await openpgp.createMessage({ text: "signed text" }),
    encryptionKeys: await openpgp.readKey({ armoredKey: own.publicKey }),
    signingKeys: await openpgp.readPrivateKey({
      armoredKey: signer.privateKey,
    }),
    format: "armored",
  })) as string;

  return resolve_inbound_pgp_body(body, sender);
}

beforeAll(async () => {
  own = await make_key("owner@astermail.org", PASSPHRASE);
  current = await make_key("sender@astermail.org");
  rotated = await make_key("sender@astermail.org");
  unrelated = await make_key("sender@astermail.org");
}, 60_000);

beforeEach(() => {
  h.vault = { identity_key: own.privateKey, previous_keys: [] };
  h.published.clear();
});

describe("inbound mail and a contact's listed keys", () => {
  it("verifies mail signed with the contact's current key", async () => {
    expect(await open_signed_mail(current, [rotated])).toMatchObject({
      body: "signed text",
      decrypted: true,
      verified: true,
      sender_verification: "verified",
    });
  });

  it("opens mail signed with the contact's replaced key without verifying it", async () => {
    expect(await open_signed_mail(rotated, [rotated])).toMatchObject({
      body: "signed text",
      decrypted: true,
      verified: false,
      sender_verification: "no_keys",
    });
  });

  it("opens mail signed with an unrelated listed key without verifying it", async () => {
    expect(
      await open_signed_mail(unrelated, [rotated, unrelated]),
    ).toMatchObject({
      body: "signed text",
      decrypted: true,
      verified: false,
      sender_verification: "no_keys",
    });
  });
});
