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
import type { CSSProperties } from "react";

import { DEFAULT_PICKER_COLOR } from "@/lib/color_wheel";
import {
  LARGE_TEXT_CONTRAST,
  adjust_lightness_for_contrast,
  normalize_hex,
} from "@/lib/email_ink";

export const RULE_ICON_LIGHT_SURFACE = "#ededed";
export const RULE_ICON_DARK_SURFACE = "#303146";

export interface RuleIconTint {
  light: string;
  dark: string;
}

export function rule_icon_tint(color?: string | null): RuleIconTint | null {
  const chosen = color ? normalize_hex(color) : null;

  if (!chosen || chosen === DEFAULT_PICKER_COLOR) return null;

  return {
    light: adjust_lightness_for_contrast(
      chosen,
      RULE_ICON_LIGHT_SURFACE,
      LARGE_TEXT_CONTRAST,
    ),
    dark: adjust_lightness_for_contrast(
      chosen,
      RULE_ICON_DARK_SURFACE,
      LARGE_TEXT_CONTRAST,
    ),
  };
}

export function rule_icon_look(color?: string | null): {
  className: string;
  style?: CSSProperties;
} {
  const tint = rule_icon_tint(color);

  if (!tint) return { className: "text-txt-secondary" };

  return {
    className:
      "text-[var(--rule_tint_light)] dark:text-[var(--rule_tint_dark)]",
    style: {
      "--rule_tint_light": tint.light,
      "--rule_tint_dark": tint.dark,
    } as CSSProperties,
  };
}
