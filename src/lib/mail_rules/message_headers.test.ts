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
import type { AddressOperator, LeafCondition } from "@/services/api/mail_rules";

import { describe, expect, it } from "vitest";

import {
  evaluate_rule_locally,
  local_input_from_envelope,
} from "@/lib/mail_rules/local_rule_evaluator";

type Header = [name: string, value: string];
type TextCondition = Extract<LeafCondition, { type: "header" }>;

function hit(condition: LeafCondition, headers: Header[]): boolean {
  return evaluate_rule_locally(
    { match_mode: "all", conditions: [condition] },
    local_input_from_envelope(
      {
        from: "alice@example.com",
        raw_headers: headers.map(([name, value]) => ({ name, value })),
      },
      {},
    ),
  );
}

function tag(
  operator: TextCondition["operator"],
  value: string,
  ...headers: Header[]
): boolean {
  return hit({ type: "header", name: "X-Tag", operator, value }, headers);
}

function reply_to(
  operator: AddressOperator,
  value: string,
  ...headers: Header[]
): boolean {
  return hit({ type: "reply_to", operator, value }, headers);
}

describe("headers in rules", () => {
  it("matches any occurrence with positive operators", () => {
    const headers: Header[] = [
      ["X-Tag", "first one"],
      ["x-tag", "second two"],
    ];

    expect(tag("is", "second two", ...headers)).toBe(true);
    expect(tag("contains", "ond t", ...headers)).toBe(true);
    expect(tag("starts_with", "second", ...headers)).toBe(true);
    expect(tag("ends_with", "two", ...headers)).toBe(true);
    expect(tag("matches_regex", "^second", ...headers)).toBe(true);
    expect(tag("is", "first one", ...headers)).toBe(true);
    expect(tag("is", "third", ...headers)).toBe(false);
  });

  it("needs every occurrence to differ with negative operators", () => {
    const headers: Header[] = [
      ["X-Tag", "first one"],
      ["X-Tag", "second two"],
    ];

    expect(tag("is_not", "second two", ...headers)).toBe(false);
    expect(tag("does_not_contain", "two", ...headers)).toBe(false);
    expect(tag("is_not", "third", ...headers)).toBe(true);
    expect(tag("does_not_contain", "third", ...headers)).toBe(true);
  });

  it("checks every list identifier", () => {
    const headers: Header[] = [
      ["List-Id", "<a.example.com>"],
      ["List-Id", "<b.example.com>"],
    ];
    const value = "b.example.com";

    expect(hit({ type: "list_id", operator: "contains", value }, headers)).toBe(
      true,
    );
    expect(
      hit({ type: "list_id", operator: "does_not_contain", value }, headers),
    ).toBe(false);
  });

  it("matches a regex only when the header is present", () => {
    expect(tag("matches_regex", "^")).toBe(false);
    expect(tag("matches_regex", ".*")).toBe(false);
    expect(tag("matches_regex", "^", ["X-Tag", ""])).toBe(true);
    expect(tag("matches_regex", "^", ["X-Tag", "a"])).toBe(true);
  });

  it("treats an absent header as empty", () => {
    expect(tag("is_empty", "")).toBe(true);
    expect(tag("is", "")).toBe(true);
    expect(tag("is_not", "")).toBe(false);
    expect(tag("contains", "a")).toBe(false);
    expect(tag("is_not", "a")).toBe(true);
    expect(tag("does_not_contain", "a")).toBe(true);
  });

  it("calls a header empty only when every occurrence is", () => {
    const mixed: Header[] = [
      ["X-Tag", ""],
      ["X-Tag", "a"],
    ];
    const blank: Header[] = [
      ["X-Tag", ""],
      ["X-Tag", ""],
    ];

    expect(tag("is_empty", "", ...mixed)).toBe(false);
    expect(tag("is", "", ...mixed)).toBe(false);
    expect(tag("is_not", "", ...mixed)).toBe(true);
    expect(tag("is_empty", "", ...blank)).toBe(true);
    expect(tag("is_not", "", ...blank)).toBe(false);
  });

  it("decodes encoded words before matching", () => {
    const base64: Header = ["X-Tag", "=?UTF-8?B?w4lsw6ltZW50cw==?= du mois"];
    const quoted: Header = ["X-Tag", "=?iso-8859-1?q?caf=E9_noir?="];

    expect(tag("is", "\u00c9l\u00e9ments du mois", base64)).toBe(true);
    expect(tag("contains", "caf\u00e9 noir", quoted)).toBe(true);
    expect(tag("does_not_contain", "caf\u00e9", quoted)).toBe(false);
    expect(tag("is", "plain", ["X-Tag", "=?utf-8*en?Q?plain?="])).toBe(true);
  });

  it("joins a character split across encoded words", () => {
    expect(
      tag("is", "caf\u00e9", ["X-Tag", "=?UTF-8?Q?caf=C3?= =?UTF-8?Q?=A9?="]),
    ).toBe(true);
  });

  it.each([
    "=?no-such-charset?Q?abc?=",
    "=?utf-8?B?a?=",
    "=?utf-8?X?abc?=",
    "=?utf-8?Q?abc",
  ])("keeps %s as written", (raw) => {
    expect(tag("is", raw, ["X-Tag", raw])).toBe(true);
  });

  it("keeps quoted commas in reply addresses together", () => {
    const header: Header = [
      "Reply-To",
      '"Doe, John" <john@example.org>, ann@example.net',
    ];

    expect(reply_to("is", "john@example.org", header)).toBe(true);
    expect(reply_to("is", "ann@example.net", header)).toBe(true);
    expect(reply_to("starts_with", '"doe', header)).toBe(false);
    expect(reply_to("matches_regex", "^[^@]*$", header)).toBe(false);
  });

  it("reads every reply address and decodes names", () => {
    const headers: Header[] = [
      ["Reply-To", "one@example.org"],
      ["Reply-To", "=?utf-8?Q?Caf=C3=A9=2C_Bar?= <two@example.org>"],
    ];

    expect(reply_to("is", "two@example.org", ...headers)).toBe(true);
    expect(reply_to("contains", "caf\u00e9, bar", ...headers)).toBe(true);
    expect(reply_to("is_not", "two@example.org", ...headers)).toBe(false);
  });

  it("falls back to the sender without a reply address", () => {
    expect(reply_to("is", "alice@example.com")).toBe(true);
    expect(reply_to("is", "alice@example.com", ["Reply-To", "  "])).toBe(true);
  });
});
