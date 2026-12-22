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
import { describe, expect, it } from "vitest";

import { invite_sender_proof } from "./sender_identity_carry";

describe("invite sender proof", () => {
  it("takes the binding of the opened message", () => {
    expect(
      invite_sender_proof([{ id: "mail-1", e2e_sender_bound: false }], {
        id: "mail-1",
        e2e_sender_bound: true,
      }).e2e_sender_bound,
    ).toBe(false);
  });

  it("falls back to the email when the message is not in the thread", () => {
    expect(
      invite_sender_proof([], { id: "mail-1", e2e_sender_bound: true })
        .e2e_sender_bound,
    ).toBe(true);
  });
});
