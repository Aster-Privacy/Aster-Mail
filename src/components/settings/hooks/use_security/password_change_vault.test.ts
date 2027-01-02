// @vitest-environment happy-dom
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

import * as openpgp from "openpgp";
import { describe, it, expect, beforeEach, vi } from "vitest";

import { decrypt_vault, encrypt_vault } from "@/services/crypto/key_manager";

const h = vi.hoisted(() => ({
  response: null as unknown,
  throws: false,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => {
      if (h.throws) throw new Error("offline");

      return h.response;
    },
  },
}));

import {
  adopt_memory_storage_fields,
  keep_device_keys,
  load_password_change_vault,
  PASSWORD_CHANGE_VAULT_ERROR_KEYS,
} from "./password_change_vault";

import { en } from "@/lib/i18n/translations/en";
import {
  forget_open_generation,
  pin_vault_generation,
  read_vault_generation_pin,
} from "@/services/crypto/vault_generation";
import {
  vault_retires_format,
  with_format_retired,
} from "@/services/format_retirement/record";

const PASSWORD = "current-password";

function vault_with(ratchet_identity_public: string): EncryptedVault {
  return {
    identity_key: "identity-A",
    signed_prekey: "sp",
    signed_prekey_private: "spp",
    recovery_codes: [],
    ratchet_identity_key: `ik-${ratchet_identity_public}`,
    ratchet_identity_public,
    ratchet_signed_prekey: "spk",
    ratchet_signed_prekey_public: "spkpub",
  };
}

async function cache(vault: EncryptedVault, password = PASSWORD) {
  const sealed = await encrypt_vault(vault, password);

  localStorage.setItem("astermail_encrypted_vault_user-A", sealed.encrypted_vault);
  localStorage.setItem("astermail_vault_nonce_user-A", sealed.vault_nonce);
}

async function serve(vault: EncryptedVault, password = PASSWORD) {
  h.response = { data: await encrypt_vault(vault, password) };
}

beforeEach(() => {
  h.response = null;
  h.throws = false;
  localStorage.clear();
});

describe("load_password_change_vault", () => {
  it("uses the server vault even when the cached copy is stale", async () => {
    await cache(vault_with("stale-cache"));
    await serve(vault_with("server"));

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded.kind).toBe("ok");
    if (loaded.kind !== "ok") return;
    expect(loaded.vault.ratchet_identity_public).toBe("server");
    expect(loaded.server_blob).not.toBeNull();
  });

  it("passes the server vault hash through for the compare-and-swap", async () => {
    const sealed = await encrypt_vault(vault_with("server"), PASSWORD);

    h.response = { data: { ...sealed, vault_sha256: "abc123" } };

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded.kind).toBe("ok");
    if (loaded.kind !== "ok") return;
    expect(loaded.server_blob?.vault_sha256).toBe("abc123");
  });

  it("leaves the vault hash empty when the server sends none", async () => {
    await serve(vault_with("server"));

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded.kind).toBe("ok");
    if (loaded.kind !== "ok") return;
    expect(loaded.server_blob?.vault_sha256).toBeNull();
  });

  it("falls back to the cached vault only when the server has none", async () => {
    await cache(vault_with("cache"));
    h.response = { error: "Resource not found", code: "NOT_FOUND" };

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded.kind).toBe("ok");
    if (loaded.kind !== "ok") return;
    expect(loaded.vault.ratchet_identity_public).toBe("cache");
    expect(loaded.server_blob).toBeNull();
  });

  it("stops when the server vault cannot be read", async () => {
    await cache(vault_with("cache"));

    for (const response of [
      { error: "Service unavailable", code: "UNKNOWN_ERROR" },
      { error: "Too many requests", code: "RATE_LIMITED" },
      { data: {} },
    ]) {
      h.response = response;

      expect(await load_password_change_vault("user-A", PASSWORD)).toEqual({
        kind: "error",
        reason: "unavailable",
      });
    }

    h.throws = true;

    expect(await load_password_change_vault("user-A", PASSWORD)).toEqual({
      kind: "error",
      reason: "unavailable",
    });
  });

  it("stops when the password was changed on another device", async () => {
    await cache(vault_with("cache"));
    await serve(vault_with("server"), "password-set-elsewhere");

    expect(await load_password_change_vault("user-A", PASSWORD)).toEqual({
      kind: "error",
      reason: "out_of_date",
    });
  });

  it.each([["server"], ["cached"]])(
    "carries this account's markers into an older %s copy",
    async (source) => {
      const { privateKey } = await openpgp.generateKey({
        type: "ecc",
        curve: "ed25519Legacy",
        userIDs: [{ name: "identity", email: "identity@example.test" }],
        format: "armored",
      });
      const older: EncryptedVault = {
        ...vault_with("same"),
        identity_key: privateKey,
        data_kek: "storage",
        data_kek_random: true,
        vault_generation: 2,
      };

      pin_vault_generation("user-A", {
        ...older,
        retired_storage_kek_ids: ["retired-id"],
        format_retirements: with_format_retired(
          older,
          "inbound_plaintext",
          1,
          0,
        ),
        vault_generation: 6,
      });
      forget_open_generation("user-A");

      if (source === "server") {
        await serve(older);
      } else {
        await cache(older);
        h.response = { error: "Resource not found", code: "NOT_FOUND" };
      }

      const loaded = await load_password_change_vault("user-A", PASSWORD);

      expect(loaded.kind).toBe("ok");
      if (loaded.kind !== "ok") return;
      expect(loaded.vault.retired_storage_kek_ids).toEqual(["retired-id"]);
      expect(vault_retires_format(loaded.vault, "inbound_plaintext")).toBe(
        true,
      );
    },
    60000,
  );

  it("stops when the server vault is older than the pinned generation", async () => {
    pin_vault_generation("user-A", {
      ...vault_with("current"),
      vault_generation: 6,
    });
    await serve({ ...vault_with("older"), vault_generation: 2 });

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded).toEqual({ kind: "error", reason: "rolled_back" });
    if (loaded.kind !== "error") return;
    expect(PASSWORD_CHANGE_VAULT_ERROR_KEYS[loaded.reason]).toBe(
      "errors.vault_rolled_back",
    );
  });

  it("refuses an older server vault despite a recovery report", async () => {
    pin_vault_generation("user-A", {
      ...vault_with("current"),
      vault_generation: 6,
    });
    await serve({ ...vault_with("recovered"), vault_generation: 2 });
    h.response = {
      data: {
        ...(h.response as { data: object }).data,
        vault_recovered_write_count: 7,
      },
    };

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded).toEqual({ kind: "error", reason: "rolled_back" });
    expect(read_vault_generation_pin("user-A")).toBe(6);
  });

  it("uses a server vault at the pinned generation", async () => {
    pin_vault_generation("user-A", {
      ...vault_with("current"),
      vault_generation: 6,
    });
    await serve({ ...vault_with("server"), vault_generation: 6 });

    const loaded = await load_password_change_vault("user-A", PASSWORD);

    expect(loaded.kind).toBe("ok");
    if (loaded.kind !== "ok") return;
    expect(loaded.vault.ratchet_identity_public).toBe("server");
  });

  it("reports a wrong current password", async () => {
    await cache(vault_with("cache"));
    await serve(vault_with("server"));

    expect(await load_password_change_vault("user-A", "wrong")).toEqual({
      kind: "error",
      reason: "wrong_password",
    });
  });

  it("reports a wrong current password when nothing is cached", async () => {
    await serve(vault_with("server"));

    expect(await load_password_change_vault("user-A", "wrong")).toEqual({
      kind: "error",
      reason: "wrong_password",
    });
  });

  it("asks the user to sign in again when the server and cache both lack a vault", async () => {
    h.response = { error: "Resource not found", code: "NOT_FOUND" };

    expect(await load_password_change_vault("user-A", PASSWORD)).toEqual({
      kind: "error",
      reason: "session_expired",
    });
  });

  it("maps every failure to an English message", () => {
    for (const key of Object.values(PASSWORD_CHANGE_VAULT_ERROR_KEYS)) {
      const [namespace, name] = key.split(".");
      const bundle = en as unknown as Record<string, Record<string, string>>;

      expect(bundle[namespace][name]).toBeTruthy();
    }
  });
});

describe("adopt_memory_storage_fields", () => {
  it("keeps the storage keys that still have items to move from both vaults", () => {
    const first = btoa("a".repeat(32));
    const second = btoa("b".repeat(32));
    const vault = {
      ...vault_with("server"),
      unswept_server_known_keks: [first],
    };

    adopt_memory_storage_fields(vault, {
      ...vault_with("memory"),
      unswept_server_known_keks: [second],
    });

    expect(vault.unswept_server_known_keks).toEqual([first, second]);
  });
});

describe("keep_device_keys", () => {
  const previous_set = (name: string, padding = 0) => ({
    ratchet_identity_key: `${name}-key`.padEnd(padding, "."),
    ratchet_identity_public: `${name}-public`,
    ratchet_signed_prekey: `${name}-prekey`,
    ratchet_signed_prekey_public: `${name}-prekey-public`,
  });
  const sealed_and_opened = async (
    server: EncryptedVault,
    memory: EncryptedVault | null,
  ) => {
    const sealed = await encrypt_vault(
      keep_device_keys(server, memory),
      PASSWORD,
    );

    return decrypt_vault(sealed.encrypted_vault, sealed.vault_nonce, PASSWORD);
  };
  const publics = (vault: EncryptedVault) =>
    (vault.ratchet_previous_keys ?? []).map(
      (set) => set.ratchet_identity_public,
    );

  it("saves the server sets and the sets held only on this device", async () => {
    const saved = await sealed_and_opened(
      {
        ...vault_with("server"),
        ratchet_previous_keys: [previous_set("held")],
      },
      {
        ...vault_with("device"),
        ratchet_previous_keys: [previous_set("local")],
      },
    );

    expect(saved.ratchet_identity_public).toBe("server");
    expect(publics(saved)).toEqual(["held-public", "device", "local-public"]);
  });

  it("keeps every server set when the device sets don't fit", async () => {
    const held = Array.from({ length: 135 }, (_, index) =>
      previous_set(`held-${index}`, 5500),
    );
    const saved = await sealed_and_opened(
      { ...vault_with("server"), ratchet_previous_keys: held },
      vault_with("device"),
    );

    expect(publics(saved)).toEqual(
      held.map((set) => set.ratchet_identity_public),
    );
  });

  it("keeps the finished key repair mark only for the same identity", () => {
    const memory = { ...vault_with("server"), ratchet_regen_v4_done: true };

    expect(
      keep_device_keys(vault_with("server"), memory).ratchet_regen_v4_done,
    ).toBe(true);
    expect(
      keep_device_keys(vault_with("other"), memory).ratchet_regen_v4_done,
    ).toBeUndefined();
  });
});
