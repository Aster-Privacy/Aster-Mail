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

import { legacy_sweep_progress_store } from "./legacy_sweep";
import { local_progress_store } from "./reseal_io";

const progress = { key_id: "key", steps: {}, hash_moves: [], held_rows: 2 };

describe("saved reseal progress", () => {
  beforeEach(() => localStorage.clear());

  it("keeps the number of held rows across a restart", () => {
    local_progress_store("user-1").save(progress);

    expect(local_progress_store("user-1").load()?.held_rows).toBe(2);
  });

  it("keeps the number of held rows across a restarted sweep", () => {
    legacy_sweep_progress_store("user-1", "marker").save(progress);

    expect(
      legacy_sweep_progress_store("user-1", "marker").load()?.held_rows,
    ).toBe(2);
  });
});
