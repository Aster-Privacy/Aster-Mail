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
const LEFTOVER_BREAK_MARKUP =
  /^(?:<br\s*\/?>|<(div|p)>\s*<br\s*\/?>\s*<\/\1>)$/i;

export function is_leftover_break_markup(html: string): boolean {
  return LEFTOVER_BREAK_MARKUP.test(html.trim());
}

export function clear_editor_when_blank(el: HTMLElement | null): void {
  if (!el) return;
  if ((el.textContent ?? "") !== "") return;
  if (!is_leftover_break_markup(el.innerHTML)) return;
  el.innerHTML = "";
}
