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

import { compile_sieve, type SieveFolderLookup } from "@/lib/sieve/compiler";
import { SIEVE_LIMITS } from "@/lib/sieve/types";

const FOLDERS: Record<string, SieveFolderLookup> = {
  Work: { kind: "folder", token: "token-work" },
  Shop: { kind: "folder", token: "token-shop" },
  Tagged: { kind: "label" },
  Sent: { kind: "not_allowed" },
};

function compile(source: string) {
  return compile_sieve(source, {
    rule_name: (position) => `Script ${position}`,
    resolve_folder: (name) => FOLDERS[name] ?? { kind: "missing" },
  });
}

function problems(source: string) {
  return compile(source).problems.map(({ code, line }) => [code, line]);
}

const FILE = 'require "fileinto";\n';

describe("compiling scripts", () => {
  it("turns a filing script into one rule", () => {
    const { rules, problems: found } = compile(
      `${FILE}if header :contains "subject" "report" { fileinto "Work"; }`,
    );

    expect(found).toEqual([]);
    expect(rules).toHaveLength(1);
    expect(rules[0]).toMatchObject({
      name: "Script 1",
      enabled: true,
      actions: [{ type: "move_to", folder_token: "token-work" }],
    });
  });

  it("never puts a folder name in a rule name", () => {
    const { rules } = compile(
      `${FILE}if size :over 1K { fileinto "Work"; } else { fileinto "Shop"; }`,
    );

    expect(rules).toHaveLength(2);
    for (const rule of rules) {
      expect(JSON.stringify(rule)).not.toMatch(/Work"|Shop"/);
    }
  });

  it("makes no rules for a script that only keeps mail", () => {
    expect(compile("keep;")).toMatchObject({ rules: [], problems: [] });
    expect(compile("")).toMatchObject({ rules: [], problems: [] });
  });

  it.each([
    ['redirect "a@example.com";', "command_unsupported", 1],
    ['\nrequire "vacation";\nvacation "x";', "extension_unsupported", 2],
    ['require "reject";', "extension_unsupported", 1],
    ['require "regex";', "extension_unsupported", 1],
    ['require "variables";', "extension_unsupported", 1],
    ['keep;\nrequire "fileinto";', "require_not_first", 2],
    ['\nfileinto "Work";', "extension_not_required", 2],
    [`${FILE}fileinto "Tagged";`, "folder_is_label", 2],
    [`${FILE}fileinto "Gone";`, "folder_missing", 2],
    [`${FILE}fileinto "Sent";`, "folder_not_allowed", 2],
    [`${FILE}fileinto "Work";\nfileinto "Shop";`, "two_destinations", 3],
    [`${FILE}fileinto "Work";\nkeep;`, "two_destinations", 3],
    ["discard;", "discards_everything", 1],
    ['if header "bad name" "x" { stop; }', "header_name_invalid", 1],
    ['if address "subject" "x" { stop; }', "address_header_unsupported", 1],
    [
      'if header :matches "subject" "*a*b*c*d*" { discard; }',
      "pattern_too_complex",
      1,
    ],
    [
      'if header :comparator "i;ascii-numeric" "subject" "1" { stop; }',
      "comparator_unsupported",
      1,
    ],
    ['require "imap4flags";\naddflag "\\\\Answered";', "flag_unsupported", 2],
    ['if envelope "from" "x" { stop; }', "test_unsupported", 1],
  ])("refuses %j", (source, code, line) => {
    const result = compile(source);

    expect(result.rules).toEqual([]);
    expect(problems(source)).toContainEqual([code, line]);
  });

  it("lists every problem at once", () => {
    expect(
      problems(`${FILE}fileinto "Gone";\nredirect "a@example.com";`),
    ).toEqual([
      ["folder_missing", 2],
      ["command_unsupported", 3],
    ]);
  });

  it("asks for folders that the script may create", () => {
    const result = compile(
      'require ["fileinto", "mailbox"];\nfileinto :create "New";',
    );

    expect(result.problems).toEqual([]);
    expect(result.folders_to_create).toEqual(["New"]);
  });

  it("warns about commands that can't run", () => {
    expect(
      compile(
        `${FILE}if size :over 1K { stop; fileinto "Work"; }`,
      ).warnings.map(({ code }) => code),
    ).toContain("unreachable");
  });

  it("refuses more rules than the limit", () => {
    const build = (count: number) =>
      compile_sieve(
        FILE +
          Array.from(
            { length: count },
            (_, i) =>
              `${i ? "elsif" : "if"} header "x-n" "${i}" { fileinto "F${i}"; }`,
          ).join("\n"),
        {
          rule_name: (position) => `Script ${position}`,
          resolve_folder: (name) => ({ kind: "folder", token: name }),
        },
      );
    const most = Array.from({ length: SIEVE_LIMITS.rules + 1 }, (_, i) => i);
    const largest = most.filter((n) => build(n).problems.length === 0).pop();

    expect(largest).toBeGreaterThan(20);
    expect(build(SIEVE_LIMITS.rules + 1).rules).toEqual([]);
    expect(build(SIEVE_LIMITS.rules + 1).problems[0].code).toMatch(
      /^(too_many_rules|script_too_complex)$/,
    );
  });
});
