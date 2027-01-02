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

import { beforeEach, describe, it, expect, vi } from "vitest";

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

vi.mock("@/services/crypto/ratchet_state_store", () => ({
  clear_all_ratchet_states: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: vi.fn(async () => []),
}));

import { rotate_identity_key } from "@/services/api/key_rotation";
import {
  decrypt_vault,
  encrypt_vault,
  generate_identity_keypair,
  generate_signed_prekey,
} from "@/services/crypto/key_manager";
import {
  clear_legacy_keks_from_memory,
  get_legacy_crypto_keys,
  load_legacy_keks_into_memory,
  load_previous_key_derived_keks_into_memory,
  serialize_kek_for_vault,
} from "@/services/crypto/legacy_keks";
import { array_to_base64 } from "@/services/crypto/base64";
import { plan_rotation_history } from "@/services/crypto/rotation_history";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import {
  generate_ratchet_keys,
  upload_prekey_bundle,
} from "@/services/crypto/ratchet_manager";
import { clear_all_ratchet_states } from "@/services/crypto/ratchet_state_store";
import {
  VAULT_JSON_LIMIT_BYTES,
  VAULT_UPLOAD_LIMIT_BYTES,
  json_bytes,
  sealed_upload_bytes,
} from "@/services/crypto/vault_size_fit";
import {
  decrypt_with_key_fallback,
  perform_key_rotation,
} from "@/services/key_rotation_service";
import { storage_key_id } from "@/services/crypto/storage_key_ids";
import {
  DELIVERY_LOG_VAULT_LIMIT,
  pack_delivery_entry,
} from "@/services/crypto/delivery_log";

const SERVER_REQUEST_LIMIT_BYTES = 1_048_576;
const LARGEST_FINGERPRINT_LIST_BYTES = 128 * 48;
const SECRET = "bWFpbGJveC1sb2dpbi1zZWNyZXQtMzItYnl0ZXM=";

async function base_vault(): Promise<EncryptedVault> {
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
    ratchet_identity_key: "old-ratchet-identity",
    ratchet_identity_public: "old-ratchet-identity-public",
    ratchet_signed_prekey: "old-ratchet-prekey",
    ratchet_signed_prekey_public: "old-ratchet-prekey-public",
  };
}

async function public_key_of(vault: EncryptedVault): Promise<string> {
  const { derive_public_keys_from_private } =
    await import("@/services/crypto/key_manager_pgp");
  const [public_key] = await derive_public_keys_from_private([
    vault.identity_key,
  ]);

  return public_key;
}

function storage_key(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(32));
}

async function rotate(
  vault: EncryptedVault,
  key_history_limit: number,
): Promise<EncryptedVault> {
  const result = await perform_key_rotation(
    vault,
    SECRET,
    "user-a@example.test",
    "user-a",
    key_history_limit,
    btoa(await public_key_of(vault)),
  );

  expect(result.success).toBe(true);

  return result.new_vault!;
}

async function identity_kek(
  identity_key: string,
  context: string,
): Promise<Uint8Array> {
  const material = new TextEncoder().encode(identity_key + context);

  return new Uint8Array(await crypto.subtle.digest("SHA-256", material));
}

const SAVED_CONTEXTS = [
  "astermail-tags-v1",
  "astermail-labels-v1",
  "astermail-devmode-v1",
  "astermail-preferences-v1",
];

function held_keys(vault: EncryptedVault): string[] {
  return (vault.legacy_keks ?? []).map((entry) => entry.k);
}

async function identity_keys(count: number): Promise<string[]> {
  const keys: string[] = [];

  for (let index = 0; index < count; index += 1) {
    const { secret_key } = await generate_identity_keypair(
      `user-${index}`,
      "user-a@example.test",
      SECRET,
    );

    keys.push(secret_key);
  }

  return keys;
}

function fill_to(vault: EncryptedVault, bytes: number): EncryptedVault {
  const filler = "x".repeat(bytes - json_bytes(vault) - 2);

  return { ...vault, recovery_codes: [filler] };
}

async function opens_with_vault(
  vault: EncryptedVault,
  raw: Uint8Array,
): Promise<boolean> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "encrypt",
  ]);
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new Uint8Array([1, 2, 3]),
  );

  await load_legacy_keks_into_memory(vault.legacy_keks);
  await load_previous_key_derived_keks_into_memory(vault.previous_keys);

  try {
    for (const candidate of get_legacy_crypto_keys()) {
      const opened = await crypto.subtle
        .decrypt({ name: "AES-GCM", iv }, candidate, sealed)
        .catch(() => null);

      if (opened) return true;
    }

    return false;
  } finally {
    clear_legacy_keks_from_memory();
  }
}

describe("key rotation after an interrupted update", () => {
  it("signs with the held key the server lists", async () => {
    const vault = await base_vault();
    const server = await generate_identity_keypair(
      "user-a",
      "user-a@example.test",
      SECRET,
    );

    vault.previous_keys = [server.secret_key];
    vi.mocked(rotate_identity_key).mockClear();

    const result = await perform_key_rotation(
      vault,
      SECRET,
      "user-a@example.test",
      "user-a",
      -1,
      btoa(server.public_key),
    );

    expect(result.success).toBe(true);

    const [request] = vi.mocked(rotate_identity_key).mock.calls[0];
    const openpgp = await load_openpgp();
    const verified = await openpgp.verify({
      message: await openpgp.createMessage({
        binary: new TextEncoder().encode(atob(request.new_identity_key)),
      }),
      signature: await openpgp.readSignature({
        armoredSignature: atob(request.rotation_signature_pgp ?? ""),
      }),
      verificationKeys: await openpgp.readKey({
        armoredKey: server.public_key,
      }),
    });

    expect(await verified.signatures[0].verified).toBe(true);
  }, 120000);
});

describe("storage keys across scheduled rotations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("keeps earlier storage keys across many rotations", async () => {
    const earlier = [storage_key(), storage_key()];
    let vault = await base_vault();
    const rotated_identities: string[] = [];

    vault.legacy_keks = earlier.map((raw) => serialize_kek_for_vault(raw));

    for (let round = 0; round < 15; round += 1) {
      rotated_identities.push(vault.identity_key);
      vault = await rotate(vault, 0);
    }

    expect(held_keys(vault)).toHaveLength(62);
    expect(vault.previous_keys).toEqual([...rotated_identities].reverse());
    for (const raw of earlier) {
      expect(await opens_with_vault(vault, raw)).toBe(true);
    }
    for (const context of SAVED_CONTEXTS) {
      expect(
        await opens_with_vault(
          vault,
          await identity_kek(rotated_identities[0], context),
        ),
      ).toBe(true);
    }
  }, 120_000);

  it.each(
    [0, 63, 64, 80].flatMap((count) => [
      [count, 0],
      [count, 1],
    ]),
  )(
    "never shortens a list of %i with a history limit of %i",
    async (count, key_history_limit) => {
      const earlier = Array.from({ length: count }, () =>
        serialize_kek_for_vault(storage_key()),
      );
      const [older] = await identity_keys(1);
      const vault: EncryptedVault = {
        ...(await base_vault()),
        previous_keys: [older],
        legacy_keks: earlier,
      };
      const rotated = await rotate(vault, key_history_limit);
      const added = await Promise.all(
        SAVED_CONTEXTS.map(async (context) =>
          array_to_base64(await identity_kek(vault.identity_key, context)),
        ),
      );

      expect(held_keys(rotated)).toEqual([
        ...added,
        ...earlier.map((entry) => entry.k),
      ]);
      expect(rotated.previous_keys).toEqual(
        key_history_limit === 0
          ? [vault.identity_key, older]
          : [vault.identity_key],
      );
    },
    60_000,
  );

  it("never sends an id of a kept key with the rotated vault", async () => {
    const current = storage_key();
    const earlier = storage_key();
    const vault: EncryptedVault = {
      ...(await base_vault()),
      vault_format: 2,
      data_kek: array_to_base64(current),
      data_kek_random: true,
      legacy_keks: [serialize_kek_for_vault(earlier)],
    };

    await rotate(vault, 0);

    const request = vi.mocked(rotate_identity_key).mock.calls[0][0];

    expect(request.storage_key_ids_version).toBe(2);
    expect(request.storage_key_ids).toEqual({
      current: storage_key_id(current),
      retained: [],
    });
  }, 60_000);

  it("adds a key that is already listed only once", async () => {
    const vault = await base_vault();

    vault.legacy_keks = [
      serialize_kek_for_vault(
        await identity_kek(vault.identity_key, "astermail-tags-v1"),
      ),
    ];

    const held = held_keys(await rotate(vault, 1));

    expect(held).toHaveLength(SAVED_CONTEXTS.length);
    expect(new Set(held).size).toBe(held.length);
  }, 60_000);

  it("rotates on both sides of the size where the oldest key is dropped", async () => {
    const base = {
      ...(await base_vault()),
      previous_keys: await identity_keys(2),
      delivery_log: Array.from(
        { length: DELIVERY_LOG_VAULT_LIMIT },
        (_, index) =>
          pack_delivery_entry({
            k: String(index).padStart(22, "k"),
            m: String(index).padStart(22, "m"),
            s: "senderAA",
            t: index,
          }),
      ),
    };
    const filled = (length: number): EncryptedVault => ({
      ...base,
      recovery_codes: ["x".repeat(length)],
    });
    let low = 0;
    let high = VAULT_JSON_LIMIT_BYTES;

    while (low < high) {
      const middle = Math.ceil((low + high) / 2);

      if (plan_rotation_history(filled(middle), 0).removed_key_count === 0) {
        low = middle;
      } else {
        high = middle - 1;
      }
    }

    for (const [length, kept] of [
      [low, 3],
      [low + 1, 2],
    ]) {
      vi.mocked(rotate_identity_key).mockClear();
      vi.mocked(generate_ratchet_keys).mockResolvedValueOnce({
        identity_jwk: "j".repeat(256),
        identity_public: "p".repeat(88),
        signed_prekey_jwk: "j".repeat(256),
        signed_prekey_public: "p".repeat(88),
        pq_identity_secret: "s".repeat(3200),
        pq_identity_public: "p".repeat(1580),
        pq_identity_seed: "s".repeat(88),
      });

      const rotated = await rotate(filled(length), 0);
      const request = JSON.stringify(
        vi.mocked(rotate_identity_key).mock.calls[0][0],
      );

      expect(rotated.previous_keys).toHaveLength(kept);
      expect(json_bytes(JSON.parse(request))).toBe(request.length);
      expect(request.length + LARGEST_FINGERPRINT_LIST_BYTES).toBeLessThan(
        SERVER_REQUEST_LIMIT_BYTES,
      );
    }
  }, 60_000);

  it("changes nothing when the rotated vault would be too large", async () => {
    const [older_identity] = await identity_keys(1);
    const vault = fill_to(
      { ...(await base_vault()), previous_keys: [older_identity] },
      VAULT_JSON_LIMIT_BYTES - 256,
    );
    const before = JSON.stringify(vault);
    const stored = await encrypt_vault(vault, SECRET);
    const openpgp = await load_openpgp();
    const messages = await Promise.all(
      [vault.identity_key, older_identity].map(async (key) =>
        openpgp.encrypt({
          message: await openpgp.createMessage({ text: "earlier mail" }),
          encryptionKeys: (
            await openpgp.readPrivateKey({ armoredKey: key })
          ).toPublic(),
        }),
      ),
    );

    const result = await perform_key_rotation(
      vault,
      SECRET,
      "user-a@example.test",
      "user-a",
      0,
      btoa(await public_key_of(vault)),
    );

    expect(result).toEqual({
      success: false,
      error: expect.any(String),
      error_code: "VAULT_TOO_LARGE",
    });
    expect(rotate_identity_key).not.toHaveBeenCalled();
    expect(upload_prekey_bundle).not.toHaveBeenCalled();
    expect(clear_all_ratchet_states).not.toHaveBeenCalled();
    expect(JSON.stringify(vault)).toBe(before);

    const reopened = await decrypt_vault(
      stored.encrypted_vault,
      stored.vault_nonce,
      SECRET,
    );

    expect(reopened.identity_key).toBe(vault.identity_key);
    expect(reopened.previous_keys).toEqual([older_identity]);
    expect(held_keys(reopened)).toEqual(held_keys(vault));
    expect(sealed_upload_bytes(reopened)).toBeLessThan(
      VAULT_UPLOAD_LIMIT_BYTES,
    );

    for (const [index, message] of messages.entries()) {
      expect(
        await decrypt_with_key_fallback(reopened, message as string, SECRET),
      ).toEqual({ decrypted: "earlier mail", used_key_index: index });
    }
  }, 60_000);
});
