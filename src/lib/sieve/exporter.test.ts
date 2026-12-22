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
import type { Condition, Rule } from "@/services/api/mail_rules";

import { describe, expect, it } from "vitest";

import {
  evaluate_rule_locally,
  type LocalRuleInput,
} from "@/lib/mail_rules/local_rule_evaluator";
import {
  collect_header_values,
  collect_reply_to,
} from "@/lib/mail_rules/message_headers";
import {
  message_header_entries,
  run_reference,
  type ReferenceMessage,
} from "@/lib/sieve/__fixtures__/reference_interpreter";
import {
  random_message,
  SeededRandom,
} from "@/lib/sieve/__fixtures__/script_generator";
import { compile_sieve } from "@/lib/sieve/compiler";
import { comment_text, export_rules_as_sieve } from "@/lib/sieve/exporter";
import { parse_sieve } from "@/lib/sieve/parser";

type TestRule = Pick<
  Rule,
  "name" | "enabled" | "match_mode" | "conditions" | "actions"
>;

const NAMES = ["Work", "Shop", "Lists/News", "INBOX", "Trash"];

function rule(patch: Partial<TestRule>): TestRule {
  return {
    name: "Rule",
    enabled: true,
    match_mode: "all",
    conditions: [{ type: "subject", operator: "contains", value: "sale" }],
    actions: [{ type: "move_to", folder_token: "Shop" }],
    ...patch,
  };
}

function export_rules(rules: TestRule[]) {
  return export_rules_as_sieve(rules, (token) =>
    NAMES.includes(token) ? token : null,
  );
}

function compile(source: string) {
  return compile_sieve(source, {
    rule_name: String,
    resolve_folder: (name) =>
      NAMES.includes(name)
        ? { kind: "folder", token: name }
        : { kind: "missing" },
  });
}

function to_input(message: ReferenceMessage): LocalRuleInput {
  const entries = message_header_entries(message);
  const named = (list: string[] = []) => list.map((a) => `Someone <${a}>`);
  const [from] = named(message.addresses.from);

  return {
    from,
    reply_to: collect_reply_to(entries, from),
    to: named(message.addresses.to),
    cc: named(message.addresses.cc),
    bcc: [],
    subject: message.headers.find(([name]) => name === "Subject")?.[1] ?? "",
    body_text: message.body,
    headers: collect_header_values(entries),
    has_attachment: false,
    attachment_names: [],
    attachment_sizes: [],
    total_size: message.size,
    spam_score: null,
    date_received_ms: null,
    dkim_result: null,
    spf_result: null,
    dmarc_result: null,
    source_id: null,
  };
}

function outcome(
  rules: Pick<TestRule, "match_mode" | "conditions" | "actions">[],
  input: LocalRuleInput,
) {
  const out = { folder: "INBOX", seen: false, flagged: false };
  let trashed = false;

  for (const current of rules) {
    if (!evaluate_rule_locally(current, input, 0)) continue;
    for (const action of current.actions) {
      if (action.type === "move_to") out.folder = action.folder_token ?? "";
      else if (action.type === "delete") trashed ||= action.value;
      else if (action.type === "mark_as") out.seen = action.state === "read";
      else if (action.type === "star") out.flagged ||= action.value;
    }
  }

  return trashed ? { ...out, folder: "Trash" } : out;
}

function words(messages: ReferenceMessage[]): string[] {
  const texts = messages.flatMap((message) => [
    message.body,
    ...message.headers.map(([, value]) => value),
    ...Object.values(message.addresses).flat(),
  ]);

  return [
    ...new Set(
      texts.flatMap((text) => [
        text,
        text.slice(0, 3),
        text.slice(-4),
        text.slice(1, 5),
        text.toUpperCase(),
      ]),
    ),
  ].filter((text) => text && !/[\r\n\0]/.test(text));
}

function random_condition(
  random: SeededRandom,
  values: string[],
  depth = 0,
): Condition {
  const roll = random.next();

  if (depth < 2 && roll < 0.2) {
    const conditions = [1, 2].map(() =>
      random_condition(random, values, depth + 1),
    );

    return roll < 0.08
      ? { type: "not", condition: conditions[0] }
      : { type: roll < 0.14 ? "and" : "or", conditions };
  }
  const case_sensitive = random.next() < 0.2;
  const value = random.pick(values);

  if (roll < 0.55) {
    return {
      type: random.pick([
        "from",
        "reply_to",
        "to",
        "cc",
        "any_recipient",
      ] as const),
      operator: random.pick([
        "is",
        "is_not",
        "contains",
        "does_not_contain",
        "starts_with",
        "ends_with",
        "matches_domain",
        "does_not_match_domain",
      ] as const),
      value: random.next() < 0.3 ? `@${value.split("@").pop()}` : value,
      case_sensitive,
    };
  }
  const operator = random.pick([
    "is",
    "is_not",
    "contains",
    "does_not_contain",
    "starts_with",
    "ends_with",
    "is_empty",
  ] as const);

  if (roll < 0.7) return { type: "subject", operator, value, case_sensitive };
  if (roll < 0.8) return { type: "list_id", operator, value, case_sensitive };
  if (roll < 0.88) {
    return {
      type: "header",
      name: random.pick(["X-Tag", "Subject", "List-Id", "X-None"]),
      operator,
      value,
      case_sensitive,
    };
  }
  if (roll < 0.94) {
    return {
      type: "body",
      operator: random.pick(["contains", "does_not_contain"] as const),
      value,
      case_sensitive,
    };
  }
  if (roll < 0.96) return { type: "has_list_id", value: random.next() < 0.5 };

  return {
    type: "total_size",
    operator: random.pick(["greater_than", "less_than", "equals"] as const),
    value: random.pick([0, 100, 1024, 5000, 1048576]),
  };
}

function random_actions(random: SeededRandom): TestRule["actions"] {
  const actions: TestRule["actions"] = [];

  if (random.next() < 0.6) {
    actions.push({
      type: "move_to",
      folder_token: random.pick(NAMES.slice(0, 4)),
    });
  }
  if (random.next() < 0.3) {
    actions.push({
      type: "mark_as",
      state: random.next() < 0.7 ? "read" : "unread",
    });
  }
  if (random.next() < 0.3) actions.push({ type: "star", value: true });
  if (random.next() < 0.15 || actions.length === 0) {
    actions.push({ type: "delete", value: true });
  }

  return actions;
}

describe("exporting rules", () => {
  it("does the same as the rules, in Sieve and after importing it again", () => {
    let compared = 0;
    let moved = 0;
    let recompiled = 0;

    for (let seed = 1; seed <= 1500; seed++) {
      const random = new SeededRandom(seed);
      const messages = Array.from({ length: 8 }, () => random_message(random));
      const values = words(messages);
      const rules = Array.from(
        { length: 1 + Math.floor(random.next() * 4) },
        (_, index) =>
          rule({
            name: `Rule ${index}`,
            match_mode: random.next() < 0.5 ? "all" : "any",
            conditions: Array.from(
              { length: 1 + Math.floor(random.next() * 2) },
              () => random_condition(random, values),
            ),
            actions: random_actions(random),
          }),
      );
      const exported = export_rules(rules);

      if (exported.skipped.length > 0) continue;
      const commands = parse_sieve(exported.source);
      const compiled = compile(exported.source);

      expect(
        compiled.problems.filter(
          ({ code }) =>
            code !== "script_too_complex" && code !== "pattern_too_complex",
        ),
        exported.source,
      ).toEqual([]);
      if (compiled.problems.length === 0) recompiled++;

      for (const message of messages) {
        const expected = outcome(rules, to_input(message));
        const reference = run_reference(commands, message);
        const context = `${seed}\n${exported.source}\n${JSON.stringify(message)}`;

        expect(
          {
            folder: reference.folder === "inbox" ? "INBOX" : reference.folder,
            seen: reference.seen,
            flagged: reference.flagged,
          },
          context,
        ).toEqual(expected);
        if (compiled.problems.length === 0) {
          expect(outcome(compiled.rules, to_input(message)), context).toEqual(
            expected,
          );
        }
        compared++;
        if (expected.folder !== "INBOX") moved++;
      }
    }
    expect(compared).toBeGreaterThan(6000);
    expect(moved).toBeGreaterThan(1500);
    expect(recompiled).toBeGreaterThan(700);
  }, 120_000);

  it("keeps a rule name inside its comment", () => {
    const exported = export_rules([
      rule({ name: "x\n discard;\r\nstop;\u2028keep;\u202e*/" }),
    ]);

    expect(comment_text("a\u0085b\u2029c")).toBe("a b c");
    expect(parse_sieve(exported.source).map(({ name }) => name)).toEqual([
      "require",
      "if",
    ]);
    expect(compile(exported.source).rules).toHaveLength(1);
    expect(exported.source).not.toMatch(/^\s*(discard|stop|keep)/m);
  });

  it("escapes quotes, backslashes and wildcards", () => {
    const value = '"; discard; \\ * ?';
    const exported = export_rules([
      rule({
        conditions: [{ type: "subject", operator: "starts_with", value }],
      }),
    ]);

    expect(compile(exported.source).rules[0].conditions).toEqual([
      expect.objectContaining({ operator: "starts_with", value }),
    ]);
  });

  it("matches letters outside ASCII without regard to case", () => {
    const exported = export_rules([
      rule({
        conditions: [
          { type: "subject", operator: "contains", value: "Müller" },
        ],
      }),
    ]);
    const { rules } = compile(exported.source);

    for (const [subject, folder] of [
      ["von MÜLLER", "Shop"],
      ["von müller", "Shop"],
      ["von Muller", "INBOX"],
    ]) {
      const input = to_input({
        addresses: { from: ["a@b.example"] },
        headers: [["Subject", subject]],
        body: "",
        size: 1,
      });

      expect(outcome(rules, input).folder).toBe(folder);
    }
  });

  it("lists every rule that it leaves out", () => {
    const exported = export_rules([
      rule({ name: "Off", enabled: false }),
      rule({
        name: "Label",
        actions: [{ type: "apply_labels", label_tokens: ["a"] }],
      }),
      rule({
        name: "Regex",
        conditions: [
          { type: "subject", operator: "matches_regex", value: "a+" },
        ],
      }),
      rule({
        name: "Score",
        conditions: [
          { type: "spam_score", operator: "greater_than", value: 5 },
        ],
      }),
      rule({
        name: "Gone",
        actions: [{ type: "move_to", folder_token: "deleted" }],
      }),
      rule({ name: "Empty", conditions: [] }),
      rule({ name: "Kept" }),
    ]);

    expect(exported.exported_count).toBe(1);
    expect(exported.skipped).toEqual([
      { name: "Off", reason: "off" },
      ...["Label", "Regex", "Score", "Gone", "Empty"].map((name) => ({
        name,
        reason: "unsupported",
      })),
    ]);
  });

  it("returns no script when no rule can be exported", () => {
    expect(export_rules([rule({ enabled: false })]).source).toBe("");
  });
});
