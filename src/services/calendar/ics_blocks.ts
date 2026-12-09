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
export function find_ics_blocks(
  text: string,
  name: string,
  limit: number,
): string[] {
  const blocks: string[] = [];
  const marker_pattern = new RegExp(
    `(^|[\\r\\n])(BEGIN|END):${name}[ \\t]*(?=[\\r\\n]|$)`,
    "gi",
  );
  let depth = 0;
  let start = -1;

  while (blocks.length < limit) {
    const marker = marker_pattern.exec(text);

    if (!marker) {
      break;
    }

    const marker_start = marker.index + marker[1].length;

    if (marker[2].toUpperCase() === "BEGIN") {
      if (depth === 0) {
        start = marker_start;
      }

      depth += 1;
      continue;
    }

    if (depth === 0) {
      continue;
    }

    depth -= 1;

    if (depth === 0) {
      blocks.push(text.slice(start, marker.index + marker[0].length));
    }
  }

  return blocks;
}

export function find_ics_block(text: string, name: string): string | null {
  return find_ics_blocks(text, name, 1)[0] ?? null;
}

export function remove_html_elements(html: string, tag: string): string {
  const open_pattern = new RegExp(`<${tag}`, "gi");
  const close_pattern = new RegExp(`</${tag}>`, "gi");
  const parts: string[] = [];
  let cursor = 0;

  for (;;) {
    open_pattern.lastIndex = cursor;
    const open = open_pattern.exec(html);

    if (!open) {
      break;
    }

    close_pattern.lastIndex = open.index + open[0].length;
    const close = close_pattern.exec(html);

    if (!close) {
      break;
    }

    parts.push(html.slice(cursor, open.index), " ");
    cursor = close.index + close[0].length;
  }

  parts.push(html.slice(cursor));

  return parts.join("");
}
