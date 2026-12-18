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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const switches = vi.hoisted(() => ({ vault: false }));

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({}),
  peek_account_key_capabilities: () => ({
    bound_vault_writes: switches.vault,
  }),
}));

import {
  UnboundVaultRefusedError,
  VaultKdfDowngradeRefusedError,
  decrypt_vault,
  encrypt_vault,
} from "./key_manager_pgp_vault";
import {
  note_vault_floor_owner,
  read_vault_open_floor,
  reset_vault_binding_state,
  vault_write_binds,
} from "./vault_binding";
import { hold_vault_open_floor } from "./vault_open_floor_check";
import {
  accept_recovered_vault,
  server_reports_new_recovery,
} from "./vault_generation";
import { refuse_rolled_back_vault_with_notice } from "@/contexts/auth/rolled_back_vault_notice";
import {
  type VaultKdfIterations,
  VAULT_KDF_ITERATIONS_LEGACY,
  VAULT_KDF_ITERATIONS_LEVEL2,
  note_current_vault_iterations,
  reset_level2_state,
} from "./vault_level2";

const PASSWORD = "correct horse battery staple";

async function seal(bound: boolean, marker: string) {
  switches.vault = bound;
  reset_vault_binding_state();
  const sealed = await encrypt_vault({ identity_key: marker } as never, PASSWORD);

  switches.vault = false;
  reset_vault_binding_state();

  return sealed;
}

function enforce_floor(): void {
  vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
  vi.stubEnv("VITE_FORMAT_REFUSAL_VAULT_UNBOUND", "always");
}

beforeEach(() => {
  localStorage.clear();
  switches.vault = false;
  reset_level2_state();
  reset_vault_binding_state();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("own vault open floor", () => {
  it("opens an unbound vault while the switch is off", async () => {
    const sealed = await seal(false, "legacy");

    vi.stubEnv("VITE_FORMAT_REFUSAL_VAULT_UNBOUND", "always");

    const opened = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      PASSWORD,
    );

    expect(opened.identity_key).toBe("legacy");
  }, 30_000);

  it("refuses an unbound own vault once the floor is enforced", async () => {
    const sealed = await seal(false, "stripped");

    enforce_floor();

    await expect(
      decrypt_vault(sealed.encrypted_vault, sealed.vault_nonce, PASSWORD),
    ).rejects.toBeInstanceOf(UnboundVaultRefusedError);
  }, 30_000);

  it("still opens a bound own vault with the floor enforced", async () => {
    const sealed = await seal(true, "bound");

    enforce_floor();

    const opened = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      PASSWORD,
    );

    expect(opened.identity_key).toBe("bound");
  }, 30_000);

  it("keeps the wrong password error distinct from a refusal", async () => {
    const sealed = await seal(false, "legacy");

    enforce_floor();

    const failure = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      "wrong password entirely",
    ).catch((caught: unknown) => caught);

    expect(failure).toBeInstanceOf(Error);
    expect(failure).not.toBeInstanceOf(UnboundVaultRefusedError);
  }, 60_000);

  it("opens an unbound vault that is not the account's own", async () => {
    const sealed = await seal(false, "shared");

    enforce_floor();

    const opened = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      PASSWORD,
      undefined,
      false,
    );

    expect(opened.identity_key).toBe("shared");
  }, 30_000);

  it("seals a reset vault that retires the unbound format as bound", async () => {
    const sealed = await encrypt_vault(
      {
        identity_key: "reset",
        format_retirements: {
          v: 1,
          classes: { vault_unbound: { v: 1, at: "2026-12-01T00:00:00.000Z" } },
        },
      } as never,
      PASSWORD,
      undefined,
      false,
    );

    enforce_floor();

    const opened = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      PASSWORD,
    );

    expect(opened.identity_key).toBe("reset");
  }, 30_000);

  it("opens the older key strength while the switch is off", async () => {
    const sealed = await seal(true, "weak");

    reset_level2_state();
    note_current_vault_iterations(VAULT_KDF_ITERATIONS_LEVEL2);

    const opened = await decrypt_vault(
      sealed.encrypted_vault,
      sealed.vault_nonce,
      PASSWORD,
    );

    expect(opened.identity_key).toBe("weak");
  }, 60_000);
});

async function seal_at(
  bound: boolean,
  iterations: VaultKdfIterations,
  marker: string,
) {
  switches.vault = bound;
  reset_vault_binding_state();
  const sealed = await encrypt_vault(
    { identity_key: marker } as never,
    PASSWORD,
    iterations,
  );

  switches.vault = false;
  reset_vault_binding_state();

  return sealed;
}

async function sign_in(
  sealed: { encrypted_vault: string; vault_nonce: string },
  user_id: string,
  recovered = false,
) {
  const opened = await decrypt_vault(
    sealed.encrypted_vault,
    sealed.vault_nonce,
    PASSWORD,
  );

  hold_vault_open_floor(user_id, { recovered });

  return opened;
}

async function sign_in_reporting(
  sealed: { encrypted_vault: string; vault_nonce: string },
  user_id: string,
  recovered_write_count: number,
) {
  const opened = await decrypt_vault(
    sealed.encrypted_vault,
    sealed.vault_nonce,
    PASSWORD,
  );

  refuse_rolled_back_vault_with_notice(
    user_id,
    opened,
    () => {},
    recovered_write_count,
  );

  return opened;
}

function new_tab(): void {
  reset_level2_state();
  reset_vault_binding_state();
}

describe("own vault open floor across sign-ins", () => {
  it("refuses an older key strength once the vault was seen at the stronger one", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const weak = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "weak");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(strong, "user-a");

    await expect(sign_in(weak, "user-a")).rejects.toBeInstanceOf(
      VaultKdfDowngradeRefusedError,
    );
  }, 120_000);

  it("opens another account at the older key strength in the same tab", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const weak = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "other");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(strong, "user-a");

    const opened = await sign_in(weak, "user-b");

    expect(opened.identity_key).toBe("other");
  }, 120_000);

  it("opens a recovered vault at the older key strength over a stronger floor", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const recovered = await seal_at(
      true,
      VAULT_KDF_ITERATIONS_LEGACY,
      "recovered",
    );

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(strong, "user-a");
    new_tab();

    const opened = await sign_in(recovered, "user-a", true);

    expect(opened.identity_key).toBe("recovered");
    expect(read_vault_open_floor("user-a").strong_kdf).toBe(false);

    new_tab();

    const reopened = await sign_in(recovered, "user-a");

    expect(reopened.identity_key).toBe("recovered");
  }, 180_000);

  it("binds new vault writes only from the floor of the account in use", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(bound, "user-a");
    new_tab();

    note_vault_floor_owner("user-b");
    expect(vault_write_binds(true)).toBe(false);

    note_vault_floor_owner("user-a");
    expect(vault_write_binds(true)).toBe(true);
  }, 60_000);

  it("refuses the older key strength on a later sign-in once this device saw the stronger one", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const weak = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "weak");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(strong, "user-a");
    new_tab();

    await expect(sign_in(weak, "user-a")).rejects.toBeInstanceOf(
      VaultKdfDowngradeRefusedError,
    );
  }, 120_000);

  it("refuses an unbound vault on a later sign-in once this device saw a bound one", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");
    const unbound = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "unbound");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(bound, "user-a");
    new_tab();

    await expect(sign_in(unbound, "user-a")).rejects.toBeInstanceOf(
      UnboundVaultRefusedError,
    );
  }, 120_000);

  it("keeps a vault the server reports as recovered readable when it is unbound", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");
    const unbound = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "reset");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(bound, "user-a");
    new_tab();

    const opened = await sign_in(unbound, "user-a", true);

    expect(opened.identity_key).toBe("reset");
    expect(read_vault_open_floor("user-a").bound).toBe(false);
  }, 120_000);

  it("keeps an unbound vault from a password reset readable on every later sign-in", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");
    const reset = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "reset");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in_reporting(bound, "user-a", 0);
    new_tab();

    const opened = await sign_in_reporting(reset, "user-a", 5);

    expect(opened.identity_key).toBe("reset");
    new_tab();

    const reopened = await sign_in_reporting(reset, "user-a", 5);

    expect(reopened.identity_key).toBe("reset");
  }, 180_000);

  it("opens a reset vault on the next sign-in after a background read saw the reset", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");
    const reset = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "reset");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in_reporting(bound, "user-a", 5);

    const new_recovery = server_reports_new_recovery("user-a", 6);

    expect(new_recovery).toBe(true);

    const background = await decrypt_vault(
      reset.encrypted_vault,
      reset.vault_nonce,
      PASSWORD,
      undefined,
      true,
      new_recovery,
    );
    const recovered = accept_recovered_vault("user-a", background, 6);

    if (recovered || new_recovery) {
      hold_vault_open_floor("user-a", { recovered: true });
    }
    new_tab();

    const opened = await sign_in_reporting(reset, "user-a", 6);

    expect(opened.identity_key).toBe("reset");
  }, 180_000);

  it("opens an unbound vault under the refusal when the server reports a new recovery", async () => {
    const reset = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "reset");

    enforce_floor();

    await expect(
      decrypt_vault(reset.encrypted_vault, reset.vault_nonce, PASSWORD),
    ).rejects.toBeInstanceOf(UnboundVaultRefusedError);

    const opened = await decrypt_vault(
      reset.encrypted_vault,
      reset.vault_nonce,
      PASSWORD,
      undefined,
      true,
      true,
    );

    expect(opened.identity_key).toBe("reset");
  }, 120_000);

  it("refuses an unbound vault when the server reports no new recovery", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");
    const unbound = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "unbound");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in_reporting(bound, "user-a", 5);
    new_tab();

    await expect(
      sign_in_reporting(unbound, "user-a", 5),
    ).rejects.toBeInstanceOf(UnboundVaultRefusedError);
  }, 120_000);

  it("keeps the floor of one account away from another account", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const weak = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "other");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(strong, "user-a");
    new_tab();

    const opened = await sign_in(weak, "user-b");

    expect(opened.identity_key).toBe("other");
  }, 120_000);

  it("binds new vault writes once this device holds a bound floor", async () => {
    const bound = await seal_at(true, VAULT_KDF_ITERATIONS_LEGACY, "bound");

    vi.stubEnv("VITE_ENFORCE_VAULT_OPEN_FLOOR", "true");
    await sign_in(bound, "user-a");
    new_tab();
    note_vault_floor_owner("user-a");

    expect(vault_write_binds(true)).toBe(true);
    expect(vault_write_binds(false)).toBe(false);
  }, 60_000);

  it("stores nothing and refuses nothing with the switch off", async () => {
    const strong = await seal_at(true, VAULT_KDF_ITERATIONS_LEVEL2, "strong");
    const weak = await seal_at(false, VAULT_KDF_ITERATIONS_LEGACY, "weak");
    const set_item = vi.spyOn(Storage.prototype, "setItem");

    await sign_in(strong, "user-a");
    new_tab();

    const opened = await sign_in(weak, "user-a");

    expect(opened.identity_key).toBe("weak");
    expect(
      set_item.mock.calls.some(([key]) =>
        String(key).startsWith("aster_vault_open_floor:"),
      ),
    ).toBe(false);
    expect(localStorage.length).toBe(0);
    expect(vault_write_binds(true)).toBe(false);
  }, 120_000);
});
