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
import type { ContrastRepairStats } from "@/lib/email_contrast_repair";

import {
  repair_email_contrast,
  restore_contrast_repair,
} from "@/lib/email_contrast_repair";
import {
  resolve_effective_background,
  resolve_text_color,
} from "@/lib/compose_readable_color";
import {
  QUOTE_FORCED_DARK_CLASS,
  build_quote_forced_dark_css,
} from "@/lib/email_body_styles";

export const QUOTE_FORCED_DARK_STYLE_ATTRIBUTE = "data-aster-quote-dark";

export function ensure_quote_forced_dark_style(doc: Document): void {
  const parent = doc.head ?? doc.documentElement;

  if (parent.querySelector(`style[${QUOTE_FORCED_DARK_STYLE_ATTRIBUTE}]`)) {
    return;
  }

  const style = doc.createElement("style");

  style.setAttribute(QUOTE_FORCED_DARK_STYLE_ATTRIBUTE, "");
  style.textContent = build_quote_forced_dark_css();
  parent.appendChild(style);
}

export function apply_quote_contrast(
  container: HTMLElement,
  forced_dark: boolean,
): ContrastRepairStats | null {
  const doc = container.ownerDocument;
  const view = doc.defaultView;

  restore_contrast_repair(container);
  if (forced_dark) ensure_quote_forced_dark_style(doc);
  container.classList.toggle(QUOTE_FORCED_DARK_CLASS, forced_dark);

  if (!view) return null;

  return repair_email_contrast(doc, {
    root: container,
    surface: resolve_effective_background(container),
    ink: resolve_text_color(container),
    view,
    record_original: true,
  });
}

export function read_unrepaired_quote_html(container: HTMLElement): string {
  const copy = container.cloneNode(true) as HTMLElement;

  restore_contrast_repair(copy);

  return copy.innerHTML;
}
