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
import { join } from "node:path";

import ts from "typescript";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");
const MODULE = "lib/phishing_blocklist.ts";
const LOADER = "init_blocklist";
const CACHE = "cached_data";
const CONDITION_CALL = "verify_blocklist_signature";

function parse(name: string, text: string): ts.SourceFile {
  return ts.createSourceFile(name, text, ts.ScriptTarget.Latest, true);
}

function source_files(): string[] {
  return (readdirSync(SRC, { recursive: true }) as string[])
    .map((file) => file.split("\\").join("/"))
    .filter(
      (file) => /\.(ts|tsx|js|jsx)$/.test(file) && !/\.test\.tsx?$/.test(file),
    );
}

function uses_of_loader(name: string, text: string): number {
  if (!text.includes(LOADER)) return 0;

  let uses = 0;

  const visit = (node: ts.Node): void => {
    const names_loader =
      (ts.isIdentifier(node) || ts.isStringLiteralLike(node)) &&
      node.text === LOADER;
    const is_definition =
      ts.isFunctionDeclaration(node.parent) && node.parent.name === node;

    if (names_loader && !is_definition) uses += 1;
    ts.forEachChild(node, visit);
  };

  ts.forEachChild(parse(name, text), visit);

  return uses;
}

function matches_condition(condition: ts.Expression, value: string): boolean {
  if (ts.isParenthesizedExpression(condition)) {
    return matches_condition(condition.expression, value);
  }
  if (
    ts.isBinaryExpression(condition) &&
    condition.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken
  ) {
    return (
      matches_condition(condition.left, value) ||
      matches_condition(condition.right, value)
    );
  }

  return (
    ts.isAwaitExpression(condition) &&
    ts.isCallExpression(condition.expression) &&
    condition.expression.expression.getText() === CONDITION_CALL &&
    condition.expression.arguments[0]?.getText() === value
  );
}

function is_conditional(assignment: ts.BinaryExpression): boolean {
  const value = assignment.right.getText();
  let node: ts.Node = assignment;

  while (node.parent && !ts.isFunctionLike(node)) {
    const parent = node.parent;

    if (
      ts.isIfStatement(parent) &&
      parent.thenStatement === node &&
      matches_condition(parent.expression, value)
    ) {
      return true;
    }
    node = parent;
  }

  return false;
}

function plain_assignments(text: string): string[] {
  const assignments: string[] = [];

  const visit = (node: ts.Node): void => {
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      node.left.getText() === CACHE &&
      node.right.kind !== ts.SyntaxKind.NullKeyword &&
      !is_conditional(node)
    ) {
      assignments.push(node.getText());
    }
    ts.forEachChild(node, visit);
  };

  visit(parse(MODULE, text));

  return assignments;
}

function module_callers(files: Map<string, string>): string[] {
  const callers = [...files]
    .filter(([name, text]) => uses_of_loader(name, text) > 0)
    .map(([name]) => name);

  return plain_assignments(files.get(MODULE) ?? "").length > 0 ? callers : [];
}

const PLAIN_MODULE = `
let cached_data = null;
export async function init_blocklist() {
  const fresh = await fetch_blocklist();
  if (fresh) cached_data = fresh;
}
`;

const CONDITIONAL_MODULE = `
let cached_data = null;
export async function init_blocklist() {
  const fresh = await fetch_blocklist();
  if (fresh && (await verify_blocklist_signature(fresh))) {
    cached_data = fresh;
  }
}
`;

describe("the link list module", () => {
  it("has the expected callers and assignments", () => {
    const files = new Map(
      source_files().map((file) => [
        file,
        readFileSync(join(SRC, file), "utf8"),
      ]),
    );

    expect(files.get(MODULE)).toContain(`function ${LOADER}(`);
    expect(files.get(MODULE)).toContain(`${CACHE} = `);
    expect(module_callers(files)).toEqual([]);
  }, 120_000);

  it.each([
    [
      "a named import",
      'import { init_blocklist } from "@/lib/phishing_blocklist";\nvoid init_blocklist();',
    ],
    [
      "a renamed import",
      'import { init_blocklist as start } from "@/lib/phishing_blocklist";\nvoid start();',
    ],
    [
      "a dynamic import",
      'void import("@/lib/phishing_blocklist").then((m) => m.init_blocklist());',
    ],
    ["a name in a string", 'void blocklist["init_blocklist"]();'],
  ])("finds %s", (_name, caller) => {
    const files = new Map([
      [MODULE, PLAIN_MODULE],
      ["main.tsx", caller],
    ]);

    expect(module_callers(files)).toEqual(["main.tsx"]);
  });

  it("finds a call inside the module itself", () => {
    const files = new Map([
      [MODULE, `${PLAIN_MODULE}\nvoid init_blocklist();`],
    ]);

    expect(module_callers(files)).toEqual([MODULE]);
  });

  it("accepts a caller of a conditional assignment", () => {
    const caller = "void init_blocklist();";

    expect(
      module_callers(
        new Map([
          [MODULE, CONDITIONAL_MODULE],
          ["main.tsx", caller],
        ]),
      ),
    ).toEqual([]);
  });

  it.each([
    ["a plain condition", "fresh"],
    ["another argument", "await verify_blocklist_signature(stored)"],
    ["a call without await", "verify_blocklist_signature(fresh)"],
    [
      "an alternative condition",
      "fresh || (await verify_blocklist_signature(fresh))",
    ],
  ])("finds an assignment with %s", (_name, condition) => {
    const text = `async function load() { if (${condition}) { cached_data = fresh; } }`;

    expect(plain_assignments(text)).toEqual(["cached_data = fresh"]);
  });
});
