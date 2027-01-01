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
import type { ReactNode } from "react";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  request_settings_tab,
  show_first_settings_tab,
} from "@/components/settings/settings_content_helpers";
import { use_settings_search } from "@/components/settings/use_settings_search";
import { use_settings_tabs } from "@/components/settings/use_settings_tabs";
import { SETTINGS_SEARCH_REGISTRY } from "@/components/settings/search_registry";
import { resolve_nav_target } from "@/lib/settings_section_names";
import { resolve_mobile_section } from "@/pages/mobile/settings/section_routing";
import { en } from "@/lib/i18n/translations/en";

const runtime = vi.hoisted(() => ({ is_desktop: false }));

vi.mock("@/lib/tauri_runtime", async (original) => ({
  ...(await original<object>()),
  has_tauri_runtime: () => runtime.is_desktop,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    language: "en",
    translations: en,
    t: (key: string) =>
      key
        .split(".")
        .reduce<unknown>(
          (table, part) => (table as Record<string, unknown>)?.[part],
          en,
        ),
  }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TABS = ["appearance", "layout", "accessibility"] as const;

const roots: Root[] = [];

function render_hook<Value>(use_value: () => Value) {
  const result = {} as { current: Value };
  const Probe = (): ReactNode => {
    result.current = use_value();

    return null;
  };
  const root = createRoot(document.createElement("div"));

  roots.push(root);
  act(() =>
    root.render(
      <MemoryRouter initialEntries={["/settings/appearance"]}>
        <Probe />
      </MemoryRouter>,
    ),
  );

  return result;
}

afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()));
});

const always = () => true;
const no_label = () => undefined;

function result_ids(query: string, platform: "desktop" | "mobile" = "desktop") {
  return render_hook(() =>
    use_settings_search(query, {
      platform,
      is_available: always,
      section_label: no_label,
    }),
  ).current.map((hit) => hit.entry.id);
}

describe("settings search jumps", () => {
  it("returns to the first tab for a setting that lives there", () => {
    const result = render_hook(() => use_settings_tabs(TABS, "appearance"));

    act(() => request_settings_tab("accessibility"));
    expect(result.current.active_tab).toBe("accessibility");

    act(() => show_first_settings_tab());
    expect(result.current.active_tab).toBe("appearance");
  });

  it("offers desktop app settings only in the desktop app", () => {
    runtime.is_desktop = false;
    expect(result_ids("start minimized")).not.toContain("start_minimized");

    runtime.is_desktop = true;
    expect(result_ids("start minimized")).toContain("start_minimized");
  });

  it.each([
    ["sidebar width", "sidebar_width"],
    ["emails per page", "emails_per_page"],
    ["reading pane position", "reading_pane_position"],
  ])("offers %s only where the page has it", (query, id) => {
    expect(result_ids(query)).toContain(id);
    expect(result_ids(query, "mobile")).not.toContain(id);
  });

  it.each([
    ["alias_pref_default_domain", "preferences"],
    ["alias_pref_delete_action", "preferences"],
    ["sending_blocks_title", "sending"],
    ["settings_search_ghost_aliases", "ghost"],
    ["ghost_aliases_title", "ghost"],
    ["settings_search_directories", "directories"],
    ["alias_directories_title", "directories"],
  ])("opens %s on the %s tab", (id, tab) => {
    const entry = SETTINGS_SEARCH_REGISTRY.find((item) => item.id === id);

    expect(resolve_nav_target(entry?.section ?? "")).toEqual({
      section: "aliases",
      tab,
    });
  });

  it("opens ghost aliases and directories on their own phone pages", () => {
    const page_for = (id: string) =>
      resolve_mobile_section(
        SETTINGS_SEARCH_REGISTRY.find((item) => item.id === id)?.section,
      );

    expect(page_for("settings_search_ghost_aliases")).toBe("ghost_aliases");
    expect(page_for("settings_search_directories")).toBe("alias_directories");
  });

  it("offers the same alias and theme settings on phones", () => {
    expect(result_ids("default domain", "mobile")).toContain(
      "alias_pref_default_domain",
    );
    expect(result_ids("custom theme", "mobile")).toContain(
      "custom_theme_title",
    );
  });
});
