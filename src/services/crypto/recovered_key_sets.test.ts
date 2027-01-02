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
import type { EncryptedVault, RatchetKeySet } from "./key_manager_core";

import { describe, expect, it } from "vitest";

import { carry_fitting_ratchet_keys } from "./recovered_key_sets";
import { VAULT_MAX_BYTES } from "./vault_cas_write";

function key_set(name: string): RatchetKeySet {
  return {
    ratchet_identity_key: `${name}-key`.padEnd(5500, "."),
    ratchet_identity_public: `${name}-public`,
    ratchet_signed_prekey: `${name}-prekey`,
    ratchet_signed_prekey_public: `${name}-prekey-public`,
  };
}

function key_sets(name: string, count: number): RatchetKeySet[] {
  return Array.from({ length: count }, (_, index) =>
    key_set(`${name}-${index}`),
  );
}

function vault_with(
  current: string,
  ratchet_previous_keys: RatchetKeySet[],
): EncryptedVault {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    ...key_set(current),
    ratchet_previous_keys,
  };
}

const publics = (vault: EncryptedVault) =>
  (vault.ratchet_previous_keys ?? []).map((set) => set.ratchet_identity_public);

describe("carry_fitting_ratchet_keys", () => {
  it("adds every set of this device while the vault has room", () => {
    const carried = carry_fitting_ratchet_keys(
      vault_with("server", key_sets("held", 90)),
      vault_with("device", key_sets("local", 2)),
    );

    expect(publics(carried)).toEqual([
      ...publics(vault_with("server", key_sets("held", 90))),
      "device-public",
      "local-0-public",
      "local-1-public",
    ]);
  });

  it("keeps every server set and adds the newest device sets that fit", () => {
    const server = vault_with("server", key_sets("held", 125));
    const carried = carry_fitting_ratchet_keys(
      server,
      vault_with("device", key_sets("local", 20)),
    );
    const names = publics(carried);

    expect(names.slice(0, 125)).toEqual(publics(server));
    expect(names.slice(125, 127)).toEqual(["device-public", "local-0-public"]);
    expect(names).not.toContain("local-19-public");
    expect(JSON.stringify(carried).length).toBeLessThanOrEqual(VAULT_MAX_BYTES);
  });

  it("leaves a vault over the limit as the server holds it", () => {
    const server = vault_with("server", key_sets("held", 135));

    expect(
      publics(
        carry_fitting_ratchet_keys(
          server,
          vault_with("device", key_sets("local", 2)),
        ),
      ),
    ).toEqual(publics(server));
  });
});
