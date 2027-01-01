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

import { afterEach, describe, it, expect } from "vitest";

import {
  SETTINGS_SECTION_IDS,
  flatten_nav_items,
  get_nav_items,
  SETTINGS_TAB_EVENT,
  consume_settings_tab,
  request_settings_target,
  resolve_nav_target,
  resolve_settings_section,
  settings_tab_for,
} from "@/components/settings/settings_content_helpers";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { nav_icon } from "@/lib/nav_icon_pairs";

describe("settings sidebar icons", () => {
  it("uses a filled glyph only for the selected section", () => {
    const items = flatten_nav_items(get_nav_items((key) => key));

    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      const glyph = (active: boolean) =>
        renderToStaticMarkup(createElement(nav_icon(item.icon, active)));

      expect(glyph(false), item.id).toContain('fill="none"');
      if (item.id === "aliases") {
        expect(glyph(true)).not.toBe(glyph(false));
        continue;
      }
      expect(glyph(true), item.id).toContain('fill="currentColor"');
    }
  });
});

function rendered_sections(): string[] {
  const source = readFileSync(
    resolve(process.cwd(), "src/components/settings/settings_content.tsx"),
    "utf-8",
  );

  return Array.from(source.matchAll(/case "([a-z_]+)":/g)).map(
    (match) => match[1],
  );
}

describe("resolve_settings_section", () => {
  it("accepts every section the desktop settings page can render", () => {
    for (const id of SETTINGS_SECTION_IDS) {
      expect(resolve_settings_section(id)).toBe(id);
    }
  });

  it("keeps the section list in step with what settings content renders", () => {
    const rendered = rendered_sections();

    expect(rendered.length).toBeGreaterThan(0);
    for (const id of SETTINGS_SECTION_IDS) {
      expect(rendered).toContain(id);
    }
  });

  it("maps mobile-only section ids onto their desktop equivalent", () => {
    expect(resolve_settings_section("ghost_aliases")).toBe("aliases");
    expect(resolve_settings_section("alias_directories")).toBe("aliases");
    expect(resolve_settings_section("connection")).toBe("security");
    expect(resolve_settings_section("signatures")).toBe("compose");
    expect(resolve_settings_section("about")).toBe("feedback");
    expect(resolve_settings_section("external_accounts")).toBe("import");
  });

  it("resolves a retired section id to its parent section and tab", () => {
    expect(resolve_nav_target("encryption")).toEqual({
      section: "security",
      tab: "encryption",
    });
    expect(resolve_nav_target("templates")).toEqual({
      section: "compose",
      tab: "templates",
    });
    expect(resolve_nav_target("vacation_reply")).toEqual({
      section: "mail_rules",
      tab: "vacation_reply",
    });
    expect(resolve_nav_target("filters")).toEqual({
      section: "mail_rules",
      tab: "rules",
    });
    expect(resolve_nav_target("billing")).toEqual({ section: "billing" });
  });

  it("rejects an unknown section instead of opening a blank pane", () => {
    expect(resolve_settings_section("does_not_exist")).toBeUndefined();
    expect(resolve_settings_section("")).toBeUndefined();
    expect(resolve_settings_section(null)).toBeUndefined();
    expect(resolve_settings_section(undefined)).toBeUndefined();
  });
});

describe("settings tab requests", () => {
  const received: string[] = [];
  const listener = (event: Event) => {
    received.push((event as CustomEvent<string>).detail);
  };

  afterEach(() => {
    window.removeEventListener(SETTINGS_TAB_EVENT, listener);
    received.length = 0;
    consume_settings_tab();
  });

  it("resolves a tab alias without switching tabs", () => {
    window.addEventListener(SETTINGS_TAB_EVENT, listener);

    for (let render = 0; render < 3; render++) {
      expect(resolve_settings_section("categories")).toBe("behavior");
    }

    expect(received).toEqual([]);
    expect(consume_settings_tab()).toBeNull();
  });

  it("reports the tab a section alias points to", () => {
    expect(settings_tab_for("categories")).toBe("categories");
    expect(settings_tab_for(" categories ")).toBe("categories");
    expect(settings_tab_for("behavior")).toBeUndefined();
    expect(settings_tab_for(null)).toBeUndefined();
  });

  it("requests the tab once when navigating to a tab alias", () => {
    window.addEventListener(SETTINGS_TAB_EVENT, listener);

    expect(request_settings_target("categories")).toBe("behavior");
    expect(received).toEqual(["categories"]);
  });

  it("does not request a tab for a plain section", () => {
    window.addEventListener(SETTINGS_TAB_EVENT, listener);

    expect(request_settings_target("behavior")).toBe("behavior");
    expect(request_settings_target("does_not_exist")).toBeUndefined();
    expect(received).toEqual([]);
  });
});
