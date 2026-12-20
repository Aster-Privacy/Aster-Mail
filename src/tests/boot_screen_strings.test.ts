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
import type { LanguageCode, Translations } from "@/lib/i18n/types";

import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  BOOT_LOADER_TEXT_KEYS,
  strip_trailing_ellipsis,
  type BootLoaderTextName,
} from "@/lib/boot_loader";
import { get_supported_languages, is_rtl_language } from "@/lib/i18n/languages";
import { get_translations_async } from "@/lib/i18n/translations";

const boot_script = readFileSync(
  join(process.cwd(), "public", "boot_screen.js"),
  "utf8",
);

function inline_table(): Record<string, Record<BootLoaderTextName, string>> {
  const match = boot_script.match(/var STRINGS = (\{[\s\S]*?\n {2}\});/);

  if (!match) throw new Error("boot_screen.js has no STRINGS table");

  return new Function(`return ${match[1]};`)();
}

function lookup(table: Translations, key: string): string {
  const [section, name] = key.split(".");

  return (table as unknown as Record<string, Record<string, string>>)[section][
    name
  ];
}

describe("boot screen strings", () => {
  const table = inline_table();
  const codes = get_supported_languages().map((language) => language.code);

  it("covers every app language", () => {
    expect(Object.keys(table).sort()).toEqual([...codes].sort());
  });

  it("matches the app translations word for word", async () => {
    const mismatches: string[] = [];

    for (const code of codes) {
      const translations = await get_translations_async(code as LanguageCode);
      const names = Object.keys(BOOT_LOADER_TEXT_KEYS) as BootLoaderTextName[];

      for (const name of names) {
        let expected = lookup(translations, BOOT_LOADER_TEXT_KEYS[name]);

        if (name === "loading") expected = strip_trailing_ellipsis(expected);
        if (table[code]?.[name] !== expected)
          mismatches.push(`${code}.${name}`);
      }
    }

    expect(mismatches).toEqual([]);
  });

  it("knows which languages read right to left", () => {
    const rtl = codes.filter((code) => is_rtl_language(code as LanguageCode));

    expect(rtl).toEqual(["ar"]);
    expect(boot_script).toContain('language === "ar" ? "rtl" : "ltr"');
  });
});
