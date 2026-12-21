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
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import postcss, { type Rule } from "postcss";
import ts from "typescript";
import { describe, expect, it } from "vitest";

import { contrast_ratio, LARGE_TEXT_CONTRAST } from "@/lib/email_ink";
import { accent_foreground_for } from "@/lib/resolved_accent";

const source_root = resolve(__dirname, "..");

function read_css(name: string) {
  return postcss.parse(readFileSync(join(__dirname, name), "utf8"));
}

const stylesheets = ["globals.css", "account_chrome.css"].map(read_css);

function all_rules(): Rule[] {
  const rules: Rule[] = [];

  for (const sheet of stylesheets)
    sheet.walkRules((rule) => void rules.push(rule));

  return rules;
}

function normalize(selector: string): string {
  return selector
    .replace(/\s+/g, " ")
    .replace(/\( /g, "(")
    .replace(/ \)/g, ")")
    .trim();
}

function rules_for(selector: string): Rule[] {
  return all_rules().filter((rule) =>
    rule.selectors.map(normalize).includes(selector),
  );
}

function declared(selector: string, property: string): string {
  let value: string | null = null;
  let important = false;

  for (const rule of rules_for(selector)) {
    rule.walkDecls(property, (decl) => {
      if (important && !decl.important) return;
      value = decl.value.trim();
      important = decl.important === true;
    });
  }

  if (value === null) throw new Error(`no ${property} for ${selector}`);

  return value;
}

function theme_accents(): Record<string, string> {
  const accents: Record<string, string> = {
    custom_white: "#ffffff",
    custom_near_white: "#fafafa",
    custom_cream: "#fef9c3",
    custom_yellow: "#ffff00",
    custom_mint: "#a7f3d0",
    custom_black: "#000000",
    custom_navy: "#1e3a8a",
    custom_red: "#dc2626",
    custom_gray: "#808080",
  };

  for (const rule of all_rules()) {
    for (const selector of rule.selectors.map(normalize)) {
      const name = /^\.theme-([a-z-]+)$/.exec(selector)?.[1];

      if (!name) continue;

      rule.walkDecls("--accent-color", (decl) => {
        accents[name] = decl.value.trim();
      });
    }
  }

  return accents;
}

function resolve_color(value: string, accent_fg: string): string {
  const variable = /^var\(\s*(--[a-z-]+)/.exec(value)?.[1];

  if (variable === "--accent-fg") return accent_fg;

  if (variable === "--accent-color-foreground") {
    return resolve_color(
      declared(":root", "--accent-color-foreground"),
      accent_fg,
    );
  }

  if (value === "#fff" || value === "white") return "#ffffff";

  if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`unresolved ${value}`);

  return value;
}

const filled_surfaces: [string, string, string][] = [
  ["primary button", "html:root.dark .aster_btn_primary", "color"],
  ["depth button", "html:root .aster_btn_depth", "color"],
  [
    "compose label",
    'html:root [data-onboarding="compose-button"] span',
    "color",
  ],
  ["plan badge", ".plan_badge", "color"],
  [
    "switch thumb",
    "html:root .aster_switch:not(.aster_switch_green, .aster_switch_purple, .aster_switch_amber) .aster_switch_input:checked + .aster_switch_track .aster_switch_thumb",
    "background-color",
  ],
  ["select box", ".quick_contacts_select_box", "color"],
];

describe("accent fill contrast", () => {
  const accents = theme_accents();

  it("covers every shipped color theme", () => {
    expect(Object.keys(accents)).toEqual(
      expect.arrayContaining(["black", "green", "amber", "lime", "purple"]),
    );
  });

  for (const [theme, accent] of Object.entries(accents)) {
    for (const [surface, selector, property] of filled_surfaces) {
      it(`keeps the ${surface} readable with the ${theme} accent`, () => {
        const foreground = resolve_color(
          declared(selector, property),
          accent_foreground_for(accent),
        );

        expect(contrast_ratio(accent, foreground)).toBeGreaterThanOrEqual(
          LARGE_TEXT_CONTRAST,
        );
      });
    }
  }

  it("keeps contact import rows on the neutral dialog surface", () => {
    expect(declared(".contact_import_row", "color")).toBe(
      "var(--text-primary)",
    );
    expect(rules_for('.contact_import_row[data-selected="true"]')).toHaveLength(
      0,
    );
    expect(rules_for('.contact_import_stat[data-tone="info"]')).toHaveLength(0);
  });

  it("leaves the button gradient to follow a per-element accent", () => {
    for (const rule of rules_for(":root")) {
      rule.walkDecls(/^--aster-primary-(top|bottom|border)$/, (decl) => {
        throw new Error(`${decl.prop} is resolved on :root`);
      });
    }

    expect(
      declared("html:root.dark .aster_btn_primary", "--aster-primary-bottom"),
    ).toContain("--accent-color");
  });

  it("does not force white text onto folder and label actions", () => {
    const selector =
      ".aster_btn.label_folder_action:not(:has(> .aster_btn_spinner))";

    expect(declared(selector, "-webkit-text-fill-color")).toBe("currentColor");
    expect(() => declared(selector, "color")).toThrow();
  });

  it("never pairs a solid accent background with literal white in CSS", () => {
    const offenders: string[] = [];

    for (const rule of all_rules()) {
      let filled = false;
      let white = false;

      rule.each((node) => {
        if (node.type !== "decl") return;
        if (/^background(-color)?$/.test(node.prop)) {
          filled =
            /^var\(--(accent-color|accent-blue|mobile-accent)\b[^()]*\)$/.test(
              node.value.trim(),
            );
        }
        if (node.prop === "color") {
          white = /^(#fff(fff)?|white)$/i.test(node.value.trim());
        }
      });

      if (filled && white) offenders.push(normalize(rule.selector));
    }

    expect(offenders).toEqual([]);
  });
});

function component_files(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry);

    if (statSync(path).isDirectory()) return component_files(path);

    return /\.tsx?$/.test(entry) && !/\.test\./.test(entry) ? [path] : [];
  });
}

const accent_class =
  /(^|\s)(hover:)?(bg-brand(-hover)?|bg-accent-blue|bg-blue-(500|600|700)|bg-\[var\(--(accent-color|accent-blue|mobile-accent)\)\])(?=\s|$)/;
const white_text_class = /(^|\s)text-white(?=\s|\/|$)/;

function literal_text(node: ts.Node): string | null {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }

  if (ts.isTemplateExpression(node)) {
    return [
      node.head.text,
      ...node.templateSpans.map((span) => span.literal.text),
    ].join(" ");
  }

  return null;
}

function style_offends(node: ts.ObjectLiteralExpression): boolean {
  let filled = false;
  let white = false;

  for (const property of node.properties) {
    if (!ts.isPropertyAssignment(property)) continue;

    const name = property.name.getText();
    const value = property.initializer.getText();

    if (/^background(Color|Image)?$/.test(name)) {
      filled =
        /var\(--(accent-color|accent-blue|mobile-accent)\b/.test(value) &&
        !value.includes("transparent");
    }

    if (name === "color") white = /^["'](#fff(fff)?|white)["']$/i.test(value);
  }

  return filled && white;
}

describe("accent fill markup", () => {
  it("never pairs a solid accent background with literal white", () => {
    const offenders: string[] = [];

    for (const path of component_files(source_root)) {
      const source = ts.createSourceFile(
        path,
        readFileSync(path, "utf8"),
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
      );
      const visit = (node: ts.Node) => {
        const text = literal_text(node);
        const bad_class =
          text !== null &&
          accent_class.test(text) &&
          white_text_class.test(text);
        const bad_style =
          ts.isObjectLiteralExpression(node) && style_offends(node);

        if (bad_class || bad_style) {
          const { line } = source.getLineAndCharacterOfPosition(
            node.getStart(source),
          );

          offenders.push(`${relative(source_root, path)}:${line + 1}`);
        }

        ts.forEachChild(node, visit);
      };

      visit(source);
    }

    expect(offenders).toEqual([]);
  }, 60_000);
});
