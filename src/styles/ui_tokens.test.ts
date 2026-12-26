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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

function read(path: string): string {
  return readFileSync(path, "utf-8").replace(/\r\n/g, "\n");
}

const tokens = read("src/styles/ui_tokens.css");

function rule(selector: string): string {
  const start = tokens.indexOf(`\n${selector} {\n`);

  expect(start).toBeGreaterThanOrEqual(0);

  return tokens.slice(start, tokens.indexOf("}", start));
}

function pixels(block: string, property: string): number {
  return Number(new RegExp(`\\s${property}: (\\d+)px`).exec(block)?.[1]);
}

describe("switch geometry", () => {
  it.each(["sm", "md", "lg"])("keeps an equal thumb inset for %s", (size) => {
    const track = rule(`.aster_switch_${size} .aster_switch_track`);
    const thumb = rule(`.aster_switch_${size} .aster_switch_thumb`);
    const travel = Number(
      new RegExp(
        `\\.aster_switch_${size} \\.aster_switch_input:checked[^{]*\\{\\s*transform: translateX\\((\\d+)px`,
      ).exec(tokens)?.[1],
    );
    const inset = pixels(thumb, "left");

    expect(inset).toBe(4);
    expect(pixels(thumb, "top")).toBe(inset);
    expect(pixels(track, "height")).toBe(pixels(thumb, "height") + inset * 2);
    expect(pixels(track, "width")).toBe(
      pixels(thumb, "width") + travel + inset * 2,
    );
  });
});

describe("shared tokens", () => {
  it("is loaded by the global stylesheet", () => {
    expect(read("src/styles/globals.css")).toContain(
      '@import "./ui_tokens.css";',
    );
  });

  it("derives menu highlight radius from the container and its inset", () => {
    expect(tokens).toContain(
      "var(--aster-radius-floating) - var(--aster-floating-pad)",
    );
    expect(rule('.aster_floating[role="menu"]')).toContain(
      "padding: var(--aster-floating-pad)",
    );
  });

  it("separates grouped rows by whole pixels at fractional scales", () => {
    expect(tokens).toContain("--aster-island-stack-gap: 4px;");
  });

  it("keeps the search field shape when it opens", () => {
    const search = read("src/components/search/search_bar.tsx");

    expect(search).not.toContain("rounded-t-");
    expect(search).toContain("search_panel_detached");
  });

  it("draws the theme selection ring outside the swatch", () => {
    const preview = read("src/components/settings/appearance/app_preview.tsx");

    expect(preview).toContain("outline-offset-2 outline-[var(--accent-color)]");
    expect(preview).not.toContain("SelectionMark");
  });
});

describe("popup placement", () => {
  it.each([
    "src/components/common/loading_toast_host.tsx",
    "src/components/common/web_sandbox_notice.tsx",
    "src/components/updates/update_banner.tsx",
  ])("follows the toast position setting in %s", (path) => {
    const source = read(path);

    expect(source).toContain("use_popup_placement()");
    expect(source).not.toMatch(/fixed inset-x-0 (top|bottom)-/);
  });
});

describe("grouped settings rows", () => {
  it("share the stack gap token", () => {
    const settings = read("src/styles/settings.css");

    expect(settings).not.toMatch(/^\s*gap: 2px;/m);
  });
});

describe("interface font metrics", () => {
  const cap_height = (1432 / 2000) * 100;
  const faces = read("src/styles/fonts.css")
    .split("@font-face")
    .filter((face) => face.includes("font-family: 'Google Sans Flex'"));

  it.each(faces.map((face, index) => [index, face]))(
    "centers capital letters in the line box for face %s",
    (_, face) => {
      const value = (name: string) =>
        Number(new RegExp(`${name}: ([\\d.]+)%`).exec(String(face))?.[1]);

      expect(value("ascent-override") - value("descent-override")).toBeCloseTo(
        cap_height,
        1,
      );
    },
  );
});

describe("settings menu corners", () => {
  it("uses the shared menu radius tokens", () => {
    const css = read("src/styles/settings.css").replace(/\r\n/g, "\n");
    const start = css.indexOf('> .aster_floating[role="listbox"],');
    const rule = css.slice(start, css.indexOf('[data-state="checked"]', start));

    expect(rule).toContain("border-radius: var(--aster-radius-floating);");
    expect(rule).toContain("border-radius: var(--aster-radius-item);");
    expect(rule).not.toMatch(/border-radius: \d/);
  });
});
