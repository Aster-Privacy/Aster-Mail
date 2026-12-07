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
import type { LeafCondition } from "@/services/api/mail_rules";

import { describe, expect, it } from "vitest";

import {
  evaluate_rule_locally,
  local_input_from_envelope,
  local_input_is_complete,
  rule_supports_local_evaluation,
  type LocalItemMeta,
} from "@/lib/mail_rules/local_rule_evaluator";

const NOW_MS = Date.parse("2026-12-06T12:00:00Z");
const DAY_MS = 86_400_000;

function one(condition: LeafCondition) {
  return { match_mode: "all" as const, conditions: [condition] };
}

function input(
  envelope: Record<string, unknown> = {},
  meta: LocalItemMeta = {},
) {
  return local_input_from_envelope(
    { from: "sender@example.org", subject: "Hello", ...envelope },
    { has_attachments: false, size_bytes: 1000, ...meta },
  );
}

function check(
  condition: LeafCondition,
  envelope: Record<string, unknown> = {},
  meta: LocalItemMeta = {},
): boolean {
  const rule = one(condition);

  expect(rule_supports_local_evaluation(rule)).toBe(true);

  return evaluate_rule_locally(rule, input(envelope, meta), NOW_MS);
}

describe("conditions the device used to skip", () => {
  it("supports every condition type the server evaluates", () => {
    const conditions: LeafCondition[] = [
      { type: "subject", operator: "matches_regex", value: "^inv" },
      { type: "from", operator: "matches_regex", value: "@example\\.org$" },
      { type: "attachment_name", operator: "matches_regex", value: "^CN" },
      { type: "is_forward", value: true },
      { type: "has_calendar_invite", value: true },
      { type: "attachment_size", operator: "greater_than", value: 10 },
      { type: "recipient_count", operator: "greater_than", value: 1 },
      { type: "spam_score", operator: "greater_than", value: 5 },
      { type: "date_received", operator: "older_than_days", value: 30 },
      { type: "dkim_result", value: "pass" },
      { type: "spf_result", value: "fail" },
      { type: "dmarc_result", value: "missing" },
      { type: "source", operator: "is", values: ["aster"] },
    ];

    for (const condition of conditions) {
      expect(rule_supports_local_evaluation(one(condition))).toBe(true);
    }
  });
});

describe("regex conditions", () => {
  it("matches case-insensitively unless asked otherwise", () => {
    const condition: LeafCondition = {
      type: "subject",
      operator: "matches_regex",
      value: "^invoice \\d+",
    };

    expect(check(condition, { subject: "INVOICE 42 is ready" })).toBe(true);
    expect(
      check({ ...condition, case_sensitive: true }, { subject: "INVOICE 42" }),
    ).toBe(false);
    expect(check(condition, { subject: "Your invoice 42" })).toBe(false);
  });

  it("matches the sender address, not the display name", () => {
    const condition: LeafCondition = {
      type: "from",
      operator: "matches_regex",
      value: "^billing@",
    };

    expect(check(condition, { from: "Billing <billing@shop.example>" })).toBe(
      true,
    );
    expect(check(condition, { from: "billing <team@shop.example>" })).toBe(
      false,
    );
  });

  it("never matches patterns the server cannot compile", () => {
    for (const value of ["", "(?<=a)b", "(a)\\1", "x".repeat(513)]) {
      expect(
        check(
          { type: "subject", operator: "matches_regex", value },
          { subject: "ab aa " + "x".repeat(600) },
        ),
      ).toBe(false);
    }
  });

  it("honors leading inline flags", () => {
    expect(
      check(
        { type: "body", operator: "matches_regex", value: "(?s)start.+end" },
        { body_text: "start\nmiddle\nend" },
      ),
    ).toBe(true);
  });

  it("matches attachment names with a regex", () => {
    expect(
      check(
        { type: "attachment_name", operator: "matches_regex", value: "^CN_" },
        {
          attachments: [{ filename: "CN_SP0874.pdf", size: 10 }],
        },
        { has_attachments: true },
      ),
    ).toBe(true);
  });
});

describe("message shape conditions", () => {
  it("detects forwards by subject prefix", () => {
    const condition: LeafCondition = { type: "is_forward", value: true };

    expect(check(condition, { subject: "  Fwd: report" })).toBe(true);
    expect(check(condition, { subject: "WG: Bericht" })).toBe(true);
    expect(check(condition, { subject: "转发: 报告" })).toBe(true);
    expect(check(condition, { subject: "Re: Fwd: report" })).toBe(false);
  });

  it("detects calendar invites from headers or attachment names", () => {
    const condition: LeafCondition = {
      type: "has_calendar_invite",
      value: true,
    };

    expect(
      check(
        condition,
        { attachments: [{ filename: "invite.ics", size: 400 }] },
        { has_attachments: true },
      ),
    ).toBe(true);
    expect(
      check(condition, {
        raw_headers: [
          { name: "Content-Type", value: "text/calendar; method=REQUEST" },
        ],
      }),
    ).toBe(true);
    expect(check(condition)).toBe(false);
  });

  it("compares attachment sizes like the server", () => {
    const envelope = {
      attachments: [
        { filename: "a.pdf", size: 100 },
        { filename: "b.pdf", size: 5000 },
      ],
    };
    const meta = { has_attachments: true };

    expect(
      check(
        { type: "attachment_size", operator: "equals", value: 100 },
        envelope,
        meta,
      ),
    ).toBe(true);
    expect(
      check(
        { type: "attachment_size", operator: "greater_than", value: 4000 },
        envelope,
        meta,
      ),
    ).toBe(true);
    expect(
      check(
        { type: "attachment_size", operator: "less_than", value: 200 },
        envelope,
        meta,
      ),
    ).toBe(false);
    expect(
      check({ type: "attachment_size", operator: "less_than", value: 200 }),
    ).toBe(false);
  });

  it("falls back to stored attachment sizes", () => {
    expect(
      check(
        { type: "attachment_size", operator: "greater_than", value: 1000 },
        {},
        { has_attachments: true, attachment_sizes: [2048] },
      ),
    ).toBe(true);
  });

  it("counts unique recipients", () => {
    const condition: LeafCondition = {
      type: "recipient_count",
      operator: "equals",
      value: 2,
    };

    expect(
      check(condition, {
        to: ["A <a@x.org>", "a@X.org"],
        cc: [{ email: "b@y.org" }],
      }),
    ).toBe(true);
  });

  it("compares total size", () => {
    expect(
      check(
        { type: "total_size", operator: "greater_than", value: 999 },
        {},
        { size_bytes: 1000 },
      ),
    ).toBe(true);
  });
});

describe("server metadata conditions", () => {
  it("compares spam scores with a tolerance and skips missing scores", () => {
    const equals: LeafCondition = {
      type: "spam_score",
      operator: "equals",
      value: 5.3,
    };

    expect(check(equals, {}, { spam_score: 5.3000001 })).toBe(true);
    expect(check(equals, {}, { spam_score: 5.31 })).toBe(false);
    expect(check(equals, {}, { spam_score: null })).toBe(false);
  });

  it("compares message age in whole seconds", () => {
    const older: LeafCondition = {
      type: "date_received",
      operator: "older_than_days",
      value: 30,
    };
    const newer: LeafCondition = {
      type: "date_received",
      operator: "newer_than_days",
      value: 30,
    };
    const old_ts = new Date(NOW_MS - 31 * DAY_MS).toISOString();
    const recent_ts = new Date(NOW_MS - 2 * DAY_MS).toISOString();

    expect(check(older, {}, { message_ts: old_ts })).toBe(true);
    expect(check(newer, {}, { message_ts: old_ts })).toBe(false);
    expect(check(newer, {}, { message_ts: recent_ts })).toBe(true);
    expect(
      check(
        older,
        {
          raw_headers: [
            { name: "Date", value: "Mon, 01 Jun 2026 10:00:00 +0000" },
          ],
        },
        {
          message_ts: recent_ts,
        },
      ),
    ).toBe(true);
    expect(check({ ...older, value: -1 }, {}, { message_ts: old_ts })).toBe(
      false,
    );
  });

  it("maps authentication results like the server", () => {
    expect(
      check(
        { type: "dkim_result", value: "pass" },
        {},
        { dkim_result: "PASS" },
      ),
    ).toBe(true);
    expect(
      check(
        { type: "spf_result", value: "fail" },
        {},
        { spf_result: "temperror" },
      ),
    ).toBe(true);
    expect(
      check(
        { type: "dmarc_result", value: "missing" },
        {},
        { dmarc_result: null },
      ),
    ).toBe(true);
    expect(
      check(
        { type: "dmarc_result", value: "missing" },
        {},
        { dmarc_result: "none" },
      ),
    ).toBe(false);
  });

  it("matches the mail source", () => {
    const external = "3F2504E0-4F89-11D3-9A0C-0305E82C3301";

    expect(check({ type: "source", operator: "is", values: ["aster"] })).toBe(
      true,
    );
    expect(
      check(
        { type: "source", operator: "is", values: [external.toLowerCase()] },
        {},
        { source_id: external },
      ),
    ).toBe(true);
    expect(
      check(
        { type: "source", operator: "is_not", values: ["aster"] },
        {},
        { source_id: external },
      ),
    ).toBe(true);
  });
});

describe("attachment list sources", () => {
  it("reads names from attachment_keys when attachments is empty", () => {
    const value = input(
      {
        attachments: [],
        attachment_keys: [{ seq: 0, key: "k", filename: "plan.pdf", size: 9 }],
      },
      { has_attachments: true },
    );

    expect(value.attachment_names).toEqual(["plan.pdf"]);
    expect(
      local_input_is_complete(
        one({ type: "attachment_name", operator: "ends_with", value: ".pdf" }),
        value,
      ),
    ).toBe(true);
  });
});
