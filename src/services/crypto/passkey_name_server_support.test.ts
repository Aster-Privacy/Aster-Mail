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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  account: "user-a",
  account_after_get: "user-a",
  capabilities: {} as Record<string, unknown> | null,
  key: null as CryptoKey | null,
  listed: [] as Record<string, unknown>[],
  sent: [] as { url: string; body: Record<string, unknown> }[],
}));

vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  get_storage_write_crypto_key: async () => h.key,
}));

vi.mock("@/services/api/client", () => {
  const record = async (url: string, body: Record<string, unknown>) => {
    h.sent.push({ url, body });

    return { data: { success: true } };
  };

  return {
    api_client: {
      get_expected_user_id: () => h.account,
      get: vi.fn(async (url: string) => {
        h.account = h.account_after_get;

        if (url.endsWith("/capabilities")) {
          return h.capabilities
            ? { data: h.capabilities }
            : { error: "not found", status: 404 };
        }

        return { data: { keys: h.listed } };
      }),
      post: vi.fn(record),
      put: vi.fn(record),
    },
  };
});

vi.mock("@/services/api/csrf", () => ({ clear_csrf_cache: vi.fn() }));

vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({
    errors: { load_failed: "did not load" },
    passkeys: { rename_unavailable: "name not changed" },
  }),
}));

import { reset_account_key_capabilities_cache } from "@/services/api/account_key";
import {
  complete_hardware_key_registration,
  list_hardware_keys,
  rename_hardware_key,
} from "@/services/api/webauthn";
import {
  is_sealed_passkey_name,
  seal_passkey_name,
} from "@/services/crypto/passkey_name";

const old_server_response = {
  format_writes: true,
  data_conversion: true,
  device_recovery: true,
};

async function new_key(usages: KeyUsage[]): Promise<CryptoKey> {
  return crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    false,
    usages,
  ) as Promise<CryptoKey>;
}

async function register_and_rename() {
  const registered = await complete_hardware_key_registration({
    id: "cred",
    raw_id: "cred",
    response: { attestation_object: "", client_data_json: "" },
    type: "public-key",
    name_encrypted: "Kitchen phone",
    challenge_token: "token",
    is_passkey: true,
  });
  const renamed = await rename_hardware_key("key-1", "Desk key");

  return { registered, renamed };
}

function expect_create_without_name_and_no_rename() {
  expect(h.sent).toHaveLength(1);
  expect(h.sent[0].url).toContain("/register/complete");
  expect(JSON.stringify(h.sent)).not.toContain("Kitchen phone");
  expect(JSON.stringify(h.sent)).not.toContain("Desk key");
  expect(h.sent[0].body.name_encrypted).toBeNull();
  expect(h.sent[0].body.challenge_token).toBe("token");
}

async function listed_names() {
  const response = await list_hardware_keys();

  return response.data?.keys.map((key) => key.name_encrypted);
}

describe("passkey names and server support", () => {
  beforeEach(async () => {
    reset_account_key_capabilities_cache();
    h.account = "user-a";
    h.account_after_get = "user-a";
    h.capabilities = old_server_response;
    h.key = await new_key(["encrypt", "decrypt"]);
    h.listed = [{ id: "key-1", name_encrypted: "Office key" }];
    h.sent = [];
  });

  it("creates without a name and leaves the stored name alone when the server response lacks the capability", async () => {
    const { registered, renamed } = await register_and_rename();

    expect(registered.data?.success).toBe(true);
    expect(registered.data?.name_not_saved).toBe(true);
    expect(renamed.data).toBeUndefined();
    expect(renamed.error).toBe("name not changed");
    expect_create_without_name_and_no_rename();
    expect(await listed_names()).toEqual(["Office key"]);
  });

  it("creates without a name and leaves the stored name alone when the capability request fails", async () => {
    h.capabilities = null;

    const { registered, renamed } = await register_and_rename();

    expect(registered.data?.success).toBe(true);
    expect(registered.data?.name_not_saved).toBe(true);
    expect(renamed.data).toBeUndefined();
    expect(renamed.error).toBe("name not changed");
    expect_create_without_name_and_no_rename();
    expect(await listed_names()).toEqual(["Office key"]);
  });

  it("creates without a name and leaves the stored name alone when sealing throws", async () => {
    h.capabilities = { ...old_server_response, sealed_passkey_names: true };
    h.key = await new_key(["decrypt"]);
    await expect(seal_passkey_name("Desk key")).rejects.toThrow();

    const { registered, renamed } = await register_and_rename();

    expect(registered.data?.success).toBe(true);
    expect(registered.data?.name_not_saved).toBe(true);
    expect(renamed.data).toBeUndefined();
    expect(renamed.error).toBe("name not changed");
    expect_create_without_name_and_no_rename();
    expect(await listed_names()).toEqual(["Office key"]);
  });

  it("sends sealed names when the server response has the capability", async () => {
    h.capabilities = { ...old_server_response, sealed_passkey_names: true };

    const { registered, renamed } = await register_and_rename();

    expect(registered.data).toEqual({ success: true });
    expect(
      is_sealed_passkey_name(h.sent[0].body.name_encrypted as string),
    ).toBe(true);
    expect(is_sealed_passkey_name(h.sent[1].body.friendly_name as string)).toBe(
      true,
    );
    expect(renamed.data).toEqual({ success: true });
  });

  it("returns no names when the account changes while they load", async () => {
    h.account_after_get = "user-b";

    const response = await list_hardware_keys();

    expect(response.data).toBeUndefined();
    expect(response.error).toBe("did not load");
  });

  it("sends no name when the account changes before it is saved", async () => {
    h.capabilities = { ...old_server_response, sealed_passkey_names: true };
    h.account_after_get = "user-b";

    const renamed = await rename_hardware_key("key-1", "Desk key");

    expect(h.sent).toHaveLength(0);
    expect(renamed.error).toBe("name not changed");
  });

  it("keeps showing stored names on a server without the capability", async () => {
    h.listed = [
      { id: "a", name_encrypted: "Office key" },
      { id: "b", name_encrypted: await seal_passkey_name("Phone") },
      { id: "c", name_encrypted: null },
    ];

    const response = await list_hardware_keys();

    expect(response.data?.keys.map((key) => key.name_encrypted)).toEqual([
      "Office key",
      "Phone",
      null,
    ]);
  });
});
