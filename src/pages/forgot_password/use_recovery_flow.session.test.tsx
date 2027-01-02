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

const NEW_PASSWORD = "Recovery-Phrase-2026-blue!";

interface CompleteResult {
  error?: string;
  status?: number;
  server_code?: string;
  data?: { success: boolean };
}

const initiate_recovery_mock = vi.fn();
const complete_recovery_mock = vi.fn<(...args: unknown[]) => Promise<CompleteResult>>();
const prepare_calls: unknown[][] = [];
const sealed_bindings: unknown[] = [];
const listed_accounts: { id: string; user: { id: string; email: string } }[] =
  [];
let opened_backup = { user_id: "", generation: 0 };
const ACCOUNT_ID = "11111111-1111-4111-8111-111111111111";
const OTHER_ACCOUNT_ID = "22222222-2222-4222-8222-222222222222";

function source_vault(): EncryptedVault {
  return {
    identity_key: "identity-key",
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
  const actual =
    await vi.importActual<typeof import("@/services/sanitize")>(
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
}));

vi.mock("@/services/crypto/recovery_key", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_key")
  >("@/services/crypto/recovery_key");

  return {
    ...actual,
    is_valid_recovery_code: () => true,
    hash_recovery_code: async () => "code-hash",
    build_verifier_candidates: async () => [],
    decrypt_recovery_key_with_code: async () => new Uint8Array(32),
    open_recovery_backup: async () => ({
      vault: source_vault(),
      ...opened_backup,
    }),
    encrypt_vault_backup: async (
      _vault: unknown,
      _key: unknown,
      binding: unknown,
    ) => {
      sealed_bindings.push(binding);

      return {
        encrypted_data: "backup",
        nonce: "backup-nonce",
        salt: "backup-salt",
      };
    },
    generate_all_recovery_shares: async () => [],
  };
});

vi.mock("@/services/crypto/recovery_backup_refresh", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_backup_refresh")
  >("@/services/crypto/recovery_backup_refresh");

  return { ...actual, stored_user_id_for_email: async () => "" };
});

vi.mock("@/services/account_manager", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/account_manager")
  >("@/services/account_manager");

  return { ...actual, get_all_accounts: async () => listed_accounts };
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
      identity_locked: false,
    }),
  };
});

vi.mock("@/services/crypto/recovery_escrow_rescue", async () => {
  const actual = await vi.importActual<
    typeof import("@/services/crypto/recovery_escrow_rescue")
  >("@/services/crypto/recovery_escrow_rescue");

  return { ...actual, rescue_account_key_from_escrow: async () => null };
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
const { raise_recovery_backup_floor, read_recovery_backup_floor } =
  await import("@/services/crypto/recovery_backup_floor");
const { forget_vault_ownership, pin_vault_generation } =
  await import("@/services/crypto/vault_generation");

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

const VALID_CODE = "ASTER-K7Q2-M9XP-4RTW-8HNC";

async function mount_flow() {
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
}

async function reach_password_step() {
  await mount_flow();
  await act(async () => {
    flow().set_username("alice");
  });
  await act(async () => {
    flow().handle_email_next();
  });
  await act(async () => {
    flow().go_to("code");
  });
  await act(async () => {
    flow().set_recovery_code(VALID_CODE);
  });
  await act(async () => {
    await flow().handle_code_submit();
  });
}

async function submit_new_password() {
  await act(async () => {
    flow().set_password(NEW_PASSWORD);
    flow().set_confirm_password(NEW_PASSWORD);
  });
  await act(async () => {
    await flow().handle_password_submit();
  });
}

async function go_back_in_history() {
  await act(async () => {
    flow().navigate(-1);
  });
}

describe("account recovery keeps the user's place", () => {
  beforeEach(() => {
    reset_level2_state();
    note_current_vault_iterations(VAULT_KDF_ITERATIONS_LEGACY);
    initiate_recovery_mock.mockReset();
    initiate_recovery_mock.mockImplementation(async () => initiate_with());
    complete_recovery_mock.mockReset();
    complete_recovery_mock.mockResolvedValue({ data: { success: true } });
    prepare_calls.length = 0;
    sealed_bindings.length = 0;
    listed_accounts.length = 0;
    opened_backup = { user_id: "", generation: 0 };
    localStorage.clear();
    forget_vault_ownership();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    latest = null;
  });

  function save_backup_number() {
    pin_vault_generation(ACCOUNT_ID, {
      ...source_vault(),
      vault_generation: 5,
    });
    raise_recovery_backup_floor(ACCOUNT_ID, 3);
  }

  async function accept_backup() {
    await act(async () => {
      await flow().handle_accept_older_backup();
    });
  }

  it("asks about an unnumbered backup and saves the next one with a number", async () => {
    save_backup_number();
    await reach_password_step();
    await submit_new_password();

    expect(flow().asks_older_backup).toBe(true);
    expect(flow().step).toBe("password");

    await act(async () => {
      flow().handle_decline_older_backup();
    });
    expect(flow().asks_older_backup).toBe(false);
    expect(complete_recovery_mock).not.toHaveBeenCalled();

    await submit_new_password();
    expect(flow().asks_older_backup).toBe(true);
    await accept_backup();

    expect(flow().step).toBe("new_codes");
    expect(complete_recovery_mock).toHaveBeenCalledTimes(1);
    expect(sealed_bindings).toEqual([{ user_id: ACCOUNT_ID, generation: 4 }]);
    expect(read_recovery_backup_floor(ACCOUNT_ID)).toBe(4);
  }, 30000);

  it("asks again when the server returns another backup after the answer", async () => {
    save_backup_number();
    complete_recovery_mock.mockReset();
    complete_recovery_mock
      .mockResolvedValueOnce({ error: "Unauthorized", status: 401 })
      .mockResolvedValue({ data: { success: true } });
    await reach_password_step();
    await submit_new_password();

    initiate_recovery_mock.mockImplementation(async () => {
      const next = initiate_with();

      return {
        ...next,
        data: { ...next.data, encrypted_vault_backup: "another backup" },
      };
    });
    await accept_backup();

    expect(flow().asks_older_backup).toBe(true);
    expect(flow().step).toBe("password");
    expect(complete_recovery_mock).toHaveBeenCalledTimes(1);

    await accept_backup();
    expect(flow().step).toBe("new_codes");
    expect(complete_recovery_mock).toHaveBeenCalledTimes(2);
  }, 30000);

  it("finishes without a number when the server can't take the next one", async () => {
    save_backup_number();
    complete_recovery_mock.mockReset();
    complete_recovery_mock
      .mockResolvedValueOnce({
        error: "Conflict",
        status: 409,
        server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
      })
      .mockResolvedValue({ data: { success: true } });
    await reach_password_step();
    await submit_new_password();
    await accept_backup();

    expect(flow().step).toBe("new_codes");
    expect(sealed_bindings).toEqual([
      { user_id: ACCOUNT_ID, generation: 4 },
      null,
    ]);
  }, 30000);

  it("doesn't ask because of another account on the device", async () => {
    pin_vault_generation(OTHER_ACCOUNT_ID, {
      ...source_vault(),
      identity_key: "another identity",
      vault_generation: 5,
    });
    raise_recovery_backup_floor(OTHER_ACCOUNT_ID, 3);

    await reach_password_step();
    await submit_new_password();

    expect(flow().asks_older_backup).toBe(false);
    expect(flow().step).toBe("new_codes");
  }, 30000);

  function list_account(id: string, address: string) {
    listed_accounts.push({ id, user: { id, email: address } });
  }

  function save_other_account_number() {
    pin_vault_generation(OTHER_ACCOUNT_ID, {
      ...source_vault(),
      identity_key: "another identity",
      vault_generation: 5,
    });
    raise_recovery_backup_floor(OTHER_ACCOUNT_ID, 3);
  }

  it("keeps the next backup free of a listed account with other keys", async () => {
    save_other_account_number();
    await reach_password_step();
    list_account(OTHER_ACCOUNT_ID, flow().email);
    await submit_new_password();

    expect(flow().asks_older_backup).toBe(true);
    await accept_backup();

    expect(flow().step).toBe("new_codes");
    expect(sealed_bindings).toEqual([null]);
    expect(read_recovery_backup_floor(OTHER_ACCOUNT_ID)).toBe(3);
  }, 30000);

  it("numbers the next backup for the account with the same keys", async () => {
    save_backup_number();
    save_other_account_number();
    await reach_password_step();
    list_account(OTHER_ACCOUNT_ID, flow().email);
    await submit_new_password();
    await accept_backup();

    expect(sealed_bindings).toEqual([{ user_id: ACCOUNT_ID, generation: 4 }]);
  }, 30000);

  it("asks when the account is listed under another address", async () => {
    save_backup_number();
    list_account(ACCOUNT_ID, "another.address@example.com");
    await reach_password_step();
    await submit_new_password();

    expect(flow().asks_older_backup).toBe(true);
    await accept_backup();

    expect(sealed_bindings).toEqual([{ user_id: ACCOUNT_ID, generation: 4 }]);
  }, 30000);

  it("asks when two accounts have the same keys and leaves out the number", async () => {
    save_backup_number();
    pin_vault_generation(OTHER_ACCOUNT_ID, {
      ...source_vault(),
      vault_generation: 5,
    });
    await reach_password_step();
    await submit_new_password();

    expect(flow().asks_older_backup).toBe(true);
    await accept_backup();

    expect(flow().step).toBe("new_codes");
    expect(sealed_bindings).toEqual([null]);
  }, 30000);

  it("numbers a numbered backup that follows a retry without a number", async () => {
    save_backup_number();
    complete_recovery_mock.mockReset();
    complete_recovery_mock
      .mockImplementationOnce(async () => {
        opened_backup = { user_id: ACCOUNT_ID, generation: 6 };

        return {
          error: "Conflict",
          status: 409,
          server_code: "RECOVERY_BACKUP_GENERATION_TOO_FAR",
        };
      })
      .mockResolvedValue({ data: { success: true } });
    await reach_password_step();
    await submit_new_password();
    await accept_backup();

    expect(sealed_bindings).toEqual([
      { user_id: ACCOUNT_ID, generation: 4 },
      { user_id: ACCOUNT_ID, generation: 7 },
    ]);
  }, 30000);

  it("starts a fresh session and finishes when the first one has ended", async () => {
    complete_recovery_mock.mockReset();
    complete_recovery_mock
      .mockResolvedValueOnce({ error: "Unauthorized", status: 401 })
      .mockResolvedValueOnce({ data: { success: true } });

    await reach_password_step();
    expect(flow().step).toBe("password");
    await submit_new_password();

    expect(flow().step).toBe("new_codes");
    expect(initiate_recovery_mock).toHaveBeenCalledTimes(2);
    expect(complete_recovery_mock).toHaveBeenCalledTimes(2);
  }, 30000);

  it("returns to the code step with the address kept when the session cannot be renewed", async () => {
    complete_recovery_mock.mockReset();
    complete_recovery_mock.mockResolvedValue({
      error: "Unauthorized",
      status: 401,
    });

    await reach_password_step();
    await submit_new_password();

    expect(flow().step).toBe("code");
    expect(flow().email).toBe("alice@astermail.org");
    expect(flow().error).toBe("auth.recovery_session_expired");
  }, 30000);

  it("explains that recovery already finished when the code was claimed elsewhere", async () => {
    complete_recovery_mock.mockReset();
    complete_recovery_mock.mockResolvedValue({
      error: "Conflict",
      status: 409,
      server_code: "RECOVERY_CODE_USED",
    });

    await reach_password_step();
    await submit_new_password();

    expect(flow().step).toBe("code");
    expect(flow().email).toBe("alice@astermail.org");
    expect(flow().error).toBe("auth.recovery_already_finished");
  }, 30000);

  it("renews a session that is close to expiring before it saves", async () => {
    const start = Date.now();
    const now = vi.spyOn(Date, "now").mockReturnValue(start);

    await reach_password_step();
    now.mockReturnValue(start + 26 * 60 * 1000);
    await submit_new_password();

    expect(flow().step).toBe("new_codes");
    expect(initiate_recovery_mock).toHaveBeenCalledTimes(2);
    expect(complete_recovery_mock).toHaveBeenCalledTimes(1);
  }, 30000);

  it("goes back one screen at a time through the browser history", async () => {
    await reach_password_step();

    await go_back_in_history();
    expect(flow().step).toBe("code");
    expect(flow().recovery_code).toBe(VALID_CODE);

    await go_back_in_history();
    expect(flow().step).toBe("other_ways");
    expect(flow().email).toBe("alice@astermail.org");
  }, 30000);

  it("goes back from the code step with the in-app back button", async () => {
    await reach_password_step();
    await go_back_in_history();

    await act(async () => {
      flow().go_back("other_ways");
    });

    expect(flow().step).toBe("other_ways");
  }, 30000);

  it("asks for the full code when part of it is missing", async () => {
    await mount_flow();
    await act(async () => {
      flow().set_username("alice");
    });
    await act(async () => {
      flow().handle_email_next();
    });
    await act(async () => {
      flow().go_to("code");
      flow().set_recovery_code("ASTER-K7Q2-M9XP-4RT");
    });
    await act(async () => {
      await flow().handle_code_submit();
    });

    expect(flow().step).toBe("code");
    expect(flow().error).toBe("auth.recovery_code_incomplete");
    expect(initiate_recovery_mock).not.toHaveBeenCalled();
  }, 30000);

  it("keeps the new codes on screen when the user presses back", async () => {
    await reach_password_step();
    await submit_new_password();
    expect(flow().step).toBe("new_codes");

    await go_back_in_history();

    expect(flow().step).toBe("new_codes");
    expect(flow().new_recovery_codes.length).toBeGreaterThan(0);
  }, 30000);
});
