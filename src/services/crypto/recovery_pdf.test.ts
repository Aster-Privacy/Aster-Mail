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
import { beforeEach, expect, it, vi } from "vitest";

import { build_recovery_pdf, build_recovery_text } from "./recovery_pdf";

import { en } from "@/lib/i18n/translations/en";
import { ja } from "@/lib/i18n/translations/ja";

const codes = Array.from({ length: 10 }, (_, index) => `ASTER-CODE-${index}`);
const translate =
  (words: typeof en | typeof ja) =>
  (key: string): string => {
    const [section, name] = key.split(".");

    return (words as unknown as Record<string, Record<string, string>>)[
      section
    ][name];
  };

const pdf_source = async (words: typeof en | typeof ja, list = codes) =>
  new TextDecoder("latin1").decode(
    await new Response(
      await build_recovery_pdf("ada@aster.me", list, translate(words)),
    ).arrayBuffer(),
  );

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: false })),
  );
});

it("names the sheet after Aster and links to aster.me", async () => {
  const source = await pdf_source(en);

  expect(source).toContain("Aster recovery codes");
  expect(source).not.toMatch(/Aster (Mail|Calendar)/);
  expect(source).toContain("https://aster.me");
  expect(source).not.toContain("astermail.org");
  codes.forEach((code) => expect(source).toContain(code));
});

it("uses English when the PDF fonts cannot draw the language", async () => {
  expect(await pdf_source(ja)).toContain("Each code works once.");
});

it("adds pages instead of drawing codes over the notes", async () => {
  const many = Array.from({ length: 60 }, (_, index) => `ASTER-CODE-${index}`);
  const source = await pdf_source(en, many);

  expect(source.match(/\/Type \/Page\b/g)?.length).toBeGreaterThan(1);
  many.forEach((code) => expect(source).toContain(code));
});

it("writes the same details in the text version", () => {
  const text = build_recovery_text("ada@aster.me", codes, translate(en));

  expect(text).toContain("Aster recovery codes");
  expect(text).toContain("10. ASTER-CODE-9");
  expect(text).toContain("https://aster.me");
});
