// @vitest-environment happy-dom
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
import type { EncryptedVault } from "./key_manager_core";

import { describe, it, expect, beforeEach, vi } from "vitest";

import { encrypt_vault, decrypt_vault } from "./key_manager";
import { array_to_base64 } from "./base64";

const h = vi.hoisted(() => ({
  state: {
    vault: null as EncryptedVault | null,
    passphrase: null as string | null,
  },
  put_calls: [] as Array<{ encrypted_vault: string; vault_nonce: string }>,
  identity_regenerations: 0,
  uploaded: [] as EncryptedVault[],
  upload_works: true,
  reports: 0,
  reads: 0,
  history_reads: 0,
  generated: {} as Record<string, string>,
  account_epoch: 0,
  history: [] as Array<{ encrypted_vault: string; vault_nonce: string }>,
  history_reachable: true,
  vault_reachable: true,
  published: null as Record<string, string> | null,
  published_reachable: true,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_account_epoch: () => h.account_epoch,
  is_vault_owned_by: () => true,
  get_vault_owner_id: () => null,
  get_vault_from_memory: () => h.state.vault,
  get_passphrase_from_memory: () => h.state.passphrase,
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  wait_for_keys_ready: async () => {},
  store_vault_in_memory: async (vault: EncryptedVault) => {
    h.state.vault = vault;
  },
}));

vi.mock("./ratchet_manager", () => ({
  generate_ratchet_keys: async () => {
    h.identity_regenerations++;

    return {
      identity_jwk: "regenerated-identity-jwk",
      identity_public: "regenerated-identity-public",
      signed_prekey_jwk: "regenerated-signed-prekey-jwk",
      signed_prekey_public: "regenerated-signed-prekey-public",
      pq_identity_secret: "regenerated-pq-secret",
      pq_identity_public: "regenerated-pq-public",
      pq_identity_seed: "regenerated-pq-seed",
      ...h.generated,
    };
  },
  generate_pq_identity_keys: async () => ({
    pq_identity_secret: "added-pq-secret",
    pq_identity_public: "added-pq-public",
    pq_identity_seed: "added-pq-seed",
  }),
  derive_pq_identity_from_seed: (seed: string) =>
    ["existing", "other"]
      .filter((name) => seed === `${name}-pq-seed`)
      .map((name) => ({
        pq_identity_secret: `${name}-pq-secret`,
        pq_identity_public: `${name}-pq-public`,
      }))[0] ?? null,
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "user-A", email: "user-a@example.test" },
  }),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle_result: async (vault: EncryptedVault) => {
    h.uploaded.push(vault);

    return { ok: h.upload_works };
  },
}));

vi.mock("../api/client", () => ({
  api_client: {
    put: async (
      _url: string,
      body: { encrypted_vault: string; vault_nonce: string },
    ) => {
      h.put_calls.push({
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
      });

      return {};
    },
    post: async (url: string) => {
      if (!url.endsWith("/envelope-capability")) return { data: {} };
      h.reports += 1;

      return { data: { success: true, identity_verified: false } };
    },
    get: async (url: string) => {
      h.reads += 1;
      if (url.endsWith("/keys/vault/history")) {
        h.history_reads += 1;

        return h.history_reachable
          ? { data: { entries: h.history } }
          : { error: "Service unavailable", code: "NETWORK_ERROR" };
      }

      if (url.includes("/ratchet/identity/")) {
        if (!h.published_reachable) {
          return { error: "Service unavailable", code: "NETWORK_ERROR" };
        }

        if (h.published) return { data: h.published };
      }

      if (!url.includes("/keys/vault")) {
        return { error: "Resource not found", code: "NOT_FOUND" };
      }

      if (!h.vault_reachable) {
        return { error: "Service unavailable", code: "NETWORK_ERROR" };
      }

      const last = h.put_calls.length
        ? h.put_calls[h.put_calls.length - 1]
        : null;
      const encrypted_vault =
        last?.encrypted_vault ??
        localStorage.getItem("astermail_encrypted_vault_user-A");
      const vault_nonce =
        last?.vault_nonce ??
        localStorage.getItem("astermail_vault_nonce_user-A");

      if (!encrypted_vault || !vault_nonce) {
        return { error: "Resource not found", code: "NOT_FOUND" };
      }

      return { data: { encrypted_vault, vault_nonce } };
    },
  },
}));

import { ensure_ratchet_keys } from "./ensure_ratchet_keys";

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import vectors from "@/tests/fixtures/inbound_envelope_vectors.json";

const PASSWORD = "account-password";

interface MobileKeypair {
  compact_jwk: string;
  full_jwk: string;
  public_b64: string;
}

async function generate_mobile_keypair(): Promise<MobileKeypair> {
  const keypair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const jwk = await crypto.subtle.exportKey("jwk", keypair.privateKey);
  const public_raw = new Uint8Array(
    await crypto.subtle.exportKey("raw", keypair.publicKey),
  );

  return {
    compact_jwk: JSON.stringify({ kty: "EC", crv: "P-256", d: jwk.d }),
    full_jwk: JSON.stringify(jwk),
    public_b64: array_to_base64(public_raw),
  };
}

function mobile_vault(
  identity: MobileKeypair,
  signed_prekey: MobileKeypair,
): EncryptedVault {
  return {
    identity_key: "identity-A",
    signed_prekey: "signed-prekey",
    signed_prekey_private: "signed-prekey-private",
    recovery_codes: ["code-one"],
    ratchet_identity_key: identity.compact_jwk,
    ratchet_identity_public: identity.public_b64,
    ratchet_signed_prekey: signed_prekey.compact_jwk,
    ratchet_signed_prekey_public: signed_prekey.public_b64,
  };
}

async function seed_signed_in_vault(vault: EncryptedVault): Promise<void> {
  const sealed = await encrypt_vault(vault, PASSWORD);

  localStorage.setItem(
    "astermail_encrypted_vault_user-A",
    sealed.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-A", sealed.vault_nonce);
  h.state.vault = vault;
  h.state.passphrase = PASSWORD;
}

async function server_vault(): Promise<EncryptedVault> {
  const last = h.put_calls[h.put_calls.length - 1];

  return decrypt_vault(last.encrypted_vault, last.vault_nonce, PASSWORD);
}

describe("first sign-in to a vault created by a mobile app", () => {
  beforeEach(() => {
    h.put_calls.length = 0;
    h.uploaded.length = 0;
    h.identity_regenerations = 0;
    localStorage.clear();
  });

  it("keeps the compact encryption identity and only adds a post-quantum key", async () => {
    const identity = await generate_mobile_keypair();
    const signed_prekey = await generate_mobile_keypair();

    await seed_signed_in_vault(mobile_vault(identity, signed_prekey));

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(h.identity_regenerations).toBe(0);
    expect(saved.ratchet_identity_key).toBe(identity.compact_jwk);
    expect(saved.ratchet_identity_public).toBe(identity.public_b64);
    expect(saved.ratchet_signed_prekey).toBe(signed_prekey.compact_jwk);
    expect(saved.ratchet_signed_prekey_public).toBe(signed_prekey.public_b64);
    expect(saved.ratchet_pq_identity_public).toBe("added-pq-public");
    expect(saved.ratchet_previous_keys ?? []).toHaveLength(0);
    expect(h.uploaded.at(-1)?.ratchet_identity_public).toBe(
      identity.public_b64,
    );
  });

  it("does not replace the identity on a later sign-in from a new browser", async () => {
    const identity = await generate_mobile_keypair();
    const signed_prekey = await generate_mobile_keypair();

    await seed_signed_in_vault(mobile_vault(identity, signed_prekey));
    await ensure_ratchet_keys();

    const after_first = await server_vault();

    localStorage.clear();
    await seed_signed_in_vault(after_first);
    h.put_calls.length = 0;

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(0);
    expect(h.state.vault?.ratchet_identity_key).toBe(identity.compact_jwk);
  });

  it("keeps an identity that the mobile app restored without the web marker", async () => {
    const identity = await generate_mobile_keypair();
    const signed_prekey = await generate_mobile_keypair();
    const replaced = await generate_mobile_keypair();
    const vault: EncryptedVault = {
      ...mobile_vault(identity, signed_prekey),
      ratchet_pq_identity_key: "existing-pq-secret",
      ratchet_pq_identity_public: "existing-pq-public",
      ratchet_pq_identity_seed: "existing-pq-seed",
      ratchet_previous_keys: [
        {
          ratchet_identity_key: replaced.full_jwk,
          ratchet_identity_public: replaced.public_b64,
          ratchet_signed_prekey: replaced.full_jwk,
          ratchet_signed_prekey_public: replaced.public_b64,
        },
      ],
    };

    await seed_signed_in_vault(vault);

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(0);
    expect(h.state.vault?.ratchet_identity_key).toBe(identity.compact_jwk);
    expect(h.uploaded.at(-1)?.ratchet_identity_public).toBe(
      identity.public_b64,
    );
  });
});

async function after_minutes(
  minutes: number,
  run: () => Promise<void>,
): Promise<void> {
  vi.useFakeTimers({ now: Date.now() + minutes * 60_000, toFake: ["Date"] });
  try {
    await run();
  } finally {
    vi.useRealTimers();
  }
}

function history_of(count: number, total_bytes: number) {
  return Array.from({ length: count }, (_, i) => {
    const set = {
      ratchet_identity_key: "",
      ratchet_identity_public: `held-${i}-public`,
      ratchet_signed_prekey: `held-${i}-prekey`,
      ratchet_signed_prekey_public: `held-${i}-prekey-public`,
    };
    const room = Math.floor(total_bytes / count) - JSON.stringify(set).length;

    return {
      ...set,
      ratchet_identity_key: `held-${i}-key`.padEnd(room - 1, "."),
    };
  });
}

async function complete_vault(): Promise<EncryptedVault> {
  const identity = await generate_mobile_keypair();
  const signed_prekey = await generate_mobile_keypair();

  return {
    ...mobile_vault(identity, signed_prekey),
    ratchet_identity_key: identity.full_jwk,
    ratchet_signed_prekey: signed_prekey.full_jwk,
    ratchet_pq_identity_key: "existing-pq-secret",
    ratchet_pq_identity_public: "existing-pq-public",
    ratchet_pq_identity_seed: "existing-pq-seed",
  };
}

function reset_server(): void {
  h.put_calls.length = 0;
  h.uploaded.length = 0;
  h.identity_regenerations = 0;
  h.history = [];
  h.history_reachable = true;
  h.vault_reachable = true;
  h.published = null;
  h.generated = {};
  h.published_reachable = true;
  localStorage.clear();
}

describe("sign-in on a device without the web marker", () => {
  beforeEach(reset_server);

  it("keeps a consistent identity on every sign-in", async () => {
    const vault = await complete_vault();

    for (let sign_in = 0; sign_in < 3; sign_in += 1) {
      localStorage.clear();
      await seed_signed_in_vault(vault);

      expect(await ensure_ratchet_keys()).toBe(true);
    }

    expect(h.identity_regenerations).toBe(0);
    expect(h.put_calls).toHaveLength(0);
    expect(
      h.uploaded.every(
        (sent) =>
          sent.ratchet_identity_public === vault.ratchet_identity_public,
      ),
    ).toBe(true);
  });

  it("creates an identity when the vault has none", async () => {
    await seed_signed_in_vault({
      identity_key: "identity-A",
      signed_prekey: "signed-prekey",
      signed_prekey_private: "signed-prekey-private",
      recovery_codes: ["code-one"],
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(1);
    expect((await server_vault()).ratchet_identity_public).toBe(
      "regenerated-identity-public",
    );
  });

  it("creates an identity when the stored private key is unusable", async () => {
    await seed_signed_in_vault({
      ...(await complete_vault()),
      ratchet_identity_key: "{}",
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(1);
  });

  it("corrects a wrong public key without replacing the identity", async () => {
    const vault = await complete_vault();
    const other = await generate_mobile_keypair();

    await seed_signed_in_vault({
      ...vault,
      ratchet_identity_public: other.public_b64,
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(0);

    const saved = await server_vault();

    expect(saved.ratchet_identity_key).toBe(vault.ratchet_identity_key);
    expect(saved.ratchet_identity_public).toBe(vault.ratchet_identity_public);
  });
});

describe("sign-in with a key pair whose halves differ", () => {
  beforeEach(reset_server);

  function with_private_part_of(target: string, source: string): string {
    return JSON.stringify({
      ...JSON.parse(target),
      d: JSON.parse(source).d,
    });
  }

  it("corrects a wrong signed prekey public key and keeps both private keys", async () => {
    const vault = await complete_vault();
    const other = await generate_mobile_keypair();

    await seed_signed_in_vault({
      ...vault,
      ratchet_signed_prekey_public: other.public_b64,
    });

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(h.identity_regenerations).toBe(0);
    expect(saved.ratchet_identity_key).toBe(vault.ratchet_identity_key);
    expect(saved.ratchet_signed_prekey).toBe(vault.ratchet_signed_prekey);
    expect(saved.ratchet_signed_prekey_public).toBe(
      vault.ratchet_signed_prekey_public,
    );
    expect(h.uploaded.at(-1)?.ratchet_signed_prekey_public).toBe(
      vault.ratchet_signed_prekey_public,
    );
  });

  it("replaces an identity whose private part belongs to another pair", async () => {
    const vault = await complete_vault();
    const other = await generate_mobile_keypair();

    await seed_signed_in_vault({
      ...vault,
      ratchet_identity_key: with_private_part_of(
        vault.ratchet_identity_key!,
        other.full_jwk,
      ),
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect((await server_vault()).ratchet_identity_public).toBe(
      "regenerated-identity-public",
    );
  });

  async function damaged_vault(
    history: ReturnType<typeof history_of>,
  ): Promise<EncryptedVault> {
    const vault = await complete_vault();
    const other = await generate_mobile_keypair();

    return {
      ...vault,
      ratchet_identity_key: with_private_part_of(
        vault.ratchet_identity_key!,
        other.full_jwk,
      ),
      ratchet_previous_keys: history,
    };
  }

  const publics = (vault: EncryptedVault) =>
    (vault.ratchet_previous_keys ?? []).map(
      (set) => set.ratchet_identity_public,
    );

  it("keeps every set and the replaced one next to a full history", async () => {
    const history = history_of(60, 480 * 1024 - 200);
    const vault = await damaged_vault(history);
    const renewed = await complete_vault();

    h.generated = {
      identity_jwk: renewed.ratchet_identity_key!,
      identity_public: renewed.ratchet_identity_public!,
      signed_prekey_jwk: renewed.ratchet_signed_prekey!,
      signed_prekey_public: renewed.ratchet_signed_prekey_public!,
    };
    await seed_signed_in_vault(vault);

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(h.put_calls).toHaveLength(1);
    expect(saved.ratchet_identity_public).toBe(renewed.ratchet_identity_public);
    expect(publics(saved).sort()).toEqual(
      [
        vault.ratchet_identity_public,
        ...history.map((set) => set.ratchet_identity_public),
      ].sort(),
    );

    h.published = {
      kem_identity_key: saved.ratchet_identity_public!,
      signed_prekey: saved.ratchet_signed_prekey_public!,
    };
    await ensure_ratchet_keys();
    expect(h.put_calls).toHaveLength(1);
  });

  it.each([
    ["an identity key", 87],
    ["an identity key", 95],
    ["an identity key", 133],
    ["a signed prekey", 87],
    ["a signed prekey", 95],
  ])("repairs %s next to %i stored sets", async (damaged, count) => {
    const history = history_of(count, Math.max(count * 5600, 480 * 1024 - 200));
    const with_identity = await damaged_vault(history);
    const consistent = await complete_vault();
    const vault =
      damaged === "an identity key"
        ? with_identity
        : {
            ...consistent,
            ratchet_signed_prekey: with_private_part_of(
              consistent.ratchet_signed_prekey!,
              (await generate_mobile_keypair()).full_jwk,
            ),
            ratchet_previous_keys: history,
          };

    await seed_signed_in_vault(vault);
    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();
    const kept = saved.ratchet_previous_keys ?? [];

    expect(kept).toHaveLength(count + 1);
    expect(kept.map((set) => set.ratchet_signed_prekey)).toContain(
      vault.ratchet_signed_prekey,
    );
    expect(saved.ratchet_signed_prekey_public).toBe(
      "regenerated-signed-prekey-public",
    );
  });

  it("repairs on the next try after the server could not be reached", async () => {
    await seed_signed_in_vault(await damaged_vault(history_of(3, 9000)));
    h.vault_reachable = false;
    expect(await ensure_ratchet_keys()).toBe(false);

    h.vault_reachable = true;
    expect(await ensure_ratchet_keys()).toBe(true);
    expect((await server_vault()).ratchet_identity_public).toBe(
      "regenerated-identity-public",
    );
  });

  it("waits ten minutes after a repair that could not be saved", async () => {
    h.history_reads = 0;
    h.published = { kem_identity_key: "elsewhere", signed_prekey: "elsewhere" };
    await seed_signed_in_vault(
      await damaged_vault(history_of(130, 770 * 1024)),
    );

    expect(await ensure_ratchet_keys()).toBe(false);
    expect(h.put_calls).toHaveLength(0);
    expect(h.history_reads).toBe(1);
    expect(h.identity_regenerations).toBe(1);
    expect(await ensure_ratchet_keys()).toBe(false);
    await after_minutes(9, async () =>
      expect(await ensure_ratchet_keys()).toBe(false),
    );
    expect(h.history_reads).toBe(1);
    expect(h.identity_regenerations).toBe(1);

    await after_minutes(11, () => ensure_ratchet_keys().then(() => {}));
    expect(h.history_reads).toBe(2);
  });

  it.each(["signing in again", "a changed vault"])(
    "ends the wait after %s",
    async (reason) => {
      h.history_reads = 0;
      h.published = {
        kem_identity_key: "elsewhere",
        signed_prekey: "elsewhere",
      };
      await seed_signed_in_vault(
        await damaged_vault(history_of(130, 770 * 1024)),
      );
      expect(await ensure_ratchet_keys()).toBe(false);
      await new Promise((resolve) => setTimeout(resolve, 300));

      const reads = h.reads;

      expect(await ensure_ratchet_keys()).toBe(false);
      expect(h.reads).toBe(reads);

      if (reason === "signing in again") {
        h.account_epoch += 1;
        await ensure_ratchet_keys();
        expect(h.history_reads).toBe(2);

        return;
      }

      await seed_signed_in_vault(await damaged_vault(history_of(3, 9000)));
      expect(await ensure_ratchet_keys()).toBe(true);
    },
  );

  it("replaces only a signed prekey whose private part belongs to another pair", async () => {
    const vault = await complete_vault();
    const other = await generate_mobile_keypair();

    await seed_signed_in_vault({
      ...vault,
      ratchet_signed_prekey: with_private_part_of(
        vault.ratchet_signed_prekey!,
        other.full_jwk,
      ),
    });

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(saved.ratchet_identity_key).toBe(vault.ratchet_identity_key);
    expect(saved.ratchet_signed_prekey_public).toBe(
      "regenerated-signed-prekey-public",
    );
  });
});

describe("sign-in with an identity but no usable signed prekey", () => {
  beforeEach(reset_server);

  for (const [name, stored] of [
    ["missing", undefined],
    ["unusable", "{}"],
  ] as const) {
    it(`keeps the identity and replaces a ${name} signed prekey`, async () => {
      const vault = await complete_vault();

      await seed_signed_in_vault({
        ...vault,
        ratchet_signed_prekey: stored,
        ratchet_signed_prekey_public: undefined,
      });

      expect(await ensure_ratchet_keys()).toBe(true);

      const saved = await server_vault();

      expect(saved.ratchet_identity_key).toBe(vault.ratchet_identity_key);
      expect(saved.ratchet_identity_public).toBe(vault.ratchet_identity_public);
      expect(saved.ratchet_pq_identity_public).toBe("existing-pq-public");
      expect(saved.ratchet_signed_prekey).toBe("regenerated-signed-prekey-jwk");
      expect(saved.ratchet_signed_prekey_public).toBe(
        "regenerated-signed-prekey-public",
      );
    });
  }
});

describe("sign-in with a vault that has no identity", () => {
  beforeEach(reset_server);

  function without_identity(vault: EncryptedVault): EncryptedVault {
    return {
      identity_key: vault.identity_key,
      signed_prekey: vault.signed_prekey,
      signed_prekey_private: vault.signed_prekey_private,
      recovery_codes: vault.recovery_codes,
    };
  }

  async function publish_from_first_client(
    vault: EncryptedVault,
  ): Promise<void> {
    h.history = [await encrypt_vault(vault, PASSWORD)];
    h.published = {
      kem_identity_key: vault.ratchet_identity_public!,
      signed_prekey: vault.ratchet_signed_prekey_public!,
      pq_kem_public_key: vault.ratchet_pq_identity_public!,
    };
  }

  it("restores the published identity from the account's own history", async () => {
    const first = await complete_vault();

    await publish_from_first_client(first);
    await seed_signed_in_vault(without_identity(first));

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(h.identity_regenerations).toBe(0);
    expect(saved.ratchet_identity_key).toBe(first.ratchet_identity_key);
    expect(saved.ratchet_identity_public).toBe(first.ratchet_identity_public);
    expect(saved.ratchet_signed_prekey).toBe(first.ratchet_signed_prekey);
    expect(saved.ratchet_pq_identity_public).toBe("existing-pq-public");
  });

  it("restores the published identity from the end of a long history", async () => {
    const first = await complete_vault();
    const long_history = Array.from({ length: 100 }, (_, i) => ({
      ratchet_identity_key: `archived-${i}-key`.padEnd(5500, "."),
      ratchet_identity_public: `archived-${i}-public`,
      ratchet_signed_prekey: `archived-${i}-prekey`,
      ratchet_signed_prekey_public: `archived-${i}-prekey-public`,
    }));

    await publish_from_first_client(first);
    h.history = [
      await encrypt_vault(
        {
          ...without_identity(first),
          ratchet_previous_keys: [
            ...long_history,
            {
              ratchet_identity_key: first.ratchet_identity_key!,
              ratchet_identity_public: first.ratchet_identity_public!,
              ratchet_signed_prekey: first.ratchet_signed_prekey!,
              ratchet_signed_prekey_public: first.ratchet_signed_prekey_public!,
            },
          ],
        },
        PASSWORD,
      ),
    ];
    await seed_signed_in_vault(without_identity(first));

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(0);
    expect((await server_vault()).ratchet_identity_public).toBe(
      first.ratchet_identity_public,
    );
  });

  it("keeps a post-quantum secret that has no identity when it creates one", async () => {
    await seed_signed_in_vault({
      ...without_identity(await complete_vault()),
      ratchet_pq_identity_key: "held-pq-secret",
      ratchet_pq_identity_public: "held-pq-public",
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(1);
    expect((await server_vault()).ratchet_previous_keys).toContainEqual(
      expect.objectContaining({ ratchet_pq_identity_key: "held-pq-secret" }),
    );
  });

  it("keeps a seed-only post-quantum secret when it restores another set", async () => {
    const first = await complete_vault();

    await publish_from_first_client(first);
    await seed_signed_in_vault({
      ...first,
      ratchet_identity_key: "{}",
      ratchet_pq_identity_key: undefined,
      ratchet_pq_identity_public: undefined,
      ratchet_pq_identity_seed: "other-pq-seed",
    });

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(saved.ratchet_identity_key).toBe(first.ratchet_identity_key);
    expect(saved.ratchet_pq_identity_seed).toBe("existing-pq-seed");
    expect(saved.ratchet_previous_keys).toContainEqual(
      expect.objectContaining({ ratchet_pq_identity_seed: "other-pq-seed" }),
    );
  });

  it("opens an earlier hybrid message after it replaces an incomplete set", async () => {
    const identity_jwk = JSON.stringify({
      kty: "EC",
      crv: "P-256",
      d: vectors.recipient_p256_private_scalar_b64
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, ""),
    });

    for (const identity_public of [
      vectors.recipient_p256_public_sec1_b64,
      undefined,
    ]) {
      reset_server();
      await seed_signed_in_vault({
        ...(await complete_vault()),
        ratchet_identity_key: identity_jwk,
        ratchet_identity_public: identity_public,
        ratchet_signed_prekey: undefined,
        ratchet_signed_prekey_public: undefined,
        ratchet_pq_identity_key:
          vectors.recipient_ml_kem768_decapsulation_key_b64,
        ratchet_pq_identity_public: undefined,
        ratchet_pq_identity_seed: undefined,
      });

      expect(await ensure_ratchet_keys()).toBe(true);

      const saved = await server_vault();

      expect(saved.ratchet_pq_identity_key).toBe("added-pq-secret");
      expect(saved.ratchet_previous_keys).toContainEqual(
        expect.objectContaining({
          ratchet_identity_key: identity_jwk,
          ratchet_identity_public: vectors.recipient_p256_public_sec1_b64,
          ratchet_pq_identity_key:
            vectors.recipient_ml_kem768_decapsulation_key_b64,
        }),
      );

      h.state.vault = {
        ...saved,
        ...(await complete_vault()),
        ratchet_previous_keys: saved.ratchet_previous_keys,
      };

      expect(
        await decrypt_mail_envelope(
          vectors.pq_hybrid.envelope_b64,
          vectors.pq_hybrid.nonce_b64,
        ),
      ).toMatchObject(JSON.parse(vectors.plaintext_utf8));
    }
  });

  it("creates an identity when no saved copy matches", async () => {
    const unsaved = await complete_vault();

    await publish_from_first_client(unsaved);
    h.history = [];
    await seed_signed_in_vault(without_identity(unsaved));

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.identity_regenerations).toBe(1);
    expect((await server_vault()).ratchet_identity_public).toBe(
      "regenerated-identity-public",
    );
  });

  it("never takes a published identity it holds no private key for", async () => {
    const own = await complete_vault();
    const foreign = await complete_vault();

    await publish_from_first_client(own);
    h.published = {
      ...h.published!,
      kem_identity_key: foreign.ratchet_identity_public!,
    };
    await seed_signed_in_vault(without_identity(own));

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(h.identity_regenerations).toBe(1);
    expect(saved.ratchet_identity_public).toBe("regenerated-identity-public");
    expect(saved.ratchet_previous_keys ?? []).toHaveLength(0);
  });

  it("rejects a history entry whose public key does not match", async () => {
    const own = await complete_vault();
    const foreign = await complete_vault();

    await publish_from_first_client({
      ...own,
      ratchet_identity_public: foreign.ratchet_identity_public,
    });
    await seed_signed_in_vault(without_identity(own));

    expect(await ensure_ratchet_keys()).toBe(true);
    expect((await server_vault()).ratchet_identity_public).not.toBe(
      foreign.ratchet_identity_public,
    );
  });

  for (const unreachable of [
    "history_reachable",
    "published_reachable",
  ] as const) {
    it(`waits when ${unreachable} is false`, async () => {
      const first = await complete_vault();

      await publish_from_first_client(first);
      await seed_signed_in_vault(without_identity(first));
      h[unreachable] = false;

      expect(await ensure_ratchet_keys()).toBe(false);
      expect(h.identity_regenerations).toBe(0);
      expect(h.put_calls).toHaveLength(0);

      h[unreachable] = true;
      expect(await ensure_ratchet_keys()).toBe(false);

      await after_minutes(2, async () =>
        expect(await ensure_ratchet_keys()).toBe(true),
      );
      expect((await server_vault()).ratchet_identity_public).toBe(
        first.ratchet_identity_public,
      );
    });
  }
});

describe("a vault that lost the seed of its post-quantum key", () => {
  beforeEach(reset_server);

  it("keeps the replaced post-quantum secret when the vault has no seed for it", async () => {
    const vault = {
      ...(await complete_vault()),
      ratchet_pq_identity_seed: undefined,
    };

    await seed_signed_in_vault(vault);
    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await server_vault();

    expect(saved.ratchet_identity_public).toBe(vault.ratchet_identity_public);
    expect(saved.ratchet_pq_identity_key).toBe("added-pq-secret");
    expect(saved.ratchet_previous_keys).toHaveLength(1);
    expect(saved.ratchet_previous_keys![0]).toMatchObject({
      ratchet_identity_public: vault.ratchet_identity_public,
      ratchet_pq_identity_key: "existing-pq-secret",
    });
  });
});

describe("a repair after a report the server could not verify", () => {
  const settle = () => new Promise((resolve) => setTimeout(resolve, 300));
  const sign_in = async (wait_ms: number) => {
    vi.useFakeTimers({ now: Date.now() + wait_ms, toFake: ["Date"] });
    try {
      await ensure_ratchet_keys();
      await settle();
    } finally {
      vi.useRealTimers();
    }
  };

  beforeEach(() => {
    reset_server();
    h.reports = 0;
    h.upload_works = true;
  });

  it("repeats the repair after a wait when the upload failed", async () => {
    await seed_signed_in_vault(await complete_vault());
    await sign_in(0);

    h.reports = 0;
    localStorage.removeItem("astermail_envelope_capability_reported_user-A");
    h.upload_works = false;
    await sign_in(0);
    await sign_in(60_000);
    expect(h.reports).toBe(1);

    h.upload_works = true;
    await sign_in(11 * 60_000);
    expect(h.reports).toBe(2);
    await sign_in(30 * 60_000);
    expect(h.reports).toBe(2);
  });
});
