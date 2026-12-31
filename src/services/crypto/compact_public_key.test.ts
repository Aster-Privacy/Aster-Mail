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
import * as openpgp from "openpgp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  build_compact_public_key,
  COMPACT_KEY_RETRY_DELAYS_MS,
  COMPACT_KEY_START_DELAY_MS,
  COMPACT_KEY_USER_ID,
  upload_compact_public_keys,
  watch_compact_public_keys,
} from "./compact_public_key";

const h = vi.hoisted(() => ({
  list: vi.fn(),
  put: vi.fn(),
  vault: null as null | Record<string, unknown>,
  owner_current: true,
  listeners: new Set<() => void>(),
}));

vi.mock("@/services/api/key_rotation", () => ({
  list_compact_public_keys: h.list,
  put_compact_public_key: h.put,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => h.owner_current,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_raw_passphrase_from_memory: () => "passphrase",
  on_keys_ready: (callback: () => void) => {
    h.listeners.add(callback);

    return () => h.listeners.delete(callback);
  },
  on_account_keys_added: () => () => {},
  on_vault_cleared: () => () => {},
}));

const CREATED = new Date("2025-03-01T00:00:00Z");
const SIGNED_AT = new Date("2025-03-02T00:00:00Z");
const LIFETIME = 60 * 60 * 24 * 365 * 10;

async function make_key(type: "ecc" | "rsa") {
  const { privateKey } = await openpgp.generateKey({
    ...(type === "rsa"
      ? { type: "rsa" as const, rsaBits: 2048 }
      : { type: "ecc" as const, curve: "ed25519Legacy" as const }),
    userIDs: [{ name: "Real Name", email: "real.name@astermail.org" }],
    date: CREATED,
    keyExpirationTime: LIFETIME,
    format: "object",
  });
  const locked = await openpgp.encryptKey({
    privateKey,
    passphrase: "passphrase",
  });

  return {
    private_key: privateKey,
    locked: locked.armor(),
    public_key: privateKey.toPublic().armor(),
    fingerprint: privateKey.getFingerprint(),
  };
}

describe.each(["ecc", "rsa"] as const)("compact copy of an %s key", (type) => {
  it("keeps the key and its terms under a constant user id", async () => {
    const key = await make_key(type);
    const armored = await build_compact_public_key(
      key.public_key,
      key.private_key,
    );
    const copy = await openpgp.readKey({ armoredKey: armored });
    const full = await openpgp.readKey({ armoredKey: key.public_key });
    const before = (await full.getPrimaryUser()).selfCertification;
    const after = (await copy.getPrimaryUser()).selfCertification;

    expect(copy.getFingerprint()).toBe(key.fingerprint);
    expect(copy.getUserIDs()).toEqual([COMPACT_KEY_USER_ID]);
    expect(armored).not.toContain("real.name");
    expect(copy.write().toString()).not.toContain("109,101,64,97");
    expect(after.created).toEqual(before.created);
    for (const field of [
      "keyFlags",
      "keyExpirationTime",
      "preferredSymmetricAlgorithms",
      "preferredHashAlgorithms",
      "preferredCompressionAlgorithms",
      "features",
    ] as const) {
      expect((after as never)[field]).toEqual((before as never)[field]);
    }
    expect(await copy.getExpirationTime()).toEqual(
      await full.getExpirationTime(),
    );
  });

  it("verifies earlier signatures and receives new messages", async () => {
    const key = await make_key(type);
    const copy = await openpgp.readKey({
      armoredKey: await build_compact_public_key(
        key.public_key,
        key.private_key,
      ),
    });
    const signed = await openpgp.sign({
      message: await openpgp.createMessage({ text: "earlier" }),
      signingKeys: key.private_key,
      date: SIGNED_AT,
      format: "armored",
    });
    const verified = await openpgp.verify({
      message: await openpgp.readMessage({ armoredMessage: signed as string }),
      verificationKeys: copy,
    });

    await expect(verified.signatures[0].verified).resolves.toBeTruthy();

    const sealed = await openpgp.encrypt({
      message: await openpgp.createMessage({ text: "reply" }),
      encryptionKeys: copy,
    });
    const opened = await openpgp.decrypt({
      message: await openpgp.readMessage({ armoredMessage: sealed as string }),
      decryptionKeys: key.private_key,
    });

    expect(opened.data).toBe("reply");
  });
});

describe("uploading compact copies", () => {
  beforeEach(() => {
    h.list.mockReset();
    h.put.mockReset();
    h.put.mockResolvedValue({ data: { stored: true } });
    h.owner_current = true;
    h.listeners.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  async function seeded() {
    const current = await make_key("ecc");
    const older = await make_key("ecc");

    h.vault = {
      identity_key: current.locked,
      previous_keys: [older.locked],
    };
    h.list.mockResolvedValue({
      data: {
        keys: [current, older].map((key) => ({
          fingerprint: key.fingerprint,
          public_key: key.public_key,
          has_copy: false,
        })),
      },
    });

    return { current, older };
  }

  it("uploads one for the current key and each older key", async () => {
    const { current, older } = await seeded();

    await expect(upload_compact_public_keys()).resolves.toBe(true);
    expect(h.put.mock.calls.map((call) => call[0])).toEqual([
      current.fingerprint,
      older.fingerprint,
    ]);
  });

  it("skips keys that already have one", async () => {
    const { current } = await seeded();

    h.list.mockResolvedValue({
      data: {
        keys: [
          {
            fingerprint: current.fingerprint,
            public_key: current.public_key,
            has_copy: true,
          },
        ],
      },
    });

    await expect(upload_compact_public_keys()).resolves.toBe(true);
    expect(h.put).not.toHaveBeenCalled();
  });

  function list_only(fingerprint: string, public_key: string) {
    h.list.mockResolvedValue({
      data: { keys: [{ fingerprint, public_key, has_copy: false }] },
    });
  }

  it("uploads nothing for a revoked key", async () => {
    const { current } = await seeded();
    const { publicKey } = await openpgp.revokeKey({
      key: current.private_key,
      format: "object",
    });

    list_only(current.fingerprint, publicKey.armor());
    await upload_compact_public_keys();
    expect(h.put).not.toHaveBeenCalled();
  });

  it("uploads nothing when the primary user id is revoked", async () => {
    const { current } = await seeded();
    const source = current.private_key.toPublic();
    const revocation = new openpgp.SignaturePacket();

    Object.assign(revocation, {
      signatureType: openpgp.enums.signature.certRevocation,
      publicKeyAlgorithm: current.private_key.keyPacket.algorithm,
      hashAlgorithm: openpgp.enums.hash.sha256,
    });
    await (
      revocation as unknown as { sign: (...args: unknown[]) => Promise<void> }
    ).sign(
      current.private_key.keyPacket,
      { userID: source.users[0].userID, key: current.private_key.keyPacket },
      SIGNED_AT,
      false,
      openpgp.config,
    );
    source.users[0].revocationSignatures = [revocation];

    list_only(current.fingerprint, source.armor());
    await upload_compact_public_keys();
    expect(h.put).not.toHaveBeenCalled();
  });

  it("reports unfinished work without throwing", async () => {
    await seeded();
    h.put.mockRejectedValue(new Error("offline"));

    await expect(upload_compact_public_keys()).resolves.toBe(false);
  });

  it("stops when the signed in account changes", async () => {
    await seeded();
    h.owner_current = false;

    await upload_compact_public_keys();
    expect(h.put).not.toHaveBeenCalled();
  });

  it("runs in the background after unlock and retries later", async () => {
    await seeded();
    h.put.mockResolvedValueOnce({ error: "offline" });
    vi.useFakeTimers();

    const stop = watch_compact_public_keys();

    h.listeners.forEach((listener) => listener());
    expect(h.list).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(COMPACT_KEY_START_DELAY_MS);
    await vi.waitFor(() => expect(h.put).toHaveBeenCalledTimes(2));

    await vi.advanceTimersByTimeAsync(COMPACT_KEY_RETRY_DELAYS_MS[0]);
    await vi.waitFor(() => expect(h.list).toHaveBeenCalledTimes(2));
    stop();
  });
});
