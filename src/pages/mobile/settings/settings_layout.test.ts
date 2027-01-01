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

import { resolve_mobile_section } from "./section_routing";
import {
  MOBILE_SETTINGS_LAYOUT,
  RELATED_SETTINGS_ROWS,
  SETTINGS_LIST_PAGES,
  build_settings_list_pages,
} from "./settings_layout";

const everything = {
  is_family_plan: true,
  dev_mode_enabled: true,
  screener_available: true,
  is_web: true,
};

const list_pages = build_settings_list_pages(everything);

function list_page_ids(options = everything) {
  return Object.fromEntries(
    Object.entries(build_settings_list_pages(options)).map(([id, page]) => [
      id,
      page.groups.flat().map((row) => row.id),
    ]),
  );
}

describe("phone settings layout", () => {
  it("opens on eleven rows with appearance first and help last", () => {
    expect(
      MOBILE_SETTINGS_LAYOUT.map((group) => [
        group.title,
        group.rows.map((row) => row.id),
      ]),
    ).toEqual([
      ["settings.nav_app", ["appearance", "notifications"]],
      ["settings.account", ["security", "addresses", "plan", "referral"]],
      [
        "settings.nav_mail",
        [
          "behavior",
          "compose",
          "organize",
          "spam_and_blocking",
          "import_and_export",
          "bridge",
        ],
      ],
      ["common.more", ["help"]],
    ]);
  });

  it("says what is inside every row on the first screen", () => {
    for (const row of MOBILE_SETTINGS_LAYOUT.flatMap((group) => group.rows)) {
      expect(row.hint, row.id).toBeTruthy();
    }
  });

  it("lists the pages inside each grouped row", () => {
    expect(list_page_ids()).toEqual({
      addresses: [
        "aliases",
        "domains",
        "ghost_aliases",
        "alias_directories",
        "alias_sending",
        "alias_preferences",
      ],
      plan: ["billing", "storage", "family"],
      organize: [
        "mail_rules",
        "auto_forward",
        "vacation_reply",
        "protected_folders",
      ],
      spam_and_blocking: ["spam", "blocked", "allowlist", "screener"],
      import_and_export: ["import", "export", "external_accounts"],
      help: ["feedback", "about", "connection", "advanced", "developer"],
    });
  });

  it("links the related pages from the page they belong to", () => {
    expect(
      Object.fromEntries(
        Object.entries(RELATED_SETTINGS_ROWS).map(([id, rows]) => [
          id,
          rows.map((row) => row.id),
        ]),
      ),
    ).toEqual({
      security: ["trusted_devices", "encryption"],
      behavior: ["conversations", "categories", "translation", "swipe_actions"],
      compose: ["signatures", "templates"],
      appearance: ["layout", "accessibility"],
    });
  });

  it("gives every page exactly one home that opens", () => {
    const ids = [
      ...MOBILE_SETTINGS_LAYOUT.flatMap((group) => group.rows),
      ...Object.values(list_pages).flatMap((page) => page.groups.flat()),
      ...Object.values(RELATED_SETTINGS_ROWS).flat(),
    ].map((row) => row.id);

    expect(new Set(ids).size).toBe(ids.length);
    for (const id of [...ids, ...SETTINGS_LIST_PAGES]) {
      expect(resolve_mobile_section(id), id).toBe(id);
    }
  });

  it("hides rows that the account or device does not have", () => {
    const ids = Object.values(
      list_page_ids({
        is_family_plan: false,
        dev_mode_enabled: false,
        screener_available: false,
        is_web: false,
      }),
    ).flat();

    for (const id of ["family", "developer", "screener", "advanced"]) {
      expect(ids).not.toContain(id);
    }
  });
});
