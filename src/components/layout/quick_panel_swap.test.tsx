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

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useCallback, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

import { AppRail } from "./app_rail";

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { show_side_panel: true } }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/layout/quick_contacts_panel", () => ({
  QuickContactsPanel: ({ is_open }: { is_open: boolean }) => (
    <div data-open={is_open ? "1" : "0"} data-testid="contacts_panel" />
  ),
}));

vi.mock("@/components/layout/quick_security_panel", () => ({
  QuickSecurityPanel: ({ is_open }: { is_open: boolean }) => (
    <div data-open={is_open ? "1" : "0"} data-testid="security_panel" />
  ),
}));

vi.mock("@/components/layout/desktop_calendar_panel", () => ({
  DesktopCalendarPanel: ({ is_open }: { is_open: boolean }) => (
    <div data-open={is_open ? "1" : "0"} data-testid="calendar_panel" />
  ),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function RailHarness() {
  const [is_contacts_open, set_is_contacts_open] = useState(false);
  const [is_security_open, set_is_security_open] = useState(false);
  const [is_calendar_open, set_is_calendar_open] = useState(false);
  const on_calendar_open_change = useCallback(
    (next: boolean) => set_is_calendar_open(next),
    [],
  );
  const on_contacts_open_change = useCallback(
    (next: boolean) => set_is_contacts_open(next),
    [],
  );
  const on_security_open_change = useCallback(
    (next: boolean) => set_is_security_open(next),
    [],
  );

  return (
    <MemoryRouter initialEntries={["/"]}>
      <AppRail
        is_calendar_open={is_calendar_open}
        is_contacts_open={is_contacts_open}
        is_security_open={is_security_open}
        on_calendar_open_change={on_calendar_open_change}
        on_compose={() => {}}
        on_contacts_open_change={on_contacts_open_change}
        on_security_open_change={on_security_open_change}
      />
    </MemoryRouter>
  );
}

describe("quick panel swap", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    localStorage.clear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.useRealTimers();
  });

  const click = async (label: string) => {
    const button = container.querySelector<HTMLButtonElement>(
      `button[aria-label="${label}"]`,
    );

    expect(button).not.toBeNull();
    await act(async () => {
      button?.click();
    });
  };

  const open_state = (id: string) =>
    container
      .querySelector(`[data-testid="${id}"]`)
      ?.getAttribute("data-open") ?? null;

  it("gives both quick panels a single shared layout slot", async () => {
    await act(async () => {
      root.render(<RailHarness />);
    });

    expect(container.querySelectorAll(".quick_panel_slot")).toHaveLength(1);

    const slot = container.querySelector(".quick_panel_slot");

    expect(slot?.className).toContain("w-0");
    expect(
      slot?.querySelector('[data-testid="contacts_panel"]'),
    ).not.toBeNull();
    expect(
      slot?.querySelector('[data-testid="security_panel"]'),
    ).not.toBeNull();
    expect(
      slot?.querySelector('[data-testid="calendar_panel"]'),
    ).not.toBeNull();
  });

  it("keeps exactly one slot width while the panels swap", async () => {
    await act(async () => {
      root.render(<RailHarness />);
    });

    await click("common.contacts");

    const open_class = container.querySelector(".quick_panel_slot")?.className;

    expect(open_class).not.toContain("w-0");

    await click("common.security_center");

    expect(container.querySelectorAll(".quick_panel_slot")).toHaveLength(1);
    expect(container.querySelector(".quick_panel_slot")?.className).toBe(
      open_class,
    );
  });

  it("collapses the slot as soon as the last panel closes", async () => {
    await act(async () => {
      root.render(<RailHarness />);
    });

    await click("common.app_name_calendar");
    expect(
      container.querySelector(".quick_panel_slot")?.className,
    ).not.toContain("w-0");

    await click("common.app_name_calendar");
    expect(container.querySelector(".quick_panel_slot")?.className).toContain(
      "w-0",
    );
    expect(open_state("calendar_panel")).toBe("0");
  });

  it("never lets a quick panel size the row itself", () => {
    for (const file of [
      "src/components/layout/quick_contacts_panel.tsx",
      "src/components/layout/quick_security_panel.tsx",
      "src/components/layout/desktop_calendar_panel.tsx",
    ]) {
      const source = readFileSync(file, "utf8");
      const root_class = source
        .split(/\r?\n/)
        .find((line) => line.includes("className={`quick_"));

      expect(root_class).toBeDefined();
      expect(root_class).toMatch(/absolute inset-(0|y-0 start-0)/);
      expect(root_class).not.toContain("flex-shrink-0");
      expect(root_class).not.toContain("w-[");
    }
  });

  it("closes one panel in the same step that opens the other", async () => {
    await act(async () => {
      root.render(<RailHarness />);
    });

    await click("common.contacts");
    expect(open_state("contacts_panel")).toBe("1");

    await click("common.security_center");

    expect(open_state("contacts_panel")).toBe("0");
    expect(open_state("security_panel")).toBe("1");
  });

  it("swaps between the calendar panel and the other panels", async () => {
    await act(async () => {
      root.render(<RailHarness />);
    });

    await click("common.app_name_calendar");
    expect(open_state("calendar_panel")).toBe("1");

    await click("common.contacts");

    expect(open_state("calendar_panel")).toBe("0");
    expect(open_state("contacts_panel")).toBe("1");

    await click("common.app_name_calendar");

    expect(open_state("contacts_panel")).toBe("0");
    expect(open_state("calendar_panel")).toBe("1");

    await click("common.app_name_calendar");

    expect(open_state("calendar_panel")).toBe("0");
  });

  it("opens and closes every side panel with no animation", () => {
    const styles = readFileSync("src/styles/globals.css", "utf8");
    const blocks = [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(
      ([, selector]) =>
        /\.(app_rail_column|app_rail_popout|quick_panel_slot|quick_(settings|contacts|security|calendar|agenda)_panel)(?![\w-])/.test(
          selector,
        ),
    );

    expect(blocks.length).toBeGreaterThan(0);
    for (const [, , body] of blocks) {
      expect(body).not.toMatch(/animation/);
      expect(body).not.toMatch(/transition/);
    }
    expect(styles).not.toContain("quick_panel_closing");
  });

  it("draws the side icons at the same size in every place", () => {
    const styles = readFileSync("src/styles/globals.css", "utf8");

    expect(styles).not.toMatch(/\.app_rail_column\s+\.app_rail_btn/);
    expect(styles).toMatch(/\.app_rail_icon_calendar \{\s*width: 28\.6px/);
  });

  it("keeps quick settings inside the settings page margins", () => {
    const page = readFileSync("src/pages/index.tsx", "utf8");
    const panel = readFileSync(
      "src/components/settings/quick_settings_panel.tsx",
      "utf8",
    );

    expect(page).toMatch(
      /is_open=\{is_quick_settings_open\}\s+is_settings_view/,
    );
    expect(panel).toContain('is_settings_view ? "my-2 me-2"');
  });
});
