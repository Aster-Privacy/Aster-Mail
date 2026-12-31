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

import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

import { encrypt_vault, decrypt_vault } from "./key_manager";
import {
  open_recovery_lane,
  seal_recovery_lane,
} from "./ratchet_recovery_lane";
import { merge_ratchet_key_history } from "./ratchet_key_continuity";
import { merge_vault_for_write } from "./vault_cas_write";

const h = vi.hoisted(() => ({
  state: {
    vault: null as EncryptedVault | null,
    passphrase: null as string | null,
  },
  server: null as { encrypted_vault: string; vault_nonce: string } | null,
  get_failure: null as { error: string; code: string } | null,
  put_fails: false,
  put_calls: 0,
  identity_regenerations: 0,
  uploaded: [] as EncryptedVault[],
  reports: [] as Promise<unknown>[],
  concurrent_save: null as { encrypted_vault: string; vault_nonce: string } | null,
}));

vi.mock("./handshake_keys/own_version_report", () => ({
  track_own_report: (report: Promise<unknown>) => {
    h.reports.push(report);
  },
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "owner-user",
  publish_owner_is_current: async () => true,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_account_epoch: () => 0,
  is_vault_owned_by: () => true,
  get_vault_owner_id: () => null,
  get_vault_from_memory: () => h.state.vault,
  get_passphrase_from_memory: () => h.state.passphrase,
  store_vault_in_memory: async (vault: EncryptedVault) => {
    h.state.vault = vault;
  },
}));

vi.mock("./ratchet_manager", async () => {
  const keys =
    await vi.importActual<typeof import("./ratchet_keys")>("./ratchet_keys");

  return {
    generate_ratchet_keys: keys.generate_ratchet_keys,
    generate_pq_identity_keys: keys.generate_pq_identity_keys,
    derive_pq_identity_from_seed: keys.derive_pq_identity_from_seed,
  };
});

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "user-A", email: "user-a@example.test" },
  }),
}));

vi.mock("./ratchet_prekey_bundle", () => ({
  upload_prekey_bundle_result: async (vault: EncryptedVault) => {
    h.uploaded.push(vault);

    return { ok: true };
  },
}));

vi.mock("../api/client", () => ({
  api_client: {
    put: async (
      url: string,
      body: { encrypted_vault: string; vault_nonce: string },
    ) => {
      if (!url.includes("/keys/vault")) return {};

      h.put_calls++;

      if (h.put_fails) return { error: "Conflict", code: "CONFLICT" };

      if (h.concurrent_save) {
        h.server = h.concurrent_save;
        h.concurrent_save = null;

        return { error: "Conflict", code: "CONFLICT" };
      }

      h.server = {
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
      };

      return {};
    },
    post: async () => ({ data: {} }),
    get: async (url: string) => {
      if (!url.includes("/keys/vault")) {
        return { error: "Resource not found", code: "NOT_FOUND" };
      }

      if (h.get_failure) return h.get_failure;

      if (!h.server) return { error: "Resource not found", code: "NOT_FOUND" };

      return { data: h.server };
    },
  },
}));

import { ensure_ratchet_keys } from "./ensure_ratchet_keys";

const PASSWORD = "account-password";

const bytes = (value: string) =>
  Uint8Array.from(atob(value), (char) => char.charCodeAt(0));

async function classical_vault(): Promise<EncryptedVault> {
  const keys = await (
    await vi.importActual<typeof import("./ratchet_keys")>("./ratchet_keys")
  ).generate_ratchet_keys();

  return {
    identity_key: "identity-A",
    signed_prekey: "signed-prekey",
    signed_prekey_private: "signed-prekey-private",
    recovery_codes: ["code-one"],
    ratchet_identity_key: keys!.identity_jwk,
    ratchet_identity_public: keys!.identity_public,
    ratchet_signed_prekey: keys!.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys!.signed_prekey_public,
    ratchet_previous_keys: [],
  };
}

async function sign_in(vault: EncryptedVault): Promise<void> {
  const cached = await encrypt_vault(vault, PASSWORD);

  localStorage.setItem(
    "astermail_encrypted_vault_user-A",
    cached.encrypted_vault,
  );
  localStorage.setItem("astermail_vault_nonce_user-A", cached.vault_nonce);
  h.server = await encrypt_vault(vault, PASSWORD);
  h.state.vault = vault;
  h.state.passphrase = PASSWORD;
}

async function saved_vault(): Promise<EncryptedVault> {
  return decrypt_vault(
    h.server!.encrypted_vault,
    h.server!.vault_nonce,
    PASSWORD,
  );
}

function expect_message_to_open(
  published: EncryptedVault,
  saved: EncryptedVault,
): void {
  const sent = ml_kem768.encapsulate(
    bytes(published.ratchet_pq_identity_public!),
  );

  expect(
    ml_kem768.decapsulate(
      sent.cipherText,
      bytes(saved.ratchet_pq_identity_key!),
    ),
  ).toEqual(sent.sharedSecret);
}

beforeEach(() => {
  h.server = null;
  h.get_failure = null;
  h.put_fails = false;
  h.put_calls = 0;
  h.concurrent_save = null;
  h.uploaded.length = 0;
  h.state.vault = null;
  h.state.passphrase = null;
  localStorage.clear();
});

afterEach(async () => {
  await Promise.allSettled(h.reports.splice(0));
});

describe("vault without a complete post-quantum identity", () => {
  it("saves a new one before publishing a bundle that covers it", async () => {
    const vault = await classical_vault();

    await sign_in(vault);

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.uploaded).toHaveLength(1);
    expect(h.uploaded[0].ratchet_identity_public).toBe(
      vault.ratchet_identity_public,
    );
    expect_message_to_open(h.uploaded[0], await saved_vault());
  });

  it("publishes the public key derived from a stored seed", async () => {
    const keys = await (
      await vi.importActual<typeof import("./ratchet_keys")>("./ratchet_keys")
    ).generate_pq_identity_keys();

    await sign_in({
      ...(await classical_vault()),
      ratchet_pq_identity_seed: keys.pq_identity_seed,
    });

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.uploaded).toHaveLength(1);
    expect(h.uploaded[0].ratchet_pq_identity_public).toBe(
      keys.pq_identity_public,
    );
    expect_message_to_open(h.uploaded[0], await saved_vault());
  });

  it("publishes nothing when the vault cannot be saved", async () => {
    await sign_in(await classical_vault());
    h.put_fails = true;

    expect(await ensure_ratchet_keys()).toBe(false);
    expect(h.put_calls).toBeGreaterThan(0);
    expect(h.uploaded).toHaveLength(0);
  });

  it("still opens a message sealed to a replaced private key", async () => {
    const actual =
      await vi.importActual<typeof import("./ratchet_keys")>("./ratchet_keys");
    const sender = await actual.generate_ratchet_keys();
    const older = ml_kem768.keygen(crypto.getRandomValues(new Uint8Array(64)));
    const older_public = btoa(String.fromCharCode(...older.publicKey));
    const vault = {
      ...(await classical_vault()),
      ratchet_pq_identity_key: btoa(String.fromCharCode(...older.secretKey)),
    };
    const transcript = {
      dh_public: sender!.signed_prekey_public,
      previous_chain_length: 0,
      message_number: 0,
      nonce: "bm9uY2Vub25jZW5vbmNl",
      sent_at: 1_700_000_000_000,
    };
    const sealed = await seal_recovery_lane(
      "a later message",
      "conversation",
      sender!.identity_public,
      {
        identity_public: vault.ratchet_identity_public!,
        pq_identity_public: older_public,
      },
      sender!.identity_jwk,
      transcript,
    );

    await sign_in(vault);

    expect(await ensure_ratchet_keys()).toBe(true);

    const kept = (await saved_vault()).ratchet_previous_keys!.find(
      (set) => set.ratchet_pq_identity_key === vault.ratchet_pq_identity_key,
    )!;

    expect(kept.ratchet_pq_identity_public).toBe(older_public);
    expect(
      await open_recovery_lane(
        sealed,
        "conversation",
        sender!.identity_public,
        {
          identity_jwk: kept.ratchet_identity_key,
          identity_public: kept.ratchet_identity_public,
          pq_identity_secret: kept.ratchet_pq_identity_key,
        },
        kept.ratchet_pq_identity_public!,
        transcript,
      ),
    ).toBe("a later message");
  });

  it("keeps a private key it replaces", async () => {
    await sign_in({
      ...(await classical_vault()),
      ratchet_pq_identity_key: "older-private-key",
    });

    expect(await ensure_ratchet_keys()).toBe(true);

    const saved = await saved_vault();

    expect(
      saved.ratchet_previous_keys?.map((set) => set.ratchet_pq_identity_key),
    ).toContain("older-private-key");
    expect_message_to_open(h.uploaded[0], saved);
  });

  const stored_set = async (
    label: string,
  ): Promise<NonNullable<EncryptedVault["ratchet_previous_keys"]>[number]> => {
    const vault = await classical_vault();

    return {
      ratchet_identity_key: vault.ratchet_identity_key!,
      ratchet_identity_public: vault.ratchet_identity_public!,
      ratchet_signed_prekey: vault.ratchet_signed_prekey!,
      ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public!,
      ratchet_pq_identity_seed: label,
    };
  };

  it("saves replaced keys that only this device held", async () => {
    const vault = await classical_vault();
    const local_only = await stored_set("local-only");

    await sign_in(vault);
    h.state.vault = { ...vault, ratchet_previous_keys: [local_only] };

    expect(await ensure_ratchet_keys()).toBe(true);
    expect((await saved_vault()).ratchet_previous_keys).toContainEqual(
      local_only,
    );
  });

  it("keeps replaced keys that another device saved during a write", async () => {
    const vault = await classical_vault();
    const elsewhere = await stored_set("elsewhere");
    const local = await stored_set("local");

    const merged = merge_vault_for_write(
      { ...vault, ratchet_previous_keys: [elsewhere] },
      vault,
      { ...vault, ratchet_previous_keys: [local] },
    );

    expect(merged.ratchet_previous_keys).toEqual([elsewhere, local]);
  });

  it("keeps the key another device published while this one was saving", async () => {
    const actual =
      await vi.importActual<typeof import("./ratchet_keys")>("./ratchet_keys");
    const other = await actual.generate_pq_identity_keys();
    const vault = await classical_vault();
    const other_vault = {
      ...vault,
      ratchet_pq_identity_key: other.pq_identity_secret,
      ratchet_pq_identity_public: other.pq_identity_public,
      ratchet_pq_identity_seed: other.pq_identity_seed,
    };

    await sign_in(vault);
    h.concurrent_save = await encrypt_vault(other_vault, PASSWORD);

    expect(await ensure_ratchet_keys()).toBe(true);
    expect(h.put_calls).toBe(2);

    const saved = await saved_vault();

    expect(saved.ratchet_pq_identity_key).not.toBe(other.pq_identity_secret);
    expect(
      saved.ratchet_previous_keys?.map((set) => set.ratchet_pq_identity_key),
    ).toEqual([other.pq_identity_secret]);
  });

  it("keeps an overwritten signed prekey once without making it current", async () => {
    const vault = await classical_vault();
    const theirs = await stored_set("theirs");
    const server = {
      ...vault,
      ratchet_signed_prekey: theirs.ratchet_signed_prekey,
      ratchet_signed_prekey_public: theirs.ratchet_signed_prekey_public,
    };
    const mine = await stored_set("mine");
    const next = {
      ...vault,
      ratchet_signed_prekey: mine.ratchet_signed_prekey,
      ratchet_signed_prekey_public: mine.ratchet_signed_prekey_public,
    };

    const merged = merge_vault_for_write(server, vault, next);
    const again = merge_vault_for_write(merged, vault, next);

    expect(again.ratchet_signed_prekey).toBe(next.ratchet_signed_prekey);
    expect(
      again.ratchet_previous_keys?.map((set) => set.ratchet_signed_prekey),
    ).toEqual([server.ratchet_signed_prekey]);
  });

  it("keeps a set without a signed prekey that holds its own private key", async () => {
    const full = await stored_set("full");
    const lone = {
      ...full,
      ratchet_signed_prekey: "",
      ratchet_signed_prekey_public: "",
      ratchet_pq_identity_seed: "lone",
    };
    const repeated = { ...lone, ratchet_pq_identity_seed: "full" };

    expect(merge_ratchet_key_history(null, [full, lone, repeated])).toEqual([
      full,
      lone,
    ]);
  });

  it("never merges two stored seeds that have no public key", async () => {
    const vault = await classical_vault();
    const stored = (seed: string) => ({
      ratchet_identity_key: vault.ratchet_identity_key!,
      ratchet_identity_public: vault.ratchet_identity_public!,
      ratchet_signed_prekey: vault.ratchet_signed_prekey!,
      ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public!,
      ratchet_pq_identity_seed: seed,
    });

    const merged = merge_ratchet_key_history(null, [
      stored("first-seed"),
      stored("second-seed"),
    ]);

    expect(merged.map((set) => set.ratchet_pq_identity_seed)).toEqual([
      "first-seed",
      "second-seed",
    ]);
  });
});
