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
import type { DecryptedFolder } from "@/hooks/use_folders";
import type { Rule } from "@/services/api/mail_rules";

import { describe, expect, it, vi } from "vitest";

import {
  EXAMPLE_SCRIPT,
  SCRIPT_ITEM_ID,
  compile_script,
  create_script_folders,
  describe_effects,
  describe_problem,
  group_rules,
  rules_over_limit,
  script_matches_rules,
} from "./sieve_script_model";

import { build_folder_directory } from "@/lib/sieve/folder_lookup";

const t = (key: string, params?: Record<string, string | number>) =>
  params ? `${key} ${JSON.stringify(params)}` : key;

function folder(name: string, parent_token?: string): DecryptedFolder {
  return {
    id: name,
    folder_token: `token_${name}`,
    name,
    is_system: false,
    is_locked: false,
    folder_type: "folder",
    is_password_protected: false,
    password_set: false,
    sort_order: 0,
    parent_token,
    created_at: "",
    updated_at: "",
  };
}

const directory = build_folder_directory([folder("Work")], ["Tagged"], t);
const FILE_WORK = `require "fileinto";
if header :contains "subject" "report" { fileinto "Work"; }`;

function stored(rules: ReturnType<typeof compile_script>["rules"]): Rule[] {
  return rules.map((rule, i) => ({
    ...rule,
    id: `s${i}`,
    from_script: true,
  })) as unknown as Rule[];
}

function plain(id: string): Rule {
  return { id, name: id } as unknown as Rule;
}

describe("sieve script model", () => {
  it("accepts the example with and without the folder", () => {
    for (const folders of [[], [folder("Invoices")]]) {
      const compiled = compile_script(
        EXAMPLE_SCRIPT,
        build_folder_directory(folders, [], t),
        t,
      );

      expect(compiled.problems).toEqual([]);
      expect(compiled.warnings).toEqual([]);
      expect(compiled.rules).toHaveLength(1);
      expect(compiled.folders_to_create).toEqual(
        folders.length > 0 ? [] : ["Invoices"],
      );
    }
  });

  it("refuses new folder names that change how text is displayed", () => {
    for (const hidden of ["\u202E", "\u2066", "\u0007"]) {
      const compiled = compile_script(
        `require ["fileinto", "mailbox"];
if header :is "subject" "a" { fileinto :create "In${hidden}box"; }`,
        directory,
        t,
      );

      expect(compiled.problems[0]?.code).toBe("folder_not_allowed");
      const { text } = describe_problem(compiled.problems[0], directory, {}, t);

      expect(text).not.toContain(hidden);
      expect(text).not.toContain(JSON.stringify(hidden).slice(1, -1));
      expect(text).toContain("In\uFFFDbox");
    }
  });

  it("records the folders a script uses and names rules without them", () => {
    const compiled = compile_script(FILE_WORK, directory, t);

    expect(compiled.problems).toEqual([]);
    expect({ ...compiled.folders }).toEqual({ Work: "token_Work" });
    expect(compiled.rules[0].name).toBe(
      'mail_rules.script_rule_name {"number":1}',
    );
    expect(JSON.stringify(compiled.rules)).not.toContain('"Work"');
  });

  it("notices when the saved rules no longer match the script", () => {
    const compiled = compile_script(FILE_WORK, directory, t);
    const live = stored(compiled.rules);

    expect(script_matches_rules(compiled, live)).toBe(true);
    expect(script_matches_rules(compiled, [])).toBe(false);
    expect(script_matches_rules(compiled, [{ ...live[0], actions: [] }])).toBe(
      false,
    );
  });

  it("describes every effect", () => {
    const compiled = compile_script(
      `require ["fileinto", "mailbox", "imap4flags"];
if header :contains "subject" "a" { fileinto :create "New"; }
elsif header :contains "subject" "b" { discard; }
elsif header :contains "subject" "c" { addflag "\\\\Seen"; }
elsif header :contains "subject" "d" { addflag "\\\\Flagged"; }`,
      directory,
      t,
    );

    expect(compiled.problems).toEqual([]);
    expect(describe_effects(compiled, directory, t)).toEqual([
      'mail_rules.script_effect_folders {"folders":"New"}',
      'mail_rules.script_effect_create {"folders":"New"}',
      "mail_rules.script_effect_trash",
      "mail_rules.script_effect_read",
      "mail_rules.script_effect_star",
    ]);
  });

  it("suggests the new name of a renamed folder", () => {
    const problem = { code: "folder_missing" as const, line: 3, detail: "Old" };

    expect(
      describe_problem(problem, directory, { Old: "token_Work" }, t),
    ).toEqual({
      line: 3,
      text: 'mail_rules.script_problem_folder_missing {"name":"Old"} mail_rules.script_folder_suggestion {"name":"Work"}',
    });
    expect(
      describe_problem({ ...problem, detail: "constructor" }, directory, {}, t)
        .text,
    ).toBe('mail_rules.script_problem_folder_missing {"name":"constructor"}');
  });

  it("shows script rules as one item where the last one runs", () => {
    const [a, b] = ["s1", "s2"].map((id) => ({
      ...plain(id),
      from_script: true,
    }));
    const items = group_rules([plain("x"), a, plain("y"), b, plain("z")]);

    expect(items.map((item) => item.id)).toEqual([
      "x",
      "y",
      SCRIPT_ITEM_ID,
      "z",
    ]);
    expect(items[2].rules).toEqual([a, b]);
  });

  it.each([
    [3, 0, 2, 5, null],
    [4, 0, 2, 5, { needed: 4, available: 3 }],
    [9, 0, 2, -1, null],
    [2, 3, 9, 5, null],
    [4, 3, 9, 5, { needed: 4, available: 0 }],
  ])("limits %s rules replacing %s of %s with a cap of %s", (...row) => {
    const [needed, current, total, limit, expected] = row;

    expect(rules_over_limit(needed, current, total, limit)).toEqual(expected);
  });

  it("creates missing parents once and stops at the first failure", async () => {
    const create = vi.fn(async (name: string, parent?: string) =>
      name === "Bad" ? null : folder(name, parent),
    );
    const done = await create_script_folders(
      ["Work/A", "Work/B", "Top/C"],
      [folder("Work")],
      [],
      t,
      create,
    );

    expect(done.failed).toBeNull();
    expect(create.mock.calls).toEqual([
      ["A", "token_Work"],
      ["B", "token_Work"],
      ["Top", undefined],
      ["C", "token_Top"],
    ]);
    expect(done.directory.lookup("Top/C")).toEqual({
      kind: "folder",
      token: "token_C",
    });
    const stopped = await create_script_folders(
      ["Bad/X", "Later"],
      [],
      [],
      t,
      create,
    );

    expect(stopped.failed).toBe("Bad");
    expect(create).not.toHaveBeenCalledWith("Later", undefined);
  });
});
