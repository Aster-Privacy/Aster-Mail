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

const screens = [
  "src/pages/reset_password.tsx",
  "src/pages/forgot_password/recovery_screens.tsx",
  "src/components/register/register_step_recovery.tsx",
  "src/components/settings/security/recovery_codes_modal.tsx",
];

function read_screen(path: string): string {
  return readFileSync(resolve(process.cwd(), path), "utf8");
}

describe("recovery code screens", () => {
  it.each(screens)("%s shows codes with the shared list", (path) => {
    expect(read_screen(path)).toContain("<RecoveryCodeList");
  });

  it.each(screens)("%s never blurs the codes", (path) => {
    expect(read_screen(path)).not.toMatch(/blur\(/);
  });
});
