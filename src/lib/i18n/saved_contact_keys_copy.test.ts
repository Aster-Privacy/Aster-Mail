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
  "en",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "pt-BR",
  "zh-CN",
  "zh-TW",
  "ja",
  "ko",
  "ar",
  "ru",
  "nl",
  "pl",
  "tr",
  "hi",
  "id",
];

async function common_copy(code: string): Promise<Record<string, unknown>> {
  const module_exports = await import(`./translations/${code}.ts`);
  const table = Object.values(module_exports)[0] as {
    common?: Record<string, unknown>;
  };

  return table.common ?? {};
}

describe("saved contact keys copy", () => {
  it.each(LOCALES)(
    "%s carries only the notes the prompt shows",
    async (code) => {
      const common = await common_copy(code);

      expect(Object.keys(common)).not.toContain("saved_contact_keys_keep_note");
      for (const key of [
        "saved_contact_keys_retry_note",
        "saved_contact_keys_not_you_note",
        "saved_contact_keys_remove_note",
        "saved_contact_keys_start_over_note",
      ]) {
        expect(typeof common[key], key).toBe("string");
      }
    },
  );

  it("tells the user that signing out deletes the saved keys", async () => {
    const common = await common_copy("en");

    expect(common.saved_contact_keys_not_you_note).toBe(
      "If you didn't reset your password, keep the saved keys. Signing out of this account deletes them from this device.",
    );
  });
});
