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
import type { EncryptedVault } from "./key_manager";

import * as openpgp from "openpgp";
import { describe, it, expect, beforeAll, afterEach, vi } from "vitest";

vi.mock("./account_key_loader", () => ({
  load_account_keys_for_session: vi.fn().mockResolvedValue(0),
}));

import {
  clear_vault_from_memory,
  get_passphrase_from_memory,
  get_raw_passphrase_from_memory,
  store_vault_in_memory,
} from "./memory_key_store";
import { decrypt_private_key_for_session } from "./session_secret";
import {
  pending_session_password_jobs,
  register_session_password_prompt,
  SESSION_PASSWORD_IDLE_MS,
  session_password_needed,
  session_password_settled,
  with_session_password,
  type SessionPasswordRequest,
} from "./session_password_access";

const SAMPLE_PASSPHRASE = "correct horse battery staple";

let armored_key = "";
let added_armored_key = "";
let unregister: (() => void) | null = null;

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

function install_prompt(answer: string | null = SAMPLE_PASSPHRASE) {
  const handed_out: Uint8Array[] = [];
  const requests: SessionPasswordRequest[] = [];
  const prompt = vi.fn(async (request: SessionPasswordRequest) => {
    requests.push(request);
    if (answer === null) return null;
    const bytes = new TextEncoder().encode(answer);

    handed_out.push(bytes);

    return bytes;
  });

  unregister = register_session_password_prompt(prompt);

  return { prompt, handed_out, requests };
}

function all_zero(bytes: Uint8Array): boolean {
  return bytes.every((value) => value === 0);
}

beforeAll(async () => {
  armored_key = await make_key(SAMPLE_PASSPHRASE);
  added_armored_key = await make_key(SAMPLE_PASSPHRASE);
}, 30000);

afterEach(async () => {
  await session_password_settled();
  unregister?.();
  unregister = null;
  vi.useRealTimers();
  clear_vault_from_memory();
  vi.unstubAllEnvs();
});

describe("session password with the switch on", () => {
  it("asks once, runs the operation with the password, then zeroes it", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { prompt, handed_out } = install_prompt();

    expect(session_password_needed()).toBe(true);

    const seen = await with_session_password(
      async () => get_raw_passphrase_from_memory(),
      { interactive: true },
    );

    await session_password_settled();

    expect(seen).toBe(SAMPLE_PASSPHRASE);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(handed_out).toHaveLength(1);
    expect(all_zero(handed_out[0])).toBe(true);
    expect(get_raw_passphrase_from_memory()).toBeNull();
    expect(session_password_needed()).toBe(true);
  }, 30000);

  it("checks the entered password before the prompt closes", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { requests } = install_prompt();

    await with_session_password(async () => true, { interactive: true });

    expect(await requests[0].verify(SAMPLE_PASSPHRASE)).toBe(true);
    expect(await requests[0].verify("wrong password")).toBe(false);
  }, 30000);

  it("shares one prompt between operations that start together", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { prompt, handed_out } = install_prompt();

    const results = await Promise.all([
      with_session_password(async () => get_raw_passphrase_from_memory(), {
        interactive: true,
      }),
      with_session_password(async () => get_raw_passphrase_from_memory(), {
        interactive: true,
      }),
    ]);

    await session_password_settled();

    expect(results).toEqual([SAMPLE_PASSPHRASE, SAMPLE_PASSPHRASE]);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(all_zero(handed_out[0])).toBe(true);
  }, 30000);

  it("skips the operation when the prompt is canceled", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    install_prompt(null);
    const run = vi.fn(async () => true);

    expect(await with_session_password(run, { interactive: true })).toBeNull();
    expect(run).not.toHaveBeenCalled();
  }, 30000);

  it("rejects and zeroes a password that does not match", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { handed_out } = install_prompt("wrong password");
    const run = vi.fn(async () => true);

    expect(await with_session_password(run, { interactive: true })).toBeNull();
    expect(run).not.toHaveBeenCalled();
    expect(all_zero(handed_out[0])).toBe(true);
    expect(get_raw_passphrase_from_memory()).toBeNull();
  }, 30000);

  it("holds background work until the next prompted operation", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { prompt, handed_out } = install_prompt();
    const background_seen: Array<string | null> = [];
    const background = async () => {
      background_seen.push(get_raw_passphrase_from_memory());

      return true;
    };

    expect(
      await with_session_password(background, {
        interactive: false,
        defer_key: "background_job",
      }),
    ).toBeNull();
    expect(
      await with_session_password(background, {
        interactive: false,
        defer_key: "background_job",
      }),
    ).toBeNull();
    expect(prompt).not.toHaveBeenCalled();
    expect(pending_session_password_jobs()).toEqual(["background_job"]);

    await with_session_password(async () => true, { interactive: true });
    await session_password_settled();

    expect(background_seen).toEqual([SAMPLE_PASSPHRASE]);
    expect(pending_session_password_jobs()).toEqual([]);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(all_zero(handed_out[0])).toBe(true);
  }, 30000);

  it("zeroes the password after the idle limit even if an operation hangs", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { handed_out } = install_prompt();
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

    let release: () => void = () => undefined;
    let entered: () => void = () => undefined;
    const inside = new Promise<void>((resolve) => {
      entered = resolve;
    });
    const hanging = with_session_password(
      () =>
        new Promise<boolean>((resolve) => {
          entered();
          release = () => resolve(true);
        }),
      { interactive: true },
    );

    await inside;

    expect(get_raw_passphrase_from_memory()).toBe(SAMPLE_PASSPHRASE);

    vi.advanceTimersByTime(SESSION_PASSWORD_IDLE_MS - 1);

    expect(get_raw_passphrase_from_memory()).toBe(SAMPLE_PASSPHRASE);

    vi.advanceTimersByTime(1);

    expect(get_raw_passphrase_from_memory()).toBeNull();
    expect(all_zero(handed_out[0])).toBe(true);

    release();
    await hanging;
  }, 30000);

  it("drops the password when the account signs out", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    install_prompt();

    const seen = await with_session_password(
      async () => {
        clear_vault_from_memory();

        return get_raw_passphrase_from_memory();
      },
      { interactive: true },
    );

    expect(seen).toBeNull();
  }, 30000);

  it("unlocks a key added during the session without a reload", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(
      build_vault(armored_key),
      SAMPLE_PASSPHRASE,
      "user-1",
    );
    const { prompt, handed_out } = install_prompt();
    const handle = get_passphrase_from_memory()!;
    const added = await openpgp.readPrivateKey({
      armoredKey: added_armored_key,
    });

    const first = await decrypt_private_key_for_session(added, handle);

    await session_password_settled();

    const second = await decrypt_private_key_for_session(added, handle);

    expect(first.isDecrypted()).toBe(true);
    expect(second.isDecrypted()).toBe(true);
    expect(prompt).toHaveBeenCalledTimes(1);
    expect(all_zero(handed_out[0])).toBe(true);
  }, 30000);

  it("unlocks a newly added key with the password already entered", async () => {
    vi.stubEnv("VITE_SCOPE_SESSION_SECRET", "true");
    await store_vault_in_memory(
      build_vault(armored_key),
      SAMPLE_PASSPHRASE,
      "user-1",
    );
    const { prompt } = install_prompt();
    const handle = get_passphrase_from_memory()!;
    const added = await openpgp.readPrivateKey({
      armoredKey: added_armored_key,
    });

    const unlocked = await with_session_password(
      () => decrypt_private_key_for_session(added, handle),
      { interactive: true },
    );

    expect(unlocked?.isDecrypted()).toBe(true);
    expect(prompt).toHaveBeenCalledTimes(1);
  }, 30000);
});

describe("session password with the switch off", () => {
  it("runs the operation directly without a prompt", async () => {
    await store_vault_in_memory(build_vault(), SAMPLE_PASSPHRASE, "user-1");
    const { prompt } = install_prompt();

    expect(session_password_needed()).toBe(false);

    const seen = await with_session_password(
      async () => get_raw_passphrase_from_memory(),
      { interactive: true },
    );
    const background = await with_session_password(
      async () => get_raw_passphrase_from_memory(),
      { interactive: false, defer_key: "background_job" },
    );

    expect(seen).toBe(SAMPLE_PASSPHRASE);
    expect(background).toBe(SAMPLE_PASSPHRASE);
    expect(prompt).not.toHaveBeenCalled();
    expect(pending_session_password_jobs()).toEqual([]);
    expect(get_raw_passphrase_from_memory()).toBe(SAMPLE_PASSPHRASE);
  });
});
