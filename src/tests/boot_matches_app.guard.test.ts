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

import { describe, expect, it } from "vitest";

import { marketing_url } from "@/lib/site_hosts";

const root = process.cwd();
const read = (...parts: string[]) => readFileSync(join(root, ...parts), "utf8");
const shell_html = read("index.html");
const shell = new DOMParser().parseFromString(shell_html, "text/html");
const head_css = shell_html.slice(0, shell_html.indexOf("</head>"));
const button_css = read(
  "node_modules",
  "@aster",
  "ui",
  "dist",
  "styles",
  "aster.css",
);
const globals_css = read("src", "styles", "globals.css");

function block_in(css: string, selector: string): string {
  const pattern = new RegExp(
    `(^|[\\s,}])${selector.replace(/[-#.[\]()"=:]/g, "\\$&")}\\s*\\{`,
  );
  const start = css.search(pattern);

  if (start < 0) return "";

  return css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
}

function declarations(block: string): Record<string, string> {
  const result: Record<string, string> = {};

  for (const part of block.split(";")) {
    const colon = part.indexOf(":");

    if (colon < 0) continue;
    result[part.slice(0, colon).trim()] = part
      .slice(colon + 1)
      .replace(/\s+/g, " ")
      .trim();
  }

  return result;
}

function normalize(value: string | undefined): string {
  return (value ?? "")
    .replace(/\s+/g, " ")
    .replace(/\(\s+/g, "(")
    .replace(/\s+\)/g, ")")
    .replace(/var\(--boot-accent\)/g, "var(--accent-color)")
    .replace(/var\(--accent-color, #[0-9a-f]+\)/gi, "var(--accent-color)")
    .trim();
}

const boot_retry = declarations(block_in(head_css, ".boot_retry"));

describe("boot screen legal links match the app footer", () => {
  it("lists Terms, then Privacy, with a faded dot between them", () => {
    const nav = shell.querySelector(".boot_footer .boot_legal")!;
    const links = [...nav.querySelectorAll("a")];

    expect(links.map((a) => a.getAttribute("data-boot-text"))).toEqual([
      "terms",
      "privacy",
    ]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual([
      "https://astermail.org/terms",
      "https://astermail.org/privacy",
    ]);
    expect(nav.querySelector("span")?.textContent).toBe("·");
    expect(nav.querySelector("span")?.getAttribute("aria-hidden")).toBe("true");
    expect(declarations(block_in(head_css, ".boot_legal span")).opacity).toBe(
      "0.6",
    );
  });

  it("uses the footer's 12 px muted text and 8 px gap", () => {
    const legal = declarations(block_in(head_css, ".boot_legal"));

    expect(shell.querySelector(".boot_apps")).toBeNull();
    expect(legal.display).toBe("flex");
    expect(legal["justify-content"]).toBe("center");
    expect(legal["grid-template-columns"]).toBeUndefined();
    expect(legal["font-size"]).toBe("12px");
    expect(legal["line-height"]).toBe("20px");
    expect(legal.gap).toBe("8px");
    expect(legal.color).toBe("var(--boot-muted)");
    expect(declarations(block_in(head_css, ".boot_legal a:hover")).color).toBe(
      "var(--boot-text)",
    );
  });
  it("follows the inbox footer's order, classes, and addresses", () => {
    const footer = read(
      "src",
      "components",
      "email",
      "inbox",
      "inbox_list_footer.tsx",
    );

    expect(footer.indexOf('inbox_footer_terms")')).toBeLessThan(
      footer.indexOf('inbox_footer_privacy")'),
    );
    expect(footer).toContain('const TERMS_URL = marketing_url("/terms")');
    expect(footer).toContain('const PRIVACY_URL = marketing_url("/privacy")');
    expect(marketing_url("/terms", "app.astermail.org")).toBe(
      "https://astermail.org/terms",
    );
    expect(marketing_url("/privacy", "app.astermail.org")).toBe(
      "https://astermail.org/privacy",
    );
    expect(footer).toContain(
      "flex items-center justify-center gap-2 text-txt-muted",
    );
    expect(footer).toContain('className="opacity-60"');
    expect(footer).toContain(
      "rounded-sm text-txt-muted hover:text-txt-primary",
    );
  });
});

describe("boot screen Try again matches the app's depth button", () => {
  it("uses the medium size", () => {
    const medium = declarations(block_in(button_css, ".aster_btn_md"));

    expect(boot_retry.height).toBe(medium.height);
    expect(boot_retry.padding).toBe(medium.padding);
    expect(boot_retry["font-size"]).toBe(medium["font-size"]);
    expect(boot_retry["border-radius"]).toBe(medium["border-radius"]);
  });

  it("uses the base button layout and weight", () => {
    const base = declarations(block_in(button_css, ".aster_btn"));

    expect(boot_retry.display).toBe(base.display);
    expect(boot_retry.gap).toBe(base.gap);
    expect(boot_retry["font-weight"]).toBe(base["font-weight"]);
  });

  it("carries the button classes so the app styles take over", () => {
    expect(shell.querySelector("#initial-loader .boot_retry")?.className).toBe(
      "aster_btn aster_btn_depth aster_btn_md boot_retry",
    );
  });
  it("copies the app's depth gradient, border, and shadow", () => {
    const depth = declarations(
      block_in(globals_css, "html:root.dark .aster_btn_primary"),
    );
    const highlight = globals_css.match(
      /--aster-primary-highlight:\s*([^;]+);/,
    )![1];
    const shadow = globals_css.match(/--aster-primary-shadow:\s*([^;]+);/)![1];

    expect(
      head_css.match(
        /--boot-accent: var\(--boot-cache-accent, var\(--accent-color,/g,
      ),
    ).toHaveLength(2);
    for (const name of [
      "--aster-primary-top",
      "--aster-primary-bottom",
      "--aster-primary-border",
      "border",
      "background",
      "color",
      "font-weight",
      "filter",
    ]) {
      expect(normalize(boot_retry[name])).toBe(normalize(depth[name]));
    }
    expect(normalize(boot_retry["box-shadow"])).toBe(
      normalize(`${highlight}, ${shadow}`),
    );
  });

  it("copies the app's hover and press feedback", () => {
    const hover = declarations(
      block_in(globals_css, "html:root.dark .aster_btn_primary:hover"),
    );
    const active = declarations(
      block_in(globals_css, "html:root.dark .aster_btn_primary:active"),
    );

    const normalized = (rules: Record<string, string>) =>
      Object.fromEntries(
        Object.entries(rules).map(([name, value]) => [name, normalize(value)]),
      );

    expect(
      normalized(declarations(block_in(head_css, ".boot_retry:hover"))),
    ).toEqual(normalized(hover));
    expect(
      normalized(declarations(block_in(head_css, ".boot_retry:active"))),
    ).toEqual(normalized(active));
  });
});
