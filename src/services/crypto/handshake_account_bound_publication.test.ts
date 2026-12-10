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

import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  served: null as Record<string, unknown> | null,
  lookups: 0,
}));

vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<typeof import("@/services/crypto/memory_key_store")>()),
  get_vault_from_memory: () => h.vault,
}));

vi.mock("@/services/crypto/published_signing_key", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/published_signing_key")
  >()),
  select_published_signing_key: async (vault: EncryptedVault) =>
    vault.identity_key,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      expect(url).toBe(
        "/crypto/v1/ratchet/prekey-bundle/owner?email=owner%40astermail.org",
      );
      h.lookups += 1;

      return h.served
        ? { data: h.served }
        : { error: "unavailable", code: "UNKNOWN_ERROR" };
    },
  },
}));

import { generate_identity_keypair } from "@/services/crypto/key_manager_pgp";
import { generate_ratchet_keys } from "@/services/crypto/ratchet_manager";
import {
  is_account_bound_published,
  mark_account_bound_published,
  sign_prekey_bundle_upload,
} from "@/services/crypto/handshake_keys/bundle_signing";
import {
  is_account_bound_bundle_current,
  reset_account_bound_bundle_checks,
} from "@/services/crypto/handshake_keys/account_bound_publication";

const PASSWORD = "publication-passphrase";
const EMAIL = "owner@astermail.org";
const LEGACY_SLOT = "astermail_handshake_v5_published";

interface Published {
  vault: EncryptedVault;
  signature: string;
  served: Record<string, unknown>;
}

async function build(identity_key: string): Promise<Published> {
  const keys = (await generate_ratchet_keys())!;
  const vault = {
    identity_key,
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
  const { signature, account_fields } = await sign_prekey_bundle_upload(
    vault,
    PASSWORD,
    keys.identity_public,
    keys.signed_prekey_public,
  );

  return {
    vault,
    signature,
    served: {
      kem_identity_key: keys.identity_public,
      signed_prekey: keys.signed_prekey_public,
      signed_prekey_signature: signature,
      pq_kem_public_key: keys.pq_identity_public,
      x3dh_max_version: 3,
      ...account_fields,
    },
  };
}

let own: Published;
let other: Published;

function check(signature = own.signature) {
  return is_account_bound_bundle_current(own.vault, EMAIL, signature);
}

beforeAll(async () => {
  const [first, second] = await Promise.all([
    generate_identity_keypair("Owner", EMAIL, PASSWORD),
    generate_identity_keypair("Other", "other@astermail.org", PASSWORD),
  ]);

  own = await build(first.secret_key);
  other = await build(second.secret_key);
}, 120_000);

beforeEach(() => {
  localStorage.clear();
  reset_account_bound_bundle_checks();
  h.vault = own.vault;
  h.served = own.served;
  h.lookups = 0;
});

describe("published account bound flag", () => {
  it("is kept for each account on the same browser", async () => {
    mark_account_bound_published(own.vault.ratchet_identity_public!);
    mark_account_bound_published(other.vault.ratchet_identity_public!);

    expect(await is_account_bound_published()).toBe(true);

    h.vault = other.vault;
    expect(await is_account_bound_published()).toBe(true);
  });

  it("is not shared with an account that never published", async () => {
    mark_account_bound_published(other.vault.ratchet_identity_public!);

    expect(await is_account_bound_published()).toBe(false);
  });

  it("still honors the flag written by an earlier build", async () => {
    mark_account_bound_published(own.vault.ratchet_identity_public!);

    const marker = Object.keys(localStorage)
      .find((key) => key.startsWith(`${LEGACY_SLOT}_`))!
      .slice(LEGACY_SLOT.length + 1);

    localStorage.clear();
    localStorage.setItem(LEGACY_SLOT, marker);

    expect(await is_account_bound_published()).toBe(true);
  });
});

describe("account bound bundle check on a new browser", () => {
  it("adopts the stored account signature when the own key made it", async () => {
    expect(await is_account_bound_published()).toBe(false);
    expect(await check()).toBe(true);
    expect(await is_account_bound_published()).toBe(true);
    expect(h.lookups).toBe(1);
  });

  it("does not look again once the flag is set", async () => {
    mark_account_bound_published(own.vault.ratchet_identity_public!);

    expect(await check()).toBe(true);
    expect(h.lookups).toBe(0);
  });

  it("asks for an upload when the account fields are missing or replaced", async () => {
    for (const changed of [
      { account_signature: null },
      { signing_public_key: null },
      { signing_public_key: other.served.signing_public_key },
      { account_signature: other.served.account_signature },
      { account_signature: own.signature },
    ]) {
      reset_account_bound_bundle_checks();
      h.served = { ...own.served, ...changed };

      expect(await check()).toBe(false);
      expect(await is_account_bound_published()).toBe(false);
    }
  });

  it("looks once per session and keeps asking until an upload sets the flag", async () => {
    h.served = { ...own.served, account_signature: null };

    expect(await check()).toBe(false);
    expect(await check()).toBe(false);
    expect(h.lookups).toBe(1);
    expect(await is_account_bound_published()).toBe(false);

    mark_account_bound_published(own.vault.ratchet_identity_public!);
    expect(await check()).toBe(true);
    expect(h.lookups).toBe(1);
  });

  it("leaves a bundle signed by a key it does not hold alone", async () => {
    expect(await check(other.signature)).toBe(true);
    expect(h.lookups).toBe(0);
    expect(await is_account_bound_published()).toBe(false);
  });

  it("changes nothing when the lookup fails or returns other keys", async () => {
    h.served = null;
    expect(await check()).toBe(true);

    reset_account_bound_bundle_checks();
    h.served = other.served;
    expect(await check()).toBe(true);
    expect(await is_account_bound_published()).toBe(false);
  });

  it("changes nothing while the version is not advertised", async () => {
    vi.stubEnv("VITE_ADVERTISE_HANDSHAKE_V5", "false");
    expect(await check()).toBe(true);
    vi.unstubAllEnvs();

    expect(h.lookups).toBe(0);
    expect(await is_account_bound_published()).toBe(false);
  });
});
