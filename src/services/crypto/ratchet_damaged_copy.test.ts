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
import type { EncryptedVault } from "./key_manager";

import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

interface StoredRow {
  encrypted_state: string;
  state_nonce: string;
  state_version: number;
}

const h = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  served: null as Record<string, unknown> | null,
  served_owner: "user-1",
  store: new Map<string, unknown>(),
  bundles: new Map<string, unknown>(),
  owner_keys: new Map<string, string>(),
  rows: new Map<string, StoredRow>(),
  fetch_vault: vi.fn(),
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: "verified",
    format: "v2",
    strict: true,
  }),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) => ({
    data: { public_key: h.owner_keys.get(username) ?? "" },
  }),
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({ user: { id: "user-1" } }),
}));

vi.mock("@/services/crypto/vault_refresh", () => ({
  reset_own_key_fetch_state: () => undefined,
  reset_vault_refresh_state: () => undefined,
  fetch_refreshed_vault: async () => null,
  adopt_refreshed_vault: async () => false,
  adopt_own_key_vault: async () => false,
  adopt_own_key_vault_outcome: async () => "interrupted",
  fetch_vault_for_own_keys: h.fetch_vault,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => "user-1",
  is_vault_owned_by: () => true,
  get_vault_from_memory: () => h.vault,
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

vi.mock("@/services/api/client", () => {
  const not_found = { error: "not found", code: "NOT_FOUND", status: 404 };
  const answer = (id: string) => ({
    data: { id, conversation_id: id, updated_at: "now", ...h.rows.get(id)! },
  });

  return {
    api_client: {
      get: vi.fn(async (url: string) => {
        if (url.includes("/ratchet/state/")) {
          const id = decodeURIComponent(url.split("/ratchet/state/")[1]);

          return h.rows.has(id) ? answer(id) : not_found;
        }

        const username = decodeURIComponent(
          url.split("prekey-bundle/")[1]?.split("?")[0] ?? "",
        );
        const bundle = h.bundles.get(username);

        return bundle ? { data: bundle } : not_found;
      }),
      put: vi.fn(
        async (
          url: string,
          body: StoredRow & {
            conversation_id: string;
            expected_version: number;
          },
        ) => {
          if (!url.endsWith("/ratchet/state")) return { data: {} };

          const held = h.rows.get(body.conversation_id);

          if (held?.state_version !== body.expected_version) {
            return { error: "conflict", code: "CONFLICT", status: 409 };
          }

          h.rows.set(body.conversation_id, {
            encrypted_state: body.encrypted_state,
            state_nonce: body.state_nonce,
            state_version: held.state_version + 1,
          });

          return answer(body.conversation_id);
        },
      ),
      post: vi.fn(
        async (url: string, body: StoredRow & { conversation_id: string }) => {
          if (!url.endsWith("/ratchet/state")) return { data: {} };

          h.rows.set(body.conversation_id, {
            encrypted_state: body.encrypted_state,
            state_nonce: body.state_nonce,
            state_version: 1,
          });

          return answer(body.conversation_id);
        },
      ),
      delete: vi.fn(async () => ({})),
    },
  };
});

import { array_to_base64 } from "./base64";
import {
  derive_conversation_id,
  get_sync_encryption_key,
} from "./ratchet_conversation";
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import {
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
} from "./ratchet_manager";
import { preflight_server_state } from "./ratchet_send_io";
import {
  load_archived_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";
import {
  derive_ratchet_sync_key,
  load_ratchet_from_server,
  reset_ratchet_sync_memory,
} from "./ratchet_sync";

import { api_client } from "@/services/api/client";

const ME = "me@astermail.org";
const CONTACT = "contact@astermail.org";
const CURRENT_KEY = new Uint8Array(32).map((_, index) => index + 1);
const NEWER_KEY = new Uint8Array(32).map((_, index) => index + 101);

let my_key: string;
let contact_key: { privateKey: string; publicKey: string };

async function make_key(email: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
    date: new Date("2024-01-01T00:00:00.000Z"),
  });
}

async function make_vault(identity_key: string, data_kek: Uint8Array) {
  const keys = (await generate_ratchet_keys())!;

  return {
    identity_key,
    previous_keys: [],
    data_kek: array_to_base64(data_kek),
    data_kek_random: true,
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_public: array_to_base64(ml_kem768.keygen().publicKey),
  } as Record<string, unknown>;
}

function send(body: string) {
  return encrypt_for_ratchet_recipient(
    ME,
    CONTACT,
    "contact",
    body,
    h.vault as unknown as EncryptedVault,
  );
}

async function row_id(other: string): Promise<string> {
  return array_to_base64(
    new TextEncoder().encode(await derive_conversation_id(ME, other)),
  );
}

async function damage_row(other: string): Promise<number> {
  const id = await row_id(other);
  const state_version = (h.rows.get(id)?.state_version ?? 0) + 1;

  h.rows.set(id, {
    encrypted_state: array_to_base64(
      crypto.getRandomValues(new Uint8Array(200)),
    ),
    state_nonce: array_to_base64(crypto.getRandomValues(new Uint8Array(12))),
    state_version,
  });

  return state_version;
}

beforeAll(async () => {
  my_key = (await make_key(ME)).privateKey;
  contact_key = await make_key(CONTACT);
}, 30000);

beforeEach(async () => {
  h.store.clear();
  h.bundles.clear();
  h.owner_keys.clear();
  h.rows.clear();
  reset_ratchet_sync_memory();

  const contact = await make_vault(contact_key.privateKey, NEWER_KEY);

  h.vault = await make_vault(my_key, CURRENT_KEY);
  h.served = { ...h.vault };
  h.served_owner = "user-1";
  h.fetch_vault.mockReset().mockImplementation(async () =>
    h.served
      ? {
          answered: true,
          refreshed: {
            vault: h.served,
            encrypted_vault: "",
            vault_nonce: "",
            user_id: h.served_owner,
          },
        }
      : { answered: false, refreshed: null },
  );
  h.owner_keys.set("contact", contact_key.publicKey);
  h.bundles.set("contact", {
    kem_identity_key: contact.ratchet_identity_public,
    signed_prekey: contact.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: contact.ratchet_pq_identity_public,
  });
});

describe("sending when the synced conversation state can't be opened", () => {
  it("starts a new session and stores a readable state again", async () => {
    const first = await send("one");
    const version = await damage_row(CONTACT);
    const second = await send("two");
    const conversation_id = await derive_conversation_id(ME, CONTACT);
    const sync_key = (await get_sync_encryption_key())!;

    expect(first?.ephemeral_key).toBeTruthy();
    expect(second?.ephemeral_key).toBeTruthy();
    expect(second?.ephemeral_key).not.toBe(first?.ephemeral_key);
    expect(h.rows.get(await row_id(CONTACT))?.state_version).toBe(version + 1);
    expect(
      await load_ratchet_from_server(conversation_id, sync_key),
    ).not.toBeNull();
    expect(await load_archived_ratchet_states(conversation_id)).toHaveLength(1);
  });

  it("starts a new session when an earlier state is put back", async () => {
    const first = await send("one");
    const id = await row_id(CONTACT);
    const earlier = { ...h.rows.get(id)! };

    await send("two");
    h.rows.set(id, { ...earlier, state_version: 9 });

    const third = await send("three");

    expect(third?.ephemeral_key).toBeTruthy();
    expect(third?.ephemeral_key).not.toBe(first?.ephemeral_key);
    expect(h.rows.get(id)?.state_version).toBe(10);
  });

  it("starts a new session when the stored state was deleted", async () => {
    const first = await send("one");
    const id = await row_id(CONTACT);

    h.rows.delete(id);

    const second = await send("two");

    expect(second?.ephemeral_key).toBeTruthy();
    expect(second?.ephemeral_key).not.toBe(first?.ephemeral_key);
    expect(h.rows.has(id)).toBe(true);
  });

  it("never repeats a message number of another device after a repair", async () => {
    const conversation_id = await derive_conversation_id(ME, CONTACT);
    const sent = [await send("one")];
    const other_device = new Map(
      JSON.parse(JSON.stringify([...h.store])) as [string, unknown][],
    );

    sent.push(await send("two"), await send("three"));
    await damage_row(CONTACT);
    sent.push(await send("four"));

    h.store.clear();
    other_device.forEach((value, name) => h.store.set(name, value));
    reset_ratchet_sync_memory();

    const held = (await load_ratchet_state(conversation_id))!;
    const before = await held.serialize();

    held.adopt_state({
      ...before,
      state: { ...before.state, epoch: 1, updated_at: Date.now() + 5000 },
    });
    await save_ratchet_state(held, null, "user-1");
    sent.push(await send("five"));

    const headers = sent.map((data) => JSON.stringify(data!.header));

    expect(new Set(headers).size).toBe(headers.length);
  });

  it("sends again when the repaired state could not be uploaded", async () => {
    await send("one");
    await damage_row(CONTACT);
    vi.mocked(api_client.put).mockResolvedValueOnce({ error: "offline" });

    const second = await send("two");
    const third = await send("three");

    expect(second).not.toBeNull();
    expect(third).not.toBeNull();
    expect(third?.header).not.toEqual(second?.header);
  });

  it("keeps using the new session for the next message", async () => {
    await send("one");
    await damage_row(CONTACT);

    const second = await send("two");
    const third = await send("three");

    expect(third?.ephemeral_key).toBe(second?.ephemeral_key);
  });

  it("passes the check before a send that covers several people", async () => {
    await send("one");
    await damage_row(CONTACT);

    await expect(
      preflight_server_state(ME, [CONTACT, ME]),
    ).resolves.toBeUndefined();

    expect(await send("two")).not.toBeNull();
  });

  it("leaves a state sealed with a newer key of the account alone", async () => {
    await send("one");

    const id = await row_id(CONTACT);
    const newer = await derive_ratchet_sync_key(NEWER_KEY.slice(), "user-1");
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const sealed = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      newer.compat_key,
      new TextEncoder().encode("{}"),
    );
    const row = {
      encrypted_state: array_to_base64(new Uint8Array(sealed)),
      state_nonce: array_to_base64(nonce),
      state_version: 9,
    };

    h.rows.set(id, row);
    h.served = { ...h.vault, data_kek: array_to_base64(NEWER_KEY) };

    await expect(send("two")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
    expect(h.rows.get(id)).toEqual(row);
  });

  it.each([
    ["the account keys can't be fetched", () => (h.served = null)],
    ["the fetched keys belong to another account", () => (h.served_owner = "x")],
  ])("refuses the send when %s", async (_label, arrange) => {
    await send("one");
    await damage_row(CONTACT);

    const damaged = h.rows.get(await row_id(CONTACT));

    arrange();

    await expect(send("two")).rejects.toBeInstanceOf(
      RatchetLookupUnavailableError,
    );
    expect(h.rows.get(await row_id(CONTACT))).toEqual(damaged);
  });
});
