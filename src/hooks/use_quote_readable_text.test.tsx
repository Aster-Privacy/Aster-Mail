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
// @vitest-environment jsdom
import type { RefObject } from "react";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { use_compose_readable_color } from "@/hooks/use_compose_readable_color";
import { contrast_ratio } from "@/lib/email_ink";
import { parse_css_color, rgba_to_hex } from "@/lib/email_contrast_repair";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const NAVY = "#111c33";
const MARKUP =
  '<div id="mine">hello</div><div class="aster_quote"><blockquote style="color: #555555"><p id="dim">quoted</p><p id="inherited" style="color: rgb(85, 85, 85)">dim</p><span id="bright" style="color: #ffcc00">bright</span><div style="background-color: #ffffff"><span id="on_white" style="color: #222222">card</span></div></blockquote></div>';

function Probe({ editor_ref }: { editor_ref: RefObject<HTMLElement | null> }) {
  use_compose_readable_color(editor_ref);

  return null;
}

function shown_color(element: Element): string | null {
  let found: string | null = null;

  document.querySelectorAll("style").forEach((style) => {
    Array.from(style.sheet?.cssRules ?? []).forEach((rule) => {
      const style_rule = rule as CSSStyleRule;

      if (!element.matches(style_rule.selectorText)) return;

      const color = parse_css_color(style_rule.style.color);

      if (color) found = rgba_to_hex(color);
    });
  });

  return found;
}

afterEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
  document.documentElement.removeAttribute("style");
});

describe("quoted text in the compose editor", () => {
  it("is readable on a dark theme without changing the message html", async () => {
    document.documentElement.style.setProperty("--text-secondary", "#cfe0fb");

    const editor = document.createElement("div");
    const host = document.createElement("div");

    editor.setAttribute("data-compose-editor", "");
    editor.style.backgroundColor = NAVY;
    editor.innerHTML = MARKUP;
    document.body.append(editor, host);

    const before = editor.innerHTML;
    const root = createRoot(host);

    await act(async () => {
      root.render(<Probe editor_ref={{ current: editor }} />);
    });

    for (const id of ["dim", "inherited"]) {
      const color = shown_color(editor.querySelector(`#${id}`)!);

      expect(color).toBe("#cfe0fb");
      expect(contrast_ratio(color!, NAVY)).toBeGreaterThanOrEqual(4.5);
    }

    expect(shown_color(editor.querySelector("#bright")!)).toBeNull();
    expect(shown_color(editor.querySelector("#on_white")!)).toBeNull();
    expect(shown_color(editor.querySelector("#mine")!)).toBeNull();
    expect(editor.innerHTML).toBe(before);

    await act(async () => root.unmount());

    expect(document.querySelector("style")).toBeNull();
  });
});
