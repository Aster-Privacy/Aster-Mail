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
  backup_floor_within_reach,
  fit_recovery_backup_binding,
  is_backup_ahead,
  next_recovery_backup_binding,
  raise_recovery_backup_floor,
  read_recovery_backup_floor,
} from "./recovery_backup_floor";

const USER = "user-floor";

describe("backup_floor_within_reach", () => {
  it("reaches the server floor only inside one step", () => {
    expect(backup_floor_within_reach(0, 0)).toBe(true);
    expect(backup_floor_within_reach(0, 9000)).toBe(true);
    expect(backup_floor_within_reach(1023, 0)).toBe(true);
    expect(backup_floor_within_reach(1024, 0)).toBe(false);
    expect(backup_floor_within_reach(2000, 977)).toBe(true);
    expect(backup_floor_within_reach(2000, 976)).toBe(false);
    expect(backup_floor_within_reach(MAX_RECOVERY_BACKUP_GENERATION, 0)).toBe(
      true,
    );
  });
});

describe("is_backup_ahead", () => {
  it("is ahead only when a known server floor is out of reach", () => {
    const binding = { user_id: USER, generation: 2001 };

    expect(is_backup_ahead(binding, 976)).toBe(true);
    expect(is_backup_ahead(binding, 977)).toBe(false);
    expect(is_backup_ahead(binding, 0)).toBe(true);
    expect(is_backup_ahead(binding, null)).toBe(false);
    expect(is_backup_ahead(null, 976)).toBe(false);
    expect(is_backup_ahead(binding, MAX_RECOVERY_BACKUP_GENERATION)).toBe(
      false,
    );
    expect(
      backup_floor_within_reach(2000, MAX_RECOVERY_BACKUP_GENERATION),
    ).toBe(true);
  });
});

describe("fit_recovery_backup_binding", () => {
  it("keeps a generation inside the range whatever the server reports", () => {
    expect(
      fit_recovery_backup_binding({ user_id: USER, generation: 1035 }),
    ).toEqual({ user_id: USER, generation: 1035 });
    expect(
      fit_recovery_backup_binding({ user_id: USER, generation: 90000 }),
    ).toEqual({ user_id: USER, generation: 90000 });
  });

  it("drops the binding at the end of the range", () => {
    for (const generation of [
      MAX_RECOVERY_BACKUP_GENERATION,
      MAX_RECOVERY_BACKUP_GENERATION + 1,
      0,
      -3,
      1.5,
    ]) {
      expect(
        fit_recovery_backup_binding({ user_id: USER, generation }),
      ).toBeNull();
    }
    expect(
      fit_recovery_backup_binding({
        user_id: USER,
        generation: MAX_RECOVERY_BACKUP_GENERATION - 1,
      }),
    ).toEqual({
      user_id: USER,
      generation: MAX_RECOVERY_BACKUP_GENERATION - 1,
    });
  });
});

describe("next_recovery_backup_binding", () => {
  beforeEach(() => {
    globalThis.localStorage?.clear();
  });

  it("stays above the floor when the server reports a much lower generation", () => {
    raise_recovery_backup_floor(USER, 5000);

    expect(next_recovery_backup_binding(USER, 10)).toEqual({
      user_id: USER,
      generation: 5001,
    });
  });
});

describe("raise_recovery_backup_floor after a save", () => {
  beforeEach(() => {
    globalThis.localStorage?.clear();
  });

  it("never moves the floor down", () => {
    raise_recovery_backup_floor(USER, 5000);
    raise_recovery_backup_floor(USER, 11);

    expect(read_recovery_backup_floor(USER)).toBe(5000);

    raise_recovery_backup_floor(USER, 5001);

    expect(read_recovery_backup_floor(USER)).toBe(5001);
  });

  it("ignores a generation at the end of the range", () => {
    raise_recovery_backup_floor(USER, 9);
    raise_recovery_backup_floor(USER, MAX_RECOVERY_BACKUP_GENERATION);
    raise_recovery_backup_floor(USER, MAX_RECOVERY_BACKUP_GENERATION);

    expect(read_recovery_backup_floor(USER)).toBe(9);
  });

  it("ignores generations that are not positive safe integers", () => {
    raise_recovery_backup_floor(USER, 9);
    raise_recovery_backup_floor(USER, 0);
    raise_recovery_backup_floor(USER, 2 ** 60);

    expect(read_recovery_backup_floor(USER)).toBe(9);
  });
});
