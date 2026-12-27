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
import type { LanguageCode } from "./types";

import { beforeAll, describe, expect, it } from "vitest";

import { get_translations_async } from "./translations";
import { en } from "./translations/en";

const LOCALES: LanguageCode[] = [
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

const EXPECTED: Record<string, string> = {
  fam_org_filters_subtitle:
    "Aster Mail saves these filters, but doesn't apply them to messages.",
  fam_org_filters_modal_desc:
    "Aster Mail saves this filter, but doesn't apply it to messages.",
  fam_org_filters_empty_desc:
    "Filters that you save for your family plan appear here.",
  fam_org_ret_sent_hint: "Saved, but not enforced",
  fam_org_ret_all_mail_hint: "Saved, but not enforced",
  fam_org_ret_sent_info:
    "Aster Mail saves this limit, but doesn't delete sent mail because of it.",
  fam_org_ret_all_mail_info:
    "Aster Mail saves this limit, but doesn't delete any mail because of it.",
  fam_org_ret_enforce_info_desc:
    "When this setting is on, the Trash and Spam limits apply to your account, and Aster Mail asks members to accept them. The limits start 7 days after a member accepts. When it's off, Aster Mail saves the limits, but doesn't apply them to any account.",
  fam_org_ret_enforce_on_desc:
    "On. The Trash and Spam limits apply to your account and to members who accept them.",
  fam_org_ret_enforce_off_desc:
    "Off. Aster Mail saves these limits, but doesn't apply them to any account.",
  fam_rule_question_earlier:
    "The limits you accepted earlier apply until 7 days after you accept the new ones.",
  fam_rule_wait_note:
    "If you cancel, this rule doesn't start, and the limits that apply to your account today stay in place. They can be shorter than the family's limits, and then mail is deleted sooner.",
  fam_rule_decline_waiting:
    "If you decline, the rule you accepted earlier doesn't start, and the limits that apply to your account today stay in place. They can be shorter than the family's limits, and then mail is deleted sooner.",
  fam_consent_retention_binds:
    "If this change is applied, the family's limits for Trash and Spam apply to you, even if you declined them earlier. Mail older than those limits is then permanently deleted from your account.",
  fam_consent_withdrawn:
    "This request was withdrawn. You don't need to answer.",
  fam_org_activity_consent_request_cancelled:
    "A consent request was withdrawn after an action by {{actor}}",
};

type Texts = Record<string, string>;

const english = en.settings as unknown as Texts;

function expect_consistent_texts(texts: Texts) {
  const not_applied = texts.fam_org_filters_modal_desc;

  expect(texts.fam_org_filters_condition_info_desc).toContain(not_applied);
  expect(texts.fam_org_filters_action_info_desc).toContain(not_applied);
  expect(texts.fam_org_ret_intro).toContain(texts.fam_org_ret_enforce);
  expect(texts.fam_org_ret_sent_hint).toBe(texts.fam_org_ret_all_mail_hint);
  expect(texts.fam_org_ret_enforce_info_desc).toContain("7");
  expect(texts.fam_org_ret_confirm_body).toContain("7");
  expect(texts.fam_rule_question_earlier).toContain("7");
  expect(texts.fam_rule_wait_note.slice(-12)).toBe(
    texts.fam_rule_decline_waiting.slice(-12),
  );
}

describe("family filter and deletion rule texts", () => {
  it.each(Object.entries(EXPECTED))("says what %s does", (key, value) => {
    expect(english[key]).toBe(value);
  });

  it("names the only limits that delete mail", () => {
    expect(english.fam_org_ret_intro).toContain("Trash and Spam");
    expect(english.fam_org_ret_confirm_body).toContain(
      "Mail in Trash and Spam older than these limits",
    );
    expect_consistent_texts(english);
  });

  describe.each(LOCALES)("in %s", (code) => {
    let texts: Texts;

    beforeAll(async () => {
      const table = await get_translations_async(code);

      texts = table.settings as unknown as Texts;
    });

    it("has its own translation of every text", () => {
      for (const key of Object.keys(EXPECTED)) {
        expect(texts[key], key).toBeTruthy();
        expect(texts[key], key).not.toBe(english[key]);
      }
    });

    it("describes the same behavior in related texts", () => {
      expect_consistent_texts(texts);
    });
  });
});
