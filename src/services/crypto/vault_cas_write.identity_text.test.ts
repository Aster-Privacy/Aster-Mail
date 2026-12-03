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

import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const USER_ID = "11111111-2222-4333-8444-555555555555";
const PASSWORD = "Vault-Text-Passw0rd-41";
const LONG_TEST = { timeout: 180000 };

const server: {
  vault: { encrypted_vault: string; vault_nonce: string; vault_sha256: string } | null;
} = { vault: null };

async function sha_of(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );

  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { id: USER_ID } }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () =>
      server.vault ? { data: server.vault } : { error: "missing", code: "NOT_FOUND" },
    put: async (_path: string, body: Record<string, string>) => {
      if (server.vault && body.expected_vault_sha256 !== server.vault.vault_sha256) {
        return { error: "conflict", status: 409 };
      }
      server.vault = {
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
        vault_sha256: await sha_of(body.encrypted_vault),
      };

      return { data: { success: true } };
    },
  },
}));

vi.mock("./vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [],
}));

import { base64_to_array } from "./base64";
import {
  decrypt_envelope_with_identity_key,
  encrypt_envelope_with_identity_key,
} from "./envelope";
import { vault_identity_key_materials } from "./identity_key_materials";
import { decrypt_vault, encrypt_vault } from "./key_manager";
import { generate_identity_keypair } from "./key_manager_pgp";
import { reprotect_pgp_key } from "./key_manager_pgp_keygen";
import { clear_vault_from_memory } from "./memory_key_store";
import { write_vault_merged } from "./vault_cas_write";

const OLD_PASS = "old key passphrase for text tests";

let original_text: string;
let rearmored_text: string;
let other_key_text: string;

function vault_of(identity_key: string, extra: Partial<EncryptedVault> = {}): EncryptedVault {
  return {
    identity_key,
    signed_prekey: "prekey",
    signed_prekey_private: "prekey_private",
    recovery_codes: [],
    ...extra,
  };
}

async function put_server_vault(vault: EncryptedVault): Promise<void> {
  const { encrypted_vault, vault_nonce } = await encrypt_vault(vault, PASSWORD);

  server.vault = {
    encrypted_vault,
    vault_nonce,
    vault_sha256: await sha_of(encrypted_vault),
  };
}

async function read_server_vault(): Promise<EncryptedVault> {
  if (!server.vault) throw new Error("no vault");

  return decrypt_vault(server.vault.encrypted_vault, server.vault.vault_nonce, PASSWORD);
}

async function opens_with_any(
  materials: string[],
  sealed: { encrypted: string; nonce: string },
): Promise<boolean> {
  for (const material of materials) {
    const opened = await decrypt_envelope_with_identity_key(
      material,
      base64_to_array(sealed.encrypted),
      base64_to_array(sealed.nonce),
      (plain) => new TextDecoder().decode(plain),
    );

    if (opened) return true;
  }

  return false;
}

beforeAll(async () => {
  original_text = (
    await generate_identity_keypair("Ana", "ana@astermail.org", OLD_PASS)
  ).secret_key;
  rearmored_text = await reprotect_pgp_key(original_text, OLD_PASS, PASSWORD);
  other_key_text = (
    await generate_identity_keypair("Ana", "ana@astermail.org", PASSWORD)
  ).secret_key;
}, 120000);

describe("vault writes keep the text of a re-armored identity key", () => {
  beforeEach(() => {
    localStorage.clear();
    server.vault = null;
    clear_vault_from_memory();
  });

  afterEach(() => {
    clear_vault_from_memory();
  });

  it("keeps the replaced text so mail sealed with it still opens", LONG_TEST, async () => {
    const sealed = await encrypt_envelope_with_identity_key(
      { subject: "imported message" },
      original_text,
    );
    const stored_before = vault_of(original_text);

    await put_server_vault(stored_before);

    const result = await write_vault_merged({
      next: vault_of(rearmored_text),
      base: stored_before,
      passphrase: PASSWORD,
      user_id: USER_ID,
    });
    const stored = await read_server_vault();

    expect(result.status).toBe("written");
    expect(stored.identity_key).toBe(rearmored_text);
    expect(stored.legacy_identity_keys).toContain(original_text);
    expect(await opens_with_any(vault_identity_key_materials(stored), sealed)).toBe(true);
  });

  it("does not keep a different key the writer removed", LONG_TEST, async () => {
    const stored_before = vault_of(rearmored_text, {
      previous_keys: [other_key_text],
    });

    await put_server_vault(stored_before);

    await write_vault_merged({
      next: vault_of(rearmored_text, { previous_keys: [] }),
      base: stored_before,
      passphrase: PASSWORD,
      user_id: USER_ID,
    });
    const stored = await read_server_vault();

    expect(vault_identity_key_materials(stored)).not.toContain(other_key_text);
  });

  it("leaves a vault alone when the text did not change", LONG_TEST, async () => {
    const stored_before = vault_of(rearmored_text);

    await put_server_vault(stored_before);

    await write_vault_merged({
      next: { ...stored_before, recovery_codes: ["c1"] },
      base: stored_before,
      passphrase: PASSWORD,
      user_id: USER_ID,
    });
    const stored = await read_server_vault();

    expect(stored.legacy_identity_keys ?? []).toEqual([]);
    expect(stored.recovery_codes).toEqual(["c1"]);
  });
});
