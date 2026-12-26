//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect } from "vitest";

import { opened_message_is_collapsed } from "./use_opened_message_anchor";

describe("opened_message_is_collapsed", () => {
  const long_ids = ["a", "b", "c", "d", "e", "f", "g", "h", "i"];

  it("is false for every message of a short conversation", () => {
    const ids = long_ids.slice(0, 8);

    ids.forEach((id) => {
      expect(opened_message_is_collapsed(ids, id)).toBe(false);
    });
  });

  it("is true for a message in the middle of a very long conversation", () => {
    expect(opened_message_is_collapsed(long_ids, "b")).toBe(true);
    expect(opened_message_is_collapsed(long_ids, "g")).toBe(true);
  });

  it("is false for the first message and the visible tail", () => {
    expect(opened_message_is_collapsed(long_ids, "a")).toBe(false);
    expect(opened_message_is_collapsed(long_ids, "h")).toBe(false);
    expect(opened_message_is_collapsed(long_ids, "i")).toBe(false);
    expect(opened_message_is_collapsed(long_ids, "missing")).toBe(false);
  });
});
