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

const styles = readFileSync("src/styles/globals.css", "utf8").replace(
  /\r\n/g,
  "\n",
);

describe("pop-up close button", () => {
  it("has one style in dialogs, floating cards and side panels", () => {
    expect(styles).toContain(
      '[role="dialog"] .aster_modal_close,\nhtml:root .aster_popup_close {',
    );
    expect(styles).toContain(
      '[role="dialog"] .aster_modal_close > svg,\nhtml:root .aster_popup_close svg {',
    );
  });

  it.each([
    "components/common/onboarding_tour.tsx",
    "components/layout/desktop_calendar_panel.tsx",
    "components/layout/quick_contacts_panel.tsx",
    "components/layout/quick_security_panel.tsx",
    "components/settings/quick_settings_panel.tsx",
    "components/onboarding/plan_prompt.tsx",
    "components/scheduled/scheduled_popup_viewer.tsx",
    "components/email/popup/popup_email_actions.tsx",
  ])("is used in %s", (path) => {
    expect(readFileSync(`src/${path}`, "utf8")).toContain("aster_popup_close");
  });

  it("draws the same size of X in dialogs and panels", () => {
    const glyph = styles.slice(
      styles.indexOf(
        '.aster_modal_close:has(> svg > path[d="M6 18 18 6M6 6l12 12"])::before',
      ),
    );

    expect(glyph.slice(0, glyph.indexOf("}"))).toContain("width: 22px;");
  });

  it.each([
    "desktop_calendar_panel",
    "quick_contacts_panel",
    "quick_security_panel",
  ])("names the X beside the rail in %s", (name) => {
    const source = readFileSync(`src/components/layout/${name}.tsx`, "utf8");

    expect(source).toContain(
      '<Tooltip position="left" tip={t("common.close")}>',
    );
    expect(source).not.toContain(
      '<Tooltip position="bottom" tip={t("common.close")}>',
    );
  });

  it("points side tooltips at their button", () => {
    expect(styles).toContain('.aster_tip_portal[data-side="left"]::after {');
    expect(styles).toContain('.aster_tip_portal[data-side="right"]::after {');
  });

  it("draws the collapse and invite icons in the same color", () => {
    expect(styles).toMatch(
      /button\.sidebar_footer_toggle > svg \{\s*width: 16px;/,
    );
    expect(styles).not.toMatch(
      /button\.sidebar_footer_toggle > svg \{[^}]*opacity/,
    );
  });
});
