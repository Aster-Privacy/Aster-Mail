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

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const h = vi.hoisted(() => ({
  vault: null as unknown,
  account: null as string | null,
  bundle: null as unknown,
  next_bundle: null as unknown,
  identity: null as unknown,
  identity_signed: true,
  owner_signed_key: null as string | null,
  check_throws: false,
  failed_checks: 0,
  address_entry: false,
  fetched: 0,
  store: new Map<string, unknown>(),
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async (
    ...args: [
      string,
      string,
      string,
      string | null,
      string | null | undefined,
      { signing_public_key: string; x3dh_max_version: number }?,
    ]
  ) => {
    const account = args[5];

    if (account && h.check_throws) throw new Error("check did not finish");
    if (account && h.failed_checks > 0) {
      h.failed_checks -= 1;
      throw new Error("check did not finish");
    }

    return {
      verdict:
        !account ||
        (account.signing_public_key === h.owner_signed_key &&
          account.x3dh_max_version === 5)
          ? ("verified" as const)
          : ("tampered" as const),
      format: h.identity_signed ? ("v2" as const) : ("v1" as const),
      strict: h.identity_signed,
    };
  },
}));

vi.mock("@/services/account_manager", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/account_manager")>();

  return {
    ...actual,
    get_current_account_id: async () =>
      h.account ?? actual.get_current_account_id(),
  };
});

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
  lookup_owner_key_pin: async () => ({
    fingerprint: "owner-fingerprint",
    conflict: false,
  }),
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

vi.mock(
  "@/services/crypto/address_identity_directory",
  async (import_original) => {
    const actual =
      await import_original<
        typeof import("@/services/crypto/address_identity_directory")
      >();

    return {
      ...actual,
      resolve_recipient_identity: async (
        ...args: Parameters<typeof actual.resolve_recipient_identity>
      ) =>
        h.address_entry ? null : actual.resolve_recipient_identity(...args),
      resolve_recipient_bundle: async (
        ...args: Parameters<typeof actual.resolve_recipient_bundle>
      ) =>
        h.address_entry
          ? { entry: structuredClone(h.bundle), scoped: true, trust: "entry" }
          : actual.resolve_recipient_bundle(...args),
    };
  },
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => "user-1",
  get_vault_from_memory: () => h.vault,
  are_storage_keys_settled: () => true,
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
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/ratchet/identity/") && h.identity) {
        return { data: structuredClone(h.identity) };
      }

      if (!url.includes("prekey-bundle") || !h.bundle) {
        return { code: "NOT_FOUND" };
      }

      h.fetched += 1;

      return {
        data: structuredClone(
          h.fetched > 1 && h.next_bundle ? h.next_bundle : h.bundle,
        ),
      };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

import { base64_to_array } from "@/services/crypto/base64";
import { compute_hash } from "@/services/crypto/key_manager_core";
import {
  derive_bundle_signing_key,
  sign_one_time_prekey,
  type BundleSigningKey,
} from "@/services/crypto/handshake_keys/bundle_signing";
import { judge_one_time_prekey_offer } from "@/services/crypto/one_time_prekey_watch";
import {
  check_and_pin_identity,
  lookup_identity_pin_record,
  trust_recipient_keys,
} from "@/services/crypto/ratchet_identity_pin";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
} from "@/services/crypto/ratchet_manager";
import {
  RecipientPinUnreadableError,
  is_authenticated_post_quantum_recipient_data,
} from "@/services/crypto/ratchet_types";
import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
} from "@/services/crypto/ratchet_verification_status";
import { IDENTITY_PIN_PREFIX } from "@/services/crypto/storage_key_names";
import { pin_vault_generation } from "@/services/crypto/vault_generation";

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

interface KeyMaterial {
  signing_key: BundleSigningKey;
  ec: string;
  pq: string;
}

async function key_material(vault: EncryptedVault): Promise<KeyMaterial> {
  return {
    signing_key: derive_bundle_signing_key(vault.ratchet_identity_key)!,
    ec: (await generate_ratchet_keys())!.signed_prekey_public!,
    pq: to_base64(ml_kem768.keygen().publicKey),
  };
}

function bundle_for(
  vault: EncryptedVault,
  version: number,
  keys: KeyMaterial,
): Record<string, unknown> {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "signature",
    one_time_prekey: null,
    ec_one_time_prekey: {
      key_id: EC_KEY_ID,
      public_key: keys.ec,
      signature: sign_one_time_prekey(
        keys.signing_key,
        "ec",
        EC_KEY_ID,
        keys.ec,
      ),
    },
    pq_prekey: {
      key_id: PQ_KEY_ID,
      public_key: keys.pq,
      signature: sign_one_time_prekey(
        keys.signing_key,
        "pq",
        PQ_KEY_ID,
        keys.pq,
      ),
    },
    pq_kem_public_key: identity_pq,
    signing_public_key: keys.signing_key.public_key,
    account_signature: "account-signature",
    x3dh_max_version: version,
  };
}

async function send() {
  return encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    "hello",
    sender,
  );
}

async function pin_recipient(seen: number) {
  await check_and_pin_identity(
    RECIPIENT,
    recipient.ratchet_identity_public!,
    true,
    true,
    false,
    seen,
    true,
    null,
    false,
  );
}

const IDENTITY_KEY_ID = -1;
const PQ_KEY_ID = 12;
const EC_KEY_ID = 41;

let sender: EncryptedVault;
let recipient: EncryptedVault;
let own_keys: KeyMaterial;
let other_keys: KeyMaterial;
let identity_pq: string;

beforeEach(async () => {
  h.account = null;
  h.bundle = null;
  h.next_bundle = null;
  h.identity = null;
  h.identity_signed = true;
  h.check_throws = false;
  h.failed_checks = 0;
  h.address_entry = false;
  h.fetched = 0;
  h.store.clear();
  localStorage.clear();
  clear_ratchet_verification_status();
  sender = await make_vault();
  recipient = await make_vault();
  own_keys = await key_material(recipient);
  other_keys = await key_material(await make_vault());
  identity_pq = to_base64(ml_kem768.keygen().publicKey);
  h.owner_signed_key = own_keys.signing_key.public_key;
  h.vault = { data_kek: to_base64(new Uint8Array(32).fill(7)), ...sender };
});

describe("account signature on a served bundle", () => {
  it.each([4, 3, 2])(
    "uses the signed post-quantum identity when the signing key is not the owner's at version %i",
    async (version) => {
      await pin_recipient(version);
      h.bundle = bundle_for(recipient, version, other_keys);

      const data = await send();

      expect(data?.pq_ciphertext).toBeDefined();
      expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
    },
  );

  it.each([4, 3, 2])(
    "keeps the signed one-time key of a genuine bundle at version %i",
    async (version) => {
      await pin_recipient(version);
      h.bundle = bundle_for(recipient, version, own_keys);

      expect((await send())?.pq_key_id).toBe(PQ_KEY_ID);
    },
  );

  it.each([4, 3, 2])(
    "keeps the ratchet on a genuine bundle served at version %i to an account bound contact",
    async (version) => {
      await pin_recipient(5);
      h.bundle = bundle_for(recipient, version, own_keys);

      const data = await send();

      expect(data?.pq_key_id).toBe(PQ_KEY_ID);
      expect(data?.x3dh_v ?? 5).toBeLessThan(5);
    },
  );

  it("starts account bound with a genuine bundle served at version 5", async () => {
    h.bundle = bundle_for(recipient, 5, own_keys);

    const data = await send();

    expect(data?.x3dh_v).toBe(5);
    expect(data?.pq_key_id).toBe(PQ_KEY_ID);
  });

  it.each([
    ["the one-time key", { ec_one_time_prekey: null }],
    ["both one-time keys", { ec_one_time_prekey: null, pq_prekey: null }],
  ])(
    "starts account bound without %s and records nothing for an account bound contact",
    async (_label, without) => {
      await pin_recipient(5);
      h.bundle = { ...bundle_for(recipient, 5, own_keys), ...without };

      const data = await send();

      expect(data?.x3dh_v).toBe(5);
      expect(get_peer_identity_event(RECIPIENT)).toBeNull();
    },
  );

  it("uses the signed post-quantum identity when the account fields are missing", async () => {
    await pin_recipient(4);
    h.bundle = {
      ...bundle_for(recipient, 4, other_keys),
      signing_public_key: null,
      account_signature: null,
    };

    expect((await send())?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });

  it("uses the signed post-quantum identity when only the account signature is missing", async () => {
    await pin_recipient(4);
    h.bundle = {
      ...bundle_for(recipient, 4, other_keys),
      account_signature: null,
    };

    expect((await send())?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });

  it("drops the signing key of an address entry", async () => {
    h.address_entry = true;
    h.bundle = bundle_for(recipient, 4, other_keys);

    const data = await send();

    expect(data?.pq_ciphertext).toBeDefined();
    expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });
});

describe("second send to a contact with a one-time post-quantum key", () => {
  function published_identity() {
    return {
      user_id: "recipient-user",
      kem_identity_key: recipient.ratchet_identity_public,
      signed_prekey: recipient.ratchet_signed_prekey_public,
      signed_prekey_signature: "signature",
      pq_kem_public_key: identity_pq,
    };
  }

  it.each([5, 4])(
    "reuses the session started with a signed one-time key at version %i",
    async (version) => {
      h.bundle = bundle_for(recipient, version, own_keys);
      h.identity = published_identity();

      const first = await send();
      const second = await send();

      expect(first?.pq_key_id).toBe(PQ_KEY_ID);
      expect(first?.header.message_number).toBe(0);
      expect(second?.ephemeral_key).toBe(first?.ephemeral_key);
      expect(second?.pq_key_id).toBe(PQ_KEY_ID);
      expect(second?.header.message_number).toBe(1);
      expect(is_authenticated_post_quantum_recipient_data(second!)).toBe(true);
      expect(h.fetched).toBe(1);
    },
  );

  it("sends again once the user trusts the key of a contact whose saved entry cannot be opened", async () => {
    const key = recipient.ratchet_identity_public!;
    const vault = {
      ...(h.vault as EncryptedVault),
      previous_keys: ["earlier"],
    };

    h.account = "user-1";
    h.vault = vault;
    pin_vault_generation("user-1", vault);
    h.bundle = bundle_for(recipient, 5, own_keys);
    h.identity = published_identity();
    expect(await send()).not.toBeNull();

    const pins = [...h.store.keys()].filter((name) =>
      name.startsWith(IDENTITY_PIN_PREFIX),
    );

    expect(pins).toHaveLength(1);
    h.store.set(pins[0], null);
    await expect(send()).rejects.toBeInstanceOf(RecipientPinUnreadableError);
    expect(h.store.get(pins[0])).toBeNull();

    await expect(
      trust_recipient_keys(RECIPIENT, key, null, null, false, true),
    ).resolves.toBe("trusted");
    expect(await send()).not.toBeNull();
    expect(await lookup_identity_pin_record(RECIPIENT)).toMatchObject({
      fingerprint: await compute_hash(base64_to_array(key)),
      verified: false,
      conflict: false,
    });
  });

  it("replaces a session started with an unsigned one-time key once a signed key is available", async () => {
    const signed = bundle_for(recipient, 4, own_keys);

    h.identity_signed = false;
    h.bundle = {
      ...signed,
      pq_prekey: { key_id: PQ_KEY_ID, public_key: own_keys.pq },
    };
    h.next_bundle = signed;
    h.identity = published_identity();

    const first = await send();

    h.identity_signed = true;

    const second = await send();

    expect(first?.pq_key_id).toBe(PQ_KEY_ID);
    expect(is_authenticated_post_quantum_recipient_data(first!)).toBe(false);
    expect(second?.ephemeral_key).not.toBe(first?.ephemeral_key);
    expect(second?.header.message_number).toBe(0);
    expect(is_authenticated_post_quantum_recipient_data(second!)).toBe(true);
    expect(h.fetched).toBe(2);
  });
});

describe("bundle fetched again for a one-time key", () => {
  beforeEach(async () => {
    const identity = base64_to_array(recipient.ratchet_identity_public!);

    await judge_one_time_prekey_offer(identity, true);
    await judge_one_time_prekey_offer(identity, false);
  });

  it("is used only with the signing key of the checked first bundle", async () => {
    h.bundle = {
      ...bundle_for(recipient, 4, own_keys),
      ec_one_time_prekey: null,
    };
    h.next_bundle = bundle_for(recipient, 4, other_keys);

    const data = await send();

    expect(h.fetched).toBe(2);
    expect(data?.pq_key_id).toBe(PQ_KEY_ID);
    expect(data?.opk_id).toBeUndefined();
  });

  it("does not bring back a signing key dropped from the first bundle", async () => {
    h.bundle = {
      ...bundle_for(recipient, 4, other_keys),
      ec_one_time_prekey: null,
    };
    h.next_bundle = bundle_for(recipient, 4, other_keys);

    const data = await send();

    expect(h.fetched).toBe(2);
    expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });

  it("supplies the one-time key when both bundles are genuine", async () => {
    h.bundle = {
      ...bundle_for(recipient, 4, own_keys),
      ec_one_time_prekey: null,
    };
    h.next_bundle = bundle_for(recipient, 4, own_keys);

    const data = await send();

    expect(h.fetched).toBe(2);
    expect(data?.opk_id).toBe(EC_KEY_ID);
    expect(data?.pq_key_id).toBe(PQ_KEY_ID);
  });

  it("supplies the one-time key when the first account check did not finish", async () => {
    h.failed_checks = 1;
    h.bundle = {
      ...bundle_for(recipient, 4, own_keys),
      ec_one_time_prekey: null,
    };
    h.next_bundle = bundle_for(recipient, 4, own_keys);

    const data = await send();

    expect(h.fetched).toBe(2);
    expect(data?.opk_id).toBe(EC_KEY_ID);
    expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });
});

describe("account signature check that cannot finish", () => {
  it.each([5, 4])(
    "still sends on the signed post-quantum identity at version %i",
    async (version) => {
      h.check_throws = true;
      h.bundle = bundle_for(recipient, version, own_keys);

      const data = await send();

      expect(data?.pq_ciphertext).toBeDefined();
      expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
      expect(data?.x3dh_v).toBe(4);
    },
  );
});

describe("bundles from clients without an account signature", () => {
  function older_bundle(version: number | undefined) {
    return {
      ...bundle_for(recipient, 0, own_keys),
      ec_one_time_prekey: { key_id: EC_KEY_ID, public_key: own_keys.ec },
      pq_prekey: { key_id: PQ_KEY_ID, public_key: own_keys.pq },
      signing_public_key: undefined,
      account_signature: undefined,
      x3dh_max_version: version,
    };
  }

  it("still sends to a Bridge bundle at version 4 with its one-time key", async () => {
    h.bundle = older_bundle(4);

    const data = await send();

    expect(data?.x3dh_v).toBe(4);
    expect(data?.opk_id).toBe(EC_KEY_ID);
    expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });

  it.each([3, 2])(
    "still sends to an older app bundle at version %i",
    async (version) => {
      h.bundle = older_bundle(version);

      const data = await send();

      expect(data?.x3dh_v).toBe(version);
      expect(data?.pq_key_id).toBe(IDENTITY_KEY_ID);
    },
  );

  it("still sends to an older app bundle without a version", async () => {
    h.bundle = older_bundle(undefined);

    expect((await send())?.pq_key_id).toBe(IDENTITY_KEY_ID);
  });
});
