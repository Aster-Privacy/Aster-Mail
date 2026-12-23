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
import type { TranslationKey } from "@/lib/i18n";
import type { DecryptedFolder } from "@/hooks/use_folders";
import type { SieveProblem, SieveProblemCode } from "@/lib/sieve/types";
import type { RuleScriptText } from "@/services/api/mail_rule_script";

import { compile_sieve, type SieveCompileResult } from "@/lib/sieve/compiler";
import {
  HIDDEN_CHARACTERS,
  build_folder_directory,
  type SieveFolderDirectory,
} from "@/lib/sieve/folder_lookup";
import { rule_effect_key, type Rule } from "@/services/api/mail_rules";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

export const EXAMPLE_SCRIPT = `require ["fileinto", "mailbox"];

if header :contains "subject" "invoice" {
  fileinto :create "Invoices";
}`;

const DETAIL_LENGTH = 60;

const PROBLEM_KEYS: Record<SieveProblemCode, TranslationKey> = {
  script_too_large: "mail_rules.script_problem_too_large",
  invalid_character: "mail_rules.script_problem_character",
  unexpected_text: "mail_rules.script_problem_unexpected",
  unclosed_string: "mail_rules.script_problem_unclosed_text",
  unclosed_comment: "mail_rules.script_problem_unclosed_comment",
  missing_semicolon: "mail_rules.script_problem_semicolon",
  unclosed_block: "mail_rules.script_problem_unclosed_block",
  nesting_too_deep: "mail_rules.script_problem_nesting",
  string_too_long: "mail_rules.script_problem_text_length",
  list_too_long: "mail_rules.script_problem_list_length",
  invalid_number: "mail_rules.script_problem_number",
  require_not_first: "mail_rules.script_problem_require_first",
  extension_unsupported: "mail_rules.script_problem_extension",
  extension_not_required: "mail_rules.script_problem_not_required",
  command_unsupported: "mail_rules.script_problem_command",
  test_unsupported: "mail_rules.script_problem_test",
  argument_unsupported: "mail_rules.script_problem_option",
  arguments_invalid: "mail_rules.script_problem_arguments",
  comparator_unsupported: "mail_rules.script_problem_comparison",
  header_name_invalid: "mail_rules.script_problem_header_name",
  address_header_unsupported: "mail_rules.script_problem_address_header",
  flag_unsupported: "mail_rules.script_problem_flag",
  pattern_too_complex: "mail_rules.script_problem_wildcards",
  value_too_long: "mail_rules.script_problem_text_length",
  folder_missing: "mail_rules.script_problem_folder_missing",
  folder_ambiguous: "mail_rules.script_problem_folder_ambiguous",
  folder_is_label: "mail_rules.script_problem_folder_label",
  folder_not_allowed: "mail_rules.script_problem_folder_closed",
  two_destinations: "mail_rules.script_problem_two_folders",
  discards_everything: "mail_rules.script_problem_discards_all",
  script_too_complex: "mail_rules.script_problem_complex",
  too_many_rules: "mail_rules.script_problem_rule_count",
};

const WHOLE_SCRIPT_PROBLEMS = new Set<SieveProblemCode>([
  "script_too_large",
  "script_too_complex",
  "too_many_rules",
  "discards_everything",
]);

export interface CompiledScript extends SieveCompileResult {
  folders: RuleScriptText["folders"];
}

export interface ScriptMessage {
  line: number | null;
  text: string;
}

export type RuleListItem =
  | { kind: "rule"; id: string; rules: [Rule] }
  | { kind: "script"; id: string; rules: Rule[] };

export const SCRIPT_ITEM_ID = "rule_script";

export function compile_script(
  source: string,
  directory: SieveFolderDirectory,
  t: Translate,
): CompiledScript {
  const folders: Record<string, string> = Object.create(null);
  const result = compile_sieve(source, {
    rule_name: (position) =>
      t("mail_rules.script_rule_name", { number: position }),
    resolve_folder: (name) => {
      const found = directory.lookup(name);

      if (found.kind === "folder") folders[name] = found.token;

      return found;
    },
  });

  return { ...result, folders };
}

function short_detail(detail: string): string {
  const characters = Array.from(detail.replace(HIDDEN_CHARACTERS, "\uFFFD"));

  return characters.length > DETAIL_LENGTH
    ? `${characters.slice(0, DETAIL_LENGTH).join("")}…`
    : characters.join("");
}

export function describe_problem(
  problem: SieveProblem,
  directory: SieveFolderDirectory,
  saved_folders: Record<string, string>,
  t: Translate,
): ScriptMessage {
  const name = problem.detail ?? "";
  const message = t(PROBLEM_KEYS[problem.code], { name: short_detail(name) });
  const suggestion =
    problem.code === "folder_missing"
      ? directory.suggest(
          name,
          Object.prototype.hasOwnProperty.call(saved_folders, name)
            ? saved_folders[name]
            : undefined,
        )
      : null;

  return {
    line: WHOLE_SCRIPT_PROBLEMS.has(problem.code) ? null : problem.line,
    text: suggestion
      ? `${message} ${t("mail_rules.script_folder_suggestion", { name: suggestion })}`
      : message,
  };
}

export function describe_effects(
  compiled: CompiledScript,
  directory: SieveFolderDirectory,
  t: Translate,
): string[] {
  const effects = compiled.effects.flat();
  const folders = new Set<string>();

  for (const effect of effects) {
    if (effect.kind !== "move") continue;
    folders.add(
      effect.folder.startsWith("create:")
        ? effect.folder.slice("create:".length)
        : (directory.path_of(effect.folder.replace(/^folder:/, "")) ??
            effect.folder),
    );
  }
  const has = (kind: "trash" | "read" | "star") =>
    effects.some((effect) => effect.kind === kind);
  const lines: string[] = [];

  if (folders.size > 0) {
    lines.push(
      t("mail_rules.script_effect_folders", {
        folders: [...folders].join(", "),
      }),
    );
  }
  if (compiled.folders_to_create.length > 0) {
    lines.push(
      t("mail_rules.script_effect_create", {
        folders: compiled.folders_to_create.join(", "),
      }),
    );
  }
  if (has("trash")) lines.push(t("mail_rules.script_effect_trash"));
  if (has("read")) lines.push(t("mail_rules.script_effect_read"));
  if (has("star")) lines.push(t("mail_rules.script_effect_star"));

  return lines;
}

export function script_matches_rules(
  compiled: CompiledScript,
  live_rules: Rule[],
): boolean {
  return (
    compiled.problems.length === 0 &&
    compiled.folders_to_create.length === 0 &&
    compiled.rules.length === live_rules.length &&
    compiled.rules.every(
      (rule, i) => rule_effect_key(rule) === rule_effect_key(live_rules[i]),
    )
  );
}

export function group_rules(rules: Rule[]): RuleListItem[] {
  const script_rules = rules.filter((rule) => rule.from_script);
  const last = script_rules[script_rules.length - 1];

  return rules.flatMap((rule): RuleListItem[] => {
    if (!rule.from_script)
      return [{ kind: "rule", id: rule.id, rules: [rule] }];

    return rule === last
      ? [{ kind: "script", id: SCRIPT_ITEM_ID, rules: script_rules }]
      : [];
  });
}

export function rules_over_limit(
  needed: number,
  current_script_rules: number,
  total_rules: number,
  limit: number,
): { needed: number; available: number } | null {
  if (limit === -1 || needed <= current_script_rules) return null;
  const available = Math.max(0, limit - (total_rules - current_script_rules));

  return needed > available ? { needed, available } : null;
}

export async function create_script_folders(
  names: string[],
  folders: DecryptedFolder[],
  label_names: string[],
  t: Translate,
  create: (
    name: string,
    parent_token?: string,
  ) => Promise<DecryptedFolder | null>,
): Promise<{ directory: SieveFolderDirectory; failed: string | null }> {
  const known = [...folders];
  let directory = build_folder_directory(known, label_names, t);

  for (const name of names) {
    const segments = name.split("/");
    let parent_token: string | undefined;

    for (let depth = 1; depth <= segments.length; depth += 1) {
      const path = segments.slice(0, depth).join("/");
      const found = directory.lookup(path);

      if (found.kind === "folder") {
        parent_token = found.token;
        continue;
      }
      const folder = await create(segments[depth - 1], parent_token);

      if (!folder) return { directory, failed: path };
      known.push(folder);
      directory = build_folder_directory(known, label_names, t);
      parent_token = folder.folder_token;
    }
  }

  return { directory, failed: null };
}
