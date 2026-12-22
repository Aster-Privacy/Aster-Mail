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
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

const read = (path: string) =>
  readFileSync(resolve(__dirname, "..", "..", path), "utf8").replace(
    /\r\n/g,
    "\n",
  );

const globals = read("src/styles/globals.css");

describe("input placeholders", () => {
  it("follow the active theme", () => {
    expect(globals).toMatch(
      /\.aster_input::placeholder,\n\.dark \.aster_input::placeholder \{\n {2}color: color-mix\(in srgb, var\(--text-primary\) 60%, transparent\);/,
    );
  });
});

describe("list title count", () => {
  it("uses the same type size as the title", () => {
    const header = read("src/components/inbox/inbox_header.tsx");
    const title = header.match(
      /data-view-title\s+className="(text-\S+ leading-tight font-\S+)/,
    );

    expect(title).not.toBeNull();
    expect(header).toContain(`className="${title![1]} text-[var(--accent-color)]`);
  });
});

const TRASH_FILES = [
  "common/contacts/contact_groups_pane",
  "common/contacts/contact_list",
  "common/contacts/contact_trash_pane",
  "contacts/contact_groups_pane",
  "contacts/contact_custom_fields",
  "email/email_detail/email_detail_header",
  "email/email_viewer_header",
  "guard/guard_devices_list",
  "layout/quick_contacts_panel",
  "modals/contacts/modal_contact_list",
  "scheduled/scheduled_popup_viewer",
  "settings/aliases/alias_advanced_panel/shared",
  "settings/aliases/alias_card",
  "settings/aliases/alias_list",
  "settings/aliases/domain_card_v2",
  "settings/alias_directories_section",
  "settings/billing/family_section/member_row",
  "settings/category_settings_section",
  "settings/domains/domain_card",
  "settings/import_section/job_card",
  "settings/import_section/connected_account",
  "settings/payment_methods_modal",
  "settings/security/hardware_keys_section",
  "settings/signature_section/signature_section",
  "settings/templates_section",
  "settings/security/session_section",
  "settings/security/trusted_image_domain_rows",
  "settings/behavior_section/translation_packs",
  "settings/forwarding_rule_builder",
  "subscriptions/subscriptions_content",
];

describe("delete icon buttons", () => {
  it("share one 36px target with an 18px icon", () => {
    expect(globals).toMatch(
      /\.trash_btn \{\n {2}width: 36px !important;\n {2}height: 36px !important;/,
    );
    expect(globals).toMatch(
      /\.trash_btn svg \{\n {2}width: 18px !important;\n {2}height: 18px !important;/,
    );
  });

  it.each(TRASH_FILES)("is applied in %s", (file) => {
    expect(read(`src/components/${file}.tsx`)).toContain("trash_btn");
  });

  it.each(["family_section", "import_section", "aliases_section"])(
    "is applied in the narrow layout %s",
    (file) => {
      expect(read(`src/pages/mobile/settings/${file}.tsx`)).toContain(
        "trash_btn",
      );
    },
  );
});

describe("interface fonts", () => {
  it.each([
    "GoogleSansFlex-400",
    "GoogleSansFlex-500",
    "GoogleSansFlex-600",
    "GoogleSansFlex-700",
    "OpenRunde-600-latin",
  ])("preloads %s so text does not reflow on first use", (font) => {
    expect(read("index.html")).toMatch(
      new RegExp(
        `rel="preload"\\s+as="font"\\s+type="font/woff2"\\s+href="/fonts/${font}\\.woff2"`,
      ),
    );
  });
});

describe("sidebar selection", () => {
  it("follows the route without waiting for the next list", () => {
    expect(read("src/components/layout/sidebar.tsx")).not.toContain(
      "held_view",
    );
  });
});

describe("account menu rows", () => {
  it("space the picture evenly from the edge and the name", () => {
    expect(globals).toMatch(
      /\.account_menu_row\.group \{\n {2}gap: 16px;\n\}/,
    );
    expect(globals).toMatch(
      /\.account_menu_row\.group > span:first-child,\n\.account_menu_row\.group > span:first-child \.plan_ring \{\n {2}margin: 0;/,
    );
  });
});
