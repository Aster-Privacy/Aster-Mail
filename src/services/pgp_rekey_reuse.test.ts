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

import * as openpgp from "openpgp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type PublishMode =
  | "accept"
  | "refuse"
  | "lost"
  | "step_up"
  | "step_up_once"
  | "wrong_password"
  | "reject_key";

const state: {
  owner: string;
  memory: EncryptedVault | null;
  server: EncryptedVault;
  publish: PublishMode;
  accepted: string[];
  requested: string[];
  writes: unknown[][];
  fail_write_at: number | null;
  before_write: (() => void) | null;
  drop_on_write: boolean;
  freshness: "adopted" | "current" | "unverified";
  proofs: unknown[];
  prompts: { purpose: string; writes: number }[];
  answers: ("submit" | "decline")[];
} = {
  owner: "user-1",
  memory: null,
  server: {} as EncryptedVault,
  publish: "accept",
  accepted: [],
  requested: [],
  writes: [],
  fail_write_at: null,
  before_write: null,
  drop_on_write: false,
  freshness: "adopted",
  proofs: [],
  prompts: [],
  answers: [],
};

const PASSPHRASE = "correct horse battery staple";
const EMAIL = "user@example.com";

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: state.owner } }),
  get_current_account_id: async () => state.owner,
}));

vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => false,
  with_session_password: async () => null,
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_vault_from_memory: () => state.memory,
  get_raw_passphrase_from_memory: () => PASSPHRASE,
  get_vault_owner_id: () => state.owner,
  store_vault_in_memory: async (vault: EncryptedVault) => {
    state.memory = vault;
  },
}));

vi.mock("@/services/crypto/key_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  encrypt_vault: async () => ({ encrypted_vault: "sealed", vault_nonce: "n" }),
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  sync_vault_with_server: async () => {
    if (state.freshness === "adopted") {
      state.memory = structuredClone(state.server);
    }

    return { status: state.freshness, vault: state.memory };
  },
}));

vi.mock("@/services/crypto/ratchet_manager", () => ({
  upload_prekey_bundle: async () => undefined,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => {
      const current = state.accepted.at(-1);

      return current
        ? { data: { public_key_armored: current } }
        : { error: "missing", code: "NOT_FOUND" };
    },
  },
}));

vi.mock("@/services/api/key_rotation", () => ({
  update_vault: async (...args: unknown[]) => {
    state.writes.push(args);
    if (state.fail_write_at === state.writes.length) {
      throw new Error("offline");
    }
    state.before_write?.();
    state.before_write = null;

    const { merge_vault_for_write } =
      await import("@/services/crypto/vault_cas_write");
    const merged = merge_vault_for_write(
      structuredClone(state.server),
      args[6] as EncryptedVault,
      args[5] as EncryptedVault,
    );

    if (state.drop_on_write) merged.previous_keys = [];
    state.server = structuredClone(merged);
    state.memory = merged;

    return { success: true, vault: merged };
  },
  republish_pgp_key: async (
    data: { public_key_armored: string; fingerprint: string },
    proof: unknown,
  ) => {
    state.requested.push(data.fingerprint);
    state.proofs.push(proof);
    if (state.publish === "refuse")
      return { error: "unavailable", status: 503 };
    if (state.publish === "reject_key")
      return { error: "rejected", code: "INVALID_KEY", status: 422 };
    if (state.publish === "step_up_once") {
      state.publish = "accept";

      return { error: "confirm", code: "STEP_UP_REQUIRED", status: 403 };
    }
    if (state.publish === "step_up") {
      return { error: "confirm", code: "STEP_UP_REQUIRED", status: 403 };
    }
    if (state.publish === "wrong_password") {
      return {
        error: "confirm",
        code: proof ? "INVALID_CREDENTIALS" : "STEP_UP_REQUIRED",
        status: proof ? 401 : 403,
      };
    }
    state.accepted.push(data.public_key_armored);
    if (state.publish === "lost") return { error: "network" };

    return { data: { success: true, fingerprint: data.fingerprint } };
  },
}));

import * as rekey_service from "./pgp_rekey_service";

import {
  pending_key_publish_jobs,
  register_key_publish_prompt,
} from "@/services/crypto/key_publish_step_up";
import { MAX_PREVIOUS_KEYS } from "@/services/crypto/identity_key_materials";
import { merge_vault_for_write } from "@/services/crypto/vault_cas_write";

async function make_key(
  email = EMAIL,
  passphrase: string | undefined = PASSPHRASE,
): Promise<{ secret: string; fingerprint: string }> {
  const generated = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "User", email }],
    passphrase,
    format: "armored",
  });
  const key = await openpgp.readKey({ armoredKey: generated.publicKey });

  return {
    secret: generated.privateKey,
    fingerprint: key.getFingerprint().toUpperCase(),
  };
}

async function make_dated_key(
  offset_ms: number,
): Promise<{ secret: string; public_key: string; fingerprint: string }> {
  const generated = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "User", email: EMAIL }],
    passphrase: PASSPHRASE,
    date: new Date(Date.now() + offset_ms),
    format: "armored",
  });
  const key = await openpgp.readKey({ armoredKey: generated.publicKey });

  return {
    secret: generated.privateKey,
    public_key: generated.publicKey,
    fingerprint: key.getFingerprint().toUpperCase(),
  };
}

function vault_with(
  previous_keys: string[],
  pending_rekey_fingerprint?: string,
): EncryptedVault {
  return {
    identity_key: "IDENTITY",
    previous_keys,
    signed_prekey: "",
    signed_prekey_private: "",
    recovery_codes: [],
    ...(pending_rekey_fingerprint ? { pending_rekey_fingerprint } : {}),
  } as EncryptedVault;
}

function pending(): unknown {
  return (state.server as unknown as Record<string, unknown>)
    .pending_rekey_fingerprint;
}

async function fingerprints_held(): Promise<string[]> {
  const held: string[] = [];

  for (const armored of state.server.previous_keys ?? []) {
    try {
      const key = await openpgp.readPrivateKey({ armoredKey: armored });

      held.push(key.getFingerprint().toUpperCase());
    } catch {
      continue;
    }
  }

  return held;
}

function rekey(email = EMAIL): Promise<boolean> {
  return rekey_service.rekey_pgp_if_needed(email, "User");
}

let unregister_prompt: () => void = () => undefined;

function install_prompt(): void {
  unregister_prompt = register_key_publish_prompt(async (purpose, submit) => {
    state.prompts.push({ purpose, writes: state.writes.length });
    for (;;) {
      if ((state.answers.shift() ?? "submit") === "decline") return;
      if (await submit({ password_hash: "hash-1" })) return;
    }
  });
}

afterEach(() => {
  unregister_prompt();
});

beforeEach(() => {
  install_prompt();
  state.proofs = [];
  state.prompts = [];
  state.answers = [];
  state.owner = "user-1";
  state.server = vault_with(["OLDER"]);
  state.memory = structuredClone(state.server);
  state.publish = "accept";
  state.accepted = [];
  state.requested = [];
  state.writes = [];
  state.fail_write_at = null;
  state.before_write = null;
  state.drop_on_write = false;
  state.freshness = "adopted";
});

describe("prepared renewal key", () => {
  it("keeps at most one extra entry over many refusals", async () => {
    state.publish = "refuse";

    for (let round = 0; round < 6; round++) expect(await rekey()).toBe(false);

    expect(state.server.previous_keys).toHaveLength(2);
    expect(state.server.previous_keys?.[1]).toBe("OLDER");
    expect(state.requested).toHaveLength(6);
    expect(new Set(state.requested).size).toBe(1);
    expect(pending()).toBe(state.requested[0]);
  });

  it("publishes the same prepared key once the server accepts", async () => {
    state.publish = "refuse";
    await rekey();
    await rekey();
    state.publish = "accept";

    expect(await rekey()).toBe(true);
    expect(new Set(state.requested).size).toBe(1);
    expect(await fingerprints_held()).toEqual([state.requested[0]]);
    expect(pending()).toBeUndefined();
    expect(state.memory).toEqual(state.server);
  });

  it("keeps the key when the answer was lost and settles on retry", async () => {
    state.publish = "lost";
    expect(await rekey()).toBe(false);
    state.publish = "accept";

    expect(await rekey()).toBe(true);
    expect(new Set(state.requested).size).toBe(1);
    expect(await fingerprints_held()).toEqual([state.requested[0]]);
    expect(pending()).toBeUndefined();
  });

  it("settles a lost answer without publishing again", async () => {
    state.publish = "lost";
    await rekey();
    const published = state.requested[0];

    expect(pending()).toBe(published);
    await rekey_service.settle_pending_rekey();

    expect(state.requested).toEqual([published]);
    expect(pending()).toBeUndefined();
    expect(await fingerprints_held()).toEqual([published]);
  });

  it("keeps the mark while no key or an older own key is published", async () => {
    const older = await make_dated_key(-60_000);

    state.server.previous_keys = [older.secret];
    state.publish = "refuse";
    await rekey();
    const marked = pending();

    expect(marked).toBeDefined();
    await rekey_service.settle_pending_rekey();
    expect(pending()).toBe(marked);

    state.accepted.push(older.public_key);
    await rekey_service.settle_pending_rekey();
    expect(pending()).toBe(marked);
    expect(state.writes).toHaveLength(1);
  });

  it("drops the mark when a key it does not hold is published", async () => {
    state.publish = "refuse";
    await rekey();
    const marked = pending() as string;
    const other = await make_dated_key(0);

    state.accepted.push(other.public_key);
    await rekey_service.settle_pending_rekey();

    expect(pending()).toBeUndefined();
    expect(await fingerprints_held()).toContain(marked);
  });

  it("drops the mark when a newer key of the account is published", async () => {
    state.publish = "refuse";
    await rekey();
    const marked = pending() as string;
    const newer = await make_dated_key(-60_000);

    state.server.previous_keys = [
      newer.secret,
      ...(state.server.previous_keys ?? []),
    ];
    state.accepted.push(newer.public_key);
    await rekey_service.settle_pending_rekey();

    expect(pending()).toBeUndefined();
    expect(await fingerprints_held()).toContain(marked);
  });

  it("does not republish a prepared key once another key is published", async () => {
    state.publish = "refuse";
    await rekey();
    const marked = pending() as string;
    const other = await make_dated_key(0);

    state.accepted.push(other.public_key);
    state.publish = "accept";

    expect(await rekey()).toBe(true);
    expect(state.requested.at(-1)).not.toBe(marked);
    expect(state.requested.at(-1)).not.toBe(other.fingerprint);
    expect(await fingerprints_held()).toContain(marked);
    expect(pending()).toBeUndefined();
  });

  it("keeps the mark when the published key carries other subkeys", async () => {
    state.publish = "refuse";
    await rekey();
    const marked = pending() as string;
    const own_secret = (state.server.previous_keys ?? []).find(
      (armored) => armored.includes("PGP PRIVATE KEY") && armored !== "OLDER",
    ) as string;
    const own = (
      await openpgp.readPrivateKey({ armoredKey: own_secret })
    ).toPublic();
    const other = await openpgp.readKey({
      armoredKey: (await make_dated_key(0)).public_key,
    });

    own.subkeys = other.subkeys;
    expect(own.getFingerprint().toUpperCase()).toBe(marked);
    state.accepted.push(own.armor());
    await rekey_service.settle_pending_rekey();

    expect(pending()).toBe(marked);
  });

  it("keeps the mark when the published key cannot be read", async () => {
    state.publish = "refuse";
    await rekey();
    const marked = pending();

    state.accepted.push("not a key");
    await rekey_service.settle_pending_rekey();

    expect(pending()).toBe(marked);
    expect(state.writes).toHaveLength(1);
  });

  it("stays successful when clearing the mark fails", async () => {
    state.fail_write_at = 2;

    expect(await rekey()).toBe(true);
    expect(pending()).toBe(state.requested[0]);
    expect(state.memory).toEqual(state.server);

    await rekey_service.settle_pending_rekey();
    expect(pending()).toBeUndefined();
    expect(await fingerprints_held()).toEqual([state.requested[0]]);
  });

  it("starts a new key for a renewal after a confirmed one", async () => {
    await rekey();
    await rekey();

    expect(new Set(state.requested).size).toBe(2);
    expect((await fingerprints_held()).sort()).toEqual(
      [...state.requested].sort(),
    );
  });

  it("does not publish when saving fails", async () => {
    state.fail_write_at = 1;

    expect(await rekey()).toBe(false);
    expect(state.requested).toEqual([]);
  });

  it("does not publish a key the saved vault does not hold", async () => {
    state.drop_on_write = true;

    expect(await rekey()).toBe(false);
    expect(state.requested).toEqual([]);
  });

  it("passes the account and the starting vault on every write", async () => {
    state.publish = "refuse";
    await rekey();
    await rekey();
    state.publish = "accept";
    await rekey();

    expect(state.writes).toHaveLength(4);
    for (const args of state.writes) {
      expect(args[3]).toBe("user-1");
      expect(args[6]).toBeTruthy();
    }
  });

  it("does nothing on an unverified vault", async () => {
    state.freshness = "unverified";
    state.memory = vault_with(["OLDER"], "AA");

    expect(await rekey()).toBe(false);
    await rekey_service.settle_pending_rekey();
    expect(state.writes).toEqual([]);
    expect(state.requested).toEqual([]);
  });
});

describe("prepared renewal key that does not qualify", () => {
  async function expect_new_key(vault: EncryptedVault, email = EMAIL) {
    const before = [...(vault.previous_keys ?? [])];
    const marked = (vault as unknown as Record<string, unknown>)
      .pending_rekey_fingerprint;

    state.server = vault;
    state.publish = "refuse";
    await rekey(email);

    expect(state.requested[0]).not.toBe(marked);
    expect(pending()).toBe(state.requested[0]);
    expect(state.server.previous_keys?.slice(1)).toEqual(before);
  }

  it("ignores a fingerprint with no secret in the vault", async () => {
    const held = await make_key();
    const foreign = await make_key();

    await expect_new_key(vault_with([held.secret], foreign.fingerprint));
  });

  it("ignores a key that another password locks", async () => {
    const locked = await make_key(EMAIL, "another password");

    await expect_new_key(vault_with([locked.secret], locked.fingerprint));
  });

  it("ignores a key stored without a lock", async () => {
    const unlocked = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ email: EMAIL }],
      format: "armored",
    });
    const key = await openpgp.readKey({ armoredKey: unlocked.publicKey });

    await expect_new_key(
      vault_with([unlocked.privateKey], key.getFingerprint().toUpperCase()),
    );
  });

  it("ignores a key for another address", async () => {
    const other = await make_key("other@example.com");

    await expect_new_key(vault_with([other.secret], other.fingerprint));
  });

  it("ignores an expired key", async () => {
    const expired = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ email: EMAIL }],
      passphrase: PASSPHRASE,
      date: new Date("2024-01-01T00:00:00Z"),
      keyExpirationTime: 3600,
      format: "armored",
    });
    const key = await openpgp.readKey({ armoredKey: expired.publicKey });

    await expect_new_key(
      vault_with([expired.privateKey], key.getFingerprint().toUpperCase()),
    );
  });
});

describe("full key list", () => {
  it("still publishes the prepared key", async () => {
    const prepared = await make_key();
    const filler = Array.from(
      { length: MAX_PREVIOUS_KEYS - 1 },
      (_, i) => `PRIOR_${i}`,
    );

    state.server = vault_with(
      [prepared.secret, ...filler],
      prepared.fingerprint,
    );

    expect(await rekey()).toBe(true);
    expect(state.requested).toEqual([prepared.fingerprint]);
    expect(state.server.previous_keys).toEqual([prepared.secret, ...filler]);
    expect(pending()).toBeUndefined();
  });

  it("keeps every key and publishes nothing without a prepared key", async () => {
    const full = Array.from(
      { length: MAX_PREVIOUS_KEYS },
      (_, i) => `PRIOR_${i}`,
    );

    state.server = vault_with(full);

    expect(await rekey()).toBe(false);
    expect(state.server.previous_keys).toEqual(full);
    expect(state.requested).toEqual([]);
    expect(state.writes).toEqual([]);
  });
});

describe("other writers", () => {
  it("adds one entry when another client dropped the mark", async () => {
    state.publish = "refuse";
    await rekey();
    delete (state.server as unknown as Record<string, unknown>)
      .pending_rekey_fingerprint;
    await rekey();
    await rekey();

    expect(new Set(state.requested).size).toBe(2);
    expect(await fingerprints_held()).toHaveLength(2);
  });

  it("keeps a key another device saved during the renewal", async () => {
    const other = await make_key();

    state.before_write = () => {
      state.server.previous_keys = [
        other.secret,
        ...(state.server.previous_keys ?? []),
      ];
    };

    expect(await rekey()).toBe(true);
    expect((await fingerprints_held()).sort()).toEqual(
      [other.fingerprint, state.requested[0]].sort(),
    );
    expect(state.server.previous_keys).toContain("OLDER");
  });

  it("does not carry one account's mark into another account", async () => {
    state.publish = "refuse";
    await rekey();
    const first = state.requested[0];

    state.owner = "user-2";
    state.server = vault_with([]);
    state.memory = structuredClone(state.server);
    await rekey();

    expect(state.requested[1]).not.toBe(first);
    expect(await fingerprints_held()).toEqual([state.requested[1]]);
  });

  it("does not publish after the account changed while saving", async () => {
    state.before_write = () => {
      state.owner = "user-2";
    };

    expect(await rekey()).toBe(false);
    expect(state.requested).toEqual([]);
  });

  it("still lets a writer remove a key both copies knew", () => {
    const merged = merge_vault_for_write(
      vault_with(["NEW_ON_SERVER", "A", "B"]),
      vault_with(["A", "B"]),
      vault_with(["C", "A"]),
    );

    expect(merged.previous_keys).toEqual(["NEW_ON_SERVER", "C", "A"]);
  });
});

describe("password confirmation for a renewal", () => {
  it("renews without a prompt while the server accepts the session", async () => {
    expect(await rekey()).toBe(true);
    expect(state.prompts).toEqual([]);
    expect(state.proofs).toEqual([undefined]);
  });

  it("asks once refused and publishes the same key with the proof", async () => {
    state.publish = "step_up_once";

    expect(await rekey()).toBe(true);
    expect(state.prompts).toEqual([{ purpose: "identity_renewal", writes: 1 }]);
    expect(state.proofs).toEqual([undefined, { password_hash: "hash-1" }]);
    expect(new Set(state.requested).size).toBe(1);
    expect(await fingerprints_held()).toEqual([state.requested[0]]);
    expect(pending()).toBeUndefined();
  });

  it("keeps the prepared key when the prompt is closed", async () => {
    state.publish = "step_up";
    state.answers = ["decline"];

    expect(await rekey()).toBe(false);
    expect(state.accepted).toEqual([]);
    expect(await fingerprints_held()).toEqual([state.requested[0]]);
    expect(pending()).toBe(state.requested[0]);
    expect(state.memory).toEqual(state.server);
  });

  it("asks again when the password is wrong", async () => {
    state.publish = "wrong_password";
    state.answers = ["submit", "submit", "decline"];

    expect(await rekey()).toBe(false);
    expect(state.answers).toEqual([]);
    expect(state.requested).toHaveLength(3);
    expect(new Set(state.requested).size).toBe(1);
  });

  it("does not touch another account signed in during the prompt", async () => {
    unregister_prompt();
    unregister_prompt = register_key_publish_prompt(
      async (_purpose, submit) => {
        state.owner = "user-2";
        state.publish = "accept";
        await submit({ password_hash: "hash-1" });
      },
    );
    state.publish = "step_up";

    expect(await rekey()).toBe(false);
    expect(state.requested).toHaveLength(1);
    expect(state.accepted).toEqual([]);
  });

  it("waits for the prompt once refused", async () => {
    unregister_prompt();
    state.publish = "step_up";

    expect(await rekey()).toBe(false);
    expect(pending_key_publish_jobs()).toEqual(["pgp_rekey"]);

    state.publish = "step_up_once";
    install_prompt();
    await vi.waitFor(() => expect(state.accepted).toHaveLength(1));
    expect(new Set(state.requested).size).toBe(1);
    expect(pending_key_publish_jobs()).toEqual([]);
  });

  it("signs at once with a key renewed on a device an hour slow", async () => {
    const from_fast_device = await make_dated_key(3_600_000);

    state.server = vault_with([from_fast_device.secret, "OLDER"]);

    expect(await rekey()).toBe(true);

    const renewed_secret = state.server.previous_keys?.[0] as string;
    const renewed = await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: renewed_secret }),
      passphrase: PASSPHRASE,
    });

    expect(renewed.getFingerprint().toUpperCase()).toBe(state.requested[0]);
    expect(renewed.getCreationTime().getTime()).toBeLessThanOrEqual(Date.now());

    const signed = await openpgp.sign({
      message: await openpgp.createMessage({ text: "renewed" }),
      signingKeys: renewed,
    });

    expect(signed).toContain("BEGIN PGP MESSAGE");
  });

  it("reuses the prepared key while a key from a fast device is published", async () => {
    const from_fast_device = await make_dated_key(3_600_000);

    state.server = vault_with([from_fast_device.secret, "OLDER"]);
    state.accepted.push(from_fast_device.public_key);
    state.publish = "refuse";
    await rekey();
    await rekey();

    expect(new Set(state.requested).size).toBe(1);
    expect(pending()).toBe(state.requested[0]);
    expect(state.server.previous_keys).toHaveLength(3);
  });

  it("prepares a new key after the server refuses the prepared one", async () => {
    const older = await make_dated_key(-60_000);

    state.server = vault_with([older.secret]);
    state.accepted.push(older.public_key);
    state.publish = "reject_key";
    await rekey();

    expect(pending()).toBeUndefined();

    state.publish = "accept";

    expect(await rekey()).toBe(true);
    expect(new Set(state.requested).size).toBe(2);
    expect(await fingerprints_held()).toContain(state.requested[0]);
  });

  it("prepares a new key when the prepared one is dated ahead", async () => {
    const ahead = await make_dated_key(600_000);

    state.server = vault_with([ahead.secret, "OLDER"], ahead.fingerprint);
    state.publish = "refuse";
    await rekey();

    expect(state.requested).toHaveLength(1);
    expect(state.requested[0]).not.toBe(ahead.fingerprint);
    expect(pending()).toBe(state.requested[0]);
    expect(await fingerprints_held()).toContain(ahead.fingerprint);
  });

  it("reuses a prepared key dated a few seconds ahead", async () => {
    const ahead = await make_dated_key(30_000);

    state.server = vault_with([ahead.secret, "OLDER"], ahead.fingerprint);
    state.publish = "refuse";
    await rekey();

    expect(state.requested).toEqual([ahead.fingerprint]);
    expect(state.server.previous_keys).toHaveLength(2);
  });
});
