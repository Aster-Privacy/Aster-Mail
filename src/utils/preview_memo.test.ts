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
import { beforeEach, describe, expect, it } from "vitest";

import { content_digest } from "@/utils/content_digest";
import {
  build_body_preview_cached,
  clear_preview_memo,
} from "@/utils/preview_text";

describe("content_digest", () => {
  it("separates the parts it is given", () => {
    expect(content_digest("a", "bc")).not.toBe(content_digest("ab", "c"));
    expect(content_digest("a", "")).not.toBe(content_digest("", "a"));
  });

  it("tells a lone surrogate from the replacement character", () => {
    expect(content_digest("\ud800")).not.toBe(content_digest("�"));
  });

  it("is stable for the same input", () => {
    expect(content_digest("same", "input")).toBe(
      content_digest("same", "input"),
    );
  });
});

describe("build_body_preview_cached", () => {
  beforeEach(() => clear_preview_memo());

  it("rebuilds the preview when same-length content changes under one id", () => {
    const first = build_body_preview_cached(
      "m1",
      "Sign in at relay.example",
      "",
    );
    const second = build_body_preview_cached(
      "m1",
      "Your account is ready no",
      "",
    );

    expect(first).toContain("relay.example");
    expect(second).toContain("Your account is ready");
  });

  it("rebuilds the preview when only the html changes", () => {
    build_body_preview_cached("m2", "", "<p>Quarterly report</p>");

    expect(
      build_body_preview_cached("m2", "", "<p>Quarterlyxreport</p>"),
    ).toContain("Quarterlyxreport");
  });

  it("rebuilds the preview when only the subject changes", () => {
    build_body_preview_cached("m3", "Weekly notes", "", "Weekly");

    expect(
      build_body_preview_cached("m3", "Weekly notes", "", "Monthly"),
    ).toContain("Weekly notes");
  });

  it("returns the same preview for the same content", () => {
    const first = build_body_preview_cached("m4", "Hello there", "");

    expect(build_body_preview_cached("m4", "Hello there", "")).toBe(first);
  });
});
