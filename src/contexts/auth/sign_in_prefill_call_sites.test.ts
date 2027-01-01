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
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));

function read(name: string): string {
  return readFileSync(resolve(here, name), "utf8").replace(/\s+/g, " ");
}

describe("sign-in link call sites", () => {
  const provider = read("use_auth_provider_state.ts");

  it("sends the full address to the sign-in page", () => {
    for (const source of [provider, read("use_auth_account_state.ts")]) {
      expect(source).not.toContain('email.split("@")');
    }
  });

  it("sends the reason for each kind of sign-out", () => {
    expect(provider).toContain(
      'sign_out_keeping_other_accounts( "common.signed_out_inactivity", "inactivity", )',
    );
    expect(provider).toContain(
      'sign_out_keeping_other_accounts( "common.device_revoked", "device_revoked", )',
    );
    expect(provider).toContain('navigate(restore_path("", reason))');
    expect(provider).toContain("navigate(restore_path(local, reason))");
  });
});
