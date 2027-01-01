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

import { describe, expect, it } from "vitest";

const source = (path: string) =>
  readFileSync(`src/${path}`, "utf8").replace(/\r\n/g, "\n");

describe("mail surfaces share one design", () => {
  it.each([
    "components/modals/custom_snooze_modal.tsx",
    "components/compose/schedule_picker.tsx",
    "components/compose/expiration_picker.tsx",
  ])("%s uses the shared time control", (path) => {
    expect(source(path)).toContain('from "@/components/ui/time_choice"');
  });

  it("has no divider that stops short in the snooze dialog", () => {
    expect(source("components/modals/custom_snooze_modal.tsx")).not.toMatch(
      /\bh-px\b/,
    );
  });

  it.each([
    "components/folders/folder_delete_dialog.tsx",
    "components/folders/folder_password_modal.tsx",
    "components/tags/tag_management_modal.tsx",
    "components/email/thread_message_block.tsx",
    "components/modals/rule_editor_modal.tsx",
    "components/search/search_modal.tsx",
    "components/search/advanced_search_modal.tsx",
    "components/guard/guard_approval_sheet.tsx",
    "components/guard/guard_panic_dialog.tsx",
    "components/guard/guard_rescue_rotate_dialog.tsx",
    "components/guard/guard_setup_wizard.tsx",
    "components/guard/guard_waiting_screen.tsx",
  ])("%s shows notices with the shared alert", (path) => {
    const text = source(path);

    expect(text).toContain("<StatusAlert");
    expect(text).not.toMatch(
      /rounded-(?:lg|xl) bg-(?:red|amber)-[0-9]+(?:\/[0-9]+)?|bg-\[#dc2626\]|rgba\(239, 68, 68/,
    );
  });

  it.each([
    "components/common/contacts/contact_trash_pane.tsx",
    "components/contacts/contact_groups_pane.tsx",
    "components/contacts/contact_custom_fields.tsx",
    "components/layout/quick_contacts_panel.tsx",
    "components/modals/contacts/modal_contact_detail.tsx",
  ])("%s keeps row actions visible without a pointer", (path) => {
    expect(source(path)).toContain("[@media(hover:none)]:opacity-100");
  });

  it("mirrors arrows inside buttons in right-to-left languages", () => {
    const styles = source("styles/globals.css");
    const mirror = styles.indexOf('[dir="rtl"] button .rtl\\:-scale-x-100');

    expect(mirror).toBeGreaterThan(-1);
    expect(styles.slice(mirror, styles.indexOf("}", mirror))).toContain(
      "scale: -1 1 !important",
    );
  });

  it("gives the scheduled message window full-size title bar buttons", () => {
    expect(
      source("components/scheduled/scheduled_popup_viewer.tsx"),
    ).not.toContain("h-7 w-7");
  });
});
