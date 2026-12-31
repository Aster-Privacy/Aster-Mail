//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { EncryptedVault } from "./key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [],
}));

import { array_to_base64 } from "./base64";
import {
  clear_vault_from_memory,
  get_vault_from_memory,
  store_vault_in_memory,
} from "./memory_key_store";
import {
  clear_server_known_keys,
  get_unswept_untrusted_raws,
  server_known_kek_id,
  strip_server_known_keks,
} from "./server_known_keys";

const RAW = new Uint8Array(32).fill(7);
const ENCODED = array_to_base64(RAW);
const PASSWORD = "current-password";

function source_vault(): EncryptedVault {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey-private",
    recovery_codes: [],
    server_known_kek_ids: [server_known_kek_id(RAW)],
    legacy_keks: [{ k: ENCODED }] as EncryptedVault["legacy_keks"],
  };
}

async function reload(saved: EncryptedVault): Promise<EncryptedVault> {
  clear_vault_from_memory();
  clear_server_known_keys();
  await store_vault_in_memory(JSON.parse(JSON.stringify(saved)), PASSWORD);

  return get_vault_from_memory()!;
}

function unswept_raws(vault: EncryptedVault): string[] {
  return get_unswept_untrusted_raws(vault).raws.map(array_to_base64);
}

beforeEach(() => {
  localStorage.clear();
  clear_vault_from_memory();
  clear_server_known_keys();
});

describe("keys removed before stored items are moved off them", () => {
  it(
    "are still available after the app restarts",
    { timeout: 120000 },
    async () => {
      const saved = strip_server_known_keks(source_vault()).vault;

      expect(saved.legacy_keks).toEqual([]);

      const loaded = await reload(saved);

      expect(unswept_raws(loaded)).toContain(ENCODED);
      expect(loaded.legacy_keks ?? []).toEqual([]);
    },
  );

  it(
    "survive a save made from the loaded vault",
    { timeout: 120000 },
    async () => {
      await store_vault_in_memory(source_vault(), PASSWORD);

      const loaded = await reload(get_vault_from_memory()!);

      expect(unswept_raws(loaded)).toContain(ENCODED);
    },
  );

  it("are dropped once no stored item needs them", () => {
    const saved = strip_server_known_keks(source_vault()).vault;
    const swept = strip_server_known_keks({
      ...saved,
      server_known_swept_ids: [server_known_kek_id(RAW)],
    }).vault;

    expect(swept.unswept_server_known_keks).toBeUndefined();
  });
});
