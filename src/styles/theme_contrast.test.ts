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
import postcss, { type Container, type Rule } from "postcss";
import { describe, expect, it } from "vitest";

type Color = [number, number, number, number];
type Tokens = Map<string, string>;

function read(path: string): string {
  return readFileSync(path, "utf-8").replace(/\r\n/g, "\n");
}

const sheets = ["globals.css", "account_chrome.css"].map((name) =>
  postcss.parse(read(`src/styles/${name}`)),
);

const COLOR_THEMES = [
  "purple",
  "green",
  "rose",
  "orange",
  "teal",
  "indigo",
  "amber",
  "cyan",
  "slate",
  "aster-blue",
  "lime",
  "fuchsia",
  "emerald",
  "pink",
  "black",
];

const THEMES: [string, string[]][] = [
  ["light", [":root"]],
  ["dark", [":root", ".dark"]],
  ...COLOR_THEMES.map((name): [string, string[]] => [
    name,
    [":root", ".dark", `.theme-${name}`, `.dark.theme-${name}`],
  ]),
];

function is_active(rule: Rule): boolean {
  let parent = rule.parent as Container | undefined;

  while (parent && parent.type !== "root") {
    if (parent.type !== "atrule") return false;
    const { name, params } = parent as unknown as {
      name: string;
      params: string;
    };

    if (name !== "supports" && name !== "layer") return false;
    if (params.startsWith("not")) return false;
    parent = parent.parent as Container | undefined;
  }

  return true;
}

function flat(selector: string): string {
  return selector.replace(/\s+/g, " ").trim();
}

function rules_for(selector: string): Rule[] {
  const found: Rule[] = [];

  for (const sheet of sheets) {
    sheet.walkRules((rule) => {
      if (is_active(rule) && rule.selectors.map(flat).includes(selector)) {
        found.push(rule);
      }
    });
  }

  return found;
}

function declared(selector: string, property: string): string {
  let value = "";

  for (const rule of rules_for(selector)) {
    rule.walkDecls(property, (decl) => {
      value = decl.value;
    });
  }

  expect(value, `${selector} ${property}`).not.toBe("");

  return value;
}

function tokens_for(selectors: string[]): Tokens {
  const tokens: Tokens = new Map();
  const ranks = new Map<string, number>();

  for (const sheet of sheets) {
    sheet.walkRules((rule) => {
      const matches = rule.selectors
        .map(flat)
        .filter((selector) => selectors.includes(selector));

      if (matches.length === 0 || !is_active(rule)) return;
      const rank = Math.max(
        ...matches.map((selector) => selector.split(".").length - 1 || 1),
      );

      rule.each((node) => {
        if (node.type !== "decl" || !node.prop.startsWith("--")) return;
        if (rank < (ranks.get(node.prop) ?? 0)) return;
        ranks.set(node.prop, rank);
        tokens.set(node.prop, node.value);
      });
    });
  }

  return tokens;
}

function split_arguments(value: string): string[] {
  const parts = [""];
  let depth = 0;

  for (const character of value) {
    if (character === "(") depth += 1;
    if (character === ")") depth -= 1;
    if (character === "," && depth === 0) parts.push("");
    else parts[parts.length - 1] += character;
  }

  return parts.map((part) => part.trim());
}

function resolve(source: string, tokens: Tokens): Color {
  const value = flat(source);

  if (value === "transparent") return [0, 0, 0, 0];

  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return resolve(value.replace(/[0-9a-f]/gi, "$&$&"), tokens);
  }

  if (/^#[0-9a-f]{6}$/i.test(value)) {
    const channel = (at: number) => parseInt(value.slice(at, at + 2), 16);

    return [channel(1), channel(3), channel(5), 1];
  }

  if (value.startsWith("var(")) {
    const [name, ...fallback] = split_arguments(value.slice(4, -1));

    return resolve(tokens.get(name) ?? fallback.join(","), tokens);
  }

  if (value.startsWith("color-mix(")) {
    const [, first, second] = split_arguments(value.slice(10, -1));
    const share = Number(/ ([\d.]+)%$/.exec(first)?.[1]) / 100;
    const a = resolve(first.replace(/ [\d.]+%$/, ""), tokens);
    const b = resolve(second.replace(/ [\d.]+%$/, ""), tokens);
    const alpha = a[3] * share + b[3] * (1 - share);
    const mix = (at: number) =>
      (a[at] * a[3] * share + b[at] * b[3] * (1 - share)) / alpha;

    return [mix(0), mix(1), mix(2), alpha];
  }

  throw new Error(`Unsupported color: ${value}`);
}

function over(top: Color, base: Color): Color {
  const blend = (at: number) => top[at] * top[3] + base[at] * (1 - top[3]);

  return [blend(0), blend(1), blend(2), 1];
}

function luminance(color: Color): number {
  const [red, green, blue] = color.slice(0, 3).map((channel) => {
    const unit = channel / 255;

    return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(a: Color, b: Color): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);

  return (high + 0.05) / (low + 0.05);
}

const ROW_FILL = "color-mix(in srgb, var(--text-primary) 6%, transparent)";
const COUNT_FILL = "color-mix(in srgb, var(--accent-color) 14%, transparent)";

describe.each(THEMES)("text contrast in %s", (name, selectors) => {
  const tokens = tokens_for(selectors);
  const page = resolve("var(--bg-primary)", tokens);
  const row = over(resolve(ROW_FILL, tokens), page);

  it("reads accent text on the page and on its own tint", () => {
    const text = resolve("var(--accent-text)", tokens);
    const tint = over(resolve(COUNT_FILL, tokens), page);

    expect(contrast(text, page)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(text, tint)).toBeGreaterThanOrEqual(4.5);
  });

  it("reads the muted account badge", () => {
    const badge = ".account_menu_badge_muted";
    const fill = over(
      resolve(declared(badge, "background-color"), tokens),
      row,
    );
    const text = resolve(declared(badge, "color"), tokens);

    expect(contrast(text, fill)).toBeGreaterThanOrEqual(4.5);
  });

  it("reads destructive settings rows", () => {
    const text = resolve(
      declared(
        ".aster_island_row_destructive :is(.aster_island_row_label, .aster_island_row_icon)",
        "color",
      ),
      tokens,
    );

    expect(contrast(text, row)).toBeGreaterThanOrEqual(4.5);
  });

  it.runIf(name === "light")("reads warning notes", () => {
    const text = resolve(
      declared(":root:not(.dark) .aster_island_row_note_warning", "color"),
      tokens,
    );

    expect(contrast(text, row)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("shared control colors", () => {
  it("uses the readable accent for active tabs", () => {
    expect(declared("html:root .aster_tab[data-active]", "color")).toBe(
      "var(--accent-text)",
    );
    expect(
      declared("html:root .aster_tab[data-active] .aster_tab_count", "color"),
    ).toBe("var(--accent-text)");
  });

  it("fills the dark search field with the input color", () => {
    expect(
      declared(
        ".dark .aster_search_field:not(.aster_search_open)",
        "background-color",
      ),
    ).toBe("var(--input-bg)");
  });

  it("lifts the selected neutral segment the same way in both modes", () => {
    const option =
      '.aster_segmented_neutral .aster_segmented_option[aria-pressed="true"]';

    expect(declared(`html:root:not(.dark) ${option}`, "background")).toBe(
      "#ffffff",
    );
    expect(declared(`html:root.dark ${option}`, "background")).toContain("16%");
  });

  it("brightens both sidebar footer buttons on hover", () => {
    expect(
      declared(
        "[data-sidebar-root] .sidebar_footer_row:is(:hover, :focus-visible)",
        "color",
      ),
    ).toBe("var(--text-primary)");
  });

  it("shows keyboard focus on the app rail", () => {
    expect(declared(".app_rail_btn:focus-visible", "outline")).toContain(
      "var(--accent-color)",
    );
    expect(declared(".app_rail_toggle:focus-visible", "outline")).toContain(
      "var(--accent-color)",
    );
  });

  it("styles the tag icon picker once", () => {
    expect(rules_for(".tag_icon_picker_cell")).toHaveLength(1);
  });
});

describe("status colors in components", () => {
  it.each([
    "components/settings/aliases/record_status_chip.tsx",
    "components/settings/billing/referral_section.tsx",
    "components/settings/import_modal/modal.tsx",
    "components/email/inbox_email_list_item/helpers.tsx",
    "pages/crypto_invoice/ui.tsx",
  ])("gives %s a color for light and dark", (path) => {
    const source = read(`src/${path}`);

    expect(source).not.toMatch(
      /(?<![\w:-])text-(?:amber-400|amber-500|yellow-500|green-500)(?![\w/-])/,
    );
    expect(source).toMatch(/text-(?:amber|yellow|green)-[67]00 dark:text-/);
  });
});
