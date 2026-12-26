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
import type { Rgba } from "@/lib/email_contrast_repair";

import { BODY_TEXT_CONTRAST, contrast_ratio } from "@/lib/email_ink";
import {
  composite_over,
  parse_css_color,
  rgba_to_hex,
} from "@/lib/email_contrast_repair";
import { resolve_effective_background } from "@/lib/compose_readable_color";

export const QUOTE_SCOPE_ATTRIBUTE = "data-quote-scope";

const QUOTE_ROOT_SELECTOR = "blockquote, .aster_quote, .gmail_quote";
const MAX_QUOTE_ELEMENTS = 3000;
const DARK_FALLBACK_INK = "#374151";
const LIGHT_FALLBACK_INK = "#e5e7eb";

function read_secondary_ink(editor: HTMLElement): string | null {
  const value =
    getComputedStyle(editor).getPropertyValue("--text-secondary") ||
    getComputedStyle(editor.ownerDocument.documentElement).getPropertyValue(
      "--text-secondary",
    );
  const color = parse_css_color(value.trim());

  return color ? rgba_to_hex(color) : null;
}

function read_own_color(element: Element, editor: Element): Rgba | null {
  let current: Element | null = element;

  while (current && current !== editor) {
    const declared =
      (current as HTMLElement).style?.color ||
      (current.tagName === "FONT" ? current.getAttribute("color") : null);
    const color = declared ? parse_css_color(declared) : null;

    if (color) return color;
    current = current.parentElement;
  }

  return null;
}

function readable_ink(secondary: string | null, background: string): string {
  if (
    secondary &&
    contrast_ratio(secondary, background) >= BODY_TEXT_CONTRAST
  ) {
    return secondary;
  }

  return contrast_ratio(DARK_FALLBACK_INK, background) >=
    contrast_ratio(LIGHT_FALLBACK_INK, background)
    ? DARK_FALLBACK_INK
    : LIGHT_FALLBACK_INK;
}

function child_path(element: Element, editor: Element): string {
  const steps: string[] = [];
  let current: Element = element;

  while (current !== editor && current.parentElement) {
    const index = Array.prototype.indexOf.call(
      current.parentElement.children,
      current,
    );

    steps.unshift(`>:nth-child(${index + 1})`);
    current = current.parentElement;
  }

  return steps.join("");
}

export function build_quote_readable_css(
  editor: HTMLElement,
  scope: string,
): string {
  const quoted = new Set<Element>();

  editor.querySelectorAll(QUOTE_ROOT_SELECTOR).forEach((root) => {
    quoted.add(root);
    root.querySelectorAll("*").forEach((child) => quoted.add(child));
  });

  if (quoted.size === 0) return "";

  const secondary = read_secondary_ink(editor);
  const selectors_by_ink = new Map<string, string[]>();

  Array.from(quoted)
    .slice(0, MAX_QUOTE_ELEMENTS)
    .forEach((element) => {
      const background = resolve_effective_background(element);
      const own = read_own_color(element, editor);

      if (own) {
        const painted = rgba_to_hex(
          composite_over(own, parse_css_color(background)!),
        );

        if (contrast_ratio(painted, background) >= BODY_TEXT_CONTRAST) return;
      }

      const ink = readable_ink(secondary, background);
      const selector = `[${QUOTE_SCOPE_ATTRIBUTE}="${scope}"]${child_path(element, editor)}`;
      const selectors = selectors_by_ink.get(ink);

      if (selectors) selectors.push(selector);
      else selectors_by_ink.set(ink, [selector]);
    });

  return Array.from(
    selectors_by_ink,
    ([ink, selectors]) =>
      `${selectors.join(",\n")} {\n  color: ${ink} !important;\n}`,
  ).join("\n");
}
