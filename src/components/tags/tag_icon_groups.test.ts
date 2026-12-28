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
import { describe, it, expect } from "vitest";

import {
  TAG_ICONS,
  TAG_ICON_GROUPS,
  tag_icon_label_key,
  tag_icon_map,
} from "@/components/ui/email_tag";

const LOCALES = [
  "en",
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

async function common_strings(code: string): Promise<Record<string, unknown>> {
  const module = (await import(
    `../../lib/i18n/translations/${code}.ts`
  )) as Record<string, { common: Record<string, unknown> }>;

  return Object.values(module)[0].common;
}

describe("tag icon groups", () => {
  it("covers every icon exactly once", () => {
    const grouped = TAG_ICON_GROUPS.flatMap((group) => group.icons);

    expect(new Set(grouped).size).toBe(grouped.length);
    expect([...grouped].sort()).toEqual([...TAG_ICONS].sort());
  });

  it("renders a component for every icon", () => {
    for (const icon_name of TAG_ICONS) {
      expect(tag_icon_map[icon_name]).toBeTruthy();
    }
  });

  it.each(LOCALES)("names every icon and group in %s", async (code) => {
    const common = await common_strings(code);
    const keys = [
      ...TAG_ICON_GROUPS.map((group) => group.label_key),
      ...TAG_ICONS.map(tag_icon_label_key),
    ];
    const missing = keys.filter((key) => {
      const text = common[key.replace("common.", "")];

      return typeof text !== "string" || !text.trim() || text === key;
    });

    expect(missing).toEqual([]);
  });
});
