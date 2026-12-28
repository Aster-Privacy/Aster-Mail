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
import { describe, expect, it } from "vitest";

import { en } from "./translations/en";

const LOCALES = [
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "pt-BR",
  "zh-CN",
  "zh-TW",
  "ja",
  "ko",
  "ar",
  "ru",
  "nl",
  "pl",
  "tr",
  "hi",
  "id",
];

const NO_PLURAL_ONE_FORM = new Set(["zh-CN", "zh-TW", "ja", "ko", "id"]);

function flat(source: unknown): Set<string> {
  const out = new Set<string>();

  for (const [ns, entries] of Object.entries(
    source as Record<string, unknown>,
  )) {
    if (!entries || typeof entries !== "object") continue;

    for (const [key, value] of Object.entries(
      entries as Record<string, unknown>,
    )) {
      if (typeof value !== "string") continue;
      out.add(`${ns}.${key}`);
    }
  }

  return out;
}

describe("locale coverage", () => {
  it.each(LOCALES)("%s carries every shipping english key", async (code) => {
    const module_exports = await import(`./translations/${code}.ts`);
    const locale = Object.values(module_exports)[0];
    const present = flat(locale);

    const missing = [...flat(en)].filter(
      (key) =>
        !present.has(key) &&
        !(
          NO_PLURAL_ONE_FORM.has(code) &&
          key.endsWith("_one") &&
          present.has(key.slice(0, -"_one".length))
        ),
    );

    expect(missing).toEqual([]);
  });
});
