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

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { AppRailIcon } from "./app_rail_icon";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ICON_NAMES = ["contacts", "security"] as const;

const globals_css = readFileSync(
  resolve(process.cwd(), "src/styles/globals.css"),
  "utf8",
);

describe("app rail icon", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it.each(ICON_NAMES)(
    "draws %s as inline vectors in the theme color",
    (name) => {
      act(() => root.render(<AppRailIcon name={name} />));

      const icon = container.querySelector("svg.app_rail_icon");

      expect(icon?.getAttribute("data-app-rail-icon")).toBe(name);
      expect(icon?.getAttribute("aria-hidden")).toBe("true");
      expect(icon?.querySelector("image")).toBeNull();
      expect(
        icon?.querySelectorAll('[fill="var(--rail-icon-color)"]').length,
      ).toBeGreaterThan(1);
      expect(container.querySelector("svg[stroke]")).toBeNull();
    },
  );

  it("draws the dated calendar as inline vectors in the theme color", () => {
    act(() => root.render(<AppRailIcon name="calendar" />));

    const icon = container.querySelector("svg.app_rail_icon");

    expect(icon?.getAttribute("data-dated-calendar-icon")).toBe("rail");
    expect(icon?.querySelector("image")).toBeNull();
    for (const part of ["back-start", "back-middle", "back-end"]) {
      expect(icon?.innerHTML).toContain(`var(--rail-calendar-${part})`);
    }
    expect(icon?.innerHTML).toContain("var(--rail-calendar-edge)");
    expect(icon?.innerHTML).toContain("var(--rail-calendar-page)");
  });

  it.each(["calendar", ...ICON_NAMES] as const)(
    "sizes %s with its view box alone so styles cannot crop it",
    (name) => {
      act(() => root.render(<AppRailIcon name={name} />));

      const icon = container.querySelector("svg.app_rail_icon");
      const size = Number(icon?.getAttribute("viewBox")?.split(" ")[2]);
      const drawn = Array.from(icon?.querySelectorAll("path") ?? [])
        .flatMap((path) => path.getAttribute("d")?.match(/\d+(\.\d+)?/g) ?? [])
        .map(Number);

      expect(container.querySelector("[transform]")).toBeNull();
      expect(drawn.length).toBeGreaterThan(0);
      expect(Math.max(...drawn)).toBeLessThanOrEqual(size);
      expect(Math.max(...drawn)).toBeGreaterThan(size * 0.85);
    },
  );

  it("colors the calendar from the accent in color themes", () => {
    expect(globals_css).toContain("--rail-calendar-edge: #1b5cfb;");
    expect(globals_css).toContain("--rail-calendar-edge: var(--accent-color);");
  });

  it("gives every icon its own shading", () => {
    act(() =>
      root.render(
        <>
          {ICON_NAMES.map((name) => (
            <AppRailIcon key={name} name={name} />
          ))}
          <AppRailIcon name="contacts" />
        </>,
      ),
    );

    const ids = Array.from(
      container.querySelectorAll("linearGradient, radialGradient"),
    ).map((node) => node.id);

    expect(new Set(ids).size).toBe(3);
    for (const id of ids) {
      expect(container.innerHTML).toContain(`url(#${id})`);
    }
  });

  it("follows the accent of every color theme", () => {
    const themes = new Set(
      Array.from(globals_css.matchAll(/^\.(theme-[a-z-]+) \{/gm)).map(
        (match) => match[1],
      ),
    );
    const at = globals_css.indexOf("--rail-icon-color: var(--accent-color)");
    const selector = globals_css.slice(
      globals_css.lastIndexOf("}", at),
      globals_css.lastIndexOf("{", at),
    );

    expect(themes.size).toBeGreaterThan(12);
    for (const theme of themes) {
      if (theme === "theme-aster-blue") continue;
      expect(selector).toContain(`.${theme}`);
    }
  });
});
