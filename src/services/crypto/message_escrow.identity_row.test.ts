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

const MASTER = new Uint8Array(32).map((_, i) => i + 1);
const posted: Array<Record<string, string>> = [];
const served = new Map<string, Record<string, string>>();
const cached = new Map<string, string>();
const cached_flags = new Map<string, boolean>();
const cached_bindings = new Map<string, unknown>();
const cached_unconfirmed = new Map<string, boolean>();
const foreign_keys = new Set<string>();

const vault_state: {
  data_kek_random: boolean;
  server_known_kek_ids: string[] | undefined;
} = { data_kek_random: true, server_known_kek_ids: undefined };

const identity = vi.hoisted(() => ({
  current: "",
  previous: [] as { ratchet_identity_key: string }[],
}));

const history = vi.hoisted(() => ({
  owner: "acct-a",
  store: new Map<string, unknown>(),
}));

vi.mock("./encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(history.store),
  encrypted_get: async (key: string) => history.store.get(key) ?? null,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => history.owner,
  get_vault_account_epoch: () => 1,
  get_derived_encryption_key: () => new Uint8Array(MASTER),
  get_vault_from_memory: () => ({
    ratchet_identity_key: identity.current,
    ratchet_previous_keys: identity.previous,
    data_kek: Buffer.from(MASTER).toString("base64"),
    data_kek_random: vault_state.data_kek_random,
    server_known_kek_ids: vault_state.server_known_kek_ids,
  }),
}));

const escrow_switch = vi.hoisted(() => ({
  bound_only: true,
  server_durable: false,
}));

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({
    bound_escrow_writes: escrow_switch.bound_only,
  }),
}));

vi.mock("./legacy_keks", () => ({
  decrypt_with_legacy_derived_keys: async () => null,
}));

vi.mock("./ratchet_plaintext_cache", () => ({
  set_cached_ratchet_plaintext: async (
    key: string,
    value: string,
    unauthenticated?: boolean,
    binding?: unknown,
    unconfirmed_sender?: boolean,
  ) => {
    cached.set(key, value);
    cached_flags.set(key, !!unauthenticated);
    cached_bindings.set(key, binding);
    cached_unconfirmed.set(key, !!unconfirmed_sender);
  },
  is_cached_plaintext_foreign: async (key: string) => foreign_keys.has(key),
  get_cached_ratchet_sender_key: async () => null,
  read_cached_opening: async () => null,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: async (_url: string, body: Record<string, string>) => {
      posted.push(body);

      return {
        data: escrow_switch.server_durable ? { durable: body.durable } : {},
      };
    },
    get: async (url: string) => {
      if (url.endsWith("/plaintexts")) {
        return { data: [...served.values()] };
      }
      const key = decodeURIComponent(url.split("/plaintext/")[1]);
      const entry = served.get(key);

      return entry ? { data: entry } : { code: "NOT_FOUND" };
    },
  },
}));

import {
  clear_escrow_miss_cache,
  fetch_from_escrow,
  fetch_verified_from_escrow,
  sync_escrow_to_cache,
  upload_to_escrow,
} from "./message_escrow";
import { is_unconfirmed_sender_plaintext } from "./ratchet_verification_status";
import { array_to_base64, base64_to_array } from "./base64";
import vector from "./__fixtures__/identity_escrow_vector.json";
import {
  identity_escrow_aad,
  identity_escrow_keys,
  identity_escrow_row_id,
} from "./identity_escrow";

const DEDUPE = "m1:pub:0";
const BINDING = {
  sender: "sender@astermail.org",
  conversation_id: "conversation-1",
  owner_id: "acct-a",
};

async function new_identity(): Promise<{ jwk: string; scalar: Uint8Array }> {
  const pair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const jwk = await crypto.subtle.exportKey("jwk", pair.privateKey);

  return {
    jwk: JSON.stringify(jwk),
    scalar: new Uint8Array(Buffer.from(jwk.d!, "base64url")),
  };
}

async function serve_weak_row(plaintext: string) {
  const encoder = new TextEncoder();
  const base = await crypto.subtle.importKey("raw", MASTER, "HKDF", false, [
    "deriveKey",
  ]);
  const key = await crypto.subtle.deriveKey(
    {
      name: "HKDF",
      salt: encoder.encode("Aster_Mail_Plaintext_Escrow"),
      info: encoder.encode("plaintext_escrow_key"),
      hash: "SHA-256",
    },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      additionalData: encoder.encode(`aster.escrow.v2\0${DEDUPE}`),
    },
    key,
    encoder.encode(plaintext),
  );

  served.set(DEDUPE, {
    message_id: DEDUPE,
    encrypted_plaintext: array_to_base64(new Uint8Array(ciphertext)),
    plaintext_nonce: array_to_base64(nonce),
  });
}

async function serve_identity_row(
  scalar: Uint8Array,
  plaintext: string,
  flags: { u?: 1 } = {},
) {
  const encoder = new TextEncoder();
  const base = await crypto.subtle.importKey("raw", scalar, "HKDF", false, [
    "deriveKey",
  ]);
  const key = await crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: encoder.encode("aster.escrow.identity.v1"),
      info: encoder.encode("plaintext_escrow_key"),
    },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const header = JSON.stringify({
    s: BINDING.sender,
    c: BINDING.conversation_id,
    b: 1,
    ...flags,
  });
  const ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      additionalData: encoder.encode(`aster.escrow.v4\0${DEDUPE}`),
    },
    key,
    encoder.encode(`${header}\n${plaintext}`),
  );

  served.set(`v4:${DEDUPE}`, {
    message_id: `v4:${DEDUPE}`,
    encrypted_plaintext: array_to_base64(new Uint8Array(ciphertext)),
    plaintext_nonce: array_to_base64(nonce),
  });
}

describe("a saved copy under the identity key", () => {
  let current: Awaited<ReturnType<typeof new_identity>>;

  beforeEach(async () => {
    served.clear();
    cached.clear();
    history.store.clear();
    foreign_keys.clear();
    clear_escrow_miss_cache();
    current = await new_identity();
    identity.current = current.jwk;
    identity.previous = [];
    vault_state.data_kek_random = false;
  });

  it.each([[false], [true]])(
    "opens with no local copy, random storage key: %s",
    async (has_random_key) => {
      vault_state.data_kek_random = has_random_key;
      await serve_identity_row(current.scalar, "hello");

      const opened = await fetch_from_escrow(DEDUPE, BINDING);

      expect(opened?.plaintext).toBe("hello");
      expect(opened?.verified).toBe(true);
    },
  );

  it("opens as a verified upgrade", async () => {
    await serve_identity_row(current.scalar, "hello");

    expect(await fetch_verified_from_escrow(DEDUPE, BINDING)).toBe("hello");
  });

  it("opens under a retained previous identity key", async () => {
    const older = await new_identity();

    identity.previous = [{ ratchet_identity_key: older.jwk }];
    await serve_identity_row(older.scalar, "hello");

    const opened = await fetch_from_escrow(DEDUPE, BINDING);

    expect(opened?.plaintext).toBe("hello");
    expect(opened?.verified).toBe(false);
    expect(cached_flags.get(DEDUPE)).toBe(true);
  });

  it("is not a verified upgrade under a previous identity key", async () => {
    const older = await new_identity();

    identity.previous = [{ ratchet_identity_key: older.jwk }];
    await serve_identity_row(older.scalar, "hello");

    expect(await fetch_verified_from_escrow(DEDUPE, BINDING)).toBeNull();
    expect(cached.has(DEDUPE)).toBe(false);
  });

  it("is synced as unverified under a previous identity key", async () => {
    const older = await new_identity();

    identity.previous = [{ ratchet_identity_key: older.jwk }];
    await serve_identity_row(older.scalar, "hello");
    await sync_escrow_to_cache();

    expect(cached_flags.get(DEDUPE)).toBe(true);
  });

  it("is not synced over a bound copy of the same message", async () => {
    await serve_identity_row(current.scalar, "planted");
    served.set(`v3:${DEDUPE}`, {
      message_id: `v3:${DEDUPE}`,
      encrypted_plaintext: "AAAA",
      plaintext_nonce: "AAAAAAAAAAAAAAAA",
    });
    await sync_escrow_to_cache();

    expect(cached.has(DEDUPE)).toBe(false);
  });

  it("is not used for another sender", async () => {
    await serve_identity_row(current.scalar, "hello");

    expect(
      await fetch_from_escrow(DEDUPE, {
        ...BINDING,
        sender: "other@astermail.org",
      }),
    ).toBeNull();
  });

  it("finds a copy that another device saves later", async () => {
    expect(await fetch_from_escrow(DEDUPE, BINDING)).toBeNull();

    await serve_identity_row(current.scalar, "hello");

    expect((await fetch_from_escrow(DEDUPE, BINDING))?.plaintext).toBe("hello");
  });

  it("stops at a row no held key opens", async () => {
    await serve_identity_row((await new_identity()).scalar, "hello");
    await serve_weak_row("planted");

    expect(await fetch_from_escrow(DEDUPE, BINDING)).toBeNull();
    expect(cached.has(DEDUPE)).toBe(false);
  });

  it("keeps the unconfirmed mark of a copy", async () => {
    await serve_identity_row(current.scalar, "hello", { u: 1 });

    const opened = await fetch_from_escrow(DEDUPE, BINDING);

    expect(opened?.unconfirmed_sender).toBe(true);
    expect(is_unconfirmed_sender_plaintext("hello", DEDUPE)).toBe(true);
  });

  it.each([[false], [true]])(
    "is never written, unconfirmed sender: %s",
    async (unconfirmed_sender) => {
      posted.length = 0;
      vault_state.data_kek_random = true;
      await upload_to_escrow(DEDUPE, "hello", BINDING, unconfirmed_sender);

      expect(posted.length).toBeGreaterThan(0);
      expect(posted.filter((row) => row.message_id.startsWith("v4:"))).toEqual(
        [],
      );
    },
  );

  it("is copied to the cache with the other saved copies", async () => {
    await serve_identity_row(current.scalar, "hello");
    await sync_escrow_to_cache();

    expect(cached.get(DEDUPE)).toBe("hello");
  });
});

describe("the shared key vector", () => {
  it.each([["jwk_d"], ["jwk_d_without_leading_zero"]] as const)(
    "opens from %s",
    async (field) => {
      identity.current = JSON.stringify({ d: vector[field] });
      identity.previous = [];

      const [{ key }] = await identity_escrow_keys();
      const opened = await crypto.subtle.decrypt(
        {
          name: "AES-GCM",
          iv: base64_to_array(vector.nonce),
          additionalData: identity_escrow_aad(vector.dedupe_key),
        },
        key,
        base64_to_array(vector.ciphertext),
      );

      expect(new TextDecoder().decode(opened)).toBe(vector.payload);
      expect(identity_escrow_row_id(vector.dedupe_key)).toBe(vector.row_id);
    },
  );
});
