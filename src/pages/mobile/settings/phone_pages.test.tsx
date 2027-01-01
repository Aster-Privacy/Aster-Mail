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

import { PHONE_SETTINGS_PAGES } from "./phone_pages";
import {
  MOBILE_SETTINGS_LAYOUT,
  RELATED_SETTINGS_ROWS,
  SETTINGS_LIST_PAGES,
  build_settings_list_pages,
} from "./settings_layout";

import { en } from "@/lib/i18n/translations/en";
import { en_translate } from "@/tests/en_translate";

const LISTS = new Set<string>(SETTINGS_LIST_PAGES);

function linked_ids() {
  const lists = build_settings_list_pages({
    dev_mode_enabled: true,
    is_family_plan: true,
    screener_available: true,
    is_web: true,
  });

  return [
    ...MOBILE_SETTINGS_LAYOUT.flatMap((group) => group.rows),
    ...Object.values(lists).flatMap((page) => page.groups.flat()),
    ...Object.values(RELATED_SETTINGS_ROWS).flatMap((rows) => rows ?? []),
  ].map((row) => row.id);
}

function is_translated(key: string) {
  const [group, ...rest] = key.split(".");
  const table = (en as unknown as Record<string, Record<string, unknown>>)[
    group
  ];

  return en_translate(key) !== key || typeof table[rest.join(".")] === "string";
}

describe("phone settings pages", () => {
  it("shows a page for every row a phone can open", () => {
    const missing = linked_ids().filter(
      (id) => !LISTS.has(id) && id !== "about" && !(id in PHONE_SETTINGS_PAGES),
    );

    expect(missing).toEqual([]);
  });

  it("gives every page a title", () => {
    for (const page of Object.values(PHONE_SETTINGS_PAGES)) {
      expect(is_translated(page.title)).toBe(true);
    }
  });
});
