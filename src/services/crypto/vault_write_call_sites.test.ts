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
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

const ALLOWED: Record<string, number> = {
  "contexts/auth/stale_local_vault_restore.ts": 1,
  "contexts/auth/use_auth_account_state.ts": 4,
  "contexts/auth/use_auth_provider_state.ts": 1,
  "contexts/auth/vault_decryption.ts": 1,
  "services/crypto/ensure_ratchet_keys.ts": 1,
  "services/crypto/gated_vault_write.ts": 1,
  "services/crypto/vault_cas_write.ts": 4,
  "services/crypto/vault_refresh.ts": 1,
  "services/shared_mailbox_session.ts": 1,
};

function source_files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);

    if (statSync(path).isDirectory()) {
      return name === "tests" || name === "node_modules" ? [] : source_files(path);
    }

    return /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

function write_calls(source: string): number {
  const pattern =
    /(?<!function )\b(?:persist_local_vault|store_vault_in_memory|store_encrypted_vault)\(/g;

  return source.match(pattern)?.length ?? 0;
}

describe("vault write call sites", () => {
  it("routes every background vault write through the gated helper", () => {
    const found: Record<string, number> = {};

    for (const path of source_files(root)) {
      const count = write_calls(readFileSync(path, "utf8"));

      if (count > 0) {
        found[relative(root, path).replace(/\\/g, "/")] = count;
      }
    }

    expect(found).toEqual(ALLOWED);
  });
});
