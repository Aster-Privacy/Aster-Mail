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

function with_previous(
  vault: EncryptedVault,
  ...earlier: EncryptedVault[]
): EncryptedVault {
  return {
    ...vault,
    ratchet_previous_keys: earlier.map((previous) => ({
      ratchet_identity_key: previous.ratchet_identity_key,
      ratchet_identity_public: previous.ratchet_identity_public,
      ratchet_signed_prekey: previous.ratchet_signed_prekey,
      ratchet_signed_prekey_public: previous.ratchet_signed_prekey_public,
    })),
  } as unknown as EncryptedVault;
}

async function stored_retired(): Promise<string[]> {
  const pin = (await pin_now()) as PinView & { retired?: string[] };

  return pin.retired ?? [];
}

describe("identity change retired keys", () => {
  let owner_public: string;
  let owner_private: string;
  let bob_vault: EncryptedVault;
  let alice_k1: EncryptedVault;
  let alice_k2: EncryptedVault;
  let alice_k3: EncryptedVault;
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
    alice_k2 = with_previous(
      make_vault((await generate_ratchet_keys())!),
      alice_k1,
    );
    alice_k3 = with_previous(
      make_vault((await generate_ratchet_keys())!),
      alice_k2,
      alice_k1,
    );
    serve_account(BOB, bob_vault);
    t0 = Date.now();
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(t0);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function send_entry(
    vault: EncryptedVault,
    signed: number,
    body: string,
  ): Promise<{ sent: boolean; error: unknown; served: ServedEntry }> {
    const served = await make_owner_signed_entry(
      vault,
      owner_private,
      new Date(signed),
    );

    serve_account(ALIAS, vault);
    serve(served);

    return { ...(await send_outcome(bob_vault, body)), served };
  }

  it("refuses an older key that a stale device re-signed after the rotation", async () => {
    const first = await send_entry(alice_k1, t0 - 2 * DAY, "to k1");

    expect(first.sent).toBe(true);

    vi.setSystemTime(t0 + DAY);

    const rotated = await send_entry(alice_k2, t0 + DAY - 60_000, "to k2");

    expect(rotated.sent).toBe(true);

    vi.setSystemTime(t0 + DAY + 6 * 3600_000);

    const stale = await send_entry(
      alice_k1,
      t0 + DAY + 6 * 3600_000 - 60_000,
      "stale k1",
    );

    expect(stale.sent).toBe(false);
    expect(stale.error).toBeInstanceOf(RecipientKeyUntrustedError);
    expect((await pin_now()).fingerprint).toBe(
      await fp(rotated.served.entry.kem_identity_key),
    );
  });

  it("refuses an older key the sender never pinned when the newer entry endorses it", async () => {
    vi.setSystemTime(t0 + DAY);

    const first = await send_entry(alice_k2, t0 + DAY - 60_000, "to k2");

    expect(first.sent).toBe(true);

    const k1_entry = sign_address_entry(alice_k1, ALIAS)!;

    expect(await stored_retired()).toContain(
      await fp(k1_entry.kem_identity_key),
    );

    vi.setSystemTime(t0 + 2 * DAY);

    const stale = await send_entry(alice_k1, t0 + 2 * DAY - 60_000, "stale");

    expect(stale.sent).toBe(false);
    expect(stale.error).toBeInstanceOf(RecipientKeyUntrustedError);
    expect((await pin_now()).fingerprint).toBe(
      await fp(first.served.entry.kem_identity_key),
    );
  });

  it("follows honest rotations signed in the past and keeps refusing each older key", async () => {
    expect((await send_entry(alice_k1, t0 - 3 * DAY, "k1")).sent).toBe(true);

    vi.setSystemTime(t0 + DAY);
    expect(
      (await send_entry(alice_k2, t0 + DAY - 10 * 60_000, "k2")).sent,
    ).toBe(true);

    vi.setSystemTime(t0 + 2 * DAY);

    const third = await send_entry(alice_k3, t0 + 2 * DAY - 10 * 60_000, "k3");

    expect(third.sent).toBe(true);
    expect((await pin_now()).fingerprint).toBe(
      await fp(third.served.entry.kem_identity_key),
    );

    vi.setSystemTime(t0 + 3 * DAY);

    for (const older of [alice_k2, alice_k1]) {
      const stale = await send_entry(older, t0 + 3 * DAY - 60_000, "stale");

      expect(stale.sent).toBe(false);
      expect((await pin_now()).fingerprint).toBe(
        await fp(third.served.entry.kem_identity_key),
      );
    }
  });

  it("lets a rotation through after a pin made while the sender clock ran a day ahead", async () => {
    vi.setSystemTime(t0 + DAY);
    await trust_recipient_keys(
      ALIAS,
      sign_address_entry(alice_k1, ALIAS)!.kem_identity_key,
      owner_public,
      null,
      true,
      true,
    );

    vi.setSystemTime(t0);
    expect((await send_entry(alice_k1, t0 - 3600_000, "k1")).sent).toBe(true);
    expect((await pin_now()).signed_at).toBe(
      Math.floor((t0 - 3600_000) / 1000) * 1000,
    );

    vi.setSystemTime(t0 + 10 * 60_000);

    const rotated = await send_entry(alice_k2, t0 + 5 * 60_000, "k2");

    expect(rotated.sent).toBe(true);
    expect((await pin_now()).fingerprint).toBe(
      await fp(rotated.served.entry.kem_identity_key),
    );
  });

  it("lets a rotation through when the owner clock runs behind the sender clock", async () => {
    await trust_recipient_keys(
      ALIAS,
      sign_address_entry(alice_k1, ALIAS)!.kem_identity_key,
      owner_public,
      null,
      true,
      true,
    );

    expect((await send_entry(alice_k1, t0 - 15 * 60_000, "k1")).sent).toBe(
      true,
    );

    vi.setSystemTime(t0 + 5 * 60_000);

    const rotated = await send_entry(alice_k2, t0 - 5 * 60_000, "k2");

    expect(rotated.sent).toBe(true);
    expect((await pin_now()).fingerprint).toBe(
      await fp(rotated.served.entry.kem_identity_key),
    );
  });

  it("drops a retired key from the list when the user confirms it again", async () => {
    expect((await send_entry(alice_k1, t0 - 2 * DAY, "k1")).sent).toBe(true);
    vi.setSystemTime(t0 + DAY);

    const k2 = await send_entry(alice_k2, t0 + DAY - 60_000, "k2");
    const k1_key = sign_address_entry(alice_k1, ALIAS)!.kem_identity_key;

    expect(await stored_retired()).toContain(await fp(k1_key));

    await trust_recipient_keys(
      ALIAS,
      k1_key,
      owner_public,
      null,
      true,
      true,
      t0 + DAY - 30_000,
    );

    const retired = await stored_retired();

    expect(retired).not.toContain(await fp(k1_key));
    expect(retired).toContain(await fp(k2.served.entry.kem_identity_key));
  });

  it("keeps a pin record without a retired list working", async () => {
    const k1_key = sign_address_entry(alice_k1, ALIAS)!.kem_identity_key;

    expect(
      await check_and_pin_identity(
        ALIAS,
        k1_key,
        true,
        false,
        true,
        null,
        false,
        t0 - DAY,
      ),
    ).toBe("first");
    expect(await stored_retired()).toEqual([]);

    vi.setSystemTime(t0 + DAY);

    const k2_key = sign_address_entry(alice_k2, ALIAS)!.kem_identity_key;

    expect(
      await check_and_pin_identity(
        ALIAS,
        k2_key,
        true,
        false,
        true,
        null,
        false,
        t0 + DAY - 60_000,
      ),
    ).toBe("rotated");
    expect(
      await check_and_pin_identity(
        ALIAS,
        k1_key,
        true,
        false,
        true,
        null,
        false,
        t0 + DAY,
      ),
    ).toBe("drift");
  });
});
