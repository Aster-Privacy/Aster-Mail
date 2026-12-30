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

import * as openpgp from "openpgp";
import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);
const h = vi.hoisted(() => ({
  vault: null as unknown,
  passphrase: "owner passphrase",
  store: new Map<string, unknown>(),
  routes: new Map<string, unknown>(),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: vi.fn(() => false),
  get_current_account: vi.fn(async () => ({
    user: {
      id: "user-1",
      email: "first.last@astermail.org",
      username: "first.last",
    },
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
      bootstrap_seen: {
        v: 2,
        s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
        e: "",
      },
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => h.passphrase,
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
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import { reset_peer_session_index } from "@/services/crypto/ratchet_peer_session_fallback";
import { clear_ratchet_lookup_misses } from "@/services/crypto/ratchet_prekey_bundle";
import { clear_address_identity_directory_state } from "@/services/crypto/address_identity_directory";
import {
  clear_address_key_set_cache,
  sign_address_entry,
} from "@/services/crypto/address_identity_entry";
import { sign_entry_owner } from "@/services/crypto/address_entry_owner_binding";
import {
  derive_address_sender_identity,
  type SenderIdentity,
} from "@/services/crypto/address_sender_identity";
import { sign_prekey_bundle_upload } from "@/services/crypto/handshake_keys/bundle_signing";
import {
  authenticate_sender_identity,
  check_sender_identity_continuity,
  clear_sender_identity_authentication_cache,
} from "@/services/crypto/sender_identity_authentication";
import {
  trust_recipient_keys,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  read_recipient_pins,
} from "@/services/crypto/ratchet_identity_pin";
import { compute_hash } from "@/services/crypto/key_manager_core";
import { base64_to_array } from "@/services/crypto/base64";

const PEER_EMAIL = "pat@astermail.org";
const ALIAS_EMAIL = "help@astermail.org";

interface OwnerKey {
  public_key: string;
  private_key: string;
}

async function generate_owner_key(name: string): Promise<OwnerKey> {
  const { publicKey, privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name, email: ALIAS_EMAIL }],
    passphrase: h.passphrase,
    format: "armored",
  });

  return { public_key: publicKey, private_key: privateKey };
}

async function make_vault(owner: OwnerKey): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  return {
    identity_key: owner.private_key,
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
  } as unknown as EncryptedVault;
}

function lookup(kind: string, email: string, scoped = false): string {
  const scope = scoped ? "&scope=address" : "";

  return `/crypto/v1/ratchet/${kind}/${email.split("@")[0]}?email=${encodeURIComponent(email)}${scope}`;
}

function serve_owner_key(email: string, owner: OwnerKey): void {
  h.routes.set(
    `/crypto/v1/keys/public/${email.split("@")[0]}?email=${encodeURIComponent(email)}`,
    { public_key: owner.public_key },
  );
}

async function serve_account(
  email: string,
  vault: EncryptedVault,
): Promise<void> {
  const { signature } = await sign_prekey_bundle_upload(
    vault,
    h.passphrase,
    vault.ratchet_identity_public!,
    vault.ratchet_signed_prekey_public!,
  );
  const bundle = {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: signature,
    one_time_prekey: null,
    pq_prekey: null,
  };

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email), bundle);
    h.routes.set(lookup(kind, email, true), bundle);
  }
}

async function serve_entry(
  email: string,
  vault: EncryptedVault,
): Promise<void> {
  const entry = sign_address_entry(vault, email)!;
  const owner_signature = await sign_entry_owner(vault, entry);

  expect(owner_signature).toBeTruthy();

  for (const kind of ["prekey-bundle", "identity"]) {
    h.routes.set(lookup(kind, email, true), {
      ...entry,
      owner_signature,
      one_time_prekey: null,
      pq_prekey: null,
      address_scoped: true,
    });
  }

  clear_ratchet_lookup_misses();
  clear_address_identity_directory_state();
  clear_sender_identity_authentication_cache();
}

const peer_store = new Map<string, unknown>();
const alias_store = new Map<string, unknown>();

async function as_party<T>(
  party: Map<string, unknown>,
  task: () => Promise<T>,
): Promise<T> {
  h.store.clear();
  for (const [key, value] of party) h.store.set(key, value);

  try {
    return await task();
  } finally {
    party.clear();
    for (const [key, value] of h.store) party.set(key, value);
  }
}

async function send(
  party: Map<string, unknown>,
  vault: EncryptedVault,
  from: string,
  to: string,
  body: string,
  identity?: SenderIdentity,
) {
  return as_party(party, async () => {
    h.vault = vault;

    const data = await encrypt_for_ratchet_recipient(
      from,
      to,
      to.split("@")[0],
      body,
      vault,
      identity,
    );

    expect(data).not.toBeNull();

    return parse_ratchet_envelope(
      build_ratchet_envelope(
        identity?.identity_public ?? vault.ratchet_identity_public!,
        { [to]: data! },
      ),
    )!;
  });
}

describe("a reply from an address that also has its own key", () => {
  let owner: OwnerKey;
  let other_owner: OwnerKey;
  let peer_vault: EncryptedVault;
  let alias_vault: EncryptedVault;

  beforeAll(async () => {
    owner = await generate_owner_key("owner");
    other_owner = await generate_owner_key("other");
  });

  beforeEach(async () => {
    h.vault = null;
    h.store.clear();
    h.routes.clear();
    peer_store.clear();
    alias_store.clear();
    reset_vault_refresh_state();
    reset_peer_session_index();
    clear_ratchet_lookup_misses();
    clear_address_identity_directory_state();
    clear_address_key_set_cache();
    clear_sender_identity_authentication_cache();
    localStorage.clear();

    peer_vault = await make_vault(owner);
    alias_vault = await make_vault(owner);
    serve_owner_key(PEER_EMAIL, owner);
    serve_owner_key(ALIAS_EMAIL, owner);
    await serve_account(PEER_EMAIL, peer_vault);
    await serve_account(ALIAS_EMAIL, alias_vault);
    await send(peer_store, peer_vault, PEER_EMAIL, ALIAS_EMAIL, "opener");
  });

  function alias_identity(): SenderIdentity {
    return derive_address_sender_identity(
      alias_vault.ratchet_identity_key,
      ALIAS_EMAIL,
    )!;
  }

  const continuity = () =>
    as_party(peer_store, () =>
      check_sender_identity_continuity(
        ALIAS_EMAIL,
        alias_identity().identity_public,
      ),
    );

  const status = () =>
    as_party(peer_store, () =>
      authenticate_sender_identity(
        ALIAS_EMAIL,
        alias_identity().identity_public,
        Date.now(),
      ),
    );

  async function expect_account_pin(): Promise<void> {
    const record = await as_party(peer_store, () =>
      lookup_identity_pin_record(ALIAS_EMAIL),
    );

    expect(record).toMatchObject({
      fingerprint: await compute_hash(
        base64_to_array(alias_vault.ratchet_identity_public!),
      ),
      rotated: false,
    });
  }

  it("accepts the address key signed by the saved owner key", async () => {
    expect(
      await as_party(peer_store, () => lookup_owner_key_pin(ALIAS_EMAIL)),
    ).not.toBeNull();

    await serve_entry(ALIAS_EMAIL, alias_vault);

    const reply = await send(
      alias_store,
      alias_vault,
      ALIAS_EMAIL,
      PEER_EMAIL,
      "reply",
      alias_identity(),
    );

    expect(
      await as_party(peer_store, async () => {
        h.vault = peer_vault;

        return decrypt_ratchet_message(
          PEER_EMAIL,
          ALIAS_EMAIL,
          reply,
          peer_vault,
          "r-1",
        );
      }),
    ).toBe("reply");
    expect(await continuity()).toBe("known");
    expect(await status()).toBe("verified");
    await expect_account_pin();
    expect(
      (await as_party(peer_store, () => read_recipient_pins(ALIAS_EMAIL)))
        .change,
    ).toBeFalsy();
  });

  it("keeps the warning when the owner key changed", async () => {
    const replaced = {
      ...alias_vault,
      identity_key: other_owner.private_key,
    } as EncryptedVault;

    serve_owner_key(ALIAS_EMAIL, other_owner);
    await serve_account(ALIAS_EMAIL, replaced);
    await serve_entry(ALIAS_EMAIL, replaced);

    expect(await continuity()).toBe("changed");
    expect(await status()).not.toBe("verified");
    await expect_account_pin();
  });

  it("keeps the warning for an entry the saved owner key did not sign", async () => {
    await serve_entry(ALIAS_EMAIL, {
      ...alias_vault,
      identity_key: other_owner.private_key,
    } as EncryptedVault);

    expect(await continuity()).toBe("changed");
    expect(await status()).not.toBe("verified");
    await expect_account_pin();
  });

  it("keeps the warning for a key that is not the published entry", async () => {
    await serve_entry(ALIAS_EMAIL, await make_vault(owner));

    expect(await continuity()).toBe("changed");
    expect(await status()).not.toBe("verified");
    await expect_account_pin();
  });

  it("keeps the warning once the saved key has ever changed", async () => {
    await serve_entry(ALIAS_EMAIL, alias_vault);

    const next = await make_vault(owner);

    await as_party(peer_store, () =>
      trust_recipient_keys(
        ALIAS_EMAIL,
        next.ratchet_identity_public!,
        owner.public_key,
        null,
        false,
        true,
      ),
    );
    clear_sender_identity_authentication_cache();

    expect(await continuity()).toBe("changed");
    expect(await status()).not.toBe("verified");
  });
});
