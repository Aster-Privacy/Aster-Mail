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
import type { EncryptedVault } from "./key_manager";

import * as openpgp from "openpgp";
import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";

vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: vi.fn().mockResolvedValue(0),
}));

import {
  clear_vault_from_memory,
  derive_encryption_key_from_passphrase,
  get_passphrase_from_memory,
  get_raw_passphrase_from_memory,
  matches_passphrase_in_memory,
  store_vault_in_memory,
  verify_passphrase_for_export,
} from "./memory_key_store";
import {
  assert_not_session_handle,
  decrypt_private_key_for_session,
  get_session_handle,
  import_passphrase_material,
  is_session_handle,
  session_secret_unavailable_error,
} from "./session_secret";

const PASSWORD = "correct horse battery staple";
const SALT = new Uint8Array(16).fill(7);

let armored_key = "";
let other_armored_key = "";

function build_vault(identity_key: string = "identity"): EncryptedVault {
  return {
    identity_key,
    previous_keys: [],
    signed_prekey: "signed_prekey_public",
    signed_prekey_private: "signed_prekey_private",
    recovery_codes: ["code_one", "code_two"],
  };
}

async function make_key(passphrase: string): Promise<string> {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "user", email: "user@example.com" }],
    passphrase,
    format: "armored",
  });

  return privateKey;
}

async function derive_bits_from(bytes: Uint8Array): Promise<Uint8Array> {
  const base = await import_passphrase_material(bytes, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: SALT, iterations: 1000, hash: "SHA-256" },
    base,
    256,
  );

  return new Uint8Array(bits);
}

beforeAll(async () => {
  armored_key = await make_key(PASSWORD);
  other_armored_key = await make_key("a different password");
}, 30000);

afterEach(() => {
  clear_vault_from_memory();
  vi.unstubAllEnvs();
});

describe("scoped session secret with the switch on", () => {
  it("keeps a session handle in memory instead of the password", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const stored = get_passphrase_from_memory();

    expect(stored).not.toBe(PASSWORD);
    expect(stored).not.toContain(PASSWORD);
    expect(is_session_handle(stored)).toBe(true);
    expect(get_raw_passphrase_from_memory()).toBeNull();
  }, 30000);

  it("checks an entered password against the stored verifier", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    expect(await matches_passphrase_in_memory(PASSWORD)).toBe(true);
    expect(await matches_passphrase_in_memory("wrong password")).toBe(false);
    expect(await verify_passphrase_for_export(PASSWORD)).toBe(true);
    expect(await verify_passphrase_for_export("wrong password")).toBe(false);
  }, 30000);

  it("derives the same storage keys from the handle as from the password", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const handle_bytes = new TextEncoder().encode(get_session_handle()!);
    const password_bytes = new TextEncoder().encode(PASSWORD);

    for (const version of [1, 2]) {
      expect(
        await derive_encryption_key_from_passphrase(handle_bytes, version),
      ).toEqual(
        await derive_encryption_key_from_passphrase(password_bytes, version),
      );
    }
  }, 60000);

  it("derives the same PBKDF2 output from the handle as from the password", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const from_handle = await derive_bits_from(
      new TextEncoder().encode(get_session_handle()!),
    );
    const from_password = await derive_bits_from(
      new TextEncoder().encode(PASSWORD),
    );

    expect(from_handle).toEqual(from_password);
  }, 30000);

  it("returns an unlocked copy of a vault key for the handle", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(armored_key), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;
    const locked = await openpgp.readPrivateKey({ armoredKey: armored_key });
    const first = await decrypt_private_key_for_session(locked, handle);
    const second = await decrypt_private_key_for_session(locked, handle);

    expect(first.isDecrypted()).toBe(true);
    expect(first).not.toBe(second);
    expect(first.getFingerprint()).toBe(locked.getFingerprint());
  }, 30000);

  it("refuses a key that the session password does not unlock", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(armored_key), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;
    const other = await openpgp.readPrivateKey({
      armoredKey: other_armored_key,
    });

    await expect(
      decrypt_private_key_for_session(other, handle),
    ).rejects.toBeInstanceOf(session_secret_unavailable_error);
  }, 30000);

  it("refuses to hand the handle to code that locks or persists a password", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;

    expect(() => assert_not_session_handle(handle)).toThrow(
      session_secret_unavailable_error,
    );
    expect(() =>
      assert_not_session_handle(new TextEncoder().encode(handle)),
    ).toThrow(session_secret_unavailable_error);
    expect(() => assert_not_session_handle(PASSWORD)).not.toThrow();
  }, 30000);

  it("keeps the session secret when the vault is stored again with the handle", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;

    await store_vault_in_memory(build_vault(), handle, "user-1");

    expect(get_passphrase_from_memory()).toBe(handle);
    expect(await matches_passphrase_in_memory(PASSWORD)).toBe(true);
    expect(
      await derive_encryption_key_from_passphrase(
        new TextEncoder().encode(handle),
        2,
      ),
    ).toEqual(
      await derive_encryption_key_from_passphrase(
        new TextEncoder().encode(PASSWORD),
        2,
      ),
    );
  }, 60000);

  it("drops the session secret when the vault is cleared", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;

    clear_vault_from_memory();

    expect(is_session_handle(handle)).toBe(false);
    expect(get_session_handle()).toBeNull();
  }, 30000);
});

describe("session secret protection with the switch on", () => {
  it("turns on for the value 1 as well as true", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "1");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    expect(is_session_handle(get_passphrase_from_memory())).toBe(true);
    expect(get_raw_passphrase_from_memory()).toBeNull();
  }, 30000);

  it("checks entered passwords with a key that cannot be read out", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    const sign = vi.spyOn(crypto.subtle, "sign");

    expect(await matches_passphrase_in_memory(PASSWORD)).toBe(true);
    expect(await matches_passphrase_in_memory("wrong password")).toBe(false);
    expect(sign).toHaveBeenCalled();
    for (const call of sign.mock.calls) {
      const key = call[1] as CryptoKey;

      expect(key.extractable).toBe(false);
      expect(key.type).toBe("secret");
      expect(key.algorithm.name).toBe("HMAC");
    }
    sign.mockRestore();
  }, 30000);

  it("wipes the unlocked keys it holds when the session ends", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(armored_key), PASSWORD, "user-1");

    const handle = get_passphrase_from_memory()!;
    const locked = await openpgp.readPrivateKey({ armoredKey: armored_key });
    const handed_out = await decrypt_private_key_for_session(locked, handle);
    const prototype = openpgp.PrivateKey.prototype as unknown as {
      clearPrivateParams(): void;
    };
    const wipe = vi.spyOn(prototype, "clearPrivateParams");

    clear_vault_from_memory();
    await Promise.resolve();

    expect(wipe).toHaveBeenCalled();
    expect(handed_out.isDecrypted()).toBe(true);
    wipe.mockRestore();
  }, 30000);
});

describe("session secret with the switch off", () => {
  it("keeps the password in memory as before", async () => {
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    expect(get_passphrase_from_memory()).toBe(PASSWORD);
    expect(get_raw_passphrase_from_memory()).toBe(PASSWORD);
    expect(get_session_handle()).toBeNull();
  });

  it("compares entered passwords as before", async () => {
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    expect(await matches_passphrase_in_memory(PASSWORD)).toBe(true);
    expect(await matches_passphrase_in_memory("wrong password")).toBe(false);
  });

  it("unlocks keys with the password as before", async () => {
    await store_vault_in_memory(build_vault(armored_key), PASSWORD, "user-1");

    const locked = await openpgp.readPrivateKey({ armoredKey: armored_key });
    const unlocked = await decrypt_private_key_for_session(
      locked,
      get_passphrase_from_memory()!,
    );

    expect(unlocked.isDecrypted()).toBe(true);
  });

  it("does not treat the password as a handle", async () => {
    await store_vault_in_memory(build_vault(), PASSWORD, "user-1");

    expect(() => assert_not_session_handle(PASSWORD)).not.toThrow();
  });
});
