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
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

import ts from "typescript";
import { describe, expect, it } from "vitest";

const SETTINGS_DIRS = ["src/components/settings", "src/pages/mobile/settings"];

const UNTITLED_SECTIONS = new Set([
  "src/components/settings/aliases/purchased_domain_panels.tsx",
  "src/components/settings/oauth_folder_picker_modal.tsx",
  "src/components/settings/smtp_tokens_section.tsx",
]);

const SECTIONS_WITHOUT_ICONS = new Set([
  "src/components/settings/aliases/domain_purchase_flow/flow.tsx",
]);

const REPEATED_TITLES = new Set(["settings.external_key_title"]);

interface RenderedSection {
  file: string;
  title: string | undefined;
  title_key: string | undefined;
  has_icon: boolean;
}

function list_sources(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);

    if (statSync(path).isDirectory()) list_sources(path, out);
    else if (name.endsWith(".tsx") && !name.includes(".test.")) out.push(path);
  }

  return out;
}

function read_sections(path: string): RenderedSection[] {
  const file = relative(process.cwd(), path).split(sep).join("/");
  const source = ts.createSourceFile(
    path,
    readFileSync(path, "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const sections: RenderedSection[] = [];

  const visit = (node: ts.Node) => {
    if (
      (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
      node.tagName.getText(source) === "IslandSection"
    ) {
      const attributes = new Map<string, string>();

      for (const property of node.attributes.properties) {
        if (ts.isJsxAttribute(property)) {
          attributes.set(
            property.name.getText(source),
            property.initializer?.getText(source) ?? "",
          );
        }
      }
      const title = attributes.get("title");

      sections.push({
        file,
        title,
        title_key: /\bt\(\s*"([^"]+)"/.exec(title ?? "")?.[1],
        has_icon: attributes.has("icon"),
      });
    }
    ts.forEachChild(node, visit);
  };

  visit(source);

  return sections;
}

describe("settings section titles", () => {
  const sections = SETTINGS_DIRS.flatMap((dir) =>
    list_sources(join(process.cwd(), dir)),
  ).flatMap(read_sections);

  it("finds the sections it scans", () => {
    expect(sections.length).toBeGreaterThan(80);
  });

  it("gives every section a title", () => {
    const untitled = sections
      .filter(({ title, file }) => !title && !UNTITLED_SECTIONS.has(file))
      .map(({ file }) => file);

    expect(untitled).toEqual([]);
  });

  it("gives every titled section an icon", () => {
    const missing = sections
      .filter(
        ({ title, has_icon, file }) =>
          title && !has_icon && !SECTIONS_WITHOUT_ICONS.has(file),
      )
      .map(({ file, title_key }) => `${title_key} (${file})`);

    expect(missing).toEqual([]);
  });

  it("never repeats a section title in one file", () => {
    const seen = new Set<string>();
    const repeated: string[] = [];

    for (const { file, title_key } of sections) {
      if (!title_key || REPEATED_TITLES.has(title_key)) continue;
      const id = `${title_key} (${file})`;

      if (seen.has(id)) repeated.push(id);
      seen.add(id);
    }

    expect(repeated).toEqual([]);
  });
});
