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

import { dedupe_ratchet_keys } from "./key_manager_core";
import {
  add_while_it_fits,
  carry_fitting_ratchet_keys,
  restore_key_history,
} from "./recovered_key_sets";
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

describe("add_while_it_fits", () => {
  it("gives back the same list when nothing is added or moved", () => {
    const one_copy_each = key_sets("held", 3);

    expect(add_while_it_fits(one_copy_each, [])).toBe(one_copy_each);

    const first = key_set("held-0");
    const second = { ...first, ratchet_signed_prekey: "other-prekey" };
    const settled = add_while_it_fits([first, second], []);

    expect(settled).toHaveLength(2);
    expect(add_while_it_fits(settled, [])).toBe(settled);
  });
});

const private_jwk = (d: string) =>
  JSON.stringify({ kty: "EC", crv: "P-256", d });

const real_scalar = `${"A".repeat(42)}E`;
const real_x = "axfR8uEsQkf4vOblY6RA8ncDfYEt6zOg9KE5RdiYwpY";
const real_y = "T-NC4v4af5uO5-tKfA-eFivOM1drMV7Oy7ZAaDe_UfU";
const real_public = btoa(
  `\x04${[real_x, real_y]
    .map((text) => atob(text.replace(/-/g, "+").replace(/_/g, "/")))
    .join("")}`,
);
const real_jwk = (x = real_x) =>
  JSON.stringify({ kty: "EC", crv: "P-256", d: real_scalar, x, y: real_y });

describe("keys with their private number", () => {
  it.each(["ratchet_identity", "ratchet_signed_prekey"])(
    "restores a set whose %s has no public key",
    (name) => {
      const private_field =
        name === "ratchet_identity" ? "ratchet_identity_key" : name;
      const unnamed = {
        ...key_set("archived"),
        [private_field]: real_jwk(),
        [`${name}_public`]: "",
      };
      const named = { ...unnamed, [`${name}_public`]: real_public };
      const vault = vault_with("current", []);
      const restored = restore_key_history(vault, [[unnamed]]);

      expect(restored).toEqual({ kept: [named], missing: [] });
      expect(
        restore_key_history(
          { ...vault, ratchet_previous_keys: restored.kept },
          [[unnamed]],
        ),
      ).toEqual(restored);
    },
  );

  it("keeps the text whose coordinates belong to the private number", () => {
    const working = {
      ...key_set("shared"),
      ratchet_identity_key: real_jwk(),
      ratchet_identity_public: real_public,
    };
    const damaged = { ...working, ratchet_identity_key: real_jwk(real_y) };

    expect(dedupe_ratchet_keys([damaged], [working])).toEqual([working]);
    expect(dedupe_ratchet_keys([working], [damaged])).toEqual([working]);
  });
});

describe("restore_key_history", () => {
  const good_set = (): RatchetKeySet => ({
    ...key_set("shared"),
    ratchet_identity_key: private_jwk("good-identity"),
    ratchet_signed_prekey: private_jwk("good-prekey"),
  });

  it.each(["ratchet_identity_key", "ratchet_signed_prekey"] as const)(
    "keeps the restored copy when the held %s differs",
    (field) => {
      const held = { ...good_set(), [field]: private_jwk("other") };
      const restored = restore_key_history(vault_with("current", [held]), [
        [good_set()],
      ]);

      expect(restored.missing).toEqual([]);
      expect(restored.kept).toHaveLength(2);
      expect(restored.kept).toEqual(
        expect.arrayContaining([held, good_set()]),
      );
    },
  );

  it.each(["ratchet_identity_key", "ratchet_signed_prekey"] as const)(
    "reports the restored copy as missing when a long history has no room and the held %s differs",
    (field) => {
      const held = [
        { ...good_set(), [field]: private_jwk("other") },
        ...key_sets("held", 99),
      ];
      const restored = restore_key_history(vault_with("current", held), [
        [good_set()],
      ]);

      expect(restored).toEqual({ kept: held, missing: [good_set()] });
    },
  );

  it("keeps the restored copy when the current key differs", () => {
    const vault = {
      ...vault_with("current", []),
      ...good_set(),
      ratchet_identity_key: private_jwk("other"),
    };

    expect(restore_key_history(vault, [[good_set()]])).toEqual({
      kept: [good_set()],
      missing: [],
    });
  });

  it("adds no second copy when only the key text differs", () => {
    const held = good_set();
    const restored = restore_key_history(vault_with("current", [held]), [
      [
        {
          ...held,
          ratchet_identity_key: JSON.stringify({
            d: "good-identity",
            kty: "EC",
          }),
        },
      ],
    ]);

    expect(restored).toEqual({ kept: [held], missing: [] });
  });
});
