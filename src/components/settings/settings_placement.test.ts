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
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { SETTINGS_SEARCH_REGISTRY } from "@/components/settings/search_registry";

const WRITING_OPTIONS = [
  "settings.default_reply",
  "settings.compose_from_selected_alias",
  "settings.auto_save_recipients_to_contacts",
  "settings.undo_send",
  "settings.save_sent_copies",
  "settings.compose_spellcheck",
  "settings.reply_include_quoted",
  "settings.reply_prefix_subject",
];

const PRIVACY_OPTIONS = [
  "settings.block_remote_images_label",
  "settings.block_remote_fonts_label",
  "settings.block_remote_css_label",
  "settings.tracking_protection_enabled",
  "settings.prefer_plain_text_label",
];

const DESKTOP = "src/components/settings";

function shows(files: string[], key: string): boolean {
  return files.some((file) =>
    readFileSync(join(process.cwd(), file), "utf8").includes(`t("${key}")`),
  );
}

describe("settings placement", () => {
  it.each(WRITING_OPTIONS)("keeps %s on the Compose page", (key) => {
    expect(
      shows(
        [`${DESKTOP}/compose_section.tsx`, `${DESKTOP}/sending_sections.tsx`],
        key,
      ),
    ).toBe(true);
    expect(
      shows([`${DESKTOP}/behavior_section/behavior_section.tsx`], key),
    ).toBe(false);
  });

  it.each(PRIVACY_OPTIONS)("keeps %s on the Security page", (key) => {
    expect(shows([`${DESKTOP}/security_section.tsx`], key)).toBe(true);
  });

  it("opens search results on the page that shows the option", () => {
    const section_of = (key: string) => [
      ...new Set(
        SETTINGS_SEARCH_REGISTRY.filter((entry) => entry.label_key === key).map(
          (entry) => entry.section,
        ),
      ),
    ];

    for (const key of WRITING_OPTIONS) {
      expect([key, section_of(key)]).toEqual([key, ["compose"]]);
    }
    for (const key of PRIVACY_OPTIONS) {
      expect([key, section_of(key)]).toEqual([key, ["security"]]);
    }
  });
});
