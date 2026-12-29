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
import { get_font_stack, is_email_font_override } from "@/lib/font_options";

export const WRITING_FONT_PROPERTY = "--writing-font";

export function apply_writing_font(
  root: HTMLElement,
  writing_font_id: string | undefined | null,
): void {
  if (is_email_font_override(writing_font_id)) {
    root.style.setProperty(
      WRITING_FONT_PROPERTY,
      get_font_stack(writing_font_id),
    );

    return;
  }

  root.style.removeProperty(WRITING_FONT_PROPERTY);
}
