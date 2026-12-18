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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const read_source = (path: string): string =>
  readFileSync(resolve(__dirname, "..", path), "utf-8");

const vault_opens = (source: string): string[] =>
  source.split("decrypt_vault(").slice(1).map((rest) => rest.split(");")[0]);

describe("sign-in vault opens after a reset", () => {
  it.each([
    ["pages/use_sign_in_page.ts", 5],
    ["pages/sign_in.tsx", 1],
    ["pages/mobile/mobile_sign_in_handlers.ts", 1],
    ["pages/mobile/use_mobile_sign_in.ts", 1],
    ["components/common/desktop_code_sign_in.tsx", 1],
  ])("passes the reported reset count in %s", (path, expected) => {
    const opens = vault_opens(read_source(path));

    expect(opens).toHaveLength(expected);
    for (const call of opens) {
      expect(call).toContain("server_reports_new_recovery(");
      expect(call).toContain(".vault_recovered_write_count");
    }
  });

  it.each([
    "services/app_lock_unlock.ts",
    "services/key_rotation_service.ts",
    "native/desktop_device_auth.ts",
  ])("checks the password without the open floor in %s", (path) => {
    const opens = vault_opens(read_source(path));

    expect(opens.length).toBeGreaterThan(0);
    for (const call of opens) {
      expect(call.replace(/\s+/g, " ")).toMatch(/undefined, false, ?$/);
    }
  });
});
