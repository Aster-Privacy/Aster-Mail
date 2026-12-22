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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import * as openpgp from "openpgp";
import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterEach,
  vi,
} from "vitest";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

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

const h = vi.hoisted(() => ({
  vault: null as unknown,
  store: new Map<string, unknown>(),
  routes: new Map<string, unknown>(),
  owner_public: "",
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: vi.fn(async () => ({
    data: { public_key: h.owner_public },
    status: 200,
  })),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: vi.fn(() => false),
  get_current_account: vi.fn(async () => ({
    user: { id: "user-1", email: "bob@astermail.org", username: "bob" },
  })),
  get_current_account_id: vi.fn(async () => "user-1"),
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

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  is_vault_owned_by: () => true,
  on_vault_cleared: () => () => undefined,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      h.routes.has(url)
        ? { data: JSON.parse(JSON.stringify(h.routes.get(url))), status: 200 }
        : { code: "NOT_FOUND", error: "not found", status: 404 },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
} from "@/services/crypto/ratchet_manager";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import { reset_peer_session_index } from "@/services/crypto/ratchet_peer_session_fallback";
import { clear_ratchet_lookup_misses } from "@/services/crypto/ratchet_prekey_bundle";
import { clear_address_identity_directory_state } from "@/services/crypto/address_identity_directory";
import {
  clear_address_key_set_cache,
  sign_address_entry,
  type SignedAddressEntry,
} from "@/services/crypto/address_identity_entry";
import { address_owner_binding_text } from "@/services/crypto/address_entry_owner_binding";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import {
  check_and_pin_identity,
  lookup_identity_pin_record,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import { compute_hash } from "@/services/crypto/key_manager_core";
import { base64_to_array, array_to_base64 } from "@/services/crypto/base64";

const BOB = "bob@astermail.org";
const ALIAS = "shop@astermail.org";
const DAY = 24 * 3600 * 1000;

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;

interface PinView {
  fingerprint: string;
  signed_at?: number;
}

function make_vault(keys: Keys): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
  } as unknown as EncryptedVault;
}

function lookup(kind: string, email: string, scoped = false): string {
  const username = email.split("@")[0];
  const scope = scoped ? "&scope=address" : "";

  return `/crypto/v1/ratchet/${kind}/${encodeURIComponent(username)}?email=${encodeURIComponent(email)}${scope}`;
}

function serve_account(email: string, vault: EncryptedVault): void {
  const bundle = {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
  };

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email), bundle);
    h.routes.set(lookup(kind, email, true), bundle);
  }
}

interface ServedEntry {
  entry: SignedAddressEntry;
  wire: Record<string, unknown>;
}

async function make_owner_signed_entry(
  vault: EncryptedVault,
  owner_private: string,
  date: Date,
): Promise<ServedEntry> {
  const entry = sign_address_entry(vault, ALIAS)!;
  const key = await openpgp.readPrivateKey({ armoredKey: owner_private });
  const message = await openpgp.createCleartextMessage({
    text: address_owner_binding_text(entry.address, entry),
  });
  const signed = await openpgp.sign({
    message,
    signingKeys: key,
    format: "armored",
    date,
  });

  return {
    entry,
    wire: {
      owner_signature: array_to_base64(
        new TextEncoder().encode(String(signed)),
      ),
      kem_identity_key: entry.kem_identity_key,
      signed_prekey: entry.signed_prekey,
      signed_prekey_signature: entry.signed_prekey_signature,
      pq_kem_public_key: entry.pq_kem_public_key ?? null,
      one_time_prekey: null,
      pq_prekey: null,
      address_scoped: true,
    },
  };
}

function serve(served: ServedEntry): void {
  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, ALIAS, true), served.wire);
  }
  clear_ratchet_lookup_misses();
  clear_address_identity_directory_state();
}

const fp = (key: string) => compute_hash(base64_to_array(key));

async function bob_sends(bob_vault: EncryptedVault, body: string) {
  h.vault = bob_vault;

  return encrypt_for_ratchet_recipient(BOB, ALIAS, "shop", body, bob_vault);
}

async function send_outcome(bob_vault: EncryptedVault, body: string) {
  try {
    return { sent: (await bob_sends(bob_vault, body)) !== null, error: null };
  } catch (error) {
    return { sent: false, error };
  }
}

function find_stored_pin(value: unknown, fingerprint: string): PinView | null {
  if (!value || typeof value !== "object") return null;

  const record = value as Record<string, unknown>;

  if (record.fingerprint === fingerprint && "pinned_at" in record) {
    return record as unknown as PinView;
  }

  for (const child of Object.values(record)) {
    const found = find_stored_pin(child, fingerprint);

    if (found) return found;
  }

  return null;
}

async function pin_now(): Promise<PinView> {
  const { fingerprint } = (await lookup_identity_pin_record(ALIAS)) as PinView;

  for (const value of h.store.values()) {
    const found = find_stored_pin(value, fingerprint);

    if (found) return found;
  }

  return { fingerprint };
}

describe("identity change freshness", () => {
  let owner_public: string;
  let owner_private: string;
  let bob_vault: EncryptedVault;
  let alice_k1: EncryptedVault;
  let alice_k2: EncryptedVault;
  let t0: number;

  beforeAll(async () => {
    const generated = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ name: "alice", email: ALIAS }],
      format: "armored",
      date: new Date(Date.now() - 30 * DAY),
    });

    owner_public = generated.publicKey;
    owner_private = generated.privateKey;
  });

  beforeEach(async () => {
    h.vault = null;
    h.store.clear();
    h.routes.clear();
    h.owner_public = owner_public;
    reset_vault_refresh_state();
    reset_peer_session_index();
    clear_ratchet_lookup_misses();
    clear_address_identity_directory_state();
    clear_address_key_set_cache();
    clear_sender_identity_authentication_cache();
    localStorage.clear();

    bob_vault = make_vault((await generate_ratchet_keys())!);
    alice_k1 = make_vault((await generate_ratchet_keys())!);
    alice_k2 = {
      ...make_vault((await generate_ratchet_keys())!),
      ratchet_previous_keys: [
        {
          ratchet_identity_key: alice_k1.ratchet_identity_key,
          ratchet_identity_public: alice_k1.ratchet_identity_public,
          ratchet_signed_prekey: alice_k1.ratchet_signed_prekey,
          ratchet_signed_prekey_public: alice_k1.ratchet_signed_prekey_public,
        },
      ],
    } as unknown as EncryptedVault;
    serve_account(BOB, bob_vault);
    t0 = Date.now();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(t0);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("refuses a replayed older owner-signed entry after an honest rotation", async () => {
    const e1 = await make_owner_signed_entry(
      alice_k1,
      owner_private,
      new Date(t0 - 2 * DAY),
    );

    serve_account(ALIAS, alice_k1);
    serve(e1);
    expect((await send_outcome(bob_vault, "to k1")).sent).toBe(true);
    expect((await pin_now()).fingerprint).toBe(
      await fp(e1.entry.kem_identity_key),
    );

    vi.setSystemTime(t0 + DAY);

    const e2 = await make_owner_signed_entry(
      alice_k2,
      owner_private,
      new Date(t0 + DAY),
    );

    serve_account(ALIAS, alice_k2);
    serve(e2);
    expect((await send_outcome(bob_vault, "to k2")).sent).toBe(true);
    expect((await pin_now()).fingerprint).toBe(
      await fp(e2.entry.kem_identity_key),
    );

    vi.setSystemTime(t0 + 2 * DAY);
    serve(e1);

    const replay = await send_outcome(bob_vault, "replayed k1");

    expect(replay.sent).toBe(false);
    expect(replay.error).toBeInstanceOf(RecipientKeyUntrustedError);
    expect((await pin_now()).fingerprint).toBe(
      await fp(e2.entry.kem_identity_key),
    );
  });

  it("moves a pin with no stored time to an entry signed after the pin", async () => {
    await trust_recipient_keys(
      ALIAS,
      sign_address_entry(alice_k1, ALIAS)!.kem_identity_key,
      owner_public,
      null,
      true,
      true,
    );

    vi.setSystemTime(t0 + DAY);

    const e2 = await make_owner_signed_entry(
      alice_k2,
      owner_private,
      new Date(t0 + DAY),
    );

    serve_account(ALIAS, alice_k2);
    serve(e2);

    const outcome = await send_outcome(bob_vault, "after rotation");
    const pin = await pin_now();

    expect(outcome.error).toBeNull();
    expect(outcome.sent).toBe(true);
    expect(pin.fingerprint).toBe(await fp(e2.entry.kem_identity_key));
    expect(pin.signed_at).toBe(Math.floor((t0 + DAY) / 1000) * 1000);
  });

  it("refuses an entry signed before a pin that has no stored time", async () => {
    const e1 = await make_owner_signed_entry(
      alice_k1,
      owner_private,
      new Date(t0 - 2 * DAY),
    );

    await trust_recipient_keys(
      ALIAS,
      alice_k2.ratchet_identity_public!,
      owner_public,
      null,
      true,
      true,
    );
    vi.setSystemTime(t0 + DAY);
    serve_account(ALIAS, alice_k2);
    serve(e1);

    const outcome = await send_outcome(bob_vault, "stale entry");

    expect(outcome.sent).toBe(false);
    expect(outcome.error).toBeInstanceOf(RecipientKeyUntrustedError);
    expect((await pin_now()).fingerprint).toBe(
      await fp(alice_k2.ratchet_identity_public!),
    );
  });

  it("keeps a timed pin when a new entry carries no owner signature", async () => {
    const e1 = await make_owner_signed_entry(
      alice_k1,
      owner_private,
      new Date(t0 - 2 * DAY),
    );

    serve_account(ALIAS, alice_k1);
    serve(e1);
    expect((await send_outcome(bob_vault, "to k1")).sent).toBe(true);

    vi.setSystemTime(t0 + DAY);

    const e2 = await make_owner_signed_entry(
      alice_k2,
      owner_private,
      new Date(t0 + DAY),
    );

    serve_account(ALIAS, alice_k2);
    serve({ ...e2, wire: { ...e2.wire, owner_signature: null } });

    expect((await send_outcome(bob_vault, "unsigned entry")).sent).toBe(false);
    expect((await pin_now()).fingerprint).toBe(
      await fp(e1.entry.kem_identity_key),
    );
  });

  it("treats a verified key change with no time on either side as drift", async () => {
    const k1 = alice_k1.ratchet_identity_public!;
    const k2 = alice_k2.ratchet_identity_public!;

    expect(
      await check_and_pin_identity(
        ALIAS,
        k2,
        false,
        true,
        true,
        null,
        true,
        null,
      ),
    ).toBe("first");
    vi.setSystemTime(t0 + DAY);
    expect(
      await check_and_pin_identity(
        ALIAS,
        k1,
        true,
        true,
        true,
        null,
        true,
        null,
      ),
    ).toBe("drift");
    expect((await pin_now()).fingerprint).toBe(await fp(k2));
  });

  it("orders account bundle rotations by their signed time", async () => {
    const k1 = alice_k1.ratchet_identity_public!;
    const k2 = alice_k2.ratchet_identity_public!;
    const t1 = t0 - 30 * DAY;
    const t2 = t0 - DAY;
    const pin = (key: string, signed_at: number | null) =>
      check_and_pin_identity(
        ALIAS,
        key,
        true,
        true,
        false,
        null,
        true,
        signed_at,
      );

    expect(await pin(k1, t1)).toBe("first");
    expect(await pin(k2, t2)).toBe("rotated");
    expect(await pin(k1, t1)).toBe("drift");
    expect(await pin(k1, null)).toBe("drift");
    expect(await pin(k1, t2)).toBe("drift");
  });

  it("refuses an older signed bundle after the user trusts a new key", async () => {
    const k1 = alice_k1.ratchet_identity_public!;
    const k2 = alice_k2.ratchet_identity_public!;

    await trust_recipient_keys(ALIAS, k2, owner_public, null, false, true);
    vi.setSystemTime(t0 + DAY);

    expect(
      await check_and_pin_identity(
        ALIAS,
        k1,
        true,
        true,
        false,
        null,
        true,
        t0 - 60 * DAY,
      ),
    ).toBe("drift");
    expect((await pin_now()).fingerprint).toBe(await fp(k2));
  });

  it("stores the verified bundle time when the user trusts keys", async () => {
    const k2 = alice_k2.ratchet_identity_public!;
    const signed_at = t0 - DAY;

    await trust_recipient_keys(
      ALIAS,
      k2,
      owner_public,
      null,
      false,
      true,
      signed_at,
    );

    expect((await pin_now()).signed_at).toBe(signed_at);
  });

  it("refuses an open session whose key is not the one the user trusts", async () => {
    const k2 = alice_k2.ratchet_identity_public!;
    const e1 = await make_owner_signed_entry(
      alice_k1,
      owner_private,
      new Date(t0 - 2 * DAY),
    );

    serve_account(ALIAS, alice_k1);
    serve(e1);
    expect((await send_outcome(bob_vault, "first")).sent).toBe(true);
    expect((await send_outcome(bob_vault, "second")).sent).toBe(true);

    await trust_recipient_keys(ALIAS, k2, owner_public, null, false, true);
    vi.setSystemTime(t0 + DAY);
    serve(e1);

    const outcome = await send_outcome(bob_vault, "third");

    expect(outcome.sent).toBe(false);
    expect(outcome.error).toBeInstanceOf(RecipientKeyUntrustedError);
    expect((await pin_now()).fingerprint).toBe(await fp(k2));
  });
});
