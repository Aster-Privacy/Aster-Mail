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
import { join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

const theme_script = readFileSync(
  join(process.cwd(), "public", "theme-bootstrap.js"),
  "utf8",
);

const original_match_media = window.matchMedia;

function prefer_dark_system(dark: boolean): void {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) =>
      ({
        matches: query.includes("dark") ? dark : !dark,
        media: query,
      }) as MediaQueryList,
  });
}

function painted(color: string): string[] {
  const hex = color.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16));

  return [color, `rgb(${r}, ${g}, ${b})`];
}

function run_theme_bootstrap(): HTMLElement {
  new Function(theme_script)();

  return document.documentElement;
}

function theme_color(): string | null {
  return document
    .querySelector('meta[name="theme-color"]')!
    .getAttribute("content");
}

describe("theme before the app loads", () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#0a0a0a">';
    prefer_dark_system(false);
  });

  afterEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    document.documentElement.className = "";
    document.documentElement.removeAttribute("style");
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: original_match_media,
    });
  });

  it("paints a light page with the app's light background", () => {
    window.localStorage.setItem("astermail_theme", "light");
    const html = run_theme_bootstrap();

    expect(html.classList.contains("light")).toBe(true);
    expect(painted("#f5f5f5")).toContain(html.style.backgroundColor);
    expect(html.style.getPropertyValue("--bg-secondary")).toBe("#f5f5f5");
    expect(theme_color()).toBe("#f5f5f5");
  });

  it("stays light when the saved preferences are unreadable", () => {
    window.localStorage.setItem("astermail_theme", "light");
    window.localStorage.setItem("aster_preferences_cache", "{not json");
    const html = run_theme_bootstrap();

    expect(html.classList.contains("light")).toBe(true);
    expect(html.classList.contains("dark")).toBe(false);
  });

  it("uses dark when nothing is saved", () => {
    const html = run_theme_bootstrap();

    expect(html.classList.contains("dark")).toBe(true);
    expect(html.style.getPropertyValue("color-scheme")).toBe("dark");
    expect(theme_color()).toBe("#0a0a0a");
  });

  it("follows the system when the saved theme is system", () => {
    window.localStorage.setItem("astermail_theme", "system");
    expect(run_theme_bootstrap().classList.contains("light")).toBe(true);

    document.documentElement.className = "";
    prefer_dark_system(true);
    expect(run_theme_bootstrap().classList.contains("dark")).toBe(true);
  });

  it("prefers the color theme saved for the account in this tab", () => {
    window.sessionStorage.setItem(
      "aster_tab_account",
      JSON.stringify({ id: "account_1", index: 0 }),
    );
    window.localStorage.setItem(
      "aster_preferences_cache",
      JSON.stringify({ color_theme: "aster-blue" }),
    );
    window.localStorage.setItem(
      "aster_preferences_cache:account_1",
      JSON.stringify({
        color_theme: "aster-blue",
        color_theme_web: "rose",
        theme_sync_enabled_web: false,
      }),
    );
    const html = run_theme_bootstrap();

    expect(html.classList.contains("theme-rose")).toBe(true);
    expect(html.classList.contains("theme-aster-blue")).toBe(false);
  });

  it("paints the saved color theme background in dark mode", () => {
    window.localStorage.setItem("astermail_theme", "dark");
    window.localStorage.setItem(
      "aster_preferences_cache",
      JSON.stringify({ color_theme: "purple" }),
    );
    const html = run_theme_bootstrap();

    expect(html.classList.contains("theme-purple")).toBe(true);
    expect(html.style.getPropertyValue("--bg-secondary")).toBe("#120e1a");
    expect(painted("#120e1a")).toContain(html.style.backgroundColor);
    expect(theme_color()).toBe("#120e1a");
  });
});
