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

import { afterEach, describe, expect, it } from "vitest";

import {
  accept_recovered_vault,
  apply_generation_markers,
  apply_pending_recovery,
  rebaseline_recovery_seen,
  server_reports_new_recovery,
  confirm_vault_owner,
  forget_vault_ownership,
  is_rolled_back_vault,
  pin_vault_generation,
  read_vault_generation_pin,
  vault_ownership,
} from "./vault_generation";

import { refuse_rolled_back_vault_with_notice } from "@/contexts/auth/rolled_back_vault_notice";

const USER_ID = "user-generation";

function at(
  generation?: number,
  identity_key = "identity-a",
  previous_keys: string[] = [],
): EncryptedVault {
  return {
    vault_generation: generation,
    identity_key,
    previous_keys,
  } as EncryptedVault;
}

afterEach(() => {
  localStorage.clear();
});

describe("vault generation pin", () => {
  it("keeps the local generation and retirement history through a recovery hint", () => {
    pin_vault_generation(USER_ID, at(7));
    expect(accept_recovered_vault(USER_ID, at(7), 2)).toBe(false);
    expect(accept_recovered_vault(USER_ID, at(3), 8)).toBe(false);
    expect(read_vault_generation_pin(USER_ID)).toBe(7);
    expect(is_rolled_back_vault(USER_ID, at(3))).toBe(true);
    rebaseline_recovery_seen(USER_ID, 1);
    expect(server_reports_new_recovery(USER_ID, 2)).toBe(false);
  });

  it("never lowers the pin when an older vault is stored", () => {
    pin_vault_generation(USER_ID, at(7));
    pin_vault_generation(USER_ID, at(3));
    pin_vault_generation(USER_ID, at());

    expect(read_vault_generation_pin(USER_ID)).toBe(7);
    expect(is_rolled_back_vault(USER_ID, at(3))).toBe(true);
  });

  it("accepts the pinned generation and newer ones", () => {
    pin_vault_generation(USER_ID, at(4));

    expect(is_rolled_back_vault(USER_ID, at(4))).toBe(false);
    expect(is_rolled_back_vault(USER_ID, at(5))).toBe(false);
  });

  it("accepts a vault written by a client that does not track generations", () => {
    pin_vault_generation(USER_ID, at(4));

    expect(is_rolled_back_vault(USER_ID, at())).toBe(false);

    pin_vault_generation(USER_ID, at());

    expect(read_vault_generation_pin(USER_ID)).toBe(4);
    expect(is_rolled_back_vault(USER_ID, at(2))).toBe(true);
  });

  it("refuses a vault without a generation once the vault is marked ready", () => {
    pin_vault_generation(USER_ID, {
      ...at(4),
      vault_generation_ready: true,
    } as EncryptedVault);

    expect(is_rolled_back_vault(USER_ID, at())).toBe(true);
    expect(is_rolled_back_vault(USER_ID, at(0))).toBe(true);
  });

  it("carries the ready marker and replaced identities into the next write", () => {
    pin_vault_generation(USER_ID, {
      ...at(4),
      vault_generation_ready: true,
    } as EncryptedVault);
    confirm_vault_owner(USER_ID, at(undefined, "identity-b"));

    const written = at(1, "identity-b");

    apply_generation_markers(USER_ID, written, at(undefined, "identity-b"));

    expect(written.vault_generation_ready).toBe(true);
    expect(written.retired_identity_fingerprints?.length).toBe(1);

    localStorage.clear();
    pin_vault_generation(USER_ID, written);

    expect(is_rolled_back_vault(USER_ID, at(undefined, "identity-a"))).toBe(
      true,
    );
    expect(is_rolled_back_vault(USER_ID, at(undefined, "identity-b"))).toBe(
      true,
    );
    expect(is_rolled_back_vault(USER_ID, at(1, "identity-b"))).toBe(false);
  });

  it("accepts a vault created by a reset with new keys", () => {
    pin_vault_generation(USER_ID, at(4));

    const reset = at(undefined, "identity-b");

    expect(is_rolled_back_vault(USER_ID, reset)).toBe(false);

    confirm_vault_owner(USER_ID, reset);

    expect(read_vault_generation_pin(USER_ID)).toBe(4);
    expect(is_rolled_back_vault(USER_ID, at(undefined, "identity-a"))).toBe(
      true,
    );
  });

  it("keeps the saved history when a vault with new keys is not proven", () => {
    pin_vault_generation(USER_ID, at(4));
    pin_vault_generation(USER_ID, at(undefined, "identity-b"));

    expect(read_vault_generation_pin(USER_ID)).toBe(4);
    expect(is_rolled_back_vault(USER_ID, at(4))).toBe(false);
    expect(is_rolled_back_vault(USER_ID, at(3))).toBe(true);
  });

  it("refuses an older vault holding an identity the account rotated away from", () => {
    pin_vault_generation(USER_ID, at(6, "identity-c", ["identity-old"]));

    expect(is_rolled_back_vault(USER_ID, at(undefined, "identity-old"))).toBe(
      true,
    );
    expect(is_rolled_back_vault(USER_ID, at(2, "identity-new"))).toBe(true);
  });

  it("confirms the right vault after the caller cleared its copy", () => {
    forget_vault_ownership();
    pin_vault_generation(USER_ID, at(4));

    const unproven = at(5, "identity-b");

    pin_vault_generation(USER_ID, unproven);
    expect(read_vault_generation_pin(USER_ID)).toBe(4);

    unproven.identity_key = "";
    unproven.vault_generation = 0;
    confirm_vault_owner(USER_ID);

    expect(read_vault_generation_pin(USER_ID)).toBe(5);
    expect(vault_ownership(USER_ID, at(5, "identity-b"))).toBe("lineage");
  });

  it("applies a waiting recovery after the caller cleared its copy", () => {
    forget_vault_ownership();
    pin_vault_generation(USER_ID, at(4));

    const recovered = at(9, "identity-b");

    expect(accept_recovered_vault(USER_ID, recovered, 8)).toBe(false);

    recovered.identity_key = "";
    recovered.vault_generation = 0;

    expect(apply_pending_recovery(USER_ID)).toBe(true);
    expect(read_vault_generation_pin(USER_ID)).toBe(9);
    expect(is_rolled_back_vault(USER_ID, at(9, "identity-b"))).toBe(false);
  });

  it("accepts a vault without a generation before one is pinned", () => {
    expect(is_rolled_back_vault(USER_ID, at())).toBe(false);

    pin_vault_generation(USER_ID, at());

    expect(read_vault_generation_pin(USER_ID)).toBe(0);
  });
});

describe("account reset with a lower generation", () => {
  const reset = () => at(1, "identity-reset");

  it("opens the reset vault without lowering the pin before confirmation", () => {
    pin_vault_generation(USER_ID, at(7));
    accept_recovered_vault(USER_ID, reset(), 9);

    expect(is_rolled_back_vault(USER_ID, reset())).toBe(false);
    expect(read_vault_generation_pin(USER_ID)).toBe(7);
  });

  it("lowers the pin and retires the old account keys on confirmation", () => {
    pin_vault_generation(USER_ID, at(7));
    accept_recovered_vault(USER_ID, reset(), 9);

    expect(apply_pending_recovery(USER_ID)).toBe(true);
    expect(read_vault_generation_pin(USER_ID)).toBe(1);
    expect(is_rolled_back_vault(USER_ID, reset())).toBe(false);
    expect(is_rolled_back_vault(USER_ID, at(9, "identity-a"))).toBe(true);
  });

  it("keeps the reset vault open when two tabs both confirm it", () => {
    pin_vault_generation(USER_ID, at(7));
    const before = { ...localStorage };

    accept_recovered_vault(USER_ID, reset(), 9);
    expect(apply_pending_recovery(USER_ID)).toBe(true);
    const after_first_tab = { ...localStorage };

    forget_vault_ownership();
    localStorage.clear();
    Object.entries(before).forEach(([k, v]) => localStorage.setItem(k, v));
    accept_recovered_vault(USER_ID, reset(), 9);

    Object.entries(after_first_tab).forEach(([k, v]) =>
      localStorage.setItem(k, v),
    );
    apply_pending_recovery(USER_ID);
    forget_vault_ownership();

    expect(is_rolled_back_vault(USER_ID, reset())).toBe(false);
    expect(is_rolled_back_vault(USER_ID, at(9, "identity-a"))).toBe(true);
  });

  it("opens the reset vault at sign-in after an earlier empty report", () => {
    accept_recovered_vault(USER_ID, at(7), 0);
    pin_vault_generation(USER_ID, at(7));

    expect(() =>
      refuse_rolled_back_vault_with_notice(USER_ID, reset(), () => {}, 9),
    ).not.toThrow();
  });

  it("stays refused without a reported reset", () => {
    pin_vault_generation(USER_ID, at(7));
    accept_recovered_vault(USER_ID, reset(), 0);
    accept_recovered_vault(USER_ID, reset(), undefined);

    expect(is_rolled_back_vault(USER_ID, reset())).toBe(true);
    expect(read_vault_generation_pin(USER_ID)).toBe(7);
  });

  it("stays refused when the reset was already recorded", () => {
    accept_recovered_vault(USER_ID, at(2), 9);
    pin_vault_generation(USER_ID, at(12));
    accept_recovered_vault(USER_ID, reset(), 9);

    expect(is_rolled_back_vault(USER_ID, reset())).toBe(true);
  });

  it("stays refused when the vault still holds a key of the same account", () => {
    pin_vault_generation(USER_ID, at(7, "identity-b", ["identity-a"]));

    for (const older of [
      at(1, "identity-a"),
      at(1, "identity-new", ["identity-a"]),
    ]) {
      accept_recovered_vault(USER_ID, older, 9);

      expect(is_rolled_back_vault(USER_ID, older)).toBe(true);
    }
  });
});
