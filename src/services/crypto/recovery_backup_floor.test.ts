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
import { beforeEach, describe, expect, it } from "vitest";

import {
  MAX_RECOVERY_BACKUP_GENERATION,
  fit_recovery_backup_binding,
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
  settle_recovery_backup_floor,
} from "./recovery_backup_floor";

const USER = "user-floor";

describe("fit_recovery_backup_binding", () => {
  it("keeps a generation within the step the server accepts", () => {
    expect(
      fit_recovery_backup_binding({ user_id: USER, generation: 1034 }, 10),
    ).toEqual({ user_id: USER, generation: 1034 });
  });

  it("returns to one above the server once the step is exceeded", () => {
    expect(
      fit_recovery_backup_binding({ user_id: USER, generation: 1035 }, 10),
    ).toEqual({ user_id: USER, generation: 11 });
  });

  it("leaves the generation alone when the server holds none", () => {
    expect(
      fit_recovery_backup_binding({ user_id: USER, generation: 90000 }, 0),
    ).toEqual({ user_id: USER, generation: 90000 });
  });

  it("drops the binding past the end of the range", () => {
    expect(
      fit_recovery_backup_binding({
        user_id: USER,
        generation: MAX_RECOVERY_BACKUP_GENERATION + 1,
      }),
    ).toBeNull();
    expect(
      fit_recovery_backup_binding(
        { user_id: USER, generation: MAX_RECOVERY_BACKUP_GENERATION + 1 },
        MAX_RECOVERY_BACKUP_GENERATION,
      ),
    ).toBeNull();
    expect(
      fit_recovery_backup_binding({
        user_id: USER,
        generation: MAX_RECOVERY_BACKUP_GENERATION,
      }),
    ).toEqual({ user_id: USER, generation: MAX_RECOVERY_BACKUP_GENERATION });
  });
});

describe("settle_recovery_backup_floor", () => {
  beforeEach(() => {
    globalThis.localStorage?.clear();
  });

  it("moves the floor down to a generation the server accepted", () => {
    raise_recovery_backup_floor(USER, 5000);
    settle_recovery_backup_floor(USER, 11);

    expect(read_recovery_backup_floor(USER)).toBe(11);
  });

  it("ignores a floor at the end of the range so the device is not stuck", () => {
    settle_recovery_backup_floor(USER, MAX_RECOVERY_BACKUP_GENERATION);

    expect(read_recovery_backup_floor(USER)).toBe(0);
  });

  it("ignores generations that are not positive safe integers", () => {
    raise_recovery_backup_floor(USER, 9);
    settle_recovery_backup_floor(USER, 0);
    settle_recovery_backup_floor(USER, 2 ** 60);

    expect(read_recovery_backup_floor(USER)).toBe(9);
  });
});
