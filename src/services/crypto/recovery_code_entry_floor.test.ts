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
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  is_accepted_recovery_code,
  is_valid_recovery_code,
} from "./recovery_key";

const SHORT_CODE = "ASTER-ABCD-EFGH-JKLM";
const CURRENT_CODE = "ASTER-ABCD-EFGH-JKLM-NPQR";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("recovery code entry floor", () => {
  it("accepts short and current codes while the switch is off", () => {
    expect(is_accepted_recovery_code(SHORT_CODE)).toBe(true);
    expect(is_accepted_recovery_code(CURRENT_CODE)).toBe(true);
  });

  it("refuses only short codes once the switch is on", () => {
    vi.stubEnv("VITE_REFUSE_SHORT_RECOVERY_CODES", "true");

    expect(is_accepted_recovery_code(SHORT_CODE)).toBe(false);
    expect(is_accepted_recovery_code("asterabcdefghjklm")).toBe(false);
    expect(is_accepted_recovery_code(CURRENT_CODE)).toBe(true);
    expect(is_accepted_recovery_code("asterabcdefghjklmnpqr")).toBe(true);
  });

  it("keeps short codes recognizable so the refresh prompt still finds them", () => {
    vi.stubEnv("VITE_REFUSE_SHORT_RECOVERY_CODES", "true");

    expect(is_valid_recovery_code(SHORT_CODE)).toBe(true);
  });

  it("never accepts malformed codes", () => {
    expect(is_accepted_recovery_code("ABCD-EFGH-JKLM-NPQR")).toBe(false);
    expect(is_accepted_recovery_code("ASTER-ABCD")).toBe(false);
  });
});
