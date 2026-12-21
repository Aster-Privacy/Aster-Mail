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

import * as openpgp from "openpgp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import * as account_data from "./account_data_key";
import {
  account_key_owner_keys,
  load_account_keys_for_session,
} from "./account_key_loader";
import {
  build_account_key_token_payload,
  open_account_key_token,
  seal_account_key_token,
} from "./account_key_token";
import { array_to_base64 } from "./base64";
import { encrypt_message } from "./key_manager_pgp_messages";
import {
  clear_account_key_derived_keks,
  decrypt_aes_gcm_with_fallback,
  get_account_data_write_key,
  get_legacy_crypto_keys,
} from "./legacy_keks";

const api = vi.hoisted(() => ({
  MAX_ACCOUNT_KEY_HISTORY: 64,
  get_account_key_token: vi.fn(),
  get_account_key_token_history: vi.fn(),
  put_account_key_token_if_absent: vi.fn(),
}));

vi.mock("@/services/api/account_key", () => api);

const account = vi.hoisted(() => ({ user_id: null as string | null }));

vi.mock("../account_manager", () => ({
  get_current_account: async () =>
    account.user_id ? { user: { id: account.user_id } } : null,
}));

vi.mock("./recovery_escrow", () => ({
  sync_recovery_escrow: vi.fn(async () => undefined),
}));

const PASS = "pw";

async function make_key() {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "me", email: "me@x.com" }],
    passphrase: PASS,
    format: "armored",
  });
}

function vault_with(identity_key: string, previous_keys: string[] = []) {
  return { identity_key, previous_keys } as unknown as EncryptedVault;
}

async function seal_legacy_token(
  account_key: Uint8Array,
  armored_private: string,
): Promise<string> {
  const private_key = await openpgp.decryptKey({
    privateKey: await openpgp.readPrivateKey({ armoredKey: armored_private }),
    passphrase: PASS,
  });

  return (await openpgp.encrypt({
    message: await openpgp.createMessage({
      text: JSON.stringify({
        type: "aster-account-key",
        version: 1,
        key: array_to_base64(account_key),
      }),
    }),
    encryptionKeys: private_key.toPublic(),
    signingKeys: private_key,
    format: "armored",
  })) as string;
}

async function write_key_opens_under(account_key: Uint8Array) {
  const write_key = get_account_data_write_key("astermail-tags-v1");

  if (!write_key) return false;

  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    write_key,
    new TextEncoder().encode("probe"),
  );
  const raw = await account_data.derive_account_data_key_raw(
    account_key,
    "astermail-tags-v1",
  );
  const expected = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
    "decrypt",
  ]);

  try {
    await crypto.subtle.decrypt({ name: "AES-GCM", iv }, expected, sealed);

    return true;
  } catch {
    return false;
  }
}

function token_row(token: string) {
  return {
    token,
    key_fingerprint: "a".repeat(40),
    version: 1,
    updated_at: "",
  };
}

describe("load_account_keys_for_session", () => {
  beforeEach(() => {
    account.user_id = "test-user";
    api.get_account_key_token.mockReset();
    api.get_account_key_token_history.mockReset();
    api.get_account_key_token_history.mockResolvedValue([]);
    api.put_account_key_token_if_absent.mockReset();
    api.put_account_key_token_if_absent.mockResolvedValue(null);
  });

  afterEach(() => {
    clear_account_key_derived_keks();
    account.user_id = null;
    localStorage.clear();
  });

  it("keeps an older selection read-only if another window finishes during setup", async () => {
    const me = await make_key();
    const key = crypto.getRandomValues(new Uint8Array(32));
    const stored = "astermail_account_key_floor:test-user";
    const newer = JSON.stringify({ version: 2, serial: 3 });
    const derive = account_data.derive_account_data_key_raw;
    const spy = vi.spyOn(account_data, "derive_account_data_key_raw");

    try {
      api.get_account_key_token.mockResolvedValue(
        token_row(await seal_account_key_token(key, me.privateKey, PASS)),
      );
      api.get_account_key_token_history.mockImplementationOnce(async () => {
        spy.mockImplementationOnce(async (...args) => {
          localStorage.setItem(stored, newer);

          return derive(...args);
        });

        return [];
      });

      expect(
        await load_account_keys_for_session(vault_with(me.privateKey), PASS),
      ).toBe(1);
      expect(localStorage.getItem(stored)).toBe(newer);
      expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
      expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
    } finally {
      spy.mockRestore();
    }
  });

  it("refuses a legacy token as the write key after a newer token was seen", async () => {
    const me = await make_key();
    const newer_key = Uint8Array.from({ length: 32 }, (_, i) => 50 + i);
    const legacy_key = Uint8Array.from({ length: 32 }, (_, i) => 150 + i);

    account.user_id = "user-floor";
    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_account_key_token(newer_key, me.privateKey, PASS)),
    );
    await load_account_keys_for_session(vault_with(me.privateKey), PASS);
    expect(await write_key_opens_under(newer_key)).toBe(true);

    clear_account_key_derived_keks();
    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_legacy_token(legacy_key, me.privateKey)),
    );

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(1);
    expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
  });

  it("keeps a newer serial after an interrupted history read and a new session", async () => {
    const me = await make_key();
    const vault = vault_with(me.privateKey);
    const key = crypto.getRandomValues(new Uint8Array(32));
    const older = crypto.getRandomValues(new Uint8Array(32));
    const newest = await seal_account_key_token(key, me.privateKey, PASS, 4);

    api.get_account_key_token.mockResolvedValue(token_row(newest));
    api.get_account_key_token_history.mockRejectedValueOnce(
      new Error("offline"),
    );
    await expect(load_account_keys_for_session(vault, PASS)).rejects.toThrow(
      "offline",
    );

    clear_account_key_derived_keks();
    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_account_key_token(older, me.privateKey, PASS, 3)),
    );
    expect(await load_account_keys_for_session(vault, PASS)).toBe(1);
    expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
    expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);

    clear_account_key_derived_keks();
    api.get_account_key_token.mockResolvedValue(null);
    expect(await load_account_keys_for_session(vault, PASS)).toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();

    api.get_account_key_token.mockResolvedValue(token_row(newest));
    expect(await load_account_keys_for_session(vault, PASS)).toBe(1);
    expect(await write_key_opens_under(key)).toBe(true);
  });

  it("keeps older keys readable without replacing unreadable local history", async () => {
    const me = await make_key();
    const vault = vault_with(me.privateKey);
    const legacy = crypto.getRandomValues(new Uint8Array(32));
    const floor_key = "astermail_account_key_floor:test-user";

    localStorage.setItem(floor_key, "{");
    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_legacy_token(legacy, me.privateKey)),
    );
    expect(await load_account_keys_for_session(vault, PASS)).toBe(1);
    expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
    expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
    expect(localStorage.getItem(floor_key)).toBe("{");

    clear_account_key_derived_keks();
    api.get_account_key_token.mockResolvedValue(null);
    expect(await load_account_keys_for_session(vault, PASS)).toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it("keeps the key read-only when saving local history fails", async () => {
    const me = await make_key();
    const vault = vault_with(me.privateKey);
    const key = crypto.getRandomValues(new Uint8Array(32));

    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_account_key_token(key, me.privateKey, PASS)),
    );
    const save = vi.fn(() => {
      throw new Error("storage full");
    });

    vi.stubGlobal("localStorage", { getItem: () => null, setItem: save });
    try {
      expect(await load_account_keys_for_session(vault, PASS)).toBe(1);
      expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
      expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
    } finally {
      vi.unstubAllGlobals();
    }

    expect(save).toHaveBeenCalled();
    expect(await load_account_keys_for_session(vault, PASS)).toBe(1);
    expect(await write_key_opens_under(key)).toBe(true);
  });

  it("keeps both keys read-only when history is newer than the current token", async () => {
    const me = await make_key();
    const newer_key = Uint8Array.from({ length: 32 }, (_, i) => 60 + i);
    const legacy_key = Uint8Array.from({ length: 32 }, (_, i) => 160 + i);

    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_legacy_token(legacy_key, me.privateKey)),
    );
    api.get_account_key_token_history.mockResolvedValue([
      {
        ...token_row(
          await seal_account_key_token(newer_key, me.privateKey, PASS),
        ),
        archived_at: "",
      },
    ]);

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(2);
    expect(get_account_data_write_key("astermail-tags-v1")).toBeNull();
    expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
  });

  it("keeps a legacy token as the write key on an account that never had a newer one", async () => {
    const me = await make_key();
    const legacy_key = Uint8Array.from({ length: 32 }, (_, i) => 170 + i);

    account.user_id = "user-legacy";
    api.get_account_key_token.mockResolvedValue(
      token_row(await seal_legacy_token(legacy_key, me.privateKey)),
    );

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(1);
    expect(await write_key_opens_under(legacy_key)).toBe(true);
  });

  it("creates nothing when the server has no account key routes", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);
    api.get_account_key_token_history.mockRejectedValue(new Error("404"));

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
    expect(get_legacy_crypto_keys()).toHaveLength(0);
  });

  it("does not restart account key numbering when a floor exists", async () => {
    account.user_id = "user-floor";
    localStorage.setItem(
      "astermail_account_key_floor:user-floor",
      JSON.stringify({ version: 2, serial: 4 }),
    );
    api.get_account_key_token.mockResolvedValue(null);
    const me = await make_key();

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it("creates nothing when older tokens exist without a current one", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);
    api.get_account_key_token_history.mockResolvedValue([
      { ...token_row("x"), archived_at: "" },
    ]);

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it("creates a signed account key sealed to the identity key", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);
    api.put_account_key_token_if_absent.mockImplementation(
      async (token: string, key_fingerprint: string) => ({
        ...token_row(token),
        key_fingerprint,
      }),
    );

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(1);
    expect(api.put_account_key_token_if_absent).toHaveBeenCalledTimes(1);

    const [token, fingerprint] =
      api.put_account_key_token_if_absent.mock.calls[0];
    const key = await openpgp.readPrivateKey({ armoredKey: me.privateKey });

    expect(fingerprint).toBe(key.getFingerprint());
    expect(fingerprint).toMatch(/^[0-9a-f]{40}([0-9a-f]{24})?$/);

    const opened = await open_account_key_token(token, [me.privateKey], PASS);

    expect(opened).toHaveLength(32);
    expect(Array.from(opened!).some((b) => b !== 0)).toBe(true);
    expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
  });

  it("loads the stored key when another device created one first", async () => {
    const me = await make_key();
    const winner_key = Uint8Array.from({ length: 32 }, (_, i) => 200 - i);
    const winner = await seal_account_key_token(
      winner_key,
      me.privateKey,
      PASS,
    );

    api.get_account_key_token.mockResolvedValue(null);
    api.put_account_key_token_if_absent.mockResolvedValue(token_row(winner));

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(1);

    const raw = await account_data.derive_account_data_key_raw(
      winner_key,
      "astermail-tags-v1",
    );
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
      "encrypt",
    ]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      new TextEncoder().encode("ok"),
    );
    const stale = await crypto.subtle.importKey(
      "raw",
      crypto.getRandomValues(new Uint8Array(32)),
      "AES-GCM",
      false,
      ["decrypt"],
    );

    expect(
      new TextDecoder().decode(
        await decrypt_aes_gcm_with_fallback(stale, ciphertext, iv),
      ),
    ).toBe("ok");
  });

  it("stays quiet when the server refuses to store the key", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);
    api.put_account_key_token_if_absent.mockResolvedValue(null);

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(get_legacy_crypto_keys()).toHaveLength(0);
  });

  it("uploads nothing when the passphrase does not unlock the identity key", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), "wrong"),
    ).resolves.toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it("uploads nothing when the user signs out before the upload", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(null);
    api.get_account_key_token_history.mockImplementation(async () => {
      clear_account_key_derived_keks();

      return [];
    });

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it.each([1, 2])("decrypts v%i history", async (version) => {
    const old_identity = await make_key();
    const identity = await make_key();
    const current_key = Uint8Array.from({ length: 32 }, (_, i) => i);
    const older_key = Uint8Array.from({ length: 32 }, (_, i) => 100 + i);

    api.get_account_key_token.mockResolvedValue(
      token_row(
        await seal_account_key_token(current_key, identity.privateKey, PASS),
      ),
    );
    api.get_account_key_token_history.mockResolvedValue([
      {
        ...token_row(
          version === 1
            ? await seal_legacy_token(older_key, old_identity.privateKey)
            : await seal_account_key_token(
                older_key,
                old_identity.privateKey,
                PASS,
              ),
        ),
        archived_at: "",
      },
    ]);

    await expect(
      load_account_keys_for_session(
        vault_with(identity.privateKey, [old_identity.privateKey]),
        PASS,
      ),
    ).resolves.toBe(2);

    const raw = await account_data.derive_account_data_key_raw(
      older_key,
      "astermail-tags-v1",
    );
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
      "encrypt",
    ]);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      new TextEncoder().encode("[]"),
    );
    const stale = await crypto.subtle.importKey(
      "raw",
      crypto.getRandomValues(new Uint8Array(32)),
      "AES-GCM",
      false,
      ["decrypt"],
    );
    const plaintext = await decrypt_aes_gcm_with_fallback(
      stale,
      ciphertext,
      iv,
    );

    expect(new TextDecoder().decode(plaintext)).toBe("[]");
  });

  it("skips a token it cannot open without failing", async () => {
    const me = await make_key();
    const stranger = await make_key();

    api.get_account_key_token.mockResolvedValue(
      token_row(
        await seal_account_key_token(
          new Uint8Array(32).fill(9),
          stranger.privateKey,
          PASS,
        ),
      ),
    );

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(get_legacy_crypto_keys()).toHaveLength(0);
    expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
  });

  it("keeps the current key when the history request fails", async () => {
    const me = await make_key();

    api.get_account_key_token.mockResolvedValue(
      token_row(
        await seal_account_key_token(
          new Uint8Array(32).fill(4),
          me.privateKey,
          PASS,
        ),
      ),
    );
    api.get_account_key_token_history.mockRejectedValue(new Error("offline"));

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).rejects.toThrow("offline");
    expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
  });

  it("propagates a failed token request so the caller can retry", async () => {
    const me = await make_key();

    api.get_account_key_token.mockRejectedValue(new Error("offline"));

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).rejects.toThrow("offline");
  });

  it("drops the result when the user signs out mid-load", async () => {
    const me = await make_key();
    const token = await seal_account_key_token(
      new Uint8Array(32).fill(3),
      me.privateKey,
      PASS,
    );

    api.get_account_key_token.mockImplementation(async () => {
      clear_account_key_derived_keks();

      return token_row(token);
    });

    await expect(
      load_account_keys_for_session(vault_with(me.privateKey), PASS),
    ).resolves.toBe(0);
    expect(get_legacy_crypto_keys()).toHaveLength(0);
  });

  describe("after the identity key is reformatted", () => {
    const start = new Date("2026-11-02T19:20:49Z");

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ["Date"] });
      vi.setSystemTime(start);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    async function reformat_later(armored: string): Promise<string> {
      vi.setSystemTime(new Date(start.getTime() + 5 * 86_400_000));

      const key = await openpgp.decryptKey({
        privateKey: await openpgp.readPrivateKey({ armoredKey: armored }),
        passphrase: PASS,
      });
      const reformatted = await openpgp.reformatKey({
        privateKey: key,
        userIDs: [
          { name: "me", email: "me@x.com" },
          { name: "me", email: "second@x.com" },
        ],
        format: "object",
      });
      const locked = await openpgp.encryptKey({
        privateKey: reformatted.privateKey,
        passphrase: PASS,
      });

      return locked.armor();
    }

    it("opens a token signed before the reformat", async () => {
      const me = await make_key();
      const token = await seal_account_key_token(
        new Uint8Array(32).fill(7),
        me.privateKey,
        PASS,
      );
      const reformatted = await reformat_later(me.privateKey);

      api.get_account_key_token.mockResolvedValue(token_row(token));

      const vault = {
        identity_key: reformatted,
        previous_keys: [],
        legacy_identity_keys: [me.privateKey],
      } as unknown as EncryptedVault;

      await expect(load_account_keys_for_session(vault, PASS)).resolves.toBe(1);
      expect(get_legacy_crypto_keys().length).toBeGreaterThan(0);
      expect(api.put_account_key_token_if_absent).not.toHaveBeenCalled();
    });

    it("requires the original certification for a historical token", async () => {
      const me = await make_key();
      const token = await seal_account_key_token(
        new Uint8Array(32).fill(7),
        me.privateKey,
        PASS,
      );
      const reformatted = await reformat_later(me.privateKey);

      await expect(
        open_account_key_token(token, [reformatted], PASS),
      ).resolves.toBeNull();
      await expect(
        open_account_key_token(token, [reformatted, me.privateKey], PASS),
      ).resolves.toHaveLength(32);
    });

    it("still refuses a token signed by a key the account does not hold", async () => {
      const me = await make_key();
      const other = await make_key();
      const me_public = (
        await openpgp.readPrivateKey({ armoredKey: me.privateKey })
      )
        .toPublic()
        .armor();
      const fingerprint = (
        await openpgp.readPrivateKey({ armoredKey: me.privateKey })
      )
        .getFingerprint()
        .toLowerCase();
      const forged = await encrypt_message(
        build_account_key_token_payload(
          new Uint8Array(32).fill(7),
          fingerprint,
          1,
        ),
        me_public,
        { armored_secret_key: other.privateKey, passphrase: PASS },
      );
      const reformatted = await reformat_later(me.privateKey);

      await expect(
        open_account_key_token(forged, [reformatted], PASS),
      ).resolves.toBeNull();
    });

    it("trusts only retired copies of a key the vault still holds", async () => {
      const me = await make_key();
      const other = await make_key();
      const reformatted = await reformat_later(me.privateKey);

      const owners = await account_key_owner_keys({
        identity_key: reformatted,
        previous_keys: [],
        legacy_identity_keys: [other.privateKey, me.privateKey, "not a key"],
      } as unknown as EncryptedVault);

      expect(owners).toEqual([reformatted, me.privateKey]);
    });
  });
});
