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
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";

import ts from "typescript";
import { describe, expect, it } from "vitest";

const SOURCE_ROOT = resolve(__dirname, "..");

const TEXT_CONTROLS = new Set([
  "input",
  "textarea",
  "Input",
  "PasswordInput",
  "OnboardingInput",
  "OnboardingInputWithEndContent",
  "InputWithEndContent",
]);

const UNPROMPTED_TYPES =
  /^"(checkbox|radio|file|range|color|hidden|date|time|datetime-local|number)"$/;

const INLINE_EDITORS = new Set([
  "components/compose/compose_recipients.tsx",
  "components/compose/image_resize_overlay.tsx",
  "pages/mobile/mobile_compose_recipients.tsx",
]);

function component_files(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) return component_files(path);

    return entry.name.endsWith(".tsx") && !entry.name.includes(".test.")
      ? [path]
      : [];
  });
}

function unprompted_inputs(path: string, source: string): string[] {
  const file = ts.createSourceFile(
    path,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const found: string[] = [];

  const visit = (node: ts.Node) => {
    if (
      (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) &&
      TEXT_CONTROLS.has(node.tagName.getText())
    ) {
      const attributes = new Map<string, string>();
      let has_spread = false;

      for (const property of node.attributes.properties) {
        if (ts.isJsxSpreadAttribute(property)) has_spread = true;
        else {
          attributes.set(
            property.name.getText(),
            property.initializer?.getText() ?? "true",
          );
        }
      }

      const placeholder = attributes.get("placeholder");
      const is_empty =
        placeholder === undefined || /""|\bundefined\b/.test(placeholder);

      if (
        is_empty &&
        !has_spread &&
        !attributes.has("readOnly") &&
        !UNPROMPTED_TYPES.test(attributes.get("type") ?? "")
      ) {
        const { line } = file.getLineAndCharacterOfPosition(node.getStart());

        found.push(`${path}:${line + 1}`);
      }
    }
    ts.forEachChild(node, visit);
  };

  visit(file);

  return found;
}

describe("text inputs", () => {
  it("finds an input without a placeholder", () => {
    expect(
      unprompted_inputs("sample.tsx", '<Input type="text" value={a} />'),
    ).toEqual(["sample.tsx:1"]);
    expect(
      unprompted_inputs("sample.tsx", "<Input placeholder={a} value={b} />"),
    ).toEqual([]);
  });

  it("show a placeholder everywhere", () => {
    const missing = component_files(SOURCE_ROOT)
      .map((path) => ({
        path,
        name: relative(SOURCE_ROOT, path).replace(/\\/g, "/"),
      }))
      .filter(({ name }) => !INLINE_EDITORS.has(name))
      .flatMap(({ path, name }) =>
        unprompted_inputs(name, readFileSync(path, "utf8")),
      );

    expect(missing).toEqual([]);
  });
});
