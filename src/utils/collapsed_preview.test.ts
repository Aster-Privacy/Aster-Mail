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

import { build_collapsed_preview } from "@/utils/preview_text";

const padding = "&#847;&zwnj;&nbsp;".repeat(90);

describe("build_collapsed_preview", () => {
  it("drops preheader spacer characters instead of showing them before an ellipsis", () => {
    const html = `<div>From all of us at Aster, thank you for being here.${padding}</div>`;

    expect(build_collapsed_preview(html)).toBe(
      "From all of us at Aster, thank you for being here.",
    );
  });

  it("keeps padding-free text after the spacer run", () => {
    const html = `<div>Hello there.${padding}</div><p>Read the full story inside.</p>`;

    expect(build_collapsed_preview(html)).toBe(
      "Hello there. Read the full story inside.",
    );
  });

  it("shows a hidden preheader once instead of joining it to the body", () => {
    const html = `<div style="display:none">From all of us at Aster, thank you for being here.${padding}</div><p>From all of us at Aster, thank you for being here.</p><p>We hope you have a restful holiday season.</p>`;

    expect(build_collapsed_preview(html)).toBe(
      "From all of us at Aster, thank you for being here.",
    );
  });

  it("still clips long text with an ellipsis", () => {
    const html = `<p>${"word ".repeat(60)}</p>`;
    const preview = build_collapsed_preview(html);

    expect(preview.endsWith("…")).toBe(true);
    expect(preview.length).toBeLessThanOrEqual(121);
  });
});
