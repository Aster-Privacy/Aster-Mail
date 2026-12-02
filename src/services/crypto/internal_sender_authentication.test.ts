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

import { pgp_body_end_to_end } from "./internal_sender_authentication";

const internal = { is_external: false, item_type: "received" };

describe("pgp_body_end_to_end", () => {
  it("needs a verified signature on received Aster mail", () => {
    expect(
      pgp_body_end_to_end({ decrypted: true, verified: false }, internal),
    ).toBe(false);
    expect(
      pgp_body_end_to_end({ decrypted: true, verified: true }, internal),
    ).toBe(true);
  });

  it("keeps outside, sent, and unknown origin mail as before", () => {
    const unsigned = { decrypted: true, verified: false };

    expect(
      pgp_body_end_to_end(unsigned, {
        is_external: true,
        item_type: "received",
      }),
    ).toBe(true);
    expect(
      pgp_body_end_to_end(unsigned, { is_external: false, item_type: "sent" }),
    ).toBe(true);
    expect(pgp_body_end_to_end(unsigned, undefined)).toBe(true);
  });

  it("never counts a body that did not decrypt", () => {
    expect(
      pgp_body_end_to_end({ decrypted: false, verified: true }, internal),
    ).toBe(false);
  });
});
