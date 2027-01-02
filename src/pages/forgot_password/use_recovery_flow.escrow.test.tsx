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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import {
  VAULT_KDF_ITERATIONS_LEGACY,
  note_current_vault_iterations,
  reset_level2_state,
} from "@/services/crypto/vault_level2";
import { array_to_base64 } from "@/services/crypto/base64";
import { open_ranked_account_key_token } from "@/services/crypto/account_key_token";
import { seal_legacy_escrow_entry } from "@/services/crypto/recovery_escrow_fixtures";
import {
  derive_legacy_escrow_keypair,
  encode_escrow_seed,
  generate_escrow_seed,
} from "@/services/crypto/recovery_key_escrow";

const NEW_PASSWORD = "Recovered-Passw0rd";

interface CompleteResult {
  error?: string;
  status?: number;
  server_code?: string;
  data?: { success: boolean };
}

const initiate_recovery_mock = vi.fn();
const complete_recovery_mock =
  vi.fn<(...args: unknown[]) => Promise<CompleteResult>>();
const prepare_calls: unknown[][] = [];

const fetch_recovery_escrow_keys_mock = vi.fn();
const fixture = { identity_key: "", escrow_seed: "", identity_locked: false };

function source_vault(): EncryptedVault {
  return {
    escrow_seed: fixture.escrow_seed,
    identity_key: fixture.identity_key,
    signed_prekey: "signed-prekey",
    signed_prekey_private: "signed-prekey-private",
    recovery_codes: [],
  };
}

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ theme: "light" }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/services/sanitize", async () => {
  const actual = await vi.importActual<typeof import("@/services/sanitize")>(
    "@/services/sanitize",
  );

  return { ...actual, timing_safe_delay: async () => undefined };
});

vi.mock("@/services/api/recovery", () => ({
  forgot_password_email: vi.fn(),
  get_verifier_salts: async () => ({
    error: null,
    data: { verifier_salts: [], code_hash_optional: false },
  }),
  initiate_recovery: (...args: unknown[]) => initiate_recovery_mock(...args),
  complete_recovery: (...args: unknown[]) => complete_recovery_mock(...args),
  fetch_recovery_escrow_keys: (...args: unknown[]) =>
    fetch_recovery_escrow_keys_mock(...args),
}));

vi.mock("@/services/crypto/recovery_key", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_key")
  >("@/services/crypto/recovery_key");

  return {
    ...actual,
    is_accepted_recovery_code: () => true,
    is_valid_recovery_code: () => true,
    hash_recovery_code: async () => "code-hash",
    build_verifier_candidates: async () => [],
    decrypt_recovery_key_with_code: async () => new Uint8Array(32),
    open_recovery_backup: async () => ({
      vault: source_vault(),
      user_id: "",
      generation: 0,
    }),
    encrypt_vault_backup: async () => ({
      encrypted_data: "backup",
      nonce: "backup-nonce",
      salt: "backup-salt",
    }),
    generate_all_recovery_shares: async () => [],
  };
});

vi.mock("@/services/crypto/recovery_backup_refresh", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_backup_refresh")
  >("@/services/crypto/recovery_backup_refresh");

  return { ...actual, stored_user_id_for_email: async () => "" };
});

vi.mock("@/services/crypto/backup_unlocked_keys", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/backup_unlocked_keys")
  >("@/services/crypto/backup_unlocked_keys");

  return {
    ...actual,
    build_backup_vault: async (vault: EncryptedVault) => vault,
    read_unlocked_keys: () => new Map<string, string>(),
    strip_backup_fields: (vault: EncryptedVault) => ({ ...vault }),
  };
});

vi.mock("@/services/crypto/recovery_vault_reseal", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_vault_reseal")
  >("@/services/crypto/recovery_vault_reseal");

  return {
    ...actual,
    recovery_needs_previous_password: async () => false,
    reseal_recovery_vault: async () => ({
      vault: source_vault(),
      identity_locked: fixture.identity_locked,
    }),
  };
});

vi.mock("@/services/crypto/recovery_reencrypt", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_reencrypt")
  >("@/services/crypto/recovery_reencrypt");

  return { ...actual, store_pending_reencryption: async () => undefined };
});

vi.mock("@/services/crypto/key_manager", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/key_manager")
  >("@/services/crypto/key_manager");

  return {
    ...actual,
    derive_password_hash: async () => ({
      hash: "password-hash",
      salt: "password-salt",
      hash_v2: "password-hash-v2",
    }),
  };
});

vi.mock("@/services/crypto/key_manager_pgp_vault", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/key_manager_pgp_vault")
  >("@/services/crypto/key_manager_pgp_vault");

  return {
    ...actual,
    prepare_vault_write: (
      ...args: Parameters<typeof actual.prepare_vault_write>
    ) => {
      prepare_calls.push(args);

      return actual.prepare_vault_write(...args);
    },
  };
});

const { use_recovery_flow } = await import("./use_recovery_flow");

type Flow = ReturnType<typeof use_recovery_flow>;

let latest: Flow | null = null;

function Probe() {
  latest = use_recovery_flow();

  return null;
}

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

function flow(): Flow {
  if (!latest) throw new Error("hook did not render");

  return latest;
}

function initiate_with(vault_kdf_iterations?: number) {
  return {
    error: null,
    data: {
      encrypted_vault_backup: "backup",
      vault_backup_nonce: "nonce",
      recovery_key_salt: "salt",
      encrypted_recovery_key: "key",
      recovery_key_nonce: "key-nonce",
      code_salt: "code-salt",
      recovery_token: "token",
      ...(vault_kdf_iterations === undefined ? {} : { vault_kdf_iterations }),
    },
  };
}

async function recover_with(vault_kdf_iterations?: number) {
  initiate_recovery_mock.mockResolvedValueOnce(
    initiate_with(vault_kdf_iterations),
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <MemoryRouter initialEntries={["/forgot-password"]}>
        <Probe />
      </MemoryRouter>,
    );
  });
  await act(async () => {
    flow().set_username("alice");
  });
  await act(async () => {
    flow().handle_email_next();
  });
  await act(async () => {
    flow().set_step("code");
    flow().set_recovery_code("ASTER-K7Q2-M9XP-4RTW-8HNC");
  });
  await act(async () => {
    await flow().handle_code_submit();
  });

  expect(flow().step).toBe("password");

  await act(async () => {
    flow().set_password(NEW_PASSWORD);
    flow().set_confirm_password(NEW_PASSWORD);
  });
  await act(async () => {
    await flow().handle_password_submit();
  });
}

const USER_ID = "1dd0b0f4-9b0d-4f0e-9e6a-1f3b4c5d6e7f";
const GENUINE_KEY = new Uint8Array(32).fill(1);
const OTHER_KEY = new Uint8Array(32).fill(0xee);

async function legacy_escrow(seed: Uint8Array) {
  const { public_key } = derive_legacy_escrow_keypair(seed, USER_ID);
  const entry = async (key: Uint8Array, token_version: number) => ({
    token_version,
    sealed: await seal_legacy_escrow_entry(
      key,
      public_key,
      USER_ID,
      token_version,
    ),
  });

  return {
    user_id: USER_ID,
    escrow_public_key: array_to_base64(public_key),
    entries: [await entry(OTHER_KEY, 9), await entry(GENUINE_KEY, 1)],
  };
}

function open_token(token: unknown) {
  return open_ranked_account_key_token(
    token as string,
    [fixture.identity_key],
    NEW_PASSWORD,
  );
}

describe("account recovery with a key copy in the earlier format", () => {
  let seed: Uint8Array;

  beforeEach(async () => {
    const openpgp = await import("openpgp");
    const { privateKey } = await openpgp.generateKey({
      userIDs: [{ email: "alice@astermail.org" }],
      passphrase: NEW_PASSWORD,
      format: "armored",
    });

    seed = generate_escrow_seed();
    fixture.identity_key = privateKey;
    fixture.escrow_seed = encode_escrow_seed(seed);
    fixture.identity_locked = false;
    reset_level2_state();
    note_current_vault_iterations(VAULT_KDF_ITERATIONS_LEGACY);
    initiate_recovery_mock.mockReset();
    complete_recovery_mock.mockReset();
    complete_recovery_mock.mockResolvedValue({ data: { success: true } });
    fetch_recovery_escrow_keys_mock.mockReset();
    prepare_calls.length = 0;
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    latest = null;
  });

  it("makes a fresh key current and keeps every entry as history", async () => {
    fetch_recovery_escrow_keys_mock.mockResolvedValue({
      data: { ...(await legacy_escrow(seed)), account_key_history_limit: 16 },
    });

    await recover_with();

    expect(flow().step).toBe("new_codes");

    const args = complete_recovery_mock.mock.calls[0];
    const current = await open_token(args[14]);
    const history = await Promise.all(
      (args[21] as { token: string }[]).map((entry) => open_token(entry.token)),
    );

    expect(current?.key).not.toEqual(OTHER_KEY);
    expect(current?.key).not.toEqual(GENUINE_KEY);
    expect(history.map((entry) => entry?.key)).toEqual([
      OTHER_KEY,
      GENUINE_KEY,
    ]);

    for (const entry of history) {
      expect(current!.serial).toBeGreaterThan(entry!.serial);
    }
  }, 30000);

  it("sends new keys when the previous password is not known", async () => {
    fixture.escrow_seed = "";
    fixture.identity_locked = true;
    await recover_with();

    const args = complete_recovery_mock.mock.calls[0];
    const sealed_vault = prepare_calls[0][0] as EncryptedVault;

    expect(args[9]).toEqual(expect.any(String));
    expect(args[10]).toEqual(expect.any(String));
    expect(args[11]).toEqual(expect.any(String));
    expect(args[12]).toMatchObject({
      public_key_armored: atob(args[9] as string),
    });
    expect(sealed_vault.identity_key).not.toBe(fixture.identity_key);
    expect(sealed_vault.previous_keys).toContain(fixture.identity_key);
    expect(flow().review?.keys_left_locked).toBe(true);
  });

  it("keeps the current keys when the vault opens", async () => {
    fixture.escrow_seed = "";
    await recover_with();

    const args = complete_recovery_mock.mock.calls[0];

    expect(args.slice(9, 13)).toEqual([
      undefined,
      undefined,
      undefined,
      undefined,
    ]);
  });

  it("keeps the escrow seed when the server cannot store history", async () => {
    fetch_recovery_escrow_keys_mock.mockResolvedValue({
      data: await legacy_escrow(seed),
    });

    await recover_with();

    expect(flow().step).toBe("new_codes");

    const args = complete_recovery_mock.mock.calls[0];

    expect(args[14]).toBeUndefined();
    expect(args[21]).toBeUndefined();
    expect((prepare_calls[0][0] as EncryptedVault).escrow_seed).toBe(
      fixture.escrow_seed,
    );
  }, 30000);

  it("keeps the escrow seed when the key copies cannot be fetched", async () => {
    fetch_recovery_escrow_keys_mock.mockResolvedValue({ error: "unavailable" });

    await recover_with();

    expect(flow().step).toBe("new_codes");
    expect(complete_recovery_mock.mock.calls[0][14]).toBeUndefined();
    expect((prepare_calls[0][0] as EncryptedVault).escrow_seed).toBe(
      fixture.escrow_seed,
    );
  }, 30000);
});
