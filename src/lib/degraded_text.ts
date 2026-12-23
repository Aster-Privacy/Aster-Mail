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
import { replace_up_to_last } from "./html_sanitizer_constants";
import { find_tag_open } from "./html_sanitizer_utils";

export function strip_raw_text_blocks(text: string, name: string): string {
  const last_close = text.lastIndexOf(">");
  let result = "";
  let copied = 0;
  let from = 0;

  for (;;) {
    const start = find_tag_open(text, name, from);

    if (start === -1) break;

    const close = find_tag_open(text, `/${name}`, start + name.length + 1);

    if (close === -1 || last_close < close + name.length + 2) break;

    const end = text.indexOf(">", close + name.length + 2) + 1;

    result += `${text.slice(copied, start)} `;
    copied = end;
    from = end;
  }

  return copied === 0 ? text : result + text.slice(copied);
}

export function strip_raw_text_tail(text: string, name: string): string {
  const start = find_tag_open(text, name, 0);

  if (start === -1 || text.lastIndexOf(">") < start + name.length + 1) {
    return text;
  }

  return `${text.slice(0, start)} `;
}

export function degraded_text_html(html: string): string {
  const text =
    typeof html === "string"
      ? replace_up_to_last(
          strip_raw_text_tail(
            strip_raw_text_blocks(
              strip_raw_text_tail(strip_raw_text_blocks(html, "style"), "style"),
              "script",
            ),
            "script",
          ),
          ">",
          /<[^>]*>/g,
          " ",
        )
          .replace(/\s+/g, " ")
          .trim()
      : "";

  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
