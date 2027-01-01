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

const TOAST_LAYER = 100;

const MARKED: [string, string, number][] = [
  ["compose/compose_toolbar/toolbar", "bar", 1],
  ["compose/compose_modal", "card", 1],
  ["modals/reply_modal", "card", 1],
  ["modals/forward_modal", "card", 1],
  ["email/email_popup_viewer", "card", 1],
  ["scheduled/scheduled_popup_viewer", "card", 1],
  ["email/thread_message_block", "controls", 1],
  ["email/attachment_list/preview_modal", "controls", 1],
  ["email/pdf_preview_modal", "controls", 1],
  ["email/secure_view_attachments", "controls", 1],
  ["onboarding/plan_prompt", "card", 1],
  ["onboarding/tutorial_list", "bar", 1],
  ["onboarding/tutorial_list", "card", 1],
  ["mobile/mobile_fab", "bar", 1],
  ["mobile/mobile_email_list", "bar", 1],
  ["layout/top_bar", "controls", 1],
  ["common/web_sandbox_notice", "card", 1],
  ["updates/update_banner", "card", 1],
  ["../pages/mobile/mobile_inbox", "bar", 2],
  ["../pages/mobile/settings/shared", "bar", 1],
];

const read = (file: string) =>
  readFileSync(`src/components/${file}.tsx`, "utf8");

describe("surfaces that messages must keep clear of", () => {
  it.each(MARKED)("%s is marked as a %s", (file, kind, count) => {
    expect(read(file).split(`data-toast-clear="${kind}"`)).toHaveLength(
      count + 1,
    );
  });

  it.each([
    "email/attachment_list/preview_modal",
    "email/pdf_preview_modal",
    "email/secure_view_attachments",
  ])("%s opens under messages and the lock screen", (file) => {
    const layer = Number(/fixed inset-0 z-\[(\d+)\]/.exec(read(file))![1]);

    expect(layer).toBeLessThan(TOAST_LAYER);
  });
});
