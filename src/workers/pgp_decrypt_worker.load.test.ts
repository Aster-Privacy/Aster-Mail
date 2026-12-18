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
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";

import ts from "typescript";
import { describe, expect, it } from "vitest";

const SOURCE_ROOT = resolve(process.cwd(), "src");
const WORKER_ENTRY = resolve(SOURCE_ROOT, "workers/pgp_decrypt_worker.ts");
const SUFFIXES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

function resolve_module(specifier: string, importer: string): string | null {
  const base = specifier.startsWith("@/")
    ? resolve(SOURCE_ROOT, specifier.slice(2))
    : specifier.startsWith(".")
      ? resolve(dirname(importer), specifier)
      : null;

  if (!base) return null;

  for (const suffix of SUFFIXES) {
    const candidate = base + suffix;

    if (existsSync(candidate) && statSync(candidate).isFile()) {
      return candidate;
    }
  }

  return null;
}

function eager_imports(file: string): string[] {
  const output = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ESNext,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
  const parsed = ts.createSourceFile(file, output, ts.ScriptTarget.ESNext);
  const found: string[] = [];

  for (const statement of parsed.statements) {
    if (
      (ts.isImportDeclaration(statement) ||
        ts.isExportDeclaration(statement)) &&
      statement.moduleSpecifier &&
      ts.isStringLiteral(statement.moduleSpecifier)
    ) {
      const target = resolve_module(statement.moduleSpecifier.text, file);

      if (target && /\.tsx?$/.test(target)) found.push(target);
    }
  }

  return found;
}

function eager_module_graph(entry: string): string[] {
  const seen = new Set([entry]);
  const queue = [entry];

  for (let file = queue.shift(); file; file = queue.shift()) {
    for (const target of eager_imports(file)) {
      if (seen.has(target)) continue;
      seen.add(target);
      queue.push(target);
    }
  }

  return [...seen].map((file) =>
    relative(SOURCE_ROOT, file).replace(/\\/g, "/"),
  );
}

describe("pgp decrypt worker module graph", () => {
  const modules = eager_module_graph(WORKER_ENTRY);

  it("reaches the decrypt code", () => {
    expect(modules).toContain("services/crypto/key_manager_pgp_messages.ts");
  });

  it("loads no module that belongs to the page", () => {
    expect(
      modules.filter((file) =>
        /^(services\/api|components|hooks|contexts|stores|pages)\/|^services\/crypto\/memory_key_store\.ts$/.test(
          file,
        ),
      ),
    ).toEqual([]);
  });
});
