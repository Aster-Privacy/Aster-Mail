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

const TRANSLATED_KEYS = [
  /^common\.(dns_(check|status)_|dns_(required|recommended)_tip$|app_description_domains$|password_strength_very_secure_tip$)/,
  /^settings\.(storage_status_|keyserver_tip_|default_sender_info_|domain_connect_progress$|domain_action_(hide_records|manage_dns|registration)$)/,
];

const SAME_WORD_AS_ENGLISH = new Set<string>();

type LocaleShape = Record<string, Record<string, unknown>>;

const keys = Object.entries(en as unknown as LocaleShape).flatMap(
  ([namespace, entries]) =>
    Object.keys(entries)
      .filter((key) =>
        TRANSLATED_KEYS.some((pattern) => pattern.test(`${namespace}.${key}`)),
      )
      .map((key): [string, string] => [namespace, key]),
);

describe("settings help is translated", () => {
  it("covers the settings help keys", () => {
    expect(keys.length).toBeGreaterThan(28);
  });

  it.each(LOCALES)("%s does not fall back to english text", async (code) => {
    const module_exports = await import(`./translations/${code}.ts`);
    const locale = Object.values(module_exports)[0] as LocaleShape;
    const english = en as unknown as LocaleShape;
    const untranslated = keys
      .filter(([namespace, key]) => {
        return locale[namespace][key] === english[namespace][key];
      })
      .map(([namespace, key]) => `${namespace}.${key}`)
      .filter((path) => !SAME_WORD_AS_ENGLISH.has(`${code} ${path}`));

    expect(untranslated).toEqual([]);
  });
});
