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
import { renderable_html_part } from "@/lib/message_markup";

export interface PreloadedBody {
  html_content?: string;
  body: string;
}

export function is_same_body(
  source: PreloadedBody,
  live: { html_content?: string; body?: string },
): boolean {
  const html = live.html_content ?? "";
  const body = live.body ?? "";

  if ((source.html_content ?? "") !== html) return false;

  if (source.body === body) return true;

  return (
    html !== "" &&
    body === html &&
    renderable_html_part(source.html_content, source.body) === html
  );
}
