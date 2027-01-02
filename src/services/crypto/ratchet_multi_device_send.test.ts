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

import { describe, it, expect, beforeEach, vi } from "vitest";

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

interface ServerStateRecord {
  encrypted_state: string;
  state_nonce: string;
  state_version: number;
}

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  store: new Map<string, unknown>(),
  server_state: null as ServerStateRecord | null,
  serve_state: true,
  accept_writes: true,
  failed_writes: 0,
  retired_cipher: null as Uint8Array | null,
  retired_plaintext: null as Uint8Array | null,
  state_lookup_status: null as number | null,
  state_lookups: 0,
  seal_fails: false,
  lose_write_responses: false,
  index_write_fails: false,
  sealed_write_fails: false,
}));

vi.mock("@/services/crypto/ratchet_send_io", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/ratchet_send_io")>();

  return {
    ...original,
    seal_lane_with_heal: vi.fn(
      async (...args: Parameters<typeof original.seal_lane_with_heal>) => {
        if (h.seal_fails) throw new Error("lane seal failed");

        return original.seal_lane_with_heal(...args);
      },
    ),
  };
});

vi.mock("@/services/crypto/legacy_keks", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/legacy_keks")>();

  return {
    ...original,
    decrypt_with_legacy_derived_keys: vi.fn(
      async (
        ...args: Parameters<typeof original.decrypt_with_legacy_derived_keys>
      ) => {
        const bytes = new Uint8Array(args[1] as ArrayBuffer);
        const cipher = h.retired_cipher;

        if (
          cipher &&
          h.retired_plaintext &&
          bytes.length === cipher.length &&
          bytes.every((value, index) => value === cipher[index])
        ) {
          return h.retired_plaintext.slice().buffer;
        }

        return original.decrypt_with_legacy_derived_keys(...args);
      },
    ),
  };
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => null,
  get_vault_from_memory: () =>
    h.vault && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      data_kek_random: true,
      ...(h.vault as object),
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
}));

vi.mock("@/services/crypto/encrypted_storage", async () => {
  const support = (
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store);

  return {
    ...support,
    encrypted_update: vi.fn(
      async (key: string, build: (current: unknown) => unknown) => {
        if (h.index_write_fails && key.startsWith("ratchet_conversation_index")) {
          throw new Error("quota exceeded");
        }

        await support.encrypted_update(key, build);
      },
    ),
    encrypted_get: vi.fn(async (key: string) =>
      h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
    ),
    encrypted_set: vi.fn(async (key: string, value: unknown) => {
      if (h.index_write_fails && key.startsWith("ratchet_conversation_index")) {
        throw new Error("quota exceeded");
      }

      if (h.sealed_write_fails && key.startsWith("ratchet_sync_sealed_")) {
        throw new Error("storage unavailable");
      }

      h.store.set(key, JSON.parse(JSON.stringify(value)));
    }),
    encrypted_delete: vi.fn(async (key: string) => {
      h.store.delete(key);
    }),
  };
});

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("prekey-bundle")) {
        return { data: h.bundle };
      }

      if (url.includes("/state/")) {
        h.state_lookups += 1;

        if (h.state_lookup_status) {
          return { error: "Unavailable", status: h.state_lookup_status };
        }

        if (h.serve_state && h.server_state) {
          return { data: { ...h.server_state } };
        }

        return { code: "NOT_FOUND" };
      }

      return { code: "NOT_FOUND" };
    }),
    put: vi.fn(
      async (
        url: string,
        body: { encrypted_state?: string; state_nonce?: string },
      ) => {
        if (url.includes("/state") && !h.accept_writes) {
          return { error: "Unavailable", status: 503 };
        }

        if (url.includes("/state") && h.failed_writes > 0) {
          h.failed_writes -= 1;

          return { error: "Conflict", status: 409 };
        }

        if (url.includes("/state") && body?.encrypted_state) {
          const state_version = (h.server_state?.state_version ?? 0) + 1;

          h.server_state = {
            encrypted_state: body.encrypted_state,
            state_nonce: body.state_nonce!,
            state_version,
          };

          if (h.lose_write_responses) {
            h.state_lookup_status = 503;

            return { error: "Unavailable", status: 503 };
          }

          return { data: { state_version } };
        }

        return { data: { state_version: 1 } };
      },
    ),
    post: vi.fn(
      async (
        url: string,
        body: { encrypted_state?: string; state_nonce?: string },
      ) => {
        if (url.includes("/state") && !h.accept_writes) {
          return { error: "Unavailable", status: 503 };
        }

        if (url.includes("/state") && body?.encrypted_state) {
          h.server_state = {
            encrypted_state: body.encrypted_state,
            state_nonce: body.state_nonce!,
            state_version: 1,
          };

          if (h.lose_write_responses) {
            h.state_lookup_status = 503;

            return { error: "Unavailable", status: 503 };
          }

          return { data: { state_version: 1 } };
        }

        return { data: { state_version: 1 } };
      },
    ),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
}));

import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import { RatchetLookupUnavailableError } from "@/services/crypto/ratchet_lookup_outcome";
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import { load_ratchet_state } from "@/services/crypto/ratchet_state_store";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import { array_to_base64 } from "@/services/crypto/base64";

const SENDER = "sender@astermail.org";
const RECIPIENT = "recipient@astermail.org";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;

function make_vault(keys: Keys): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
  } as unknown as EncryptedVault;
}

function bundle_for(vault: EncryptedVault) {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
  };
}

function snapshot_store(): Map<string, unknown> {
  return new Map(
    [...h.store.entries()].map(([k, v]) => [k, JSON.parse(JSON.stringify(v))]),
  );
}

function restore_store(snapshot: Map<string, unknown>): void {
  h.store.clear();

  for (const [k, v] of snapshot.entries()) {
    h.store.set(k, JSON.parse(JSON.stringify(v)));
  }
}

async function send(plaintext: string, sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  const data = await encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    plaintext,
    sender_vault,
  );

  expect(data).not.toBeNull();

  const envelope = build_ratchet_envelope(
    sender_vault.ratchet_identity_public!,
    { [RECIPIENT]: data! },
  );

  return { data: data!, envelope };
}

async function receive(envelope_json: string, receiver_vault: EncryptedVault) {
  h.vault = receiver_vault;

  const parsed = parse_ratchet_envelope(envelope_json)!;

  return decrypt_ratchet_message(RECIPIENT, SENDER, parsed, receiver_vault);
}

describe("multi-device send collision avoidance", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.store.clear();
    h.server_state = null;
    h.serve_state = true;
    h.accept_writes = true;
    h.failed_writes = 0;
    h.retired_cipher = null;
    h.retired_plaintext = null;
    h.state_lookup_status = null;
    h.state_lookups = 0;
    h.seal_fails = false;
    h.lose_write_responses = false;
    h.index_write_fails = false;
    h.sealed_write_fails = false;
    forget_held_sync_floors();
  });

  it("a stale device adopts the synced send chain instead of reusing a message key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);

    const first = await send("message from device a", sender_vault);

    expect(first.data.header.message_number).toBe(0);

    const stale_device = snapshot_store();

    const second = await send("second message from device a", sender_vault);

    expect(second.data.header.message_number).toBe(1);

    restore_store(stale_device);

    const third = await send("message from stale device b", sender_vault);

    expect(third.data.header.message_number).toBe(2);

    h.serve_state = false;
    h.store.clear();

    const plain_first = await receive(first.envelope, recipient_vault);
    const plain_second = await receive(second.envelope, recipient_vault);
    const plain_third = await receive(third.envelope, recipient_vault);

    expect(plain_first).toBe("message from device a");
    expect(plain_second).toBe("second message from device a");
    expect(plain_third).toBe("message from stale device b");
  });

  it("keeps sending locally when no synced state exists", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.serve_state = false;
    h.accept_writes = false;

    const first = await send("offline first", sender_vault);
    const second = await send("offline second", sender_vault);

    expect(first.data.header.message_number).toBe(0);
    expect(second.data.header.message_number).toBe(1);
  });

  it("keeps sending and uploads later when this device cannot record an upload", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.sealed_write_fails = true;

    const first = await send("first without storage", sender_vault);

    expect(first.data.header.message_number).toBe(0);
    expect(h.server_state).toBeNull();

    h.state_lookup_status = 503;

    const second = await send("second during an outage", sender_vault);

    expect(second.data.header.message_number).toBe(1);
    expect(h.server_state).toBeNull();

    h.state_lookup_status = null;
    h.sealed_write_fails = false;

    const third = await send("third after storage recovers", sender_vault);

    expect(third.data.header.message_number).toBe(2);
    expect(h.server_state?.state_version).toBeGreaterThan(0);

    h.serve_state = false;
    h.store.clear();

    expect(await receive(first.envelope, recipient_vault)).toBe(
      "first without storage",
    );
    expect(await receive(second.envelope, recipient_vault)).toBe(
      "second during an outage",
    );
    expect(await receive(third.envelope, recipient_vault)).toBe(
      "third after storage recovers",
    );
  });

  it("keeps the first encrypted send on local state when an unconfirmed lookup stays unavailable", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.accept_writes = false;
    h.state_lookup_status = 503;

    const first = await send("offline first", sender_vault);

    expect(first.data.header.message_number).toBe(0);
    expect(h.state_lookups).toBeGreaterThanOrEqual(3);

    h.state_lookup_status = null;
    h.serve_state = false;
    h.store.clear();

    expect(await receive(first.envelope, recipient_vault)).toBe(
      "offline first",
    );
  });

  it("fails closed during an outage once this device has tried to upload its state", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.accept_writes = false;

    await send("first", sender_vault);
    h.state_lookup_status = 503;
    h.vault = sender_vault;

    await expect(
      encrypt_for_ratchet_recipient(
        SENDER,
        RECIPIENT,
        "recipient",
        "second during an outage",
        sender_vault,
      ),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);
  });

  it("fails closed on a refused lookup once this device has tried to upload its state", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.accept_writes = false;

    await send("first", sender_vault);
    h.state_lookup_status = 403;
    h.vault = sender_vault;

    await expect(
      encrypt_for_ratchet_recipient(
        SENDER,
        RECIPIENT,
        "recipient",
        "second while refused",
        sender_vault,
      ),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);

    h.state_lookup_status = null;
    h.accept_writes = true;

    const retried = await send("second after the refusal", sender_vault);

    expect(retried.data.header.message_number).toBe(1);
    expect(h.server_state).not.toBeNull();
  });

  it("uploads its state before sending when an earlier upload never landed", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.accept_writes = false;

    await send("first", sender_vault);

    expect(h.server_state).toBeNull();

    h.accept_writes = true;

    const second = await send("second", sender_vault);

    expect(second.data.header.message_number).toBe(1);
    expect(h.server_state?.state_version).toBeGreaterThan(0);
  });

  it("does not reuse a chain position when an upload landed without its response", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.lose_write_responses = true;

    const first = await send("first from device a", sender_vault);

    const landed = h.server_state?.state_version ?? 0;

    expect(first.data.header.message_number).toBe(0);
    expect(landed).toBeGreaterThan(0);

    h.lose_write_responses = false;
    h.state_lookup_status = null;

    const device_a = snapshot_store();
    const from_b = await send("from device b", sender_vault);

    expect(from_b.data.header.message_number).toBe(1);
    expect(h.server_state?.state_version).toBeGreaterThan(landed);

    restore_store(device_a);
    h.state_lookup_status = 503;
    h.vault = sender_vault;

    await expect(
      encrypt_for_ratchet_recipient(
        SENDER,
        RECIPIENT,
        "recipient",
        "from device a during an outage",
        sender_vault,
      ),
    ).rejects.toBeInstanceOf(RatchetLookupUnavailableError);

    h.state_lookup_status = null;

    const retried = await send("from device a after the outage", sender_vault);

    expect(retried.data.header.message_number).toBe(2);
  });

  it("fails closed when the conversation index cannot be written after the state", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);
    h.index_write_fails = true;
    h.vault = sender_vault;

    await expect(
      encrypt_for_ratchet_recipient(
        SENDER,
        RECIPIENT,
        "recipient",
        "first",
        sender_vault,
      ),
    ).rejects.toMatchObject({ name: "RatchetSendIncompleteError" });

    h.index_write_fails = false;

    const second = await send("second", sender_vault);

    expect(second.data.header.message_number).toBe(1);
  });

  it("fails closed instead of falling back once the advanced state is saved", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);

    await send("first", sender_vault);
    h.seal_fails = true;
    h.vault = sender_vault;

    await expect(
      encrypt_for_ratchet_recipient(
        SENDER,
        RECIPIENT,
        "recipient",
        "second",
        sender_vault,
      ),
    ).rejects.toMatchObject({ name: "RatchetSendIncompleteError" });

    h.seal_fails = false;

    const third = await send("third", sender_vault);

    expect(third.data.header.message_number).toBe(2);
  });

  it("starts a new session when the server hides a copy it confirmed", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);

    const first = await send("first", sender_vault);

    h.serve_state = false;

    const second = await send("second", sender_vault);

    expect(second.data.ephemeral_key).toBeTruthy();
    expect(second.data.ephemeral_key).not.toBe(first.data.ephemeral_key);
    expect(second.data.header.dh_public).not.toBe(first.data.header.dh_public);
    expect(second.data.header.message_number).toBe(0);
  });

  it("stays on the encrypted path when another device left a copy under a retired key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const recipient_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(recipient_vault);

    await send("first", sender_vault);

    const conversation_id = await derive_conversation_id(SENDER, RECIPIENT);
    const local = await load_ratchet_state(conversation_id);
    const cipher = crypto.getRandomValues(new Uint8Array(96));

    h.retired_cipher = cipher;
    h.retired_plaintext = new TextEncoder().encode(
      JSON.stringify(await local!.serialize()),
    );
    h.server_state = {
      encrypted_state: array_to_base64(cipher),
      state_nonce: array_to_base64(crypto.getRandomValues(new Uint8Array(12))),
      state_version: (h.server_state?.state_version ?? 1) + 1,
    };
    h.failed_writes = 1;

    const second = await send("second", sender_vault);

    expect(second.data.header.message_number).toBe(1);
    expect(h.server_state?.encrypted_state).not.toBe(array_to_base64(cipher));
  });
});
