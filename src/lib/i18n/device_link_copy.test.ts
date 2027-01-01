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
import { describe, expect, it } from "vitest";

const LOCALES = [
  "ar",
  "de",
  "en",
  "es",
  "fr",
  "hi",
  "id",
  "it",
  "ja",
  "ko",
  "nl",
  "pl",
  "pt-BR",
  "pt",
  "ru",
  "tr",
  "zh-CN",
  "zh-TW",
];

async function load_auth(code: string): Promise<Record<string, string>> {
  const module_exports = await import(`./translations/${code}.ts`);
  const locale = Object.values(module_exports)[0] as Record<
    string,
    Record<string, string>
  >;

  return locale.auth;
}

describe("device link copy", () => {
  it.each(LOCALES)("%s points to a new code by its button name", async (code) => {
    const auth = await load_auth(code);

    expect(auth.link_proof_skip_description).toContain(
      auth.device_code_get_new,
    );
    expect(auth.link_proof_approver_failed).toContain(
      auth.device_code_get_new,
    );
  });

  it("names each case where you must not continue without a code", async () => {
    const { link_proof_skip_description: text } = await load_auth("en");

    expect(text).toContain("Don't continue if");
    expect(text).toContain("showed an error or a code");
    expect(text).toContain("latest version");
  });

  it("covers a device that does not ask for the code", async () => {
    const auth = await load_auth("en");

    expect(auth.link_proof_approver_hint).toContain("If it doesn't ask");
  });
});
