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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import * as openpgp from "openpgp";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const server = vi.hoisted(() => ({
  sealed: "",
  nonce: "",
  sha: "",
  puts: 0,
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({
    user: { id: "11111111-2222-4333-8444-555555555555" },
  }),
}));

vi.mock("@/services/api/client", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/client")>()),
  api_client: {
    get: async () => ({
      data: {
        encrypted_vault: server.sealed,
        vault_nonce: server.nonce,
        vault_sha256: server.sha,
      },
    }),
    put: async (_path: string, body: Record<string, string>) => {
      if (body.expected_vault_sha256 !== server.sha) {
        return { error: "conflict", status: 409 };
      }
      server.puts += 1;
      server.sealed = body.encrypted_vault;
      server.nonce = body.vault_nonce;
      server.sha = `sha-${server.puts}`;

      return { data: { success: true } };
    },
  },
}));

vi.mock("@/services/crypto/account_key_loader", () => ({
  load_account_keys_for_session: vi.fn().mockResolvedValue(0),
}));

vi.mock("@/services/crypto/vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [],
}));

vi.mock("./session_confirmation", async (import_original) => ({
  ...(await import_original<typeof import("./session_confirmation")>()),
  run_when_session_confirmed: vi.fn(),
}));

import { run_when_session_confirmed } from "./session_confirmation";
import { decrypt_vault_with_lock } from "./vault_decryption";

import { array_to_base64 } from "@/services/crypto/base64";
import { decrypt_vault, encrypt_vault } from "@/services/crypto/key_manager";
import {
  clear_vault_from_memory,
  get_passphrase_from_memory,
  get_vault_from_memory,
} from "@/services/crypto/memory_key_store";
import { raise_vault_generation } from "@/services/crypto/raise_vault_generation";
import { retired_storage_kek_id } from "@/services/crypto/retired_storage_keks";
import { is_session_handle } from "@/services/crypto/session_secret";
import {
  pin_vault_generation,
  read_vault_generation_pin,
} from "@/services/crypto/vault_generation";
import {
  is_format_retired,
  with_format_retired,
} from "@/services/format_retirement/record";

const USER_ID = "11111111-2222-4333-8444-555555555555";
const PASSWORD = "Vault-Markers-Passw0rd-7";
const RECORD_KEY = `astermail_vault_key_record_${USER_ID}`;
const SAVED_NUMBER = 9;
const OLDER_NUMBER = 6;
const LONG_TEST = 120000;
const STORAGE_KEY = array_to_base64(new Uint8Array(32).fill(3));
const RETIRED_RAW = new Uint8Array(32).fill(5);
const RETIRED_KEY = array_to_base64(RETIRED_RAW);
const RETIRED_ID = retired_storage_kek_id(RETIRED_RAW);

let identity = "";

function older_vault(): EncryptedVault {
  return {
    identity_key: identity,
    previous_keys: [],
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    data_kek: STORAGE_KEY,
    data_kek_random: true,
    vault_format: 2,
    legacy_keks: [{ k: RETIRED_KEY, added_at: "2026-01-01T00:00:00.000Z" }],
    vault_generation: OLDER_NUMBER,
    vault_generation_ready: true,
  } as EncryptedVault;
}

function newest_vault(): EncryptedVault {
  const vault = older_vault();

  return {
    ...vault,
    legacy_keks: undefined,
    retired_storage_kek_ids: [RETIRED_ID],
    format_retirements: with_format_retired(vault, "inbound_plaintext", 1, 0),
    vault_generation: SAVED_NUMBER,
  };
}

async function serve(vault: EncryptedVault): Promise<void> {
  const sealed = await encrypt_vault(vault, PASSWORD);

  server.sealed = sealed.encrypted_vault;
  server.nonce = sealed.vault_nonce;
  server.sha = "sha-0";
  server.puts = 0;
}

function sign_in() {
  return decrypt_vault_with_lock(
    server.sealed,
    server.nonce,
    PASSWORD,
    USER_ID,
  );
}

function edit_record(edit: (record: Record<string, unknown>) => void): void {
  const record = JSON.parse(localStorage.getItem(RECORD_KEY) ?? "{}");

  edit(record);
  localStorage.setItem(RECORD_KEY, JSON.stringify(record));
}

beforeEach(async () => {
  localStorage.clear();
  vi.mocked(run_when_session_confirmed).mockClear();

  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "identity", email: "identity@example.test" }],
    passphrase: PASSWORD,
    format: "armored",
  });

  identity = privateKey;
  pin_vault_generation(USER_ID, newest_vault());
  clear_vault_from_memory();
  await serve(older_vault());
}, LONG_TEST);

afterEach(() => {
  clear_vault_from_memory();
  vi.unstubAllEnvs();
  localStorage.clear();
});

describe("account markers after opening an older vault", () => {
  it.each([["true"], ["false"]])(
    "keeps them in memory and in the saved vault with a scoped session %s",
    async (scoped) => {
      vi.stubEnv("VITE_SCOPE_SESSION_SECRET", scoped);

      const opened = await sign_in();

      expect(is_session_handle(get_passphrase_from_memory())).toBe(
        scoped === "true",
      );
      expect(opened?.retired_storage_kek_ids).toEqual([RETIRED_ID]);
      expect(is_format_retired("inbound_plaintext")).toBe(true);
      expect(get_vault_from_memory()?.legacy_keks ?? []).toEqual([]);
      expect(read_vault_generation_pin(USER_ID)).toBe(SAVED_NUMBER);

      const job = vi.mocked(run_when_session_confirmed).mock.calls[0];

      expect(job[0]).toBe(USER_ID);
      expect(job[1]()).toBe(true);
      expect(await raise_vault_generation(USER_ID)).toBe(true);

      const saved = await decrypt_vault(server.sealed, server.nonce, PASSWORD);

      expect(server.puts).toBe(1);
      expect(saved.vault_generation).toBe(SAVED_NUMBER + 1);
      expect(saved.retired_storage_kek_ids).toEqual([RETIRED_ID]);
      expect(saved.format_retirements?.classes.inbound_plaintext?.v).toBe(1);
      expect(saved.legacy_keks ?? []).toEqual([]);
      expect(is_format_retired("inbound_plaintext")).toBe(true);
    },
    LONG_TEST,
  );

  it(
    "keeps them when the older vault is opened twice before a save",
    async () => {
      await sign_in();
      clear_vault_from_memory();
      await sign_in();

      expect(is_format_retired("inbound_plaintext")).toBe(true);
      expect(get_vault_from_memory()?.retired_storage_kek_ids).toEqual([
        RETIRED_ID,
      ]);
    },
    LONG_TEST,
  );

  it.each<[string, (record: Record<string, unknown>) => void]>([
    ["missing", (record) => void delete record.markers],
    ["unreadable", (record) => void (record.markers = "AAAA")],
  ])(
    "stays closed when they are %s on this device",
    async (_, edit) => {
      edit_record(edit);

      await expect(sign_in()).rejects.toThrow("vault_rolled_back");
      expect(get_vault_from_memory()).toBeNull();
      expect(read_vault_generation_pin(USER_ID)).toBe(SAVED_NUMBER);
    },
    LONG_TEST,
  );

  it("keeps them unreadable in local storage", () => {
    const record = localStorage.getItem(RECORD_KEY) ?? "";

    expect(record).toContain("markers");
    expect(record).not.toContain(RETIRED_ID);
    expect(record).not.toContain("inbound_plaintext");
  });
});
