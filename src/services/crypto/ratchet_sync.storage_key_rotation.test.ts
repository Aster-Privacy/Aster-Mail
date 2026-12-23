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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_identity_key_status: vi.fn(),
  rotate_identity_key: vi.fn(async () => ({
    data: { success: true, new_key_fingerprint: "new-fp" },
  })),
}));

vi.mock("@/services/crypto/vault_cas_write", () => ({
  fetch_latest_vault: vi.fn(async () => ({ kind: "missing" })),
}));

vi.mock("@/services/crypto/vault_level2", async (load_actual) => ({
  ...(await load_actual<typeof import("@/services/crypto/vault_level2")>()),
  note_vault_written: vi.fn(),
  write_vault_at_level: vi.fn(
    async (
      iterations: number,
      seal: (level: number) => Promise<unknown>,
      send: (
        sealed: unknown,
        field: Record<string, unknown>,
      ) => Promise<unknown>,
    ) => {
      const sealed = await seal(iterations);
      const response = await send(sealed, {});

      return { response, sealed, iterations };
    },
  ),
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  parse_ratchet_envelope: vi.fn(),
  decrypt_ratchet_message: vi.fn(),
  generate_ratchet_keys: vi.fn(async () => ({
    identity_jwk: "new-ratchet-identity",
    identity_public: "new-ratchet-identity-public",
    signed_prekey_jwk: "new-ratchet-prekey",
    signed_prekey_public: "new-ratchet-prekey-public",
    pq_identity_secret: "new-pq-secret",
    pq_identity_public: "new-pq-public",
    pq_identity_seed: "new-pq-seed",
  })),
  upload_prekey_bundle: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: vi.fn(async () => []),
}));

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("./ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(async () => 0),
  read_known_sync_counter: vi.fn(async () => 0),
  raise_sync_counter: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: vi.fn(),
    put: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("./double_ratchet", () => ({
  DoubleRatchet: { deserialize: vi.fn() },
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(async () => undefined),
  load_ratchet_state: vi.fn(async () => null),
  list_ratchet_conversations: vi.fn(async () => []),
  archive_ratchet_state: vi.fn(async () => undefined),
  clear_all_ratchet_states: vi.fn(async () => undefined),
}));

vi.mock("./ratchet_sync_floor", () => ({
  note_sync_floor_origin: <T>(key: T) => key,
  read_sync_floor: vi.fn(async () => 1),
  read_known_sync_floor: vi.fn(async () => 1),
  raise_sync_floor: vi.fn(async () => undefined),
}));

import {
  RatchetStateLookupUnavailableError,
  confirm_server_state_for_send,
  derive_ratchet_encryption_key,
  derive_ratchet_sync_key,
} from "./ratchet_sync";
import { array_to_base64 } from "./base64";

import {
  generate_identity_keypair,
  generate_signed_prekey,
} from "@/services/crypto/key_manager";
import { derive_public_keys_from_private } from "@/services/crypto/key_manager_pgp";
import {
  clear_legacy_keks_from_memory,
  load_legacy_keks_into_memory,
  load_previous_key_derived_keks_into_memory,
  serialize_kek_for_vault,
} from "@/services/crypto/legacy_keks";
import { perform_key_rotation } from "@/services/key_rotation_service";
import { api_client } from "@/services/api/client";

const mock_get = api_client.get as unknown as ReturnType<typeof vi.fn>;
const mock_put = api_client.put as unknown as ReturnType<typeof vi.fn>;

const USER_ID = "user-1";
const SECRET = "bWFpbGJveC1sb2dpbi1zZWNyZXQtMzItYnl0ZXM=";
const CONVERSATION_ID = "conv-1";

function storage_key(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(32));
}

async function vault_holding(earlier: Uint8Array): Promise<EncryptedVault> {
  const identity = await generate_identity_keypair(
    "user-a",
    "user-a@example.test",
    SECRET,
  );
  const { keypair: prekey } = await generate_signed_prekey(
    "user-a",
    "user-a@example.test",
    SECRET,
    identity.secret_key,
  );

  return {
    identity_key: identity.secret_key,
    signed_prekey: prekey.public_key,
    signed_prekey_private: prekey.secret_key,
    recovery_codes: [],
    legacy_keks: [serialize_kek_for_vault(earlier)],
    ratchet_identity_key: "old-ratchet-identity",
    ratchet_identity_public: "old-ratchet-identity-public",
    ratchet_signed_prekey: "old-ratchet-prekey",
    ratchet_signed_prekey_public: "old-ratchet-prekey-public",
  };
}

async function rotate_once(vault: EncryptedVault): Promise<EncryptedVault> {
  const [public_key] = await derive_public_keys_from_private([
    vault.identity_key,
  ]);
  const result = await perform_key_rotation(
    vault,
    SECRET,
    "user-a@example.test",
    "user-a",
    0,
    btoa(public_key),
  );

  expect(result.success).toBe(true);

  return result.new_vault!;
}

async function server_copy_under(raw: Uint8Array) {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    await derive_ratchet_encryption_key(raw),
    new TextEncoder().encode(
      JSON.stringify({
        state: { root_key: "saved", epoch: 2, updated_at: 10 },
        conversation_id: CONVERSATION_ID,
        sync_version: 4,
      }),
    ),
  );

  return {
    id: "1",
    conversation_id: array_to_base64(new TextEncoder().encode(CONVERSATION_ID)),
    encrypted_state: array_to_base64(new Uint8Array(sealed)),
    state_nonce: array_to_base64(nonce),
    state_version: 3,
    updated_at: "now",
  };
}

function local_ratchet() {
  let current = {
    state: { root_key: "local", epoch: 2, updated_at: 10 } as Record<
      string,
      unknown
    >,
    conversation_id: CONVERSATION_ID,
  };

  return {
    serialize: vi.fn(async () => current),
    adopt_state: vi.fn((next: typeof current) => {
      current = next;
    }),
    get_conversation_id: () => CONVERSATION_ID,
    mark_synced: vi.fn(),
    is_dirty_since_sync: () => false,
    get_state_version: () => 1,
  } as unknown as Parameters<typeof confirm_server_state_for_send>[2];
}

async function send_after_rotation() {
  const earlier = storage_key();
  const vault = await rotate_once(await vault_holding(earlier));
  const copy = await server_copy_under(earlier);

  await load_legacy_keks_into_memory(vault.legacy_keks);
  await load_previous_key_derived_keks_into_memory(vault.previous_keys);

  mock_get.mockResolvedValue({ data: copy });
  mock_put.mockResolvedValue({ data: { ...copy, state_version: 4 } });

  return {
    copy,
    outcome: await confirm_server_state_for_send(
      CONVERSATION_ID,
      await derive_ratchet_sync_key(storage_key(), USER_ID),
      local_ratchet(),
    ).catch((error: unknown) => error),
  };
}

describe("saving conversation state after rotation", () => {
  beforeEach(() => {
    mock_get.mockReset();
    mock_put.mockReset();
  });

  afterEach(() => {
    clear_legacy_keks_from_memory();
  });

  it("saves the state under the current key", async () => {
    const { copy, outcome } = await send_after_rotation();

    expect(outcome).not.toBeInstanceOf(RatchetStateLookupUnavailableError);
    expect(outcome).toMatchObject({ versioned: true });
    expect(mock_put).toHaveBeenCalledTimes(1);
    expect(mock_put.mock.calls[0][1].encrypted_state).not.toBe(
      copy.encrypted_state,
    );
  }, 120_000);
});
