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

import { flatten_nav_items, get_nav_items } from "./settings_content_helpers";

import {
  resolve_nav_target,
  SETTINGS_SECTION_IDS,
} from "@/lib/settings_section_names";

const LAYOUT = [
  ["appearance", "notifications"],
  ["account", "security", "aliases", "billing", "referral"],
  ["behavior", "compose", "mail_rules", "sender_filters", "import", "bridge"],
  ["advanced", "feedback"],
];

describe("settings layout", () => {
  it("lists the pages by task, in the shared order", () => {
    const groups = get_nav_items((key) => key);

    expect(groups.map((group) => group.items.map((item) => item.id))).toEqual(
      LAYOUT,
    );
  });

  it("names each page after the task", () => {
    const labels = flatten_nav_items(get_nav_items((key) => key)).map(
      (item) => item.label,
    );

    expect(labels).toEqual([
      "settings.appearance",
      "settings.notifications",
      "common.profile",
      "settings.privacy_and_security",
      "settings.addresses",
      "settings.plan_and_storage",
      "settings.invite_friends",
      "settings.reading_page",
      "settings.writing_page",
      "settings.organize_mail",
      "settings.spam_and_blocking",
      "settings.import_and_export",
      "settings.other_mail_apps",
      "settings.advanced",
      "common.help",
    ]);
  });

  it("titles every group", () => {
    expect(get_nav_items((key) => key).map((group) => group.label)).toEqual([
      "settings.nav_app",
      "settings.account",
      "settings.nav_mail",
      "common.more",
    ]);
  });

  it("keeps the section id list in step with the sidebar", () => {
    expect([...SETTINGS_SECTION_IDS].sort()).toEqual(LAYOUT.flat().sort());
  });

  it.each([
    ["domains", "aliases", "domains"],
    ["storage", "billing", "storage"],
    ["storage_addons", "billing", "storage"],
    ["sound", "notifications", "sound"],
    ["blocked", "sender_filters", "blocked"],
    ["allowlist", "sender_filters", "allowlist"],
    ["screener", "sender_filters", "screener"],
    ["auto_forward", "mail_rules", "auto_forward"],
    ["vacation_reply", "mail_rules", "vacation_reply"],
  ])("opens the old %s link on %s", (old_id, section, tab) => {
    expect(resolve_nav_target(old_id)).toEqual({ section, tab });
  });
});
