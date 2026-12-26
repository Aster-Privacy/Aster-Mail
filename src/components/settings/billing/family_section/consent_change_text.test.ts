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
import type { MemberConsentRequest } from "@/services/api/family_org";

import { describe, expect, it } from "vitest";

import { consent_change_lines, consent_kind_title } from "./consent_change_text";

const t = (key: string, params?: Record<string, unknown>) =>
  params ? `${key}(${Object.values(params).join("|")})` : key;

function make_request(
  overrides: Partial<MemberConsentRequest> = {},
): MemberConsentRequest {
  return {
    id: "request-1",
    kind: "retention_policy",
    description: "Clean up",
    admin_username: "sam",
    responded: false,
    accepted: null,
    created_at: "2026-12-20T00:00:00Z",
    ...overrides,
  };
}

describe("the text of a requested change", () => {
  it("has no lines when the server sends only a description", () => {
    expect(consent_change_lines(t, make_request())).toEqual([]);
    expect(
      consent_change_lines(t, make_request({ change: null, payload: null })),
    ).toEqual([]);
  });

  it("lists every limit and marks the ones that change", () => {
    expect(
      consent_change_lines(
        t,
        make_request({
          change: {
            old: { trash_retention_days: 60, spam_retention_days: 7 },
            new: { trash_retention_days: 30, spam_retention_days: 7 },
          },
        }),
      ),
    ).toEqual([
      "settings.fam_consent_change(settings.fam_org_ret_trash|settings.days(60)|settings.days(30))",
      "settings.family_rule_line(settings.fam_org_ret_spam|settings.days(7))",
      "settings.fam_consent_retention_warning",
    ]);
  });

  it("shows a filter's description", () => {
    expect(
      consent_change_lines(
        t,
        make_request({
          kind: "filter_create",
          change: {
            old: null,
            new: {
              name: "Ads",
              description: "Sale mail",
              field: "from",
              value: "sale",
              action: "archive",
            },
          },
        }),
      ),
    ).toContain("settings.family_rule_line(common.description|Sale mail)");
  });

  it("lists the new values when the old ones are unknown", () => {
    expect(
      consent_change_lines(
        t,
        make_request({
          kind: "security_policy",
          change: {
            old: null,
            new: { require_2fa: true, max_sessions_per_member: null },
          },
        }),
      ),
    ).toEqual([
      "settings.family_rule_line(settings.fam_org_sec_require_2fa|settings.fam_org_sec_confirm_on)",
      "settings.family_rule_line(settings.fam_org_sec_max_sessions|settings.fam_org_sec_no_limit)",
    ]);
  });

  it("describes a filter", () => {
    const lines = consent_change_lines(
      t,
      make_request({
        kind: "filter_create",
        change: {
          old: null,
          new: {
            name: "Ads",
            field: "unknown_field",
            operator: "contains",
            value: "sale",
            action: "unknown_action",
            filter_type: "allow",
            applies_to: "members",
            priority: 3,
            is_enabled: true,
          },
        },
      }),
    );

    expect(lines).toEqual([
      "settings.family_rule_line(settings.fam_org_filters_name_label|Ads)",
      "settings.family_rule_line(unknown_field|sale)",
      "settings.family_rule_line(settings.fam_org_filters_action_label|unknown_action)",
      "settings.family_rule_line(settings.fam_consent_filter_type|settings.fam_consent_filter_allow)",
      "settings.family_rule_line(settings.fam_consent_filter_scope|settings.fam_consent_filter_scope_members)",
      "settings.family_rule_line(common.priority|3)",
      "settings.family_rule_line(settings.status|common.enabled)",
      "settings.fam_consent_filter_not_enforced",
    ]);
  });

  it("names the kind of change", () => {
    expect(consent_kind_title(t, make_request())).toBe(
      "settings.fam_consent_retention_desc",
    );
  });

  it("never shows the admin's words as the kind of change", () => {
    const request = make_request({
      kind: "something_new" as MemberConsentRequest["kind"],
      change: { old: null, new: { anything: true } },
    });

    expect(consent_kind_title(t, request)).toBe(
      "settings.fam_consent_unknown_title",
    );
    expect(consent_change_lines(t, request)).toEqual([]);
  });

  it("has no lines when only the raw request is known", () => {
    expect(
      consent_change_lines(
        t,
        make_request({
          kind: "security_policy",
          change: null,
          payload: { require_2fa: true },
        }),
      ),
    ).toEqual([]);
  });

  it("doesn't warn when a change removes the limits", () => {
    expect(
      consent_change_lines(
        t,
        make_request({
          change: {
            old: { trash_retention_days: 30 },
            new: { trash_retention_days: null },
          },
        }),
      ),
    ).not.toContain("settings.fam_consent_retention_warning");
  });

  it.each([
    ["retention_policy", "sent_retention_days", 30, "fam_org_ret_sent"],
    ["retention_policy", "all_mail_retention_days", 30, "fam_org_ret_all_mail"],
    ["security_policy", "allow_imap_smtp", false, "fam_consent_imap"],
    [
      "security_policy",
      "block_external_forwarding",
      true,
      "fam_consent_forwarding",
    ],
  ] as const)("says that %s %s isn't enforced", (kind, key, value, name) => {
    const lines = consent_change_lines(
      t,
      make_request({
        kind,
        change: { old: { [key]: null }, new: { [key]: value } },
      }),
    );

    expect(lines).toContain(
      `settings.fam_consent_not_enforced(settings.${name})`,
    );
    expect(lines).not.toContain("settings.fam_consent_retention_warning");
  });

  it.each([
    [
      "a limit gets shorter",
      { trash_retention_days: 60, spam_retention_days: 30 },
      { trash_retention_days: 60, spam_retention_days: 14 },
      "settings.fam_consent_retention_warning",
    ],
    [
      "a limit is new",
      { trash_retention_days: null },
      { trash_retention_days: 30 },
      "settings.fam_consent_retention_warning",
    ],
    [
      "the limits start to apply to members",
      { trash_retention_days: 30, enforce_on_members: false },
      { trash_retention_days: 30, enforce_on_members: true },
      "settings.fam_consent_retention_warning",
    ],
    [
      "a limit gets longer",
      { trash_retention_days: 30, enforce_on_members: true },
      { trash_retention_days: 60, enforce_on_members: true },
      "settings.fam_consent_retention_binds",
    ],
    [
      "only a limit that isn't enforced changes",
      { trash_retention_days: 30, sent_retention_days: 60 },
      { trash_retention_days: 30, sent_retention_days: 30 },
      "settings.fam_consent_retention_binds",
    ],
  ])("says what happens to mail when %s", (_case, old, next, expected) => {
    const lines = consent_change_lines(
      t,
      make_request({ change: { old, new: next } }),
    );

    expect(
      lines.filter((line) =>
        line.startsWith("settings.fam_consent_retention_"),
      ),
    ).toEqual([expected]);
  });

  it("announces no deletion when the limits don't apply to members", () => {
    const lines = consent_change_lines(
      t,
      make_request({
        change: {
          old: { trash_retention_days: 60, enforce_on_members: true },
          new: { trash_retention_days: 30, enforce_on_members: false },
        },
      }),
    );

    expect(lines).toHaveLength(2);
    expect(lines.join()).not.toContain("settings.fam_consent_retention_");
  });

  it.each([
    ["retention_policy", "sent_retention_days", 30, null],
    ["retention_policy", "all_mail_retention_days", 30, 0],
    ["security_policy", "allow_imap_smtp", false, true],
    ["security_policy", "block_external_forwarding", true, false],
  ] as const)(
    "adds no enforcement note when %s %s is switched off",
    (kind, key, old, value) => {
      const lines = consent_change_lines(
        t,
        make_request({
          kind,
          change: { old: { [key]: old }, new: { [key]: value } },
        }),
      );

      expect(lines).toHaveLength(1);
      expect(lines[0]).not.toContain("settings.fam_consent_not_enforced");
    },
  );

  it.each([
    [
      "retention_policy",
      { trash_retention_days: 60, sent_retention_days: null },
      { trash_retention_days: 30, sent_retention_days: 30 },
    ],
    ["security_policy", { allow_imap_smtp: true }, { allow_imap_smtp: false }],
    [
      "filter_create",
      null,
      { name: "News", field: "from", value: "news", action: "archive" },
    ],
  ] as const)(
    "announces no effect for a withdrawn %s request",
    (kind, old, next) => {
      const lines = consent_change_lines(
        t,
        make_request({
          kind,
          status: "cancelled",
          change: { old, new: next },
        }),
      );
      const all = lines.join();

      expect(lines.length).toBeGreaterThan(0);
      expect(all).not.toContain("settings.fam_consent_retention_");
      expect(all).not.toContain("settings.fam_consent_not_enforced");
      expect(all).not.toContain("settings.fam_consent_filter_not_enforced");
    },
  );
});
