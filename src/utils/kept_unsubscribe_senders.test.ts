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
import { describe, it, expect } from "vitest";

import {
  add_kept_sender,
  is_sender_kept,
  sanitize_kept_senders,
} from "./kept_unsubscribe_senders";

describe("kept unsubscribe senders", () => {
  it("stores one lowercase trimmed address per sender", () => {
    const kept = add_kept_sender([], " Info@MCABayArea.org ");

    expect(kept).toEqual(["info@mcabayarea.org"]);
    expect(add_kept_sender(kept, "INFO@mcabayarea.org")).toEqual(kept);
  });

  it("ignores empty addresses", () => {
    expect(add_kept_sender(["a@b.org"], "  ")).toEqual(["a@b.org"]);
    expect(is_sender_kept(["a@b.org"], "")).toBe(false);
  });

  it("matches per sender without regard to case", () => {
    const kept = ["info@mcabayarea.org"];

    expect(is_sender_kept(kept, "Info@McaBayArea.org")).toBe(true);
    expect(is_sender_kept(kept, "other@mcabayarea.org")).toBe(false);
    expect(is_sender_kept(undefined, "info@mcabayarea.org")).toBe(false);
  });

  it("repairs a malformed stored list", () => {
    expect(sanitize_kept_senders("x")).toEqual([]);
    expect(sanitize_kept_senders(["A@b.org", 4, "", "a@b.org", null])).toEqual([
      "a@b.org",
    ]);
  });
});
