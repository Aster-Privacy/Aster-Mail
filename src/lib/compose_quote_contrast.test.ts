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
import { afterEach, describe, expect, it } from "vitest";

import {
  QUOTE_FORCED_DARK_STYLE_ATTRIBUTE,
  apply_quote_contrast,
  read_unrepaired_quote_html,
} from "@/lib/compose_quote_contrast";
import { QUOTE_FORCED_DARK_CLASS } from "@/lib/email_body_styles";
import { read_editable_quoted_html } from "@/lib/editable_quoted_html";
import { ORIGINAL_STYLE_ATTRIBUTE } from "@/lib/email_contrast_repair";
import { contrast_ratio } from "@/lib/email_ink";

const QUOTE_SURFACE = "#262626";

const HELP_DESK_QUOTE =
  '<table style="background-color: #ffffff"><tr><td>' +
  '<p id="meta" style="color: #999999; font-size: 12px">Dec 5, 10:24</p>' +
  '<p id="body" style="color: #333333">Thanks for reaching out.</p>' +
  '<div id="faded" style="opacity: 0.4; color: #e5e5e5"><span>Reply above this line</span></div>' +
  "</td></tr></table>";

function mount_quote(): HTMLElement {
  const container = document.createElement("div");

  container.style.backgroundColor = QUOTE_SURFACE;
  container.style.color = "#d4d4d4";
  container.innerHTML = HELP_DESK_QUOTE;
  document.body.appendChild(container);

  return container;
}

afterEach(() => {
  document.body.innerHTML = "";
  document.head
    .querySelectorAll(`style[${QUOTE_FORCED_DARK_STYLE_ATTRIBUTE}]`)
    .forEach((style) => style.remove());
});

describe("apply_quote_contrast", () => {
  it("lifts unreadable quoted text on a forced dark quote surface", () => {
    const container = mount_quote();

    apply_quote_contrast(container, true);

    const body = container.querySelector<HTMLElement>("#body")!;
    const color = getComputedStyle(body).color;

    expect(contrast_ratio(color, QUOTE_SURFACE)).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps dark text on a light table without forced dark", () => {
    const container = mount_quote();

    apply_quote_contrast(container, false);

    const body = container.querySelector<HTMLElement>("#body")!;

    expect(body.getAttribute("style")).toBe("color: #333333");
    expect(
      contrast_ratio(getComputedStyle(body).color, "#ffffff"),
    ).toBeGreaterThanOrEqual(4.5);
  });

  it("marks the quote for forced dark only when asked", () => {
    const container = mount_quote();

    apply_quote_contrast(container, true);

    expect(container.classList.contains(QUOTE_FORCED_DARK_CLASS)).toBe(true);
    expect(
      document.head.querySelector(
        `style[${QUOTE_FORCED_DARK_STYLE_ATTRIBUTE}]`,
      ),
    ).not.toBeNull();

    apply_quote_contrast(container, false);

    expect(container.classList.contains(QUOTE_FORCED_DARK_CLASS)).toBe(false);
  });

  it("keeps repaired colors out of the html that gets saved and sent", () => {
    const container = mount_quote();
    const authored = container.innerHTML;

    apply_quote_contrast(container, true);

    expect(container.innerHTML).not.toBe(authored);
    expect(read_unrepaired_quote_html(container)).toBe(authored);
    expect(read_editable_quoted_html(container)).not.toContain(
      ORIGINAL_STYLE_ATTRIBUTE,
    );
    expect(read_editable_quoted_html(container)).toContain("color: #333333");
  });

  it("repairs again from the authored colors after a theme change", () => {
    const container = mount_quote();

    apply_quote_contrast(container, true);
    container.style.backgroundColor = "#ffffff";
    container.style.color = "#111111";
    apply_quote_contrast(container, false);

    const body = container.querySelector<HTMLElement>("#body")!;

    expect(body.getAttribute("style")).toBe("color: #333333");
  });
});
