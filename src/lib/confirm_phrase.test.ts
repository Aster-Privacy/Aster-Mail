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

import {
  fold_confirm_phrase,
  matches_account_deletion_phrase,
  matches_confirm_phrase,
} from "./confirm_phrase";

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

type LocaleShape = Record<string, Record<string, unknown>>;

async function load_locale(code: string): Promise<LocaleShape> {
  const module_exports = await import(`./i18n/translations/${code}.ts`);

  return Object.values(module_exports).find(
    (value) => value && typeof value === "object" && "settings" in value,
  ) as LocaleShape;
}

function render(template: string, word: string): string {
  return template.replace(/\{\{\s*word\s*\}\}|\{\s*word\s*\}/g, word);
}

describe("matches_account_deletion_phrase", () => {
  it("accepts the German phrase in any case", () => {
    expect(
      matches_account_deletion_phrase("mein konto löschen", [
        "mein konto löschen",
      ]),
    ).toBe(true);
    expect(
      matches_account_deletion_phrase("MEIN KONTO LÖSCHEN", [
        "mein konto löschen",
      ]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("löschen", ["LÖSCHEN"])).toBe(true);
  });

  it("accepts a decomposed umlaut", () => {
    const decomposed = "mein konto lo\u0308schen";

    expect(decomposed).not.toBe("mein konto löschen");
    expect(
      matches_account_deletion_phrase(decomposed, ["mein konto löschen"]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("LO\u0308SCHEN", ["LÖSCHEN"])).toBe(
      true,
    );
  });

  it("accepts Turkish capitals and dotless forms", () => {
    expect("HESABIMI SİL".toLowerCase()).not.toBe("hesabımı sil");
    expect(
      matches_account_deletion_phrase("HESABIMI SİL", ["hesabımı sil"]),
    ).toBe(true);
    expect(
      matches_account_deletion_phrase("hesabımı sil", ["hesabımı sil"]),
    ).toBe(true);
    expect(
      matches_account_deletion_phrase("hesabimi sil", ["hesabımı sil"]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("sil", ["SİL"])).toBe(true);
    expect(matches_account_deletion_phrase("Sil", ["SİL"])).toBe(true);
    expect(matches_account_deletion_phrase("SI\u0307L", ["SİL"])).toBe(true);
  });

  it("accepts Hindi with either nasal mark", () => {
    expect(
      matches_account_deletion_phrase("मेरा खाता हटाएं", ["मेरा खाता हटाएं"]),
    ).toBe(true);
    expect(
      matches_account_deletion_phrase("मेरा खाता हटाएँ", ["मेरा खाता हटाएं"]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("हटाएं", ["हटाएं"])).toBe(true);
  });

  it("accepts Arabic with diacritics or tatweel", () => {
    expect(matches_account_deletion_phrase("احذف حسابي", ["احذف حسابي"])).toBe(
      true,
    );
    expect(
      matches_account_deletion_phrase("اِحْذِفْ حسابـي", ["احذف حسابي"]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("أحذف حسابى", ["احذف حسابي"])).toBe(
      true,
    );
  });

  it("accepts Japanese typed with full-width spaces or letters", () => {
    expect(
      matches_account_deletion_phrase("アカウントを削除", ["アカウントを削除"]),
    ).toBe(true);
    expect(
      matches_account_deletion_phrase("\u3000アカウントを削除\u3000", [
        "アカウントを削除",
      ]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("ＤＥＬＥＴＥ", ["DELETE"])).toBe(
      true,
    );
  });

  it("accepts English in every locale", () => {
    expect(
      matches_account_deletion_phrase("Delete My Account", [
        "mein konto löschen",
      ]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("delete", ["SİL"])).toBe(true);
    expect(matches_account_deletion_phrase("DELETE", ["हटाएं"])).toBe(true);
  });

  it("ignores extra and surrounding whitespace", () => {
    expect(
      matches_account_deletion_phrase("  mein   konto\tlöschen  ", [
        "mein konto löschen",
      ]),
    ).toBe(true);
    expect(matches_account_deletion_phrase("delete\u00A0my  account", [])).toBe(
      true,
    );
    expect(matches_account_deletion_phrase("del\u200Bete", [])).toBe(true);
  });

  it("rejects anything else", () => {
    expect(matches_account_deletion_phrase("", ["LÖSCHEN"])).toBe(false);
    expect(matches_account_deletion_phrase("   ", ["LÖSCHEN"])).toBe(false);
    expect(matches_account_deletion_phrase("loschen", ["LÖSCHEN"])).toBe(false);
    expect(matches_account_deletion_phrase("mein konto", ["LÖSCHEN"])).toBe(
      false,
    );
    expect(matches_account_deletion_phrase("delete my", [])).toBe(false);
    expect(matches_confirm_phrase("anything", [""])).toBe(false);
  });
});

describe("fold_confirm_phrase", () => {
  it("is idempotent", () => {
    for (const value of ["HESABIMI SİL", "Mein Konto LÖSCHEN", "اِحْذِفْ"]) {
      const once = fold_confirm_phrase(value);

      expect(fold_confirm_phrase(once)).toBe(once);
    }
  });
});

describe("delete account labels name what the check accepts", () => {
  it.each(LOCALES)("%s", async (code) => {
    const locale = await load_locale(code);
    const settings = locale.settings as Record<string, string>;
    const common = locale.common as Record<string, string>;
    const word = settings.delete_confirmation_word;
    const phrase = common.delete_confirm_phrase;
    const accepted = [word, phrase];

    expect(word.trim().length).toBeGreaterThan(0);
    expect(phrase.trim().length).toBeGreaterThan(0);
    expect(render(settings.type_delete_to_confirm, word)).toContain(word);
    expect(render(settings.type_delete_placeholder, word)).toContain(word);

    for (const shown of [word, phrase]) {
      expect(matches_account_deletion_phrase(shown, accepted)).toBe(true);
      expect(
        matches_account_deletion_phrase(
          shown.toLocaleUpperCase(code),
          accepted,
        ),
      ).toBe(true);
      expect(
        matches_account_deletion_phrase(
          shown.toLocaleLowerCase(code),
          accepted,
        ),
      ).toBe(true);
      expect(
        matches_account_deletion_phrase(shown.toUpperCase(), accepted),
      ).toBe(true);
      expect(
        matches_account_deletion_phrase(shown.normalize("NFD"), accepted),
      ).toBe(true);
    }
  });
});
