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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  send: vi.fn(),
  derive: vi.fn(),
  vault_owner: "user-a" as string | null,
  session_user: "user-a" as string | null,
  on_load: () => undefined as void,
}));

vi.mock("@/services/api/key_rotation", () => ({
  republish_identity_key: (...args: unknown[]) => h.send(...args),
}));

vi.mock("@/services/api/step_up", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/step_up")>()),
  derive_step_up_credentials: (...args: unknown[]) => h.derive(...args),
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => {
    h.on_load();

    return openpgp;
  },
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => h.vault_owner,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => h.session_user,
  get_current_account: async () =>
    h.session_user
      ? {
          user: {
            id: h.session_user,
            email: `${h.session_user}@example.com`,
            display_name: h.session_user,
          },
        }
      : null,
}));

const { repair_identity_key } = await import("./identity_republish");
const { register_key_publish_prompt } = await import("./key_publish_step_up");

const server_key = btoa("stored identity");
let vault_key = "";

function switch_account(): void {
  h.vault_owner = "user-b";
  h.session_user = "user-b";
}

function return_to_first_account(): void {
  h.vault_owner = "user-a";
  h.session_user = "user-a";
}

describe("identity key republish across an account switch", () => {
  beforeAll(async () => {
    const generated = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ email: "user-a@example.com" }],
      passphrase: "passphrase",
      format: "armored",
    });

    vault_key = generated.privateKey;
  });

  beforeEach(() => {
    h.send.mockReset();
    h.send.mockResolvedValue({ data: { success: true } });
    h.derive.mockReset();
    h.derive.mockResolvedValue({ password_hash: "derived" });
    h.on_load = () => undefined;
    return_to_first_account();
  });

  it("publishes for the account that started the repair", async () => {
    expect(
      await repair_identity_key(server_key, vault_key, "passphrase", "user-a"),
    ).toBe("repaired");
    expect(h.send).toHaveBeenCalledTimes(1);
  });

  it("derives no proof when the account switches during the key check", async () => {
    h.on_load = switch_account;

    const outcome = await repair_identity_key(
      server_key,
      vault_key,
      "passphrase",
      "user-a",
    );

    expect(outcome).toBe("failed");
    expect(h.derive).not.toHaveBeenCalled();
    expect(h.send).not.toHaveBeenCalled();
  });

  it("sends nothing when the account switches while the proof is prepared", async () => {
    h.derive.mockImplementationOnce(async () => {
      switch_account();

      return { password_hash: "derived" };
    });

    expect(
      await repair_identity_key(server_key, vault_key, "passphrase", "user-a"),
    ).toBe("failed");
    expect(h.send).not.toHaveBeenCalled();

    return_to_first_account();

    expect(
      await repair_identity_key(server_key, vault_key, "passphrase", "user-a"),
    ).toBe("repaired");
  });

  it("asks for no password when the account switches during the first send", async () => {
    const prompt = vi.fn(async () => undefined);
    const unregister = register_key_publish_prompt(prompt);

    h.send.mockImplementationOnce(async () => {
      switch_account();

      return { code: "INVALID_CREDENTIALS" };
    });

    const outcome = await repair_identity_key(
      server_key,
      vault_key,
      "passphrase",
      "user-a",
    );

    unregister();

    expect(outcome).toBe("failed");
    expect(prompt).not.toHaveBeenCalled();
    expect(h.send).toHaveBeenCalledTimes(1);
  });
});
