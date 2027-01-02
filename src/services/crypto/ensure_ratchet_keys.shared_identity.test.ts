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

const h = vi.hoisted(() => ({
  vault: null as EncryptedVault | null,
  passphrase: null as string | null,
  account_id: "user-A",
  switch_account_on_generate: false,
  switch_account_on_store: false,
  generate_gate: null as Promise<void> | null,
  cleared: [] as Array<string | null>,
  server: null as { encrypted_vault: string; vault_nonce: string } | null,
  uploads: [] as EncryptedVault[],
  written: [] as EncryptedVault[],
  generated: 0,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  get_vault_owner_id: () => h.account_id,
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => h.passphrase,
  store_vault_in_memory: async (vault: EncryptedVault) => {
    h.vault = vault;

    if (h.switch_account_on_store) h.account_id = "user-B";
  },
}));

vi.mock("./ratchet_state_store", async (original) => ({
  ...(await original<typeof import("./ratchet_state_store")>()),
  clear_all_ratchet_states: async (account_id?: string) => {
    h.cleared.push(account_id ?? null);
  },
}));

vi.mock("./ratchet_manager", () => ({
  generate_ratchet_keys: async () => {
    h.generated++;

    if (h.switch_account_on_generate) h.account_id = "user-B";
    if (h.generate_gate) await h.generate_gate;

    return {
      identity_jwk: "ik-new",
      identity_public: "ipub-new",
      signed_prekey_jwk: "spk-new",
      signed_prekey_public: "spkpub-new",
      pq_identity_secret: "pq-new",
      pq_identity_public: "pqpub-new",
      pq_identity_seed: "seed-new",
    };
  },
  generate_pq_identity_keys: async () => {
    throw new Error("unexpected post-quantum only generation");
  },
  derive_pq_identity_from_seed: () => null,
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle_result: async (vault: EncryptedVault) => {
    h.uploads.push(vault);

    return { ok: true };
  },
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => h.account_id,
  publish_owner_is_current: async () => h.account_id === "user-A",
}));

vi.mock("./envelope_capability", () => ({
  report_envelope_capability_if_due: async () => undefined,
}));

vi.mock("./ratchet_lane_key_store", () => ({
  ensure_lane_key_current: async () => undefined,
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({
    user: { id: h.account_id, email: "user-a@example.test" },
  }),
}));

vi.mock("../api/client", () => ({
  api_client: {
    put: async (
      url: string,
      body: { encrypted_vault: string; vault_nonce: string },
    ) => {
      if (!url.includes("/keys/vault")) return {};

      const { decrypt_vault: open } = await import("./key_manager");

      h.written.push(
        await open(body.encrypted_vault, body.vault_nonce, h.passphrase!),
      );
      h.server = {
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
      };

      return {};
    },
    post: async () => ({ data: {} }),
    get: async (url: string) => {
      if (url.includes("/keys/vault") && h.server) return { data: h.server };

      return { error: "Resource not found", code: "NOT_FOUND" };
    },
  },
}));

import {
  ensure_ratchet_keys,
  rotate_shared_ratchet_identity,
} from "./ensure_ratchet_keys";

const PASSWORD = "account-password";

function shared_vault(): EncryptedVault {
  return {
    identity_key: "identity-A",
    signed_prekey: "sp",
    signed_prekey_private: "spp",
    recovery_codes: [],
    ratchet_identity_key: "ik-shared",
    ratchet_identity_public: "ipub-shared",
    ratchet_signed_prekey: "spk-shared",
    ratchet_signed_prekey_public: "spkpub-shared",
    ratchet_pq_identity_key: "pq-shared",
    ratchet_pq_identity_public: "pqpub-shared",
    ratchet_pq_identity_seed: "seed-shared",
    ratchet_regen_v4_done: true,
  };
}

beforeEach(async () => {
  localStorage.clear();
  localStorage.setItem("astermail_ratchet_regen_v4", "1");
  h.passphrase = PASSWORD;
  h.account_id = "user-A";
  h.switch_account_on_generate = false;
  h.switch_account_on_store = false;
  h.generate_gate = null;
  h.cleared = [];
  h.uploads = [];
  h.written = [];
  h.generated = 0;
  h.vault = shared_vault();

  const sealed = await encrypt_vault(h.vault, PASSWORD);

  h.server = sealed;
  localStorage.setItem(
    "astermail_encrypted_vault_user-A",
    sealed.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-A", sealed.vault_nonce);
});

describe("rotate_shared_ratchet_identity", () => {
  it("publishes a new identity and keeps the shared one for old mail", async () => {
    await expect(rotate_shared_ratchet_identity()).resolves.toBe(true);

    expect(h.generated).toBe(1);
    expect(h.uploads).toHaveLength(1);
    expect(h.uploads[0].ratchet_identity_public).toBe("ipub-new");

    const stored = await decrypt_vault(
      h.server!.encrypted_vault,
      h.server!.vault_nonce,
      PASSWORD,
    );

    expect(stored.ratchet_identity_public).toBe("ipub-new");
    expect(stored.ratchet_previous_keys?.[0]).toMatchObject({
      ratchet_identity_key: "ik-shared",
      ratchet_identity_public: "ipub-shared",
      ratchet_signed_prekey: "spk-shared",
      ratchet_pq_identity_key: "pq-shared",
    });
  });

  it.each([
    [95, true],
    [132, true],
    [145, false],
  ])(
    "with a set only on this device and %i stored sets, rotating gives %s",
    async (count, fits) => {
      const key_set = (name: string) => ({
        ratchet_identity_key: name.padEnd(5500, "."),
        ratchet_identity_public: `${name}-public`,
        ratchet_signed_prekey: `${name}-prekey`,
        ratchet_signed_prekey_public: `${name}-prekey-public`,
      });
      const held = Array.from({ length: count }, (_, i) =>
        key_set(`held-${i}`),
      );
      const sets = [...held, key_set("device")];

      h.server = await encrypt_vault(
        { ...shared_vault(), ratchet_previous_keys: held },
        PASSWORD,
      );
      localStorage.setItem(
        "astermail_encrypted_vault_user-A",
        h.server.encrypted_vault,
      );
      localStorage.setItem(
        "astermail_vault_nonce_user-A",
        h.server.vault_nonce,
      );
      h.vault = { ...shared_vault(), ratchet_previous_keys: sets };

      await expect(rotate_shared_ratchet_identity()).resolves.toBe(fits);

      const publics = (h.written[0]?.ratchet_previous_keys ?? []).map(
        (set) => set.ratchet_identity_public,
      );

      expect(publics.sort()).toEqual(
        fits
          ? [
              "ipub-shared",
              ...sets.map((set) => set.ratchet_identity_public),
            ].sort()
          : [],
      );
    },
    30_000,
  );

  it.each([87, 95])(
    "keeps %i stored sets and the shared one",
    async (count) => {
      const held = Array.from({ length: count }, (_, i) => ({
        ratchet_identity_key: `held-${i}`.padEnd(5500, "."),
        ratchet_identity_public: `held-${i}-public`,
        ratchet_signed_prekey: `held-${i}-prekey`,
        ratchet_signed_prekey_public: `held-${i}-prekey-public`,
      }));

      h.vault = { ...shared_vault(), ratchet_previous_keys: held };
      h.server = await encrypt_vault(h.vault, PASSWORD);
      localStorage.setItem(
        "astermail_encrypted_vault_user-A",
        h.server.encrypted_vault,
      );
      localStorage.setItem(
        "astermail_vault_nonce_user-A",
        h.server.vault_nonce,
      );

      await expect(rotate_shared_ratchet_identity()).resolves.toBe(true);

      expect(h.written).toHaveLength(1);
      expect(h.written[0].ratchet_identity_public).toBe("ipub-new");
      expect(
        new Set(
          h.written[0].ratchet_previous_keys?.map(
            (set) => set.ratchet_identity_public,
          ),
        ),
      ).toEqual(
        new Set([
          "ipub-shared",
          ...held.map((set) => set.ratchet_identity_public),
        ]),
      );
    },
  );

  it("writes and publishes nothing when the account changes mid-rotation", async () => {
    h.switch_account_on_generate = true;

    await expect(rotate_shared_ratchet_identity()).resolves.toBe(false);

    expect(h.written).toHaveLength(0);
    expect(h.uploads).toHaveLength(0);
  });

  it("does nothing without the account passphrase", async () => {
    h.passphrase = null;

    await expect(rotate_shared_ratchet_identity()).resolves.toBe(false);

    expect(h.generated).toBe(0);
    expect(h.uploads).toHaveLength(0);
  });
});

async function open_second_account(): Promise<void> {
  const vault = { ...shared_vault(), identity_key: "identity-B" };
  const sealed = await encrypt_vault(vault, PASSWORD);

  localStorage.setItem(
    "astermail_encrypted_vault_user-B",
    sealed.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-B", sealed.vault_nonce);
  h.server = sealed;
  h.vault = vault;
  h.account_id = "user-B";
}

function hold_generation(): () => void {
  let release = () => {};

  h.generate_gate = new Promise<void>((resolve) => {
    release = resolve;
  });

  return () => {
    h.generate_gate = null;
    release();
  };
}

describe("key setup across accounts", () => {
  it("shares one run between callers of the same account", async () => {
    const results = await Promise.all([
      ensure_ratchet_keys(),
      ensure_ratchet_keys(),
    ]);

    expect(results).toEqual([true, true]);
    expect(h.generated).toBe(1);
  });

  it("runs its own check for an account opened during another one's run", async () => {
    const release = hold_generation();
    const first = ensure_ratchet_keys();

    await vi.waitFor(() => expect(h.generated).toBe(1));
    await open_second_account();

    const second = ensure_ratchet_keys();

    release();

    await expect(first).resolves.toBe(false);
    await expect(second).resolves.toBe(true);
    expect(h.uploads.map((vault) => vault.identity_key)).toEqual([
      "identity-B",
    ]);
  });

  it("does not rotate the keys of an account opened while it waited", async () => {
    const release = hold_generation();
    const first = ensure_ratchet_keys();

    await vi.waitFor(() => expect(h.generated).toBe(1));

    const rotation = rotate_shared_ratchet_identity();

    await open_second_account();
    release();

    await expect(first).resolves.toBe(false);
    await expect(rotation).resolves.toBe(false);
    expect(h.generated).toBe(1);
    expect(h.uploads).toHaveLength(0);
  });

  it("clears the conversation state of the open account after new keys", async () => {
    await expect(rotate_shared_ratchet_identity()).resolves.toBe(true);

    expect(h.cleared).toEqual([null]);
  });

  it("clears only its own conversation state when the account changes after the save", async () => {
    h.switch_account_on_store = true;

    await rotate_shared_ratchet_identity();

    expect(h.cleared).toEqual(["user-A"]);
  });
});
