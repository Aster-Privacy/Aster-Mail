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

import { claim_rotation_notice, reset_rotation_notices } from "./rotation_notice";

const PEER = "peer@astermail.org";

describe("key change notices", () => {
  beforeEach(() => reset_rotation_notices());

  it("announces each new key once", () => {
    expect(claim_rotation_notice(PEER, "key-1")).toBe(true);
    expect(claim_rotation_notice(PEER.toUpperCase(), "key-1")).toBe(false);
    expect(claim_rotation_notice(PEER, "key-2")).toBe(true);
  });

  it("announces the same key again after a reset", () => {
    claim_rotation_notice(PEER, "key-1");
    reset_rotation_notices();

    expect(claim_rotation_notice(PEER, "key-1")).toBe(true);
  });
});
