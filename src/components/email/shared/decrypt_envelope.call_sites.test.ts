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
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

import { describe, it, expect } from "vitest";

const here = dirname(fileURLToPath(import.meta.url));
const src_root = resolve(here, "../../..");
const CALLER_PATTERN = /\bdecrypt_mail_envelope\s*(?:<[^()]*?>)?\s*\(/g;
const CALLERS_WITHOUT_MAIL_ITEMS: ReadonlySet<string> = new Set([
  "components/settings/aliases/alias_advanced_panel/delivery_log.tsx",
  "components/settings/aliases/alias_advanced_panel/stats.tsx",
]);

function source_files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);

    if (statSync(path).isDirectory()) return source_files(path);
    if (!/\.(ts|tsx)$/.test(name) || /\.test\.tsx?$/.test(name)) return [];

    return [path];
  });
}

function argument_count(source: string, open_at: number): number {
  let depth = 0;
  let count = 0;
  let has_content = false;

  for (let i = open_at; i < source.length; i += 1) {
    const char = source[i];

    if ("([{".includes(char)) depth += 1;
    if (")]}".includes(char)) depth -= 1;
    if (depth === 0) return count + (has_content ? 1 : 0);
    if (depth === 1 && char === ",") {
      count += has_content ? 1 : 0;
      has_content = false;
    } else if (i > open_at && !/\s/.test(char)) {
      has_content = true;
    }
  }

  return count;
}

function calls_without_item_id(): string[] {
  return source_files(src_root).flatMap((path) => {
    const name = relative(src_root, path).replace(/\\/g, "/");
    const source = readFileSync(path, "utf8");

    if (CALLERS_WITHOUT_MAIL_ITEMS.has(name)) return [];

    return [...source.matchAll(CALLER_PATTERN)]
      .filter((match) => {
        const before = source.slice(Math.max(0, match.index - 16), match.index);

        return !/function\s+$/.test(before);
      })
      .filter(
        (match) =>
          argument_count(source, match.index + match[0].length - 1) < 3,
      )
      .map((match) => {
        const line = source.slice(0, match.index).split("\n").length;

        return `${name}:${line}`;
      });
  });
}

describe("mail envelope callers", () => {
  it("pass the mail item id on every decrypt", () => {
    expect(calls_without_item_id()).toEqual([]);
  });

  it("only skip the id for alias delivery records", () => {
    const callers = source_files(src_root)
      .map((path) => relative(src_root, path).replace(/\\/g, "/"))
      .filter((name) => CALLERS_WITHOUT_MAIL_ITEMS.has(name));

    expect(callers).toHaveLength(CALLERS_WITHOUT_MAIL_ITEMS.size);
  });
});
