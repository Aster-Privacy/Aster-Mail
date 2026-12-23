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
import type { CreateRuleRequest } from "@/services/api/mail_rules";

import { describe, expect, it } from "vitest";

import {
  message_header_entries,
  run_reference,
  type ReferenceMessage,
  type ReferenceOutcome,
} from "@/lib/sieve/__fixtures__/reference_interpreter";
import {
  FOLDERS,
  random_message,
  random_script,
  SeededRandom,
} from "@/lib/sieve/__fixtures__/script_generator";
import {
  evaluate_rule_locally,
  rule_supports_local_evaluation,
  type LocalRuleInput,
} from "@/lib/mail_rules/local_rule_evaluator";
import {
  collect_header_values,
  collect_reply_to,
} from "@/lib/mail_rules/message_headers";
import { compile_sieve } from "@/lib/sieve/compiler";
import { parse_sieve } from "@/lib/sieve/parser";
import { create_request_to_wire } from "@/services/api/mail_rules";

const SCRIPT_COUNT = 4000;
const MESSAGES_PER_SCRIPT = 12;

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

function apply_rules(
  rules: CreateRuleRequest[],
  input: LocalRuleInput,
): ReferenceOutcome {
  const out = { folder: "inbox", trashed: false, seen: false, flagged: false };

  for (const rule of rules) {
    if (!evaluate_rule_locally(rule, input, 0)) continue;
    for (const action of rule.actions) {
      if (action.type === "move_to") {
        out.folder = (action.folder_token ?? "").replace("token:", "");
      } else if (action.type === "delete") out.trashed = true;
      else if (action.type === "mark_as") out.seen = action.state === "read";
      else if (action.type === "star") out.flagged = true;
      else throw new Error(action.type);
    }
  }

  return out;
}

function compile(source: string) {
  return compile_sieve(source, {
    rule_name: (position) => `Script ${position}`,
    resolve_folder: (name) =>
      FOLDERS.includes(name)
        ? { kind: "folder", token: `token:${name}` }
        : { kind: "missing" },
  });
}

describe("compiled scripts", () => {
  it("give the same result as running the script", () => {
    const random = new SeededRandom(5228);
    const refused = new Map<string, number>();
    const seen = { moved: 0, trashed: 0, read: 0, starred: 0, kept: 0 };
    let compiled = 0;

    for (let i = 0; i < SCRIPT_COUNT; i++) {
      const source = random_script(random);
      const messages = Array.from({ length: MESSAGES_PER_SCRIPT }, () =>
        random_message(random),
      );
      const { rules, problems } = compile(source);

      if (problems.length > 0) {
        for (const { code } of problems) {
          refused.set(code, (refused.get(code) ?? 0) + 1);
        }
        continue;
      }
      compiled++;
      const commands = parse_sieve(source);

      expect(rules.every(rule_supports_local_evaluation)).toBe(true);
      for (const message of messages) {
        const expected = run_reference(commands, message);

        expect(
          { source, message, ...apply_rules(rules, to_input(message)) },
          source,
        ).toEqual({ source, message, ...expected });
        if (expected.trashed) seen.trashed++;
        else if (expected.folder === "inbox") seen.kept++;
        else seen.moved++;
        if (expected.seen) seen.read++;
        if (expected.flagged) seen.starred++;
      }
    }
    if (process.env.SIEVE_FIXTURE_COUNTS) {
      process.stdout.write(
        `COUNTS ${JSON.stringify([compiled, Object.fromEntries(refused), seen])}\n`,
      );
    }
    expect([...refused.keys()].sort()).toEqual(
      expect.arrayContaining(["discards_everything", "two_destinations"]),
    );
    expect(
      [...refused.keys()].filter(
        (code) =>
          ![
            "discards_everything",
            "pattern_too_complex",
            "script_too_complex",
            "two_destinations",
          ].includes(code),
      ),
    ).toEqual([]);
    expect(refused.get("script_too_complex") ?? 0).toBeLessThan(
      SCRIPT_COUNT / 100,
    );
    expect(compiled).toBeGreaterThan(SCRIPT_COUNT / 4);
    for (const count of Object.values(seen)) {
      expect(count).toBeGreaterThan(500);
    }
  }, 120_000);

  it.runIf(process.env.SIEVE_FIXTURE_LINES)("prints shared cases", () => {
    const random = new SeededRandom(9110);
    let remaining = Number(process.env.SIEVE_FIXTURE_LINES);

    while (remaining > 0) {
      const source = random_script(random);
      const messages = Array.from({ length: 6 }, () => random_message(random));
      const { rules } = compile(source);

      if (rules.length === 0) continue;
      remaining--;
      const commands = parse_sieve(source);
      const shared = {
        source,
        rules: rules.map((rule) => create_request_to_wire(rule)),
        messages: messages.map((message) => {
          const { from, to, cc, reply_to } = to_input(message);

          return {
            from,
            to,
            cc,
            reply_to,
            headers: message_header_entries(message),
            body: message.body,
            size: message.size,
            expected: run_reference(commands, message),
          };
        }),
      };

      process.stdout.write(`SHARED_CASE ${JSON.stringify(shared)}\n`);
    }
  });
});
