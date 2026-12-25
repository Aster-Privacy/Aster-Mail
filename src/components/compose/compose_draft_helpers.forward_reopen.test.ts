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
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/compose/compose_base64", () => ({
  array_buffer_to_base64: () => "",
  base64_to_array_buffer: () => new ArrayBuffer(0),
}));

import { forward_source_to_load } from "./compose_draft_helpers";

describe("forward attachments on draft open", () => {
  it("loads the source attachments for a new forward", () => {
    expect(
      forward_source_to_load({
        id: "",
        draft_type: "forward",
        forward_from_id: "mail-1",
      }),
    ).toBe("mail-1");
  });

  it("keeps a saved forward draft whose attachments were all removed", () => {
    expect(
      forward_source_to_load({
        id: "draft-1",
        draft_type: "forward",
        forward_from_id: "mail-1",
      }),
    ).toBeUndefined();
  });

  it("does not load attachments for a restored send or a reply", () => {
    expect(
      forward_source_to_load({
        id: "",
        draft_type: "forward",
        forward_from_id: "mail-1",
        is_restored_send: true,
      }),
    ).toBeUndefined();
    expect(
      forward_source_to_load({
        id: "",
        draft_type: "reply",
        forward_from_id: "mail-1",
      }),
    ).toBeUndefined();
  });

  it("does not load attachments the sender left out", () => {
    expect(
      forward_source_to_load({
        id: "",
        draft_type: "forward",
        forward_from_id: "mail-1",
        withhold_forward_attachments: true,
      }),
    ).toBeUndefined();
  });
});
