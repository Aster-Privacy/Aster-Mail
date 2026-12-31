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
import { is_transparent_color_value } from "./html_sanitizer_css";

const SPACER_PROPERTY_RE =
  /^(?:height|min-height|padding(?:-[a-z-]+)?|border(?:-(?:top|bottom|left|right))?|background(?:-color|-image)?)$/;
const ZERO_TOKEN_RE = /^0(?:\.0+)?(?:[a-z]+|%)?$/;
const UNSET_VALUE_RE = /^(?:auto|initial|inherit|unset|revert)$/;

function is_visible_value(value: string): boolean {
  if (!value || UNSET_VALUE_RE.test(value)) return false;
  if (is_transparent_color_value(value) || /\bnone\b/.test(value)) return false;

  return !value.split(/\s+/).every((token) => ZERO_TOKEN_RE.test(token));
}

export function has_spacer_style(style: string): boolean {
  return style.split(";").some((declaration) => {
    const colon = declaration.indexOf(":");

    if (colon === -1) return false;

    const property = declaration.slice(0, colon).trim().toLowerCase();
    const value = declaration
      .slice(colon + 1)
      .replace(/!\s*important/i, "")
      .trim()
      .toLowerCase();

    return SPACER_PROPERTY_RE.test(property) && is_visible_value(value);
  });
}
