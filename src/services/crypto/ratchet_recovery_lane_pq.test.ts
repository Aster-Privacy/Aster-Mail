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

vi.mock("./crypto_enforcement_policy", async (original) => ({
  ...(await original<typeof import("./crypto_enforcement_policy")>()),
  is_signed_ratchet_keys_required: () => import.meta.env.VITE_REQUIRE_SIGNED_RATCHET_KEYS === "1",
  is_remembered_handshake_floor_enforced: () =>
    ["1", "true"].includes(import.meta.env.VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR),
}));
import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  store: new Map<string, unknown>(),
  verification: {
    verdict: "verified" as const,
    format: "v2" as "v1" | "v2",
    strict: true,
  },
}));

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({ ...h.verification }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_owner_id: () => null,
  get_vault_from_memory: () =>
    h.vault
      ? {
          data_kek: Buffer.from(new Uint8Array(32).fill(7)).toString("base64"),
          ...(h.vault as object),
        }
      : null,
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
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

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock(
  "@/services/crypto/sender_identity_authentication",
  async (import_original) => {
    const actual =
      await import_original<
        typeof import("@/services/crypto/sender_identity_authentication")
      >();

    return {
      ...actual,
      note_message_sender_identity: vi.fn(actual.note_message_sender_identity),
    };
  },
);

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      url.includes("prekey-bundle")
        ? { data: h.bundle }
        : { code: "NOT_FOUND" },
    ),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
}));

import { HandshakeFloorRefusedError } from "@/services/crypto/handshake_version_memory";
import { read_peer_downgrade_floor } from "@/services/crypto/ratchet_identity_pin";
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import {
  dismiss_peer_identity_event,
  get_peer_identity_event,
} from "@/services/crypto/ratchet_verification_status";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";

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
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
}

function bundle_for(vault: EncryptedVault, post_quantum = true) {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: post_quantum ? vault.ratchet_pq_identity_public : null,
  };
}

async function send(body: string, sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  return encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    body,
    sender_vault,
  );
}

async function receive(
  data: NonNullable<Awaited<ReturnType<typeof send>>>,
  sender_vault: EncryptedVault,
  receiver_vault: EncryptedVault,
) {
  const sender_store = new Map(h.store);

  h.store.clear();
  h.vault = receiver_vault;

  const parsed = parse_ratchet_envelope(
    build_ratchet_envelope(sender_vault.ratchet_identity_public!, {
      [RECIPIENT]: data,
    }),
  )!;

  try {
    return await decrypt_ratchet_message(
      RECIPIENT,
      SENDER,
      parsed,
      receiver_vault,
    );
  } finally {
    h.store.clear();
    for (const [key, value] of sender_store) h.store.set(key, value);
  }
}

function strip_field(value: unknown, field: string): void {
  if (!value || typeof value !== "object") return;

  for (const [key, child] of Object.entries(value)) {
    if (key === field) delete (value as Record<string, unknown>)[key];
    else strip_field(child, field);
  }
}

function claims_post_quantum_with_classical_lane(
  data: Awaited<ReturnType<typeof send>>,
): boolean {
  return Boolean(data?.pq_ciphertext) && !data?.recovery?.kem_ct;
}

const SIGNED_V2 = { verdict: "verified", format: "v2", strict: true } as const;
const UNSIGNED_V1 = {
  verdict: "verified",
  format: "v1",
  strict: false,
} as const;

function reset_harness(): void {
  h.vault = null;
  h.bundle = null;
  h.store.clear();
  h.verification = { ...SIGNED_V2 };
  localStorage.clear();
  vi.unstubAllEnvs();
  dismiss_peer_identity_event(RECIPIENT);
}

function bundle_with_onetime_prekey(vault: EncryptedVault) {
  return {
    ...bundle_for(vault),
    pq_prekey: {
      key_id: 77,
      public_key: Buffer.from(ml_kem768.keygen().publicKey).toString("base64"),
    },
  };
}

describe("post-quantum session signature", () => {
  beforeEach(reset_harness);

  it("restarts a session built on an unsigned one-time prekey once the owner signs the post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = bundle_with_onetime_prekey(receiver_vault);

    const first = await send("one", sender_vault);

    expect(first?.pq_key_id).toBe(77);

    h.verification = { ...SIGNED_V2 };

    const second = await send("two", sender_vault);
    const third = await send("three", sender_vault);

    expect(second?.pq_key_id).toBe(-1);
    expect(second?.ephemeral_key).not.toBe(first?.ephemeral_key);
    expect(third?.ephemeral_key).toBe(second?.ephemeral_key);
    expect(await receive(second!, sender_vault, receiver_vault)).toBe("two");
  });

  it("keeps a one-time prekey session while the owner signature does not cover the post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = bundle_with_onetime_prekey(receiver_vault);

    const first = await send("one", sender_vault);
    const second = await send("two", sender_vault);

    expect(second?.ephemeral_key).toBe(first?.ephemeral_key);
  });

  it("encapsulates to the signed post-quantum identity key, never the unsigned one-time prekey", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_with_onetime_prekey(receiver_vault);

    const first = await send("one", sender_vault);

    expect(first?.pq_key_id).toBe(-1);
    expect(await receive(first!, sender_vault, receiver_vault)).toBe("one");
  });
});

describe("post-quantum key coverage", () => {
  beforeEach(reset_harness);

  it("encapsulates in hybrid mode to a post-quantum key the signature does not cover", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = bundle_for(receiver_vault);

    const first = await send("one", sender_vault);

    expect(first?.pq_ciphertext).toBeDefined();
    expect(first?.pq_key_id).toBe(-1);
    expect(await receive(first!, sender_vault, receiver_vault)).toBe("one");
  });

  it("refuses a new session when a peer once seen with a signed post-quantum key loses the signature", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);

    expect((await send("one", sender_vault))?.pq_key_id).toBe(-1);

    h.verification = { ...UNSIGNED_V1 };

    await expect(send("two", next_sender_vault)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
  });

  it("refuses a verified bundle that drops the post-quantum key of a peer seen with one", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    expect(await send("one", sender_vault)).not.toBeNull();

    h.bundle = bundle_for(receiver_vault, false);

    await expect(send("two", next_sender_vault)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
  });

  it("falls back and records a downgrade when a bundle for a peer with a floor does not verify", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    expect(await send("one", sender_vault)).not.toBeNull();
    dismiss_peer_identity_event(RECIPIENT);

    h.verification = {
      verdict: "unknown",
      format: "v2",
      strict: false,
    } as unknown as typeof h.verification;

    await expect(send("two", next_sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });

  it("falls back when signed ratchet keys are required and the signature does not cover them", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    expect(await send("one", sender_vault)).not.toBeNull();
    dismiss_peer_identity_event(RECIPIENT);

    vi.stubEnv("VITE_REQUIRE_SIGNED_RATCHET_KEYS", "1");
    h.verification = { ...UNSIGNED_V1 };

    await expect(send("two", next_sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });

  it("starts a new session for a peer that never published a post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = bundle_for(receiver_vault, false);

    expect(await send("one", sender_vault)).not.toBeNull();
    expect(await send("two", next_sender_vault)).not.toBeNull();
  });
});

describe("handshake version pin", () => {
  beforeEach(reset_harness);

  it("remembers an unsigned claimed version below account bound", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 3 };

    expect((await send("one", sender_vault))?.x3dh_v).toBe(3);
    expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
      x3dh_version: 3,
    });
  });

  it("keeps a stored handshake version when a later bundle drops it", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 3 };

    expect((await send("one", sender_vault))?.x3dh_v).toBe(3);
    for (const value of h.store.values()) raise_stored_x3dh_seen(value, 3);

    h.bundle = bundle_for(receiver_vault);

    const second = await send("two", next_sender_vault);

    expect(second?.x3dh_v).toBe(3);
    expect(await receive(second!, next_sender_vault, receiver_vault)).toBe(
      "two",
    );
  });

  it("does not remember a handshake version from a bundle the signature does not cover", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = { ...bundle_for(receiver_vault, false), x3dh_max_version: 3 };

    expect(await send("one", sender_vault)).not.toBeNull();

    h.bundle = bundle_for(receiver_vault, false);

    const second = await send("two", next_sender_vault);

    expect(second?.x3dh_v ?? 1).toBe(1);
  });
});

function raise_stored_x3dh_seen(value: unknown, version = 5): void {
  if (!value || typeof value !== "object") return;

  for (const [key, child] of Object.entries(value)) {
    if (key === "x3dh_seen") (value as Record<string, unknown>)[key] = version;
    else raise_stored_x3dh_seen(child, version);
  }
}

async function pin_account_bound_peer(
  sender_vault: EncryptedVault,
  receiver_vault: EncryptedVault,
): Promise<void> {
  h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 4 };
  expect(await send("one", sender_vault)).not.toBeNull();

  for (const value of h.store.values()) raise_stored_x3dh_seen(value);

  expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
    x3dh_version: 5,
  });
}

describe("account bound contact served a capped bundle", () => {
  beforeEach(reset_harness);

  it("keeps a verified v4 bundle off the ratchet and keeps the floor", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    await pin_account_bound_peer(sender_vault, receiver_vault);

    h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 4 };

    expect(await send("two", next_sender_vault)).toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
    expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
      x3dh_version: 5,
    });
  });

  it("refuses a capped bundle the pinned signature does not cover", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    await pin_account_bound_peer(sender_vault, receiver_vault);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 4 };

    await expect(send("two", next_sender_vault)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
  });

  it("refuses a capped bundle whose signature fails", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    await pin_account_bound_peer(sender_vault, receiver_vault);

    h.verification = {
      verdict: "tampered",
      format: "v2",
      strict: false,
    } as unknown as typeof h.verification;
    h.bundle = { ...bundle_for(receiver_vault), x3dh_max_version: 4 };

    await expect(send("two", next_sender_vault)).rejects.toBeInstanceOf(
      RecipientKeyUntrustedError,
    );
  });
});

describe("recovery lane post-quantum parity", () => {
  beforeEach(reset_harness);

  it("seals the first message lane with the post-quantum identity", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);

    const first = await send("one", sender_vault);

    expect(first?.pq_ciphertext).toBeTruthy();
    expect(first?.recovery?.kem_ct).toBeTruthy();
  });

  it("keeps a post-quantum lane when a later bundle omits the post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    await send("one", sender_vault);

    h.bundle = bundle_for(receiver_vault, false);

    const second = await send("two", sender_vault);

    expect(claims_post_quantum_with_classical_lane(second)).toBe(false);
    expect(second?.recovery?.kem_ct).toBeTruthy();
  });

  it("falls back and records a downgrade for a lane stripped of its post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    await send("one", sender_vault);

    for (const value of h.store.values()) {
      strip_field(value, "recipient_pq_identity_key");
    }
    h.bundle = bundle_for(receiver_vault, false);
    dismiss_peer_identity_event(RECIPIENT);

    await expect(send("two", sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });

  it("restarts a classical session once the recipient advertises a post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault, false);

    const first = await send("one", sender_vault);

    expect(first?.pq_ciphertext).toBeFalsy();

    h.bundle = bundle_for(receiver_vault);

    const second = await send("two", sender_vault);

    expect(second?.pq_ciphertext).toBeTruthy();
    expect(second?.recovery?.kem_ct).toBeTruthy();

    const third = await send("three", sender_vault);

    expect(third?.ephemeral_key).toBe(second?.ephemeral_key);
    expect(third?.recovery?.kem_ct).toBeTruthy();
  });

  it("delivers the restarted post-quantum session to the recipient", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault, false);
    await send("one", sender_vault);

    h.bundle = bundle_for(receiver_vault);

    const second = await send("two", sender_vault);

    expect(second).not.toBeNull();
    expect(await receive(second!, sender_vault, receiver_vault)).toBe("two");
  });
});

describe("classical contact served unsigned post-quantum extras", () => {
  beforeEach(reset_harness);

  async function pin_classical_bound_peer(
    sender_vault: EncryptedVault,
    receiver_vault: EncryptedVault,
  ): Promise<void> {
    h.bundle = { ...bundle_for(receiver_vault, false), x3dh_max_version: 4 };
    expect(await send("one", sender_vault)).not.toBeNull();

    for (const value of h.store.values()) raise_stored_x3dh_seen(value);

    expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
      x3dh_version: 5,
      pq_seen: false,
      pq_signed_seen: false,
    });
    dismiss_peer_identity_event(RECIPIENT);
  }

  it("falls back instead of refusing when the server injects a capability flag", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    await pin_classical_bound_peer(sender_vault, receiver_vault);

    h.bundle = {
      ...bundle_for(receiver_vault, false),
      x3dh_max_version: 4,
      pq_capable: true,
    };

    await expect(send("two", next_sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });

  it("falls back instead of refusing when the server injects a malformed post-quantum key", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    await pin_classical_bound_peer(sender_vault, receiver_vault);

    h.bundle = {
      ...bundle_for(receiver_vault, false),
      x3dh_max_version: 4,
      pq_kem_public_key: btoa("short"),
    };

    await expect(send("two", next_sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });

  it("still refuses a verified bundle that drops a post-quantum key the peer was seen with", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    expect(await send("one", sender_vault)).not.toBeNull();

    h.bundle = { ...bundle_for(receiver_vault, false), pq_capable: true };

    await expect(send("two", next_sender_vault)).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
  });

  it("falls back instead of refusing once the server withdraws a post-quantum key it attached unsigned", async () => {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const next_sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.verification = { ...UNSIGNED_V1 };
    h.bundle = bundle_for(receiver_vault, false);
    expect(await send("one", sender_vault)).not.toBeNull();

    h.bundle = {
      ...bundle_for(receiver_vault, false),
      pq_kem_public_key: Buffer.from(ml_kem768.keygen().publicKey).toString(
        "base64",
      ),
    };
    await send("two", sender_vault);

    expect(await read_peer_downgrade_floor(RECIPIENT)).toMatchObject({
      pq_seen: true,
      pq_signed_seen: false,
    });
    dismiss_peer_identity_event(RECIPIENT);

    h.bundle = bundle_for(receiver_vault, false);

    await expect(send("three", next_sender_vault)).resolves.toBeNull();
    expect(get_peer_identity_event(RECIPIENT)?.event).toBe("downgraded");
  });
});

describe("classical fallback before a session starts", () => {
  beforeEach(reset_harness);

  async function seen_with_signed_post_quantum_key() {
    const sender_vault = make_vault((await generate_ratchet_keys())!);
    const receiver_vault = make_vault((await generate_ratchet_keys())!);

    h.bundle = bundle_for(receiver_vault);
    expect((await send("one", sender_vault))?.pq_key_id).toBe(-1);
    dismiss_peer_identity_event(RECIPIENT);

    return { sender_vault, receiver_vault };
  }

  function without_ratchet_identity(vault: EncryptedVault): EncryptedVault {
    return {
      ...vault,
      ratchet_identity_key: undefined,
      ratchet_identity_public: undefined,
    } as unknown as EncryptedVault;
  }

  async function send_requiring(identity: string) {
    const vault = make_vault((await generate_ratchet_keys())!);

    h.vault = vault;

    return encrypt_for_ratchet_recipient(
      SENDER,
      RECIPIENT,
      "recipient",
      "two",
      vault,
      undefined,
      identity,
    );
  }

  it("falls back without a sender identity with the switch off", async () => {
    const { sender_vault } = await seen_with_signed_post_quantum_key();

    await expect(
      send("two", without_ratchet_identity(sender_vault)),
    ).resolves.toBeNull();
  });

  it("refuses the fallback without a sender identity with the switch on", async () => {
    const { sender_vault } = await seen_with_signed_post_quantum_key();

    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "1");

    await expect(
      send("two", without_ratchet_identity(sender_vault)),
    ).rejects.toBeInstanceOf(HandshakeFloorRefusedError);
  });

  it("falls back when the entry differs from the required identity with the switch off", async () => {
    await seen_with_signed_post_quantum_key();

    await expect(send_requiring("another-identity")).resolves.toBeNull();
  });

  it("refuses the fallback when the entry differs from the required identity with the switch on", async () => {
    await seen_with_signed_post_quantum_key();

    vi.stubEnv("VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR", "1");

    await expect(send_requiring("another-identity")).rejects.toBeInstanceOf(
      HandshakeFloorRefusedError,
    );
  });
});
