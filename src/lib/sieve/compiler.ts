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
import type {
  Action,
  Condition,
  CreateRuleRequest,
  LeafCondition,
} from "@/services/api/mail_rules";

import {
  ConditionBuilder,
  ConditionTooComplex,
  emit_rule_conditions,
  type Logic,
} from "@/lib/sieve/conditions";
import { parse_sieve } from "@/lib/sieve/parser";
import {
  header_present,
  PatternCompiler,
  type AddressField,
  type SieveAddressPart,
  type SieveComparator,
  type SieveMatchType,
} from "@/lib/sieve/patterns";
import {
  SIEVE_LIMITS,
  SieveError,
  utf8_length,
  type SieveArgument,
  type SieveCommand,
  type SieveProblem,
  type SieveTest,
  type SieveWarning,
  type SieveWarningCode,
} from "@/lib/sieve/types";

export type SieveFolderLookup =
  | { kind: "folder"; token: string }
  | { kind: "label" | "not_allowed" | "missing" | "ambiguous" };

export interface SieveCompileOptions {
  rule_name: (position: number) => string;
  resolve_folder: (name: string) => SieveFolderLookup;
}

export type SieveEffect =
  { kind: "move"; folder: string } | { kind: "trash" | "read" | "star" };

export interface SieveCompileResult {
  rules: CreateRuleRequest[];
  effects: SieveEffect[][];
  problems: SieveProblem[];
  warnings: SieveWarning[];
  folders_to_create: string[];
}

interface PathState {
  destination: string | null;
  discarded: boolean;
}

interface TagRule {
  group: string;
  capability?: string;
  takes_strings?: boolean;
}

interface ReadArguments {
  tags: Map<string, { name: string; values: string[] }>;
  positional: SieveArgument[];
}

interface Flags {
  seen: boolean;
  flagged: boolean;
}

const INBOX = "inbox";
const DISCARD_ACTION: Action = { type: "delete", value: true };
const HEADER_NAME = /^[!-9;-~]{1,200}$/;
const MAX_TESTS_PER_COMMAND = 500;
const MAX_ADDRESS_LIST_BYTES = 4000;
const CAPABILITIES = new Set([
  "fileinto",
  "imap4flags",
  "body",
  "subaddress",
  "mailbox",
  "comparator-i;octet",
  "comparator-i;ascii-casemap",
]);
const ADDRESS_FIELDS = new Map<string, AddressField>([
  ["from", "from"],
  ["to", "to"],
  ["cc", "cc"],
  ["bcc", "bcc"],
  ["reply-to", "reply_to"],
]);
const MATCH_TAGS: Record<string, TagRule> = {
  is: { group: "match" },
  contains: { group: "match" },
  matches: { group: "match" },
  comparator: { group: "comparator", takes_strings: true },
};
const ADDRESS_TAGS: Record<string, TagRule> = {
  ...MATCH_TAGS,
  all: { group: "part" },
  localpart: { group: "part" },
  domain: { group: "part" },
  user: { group: "part", capability: "subaddress" },
  detail: { group: "part", capability: "subaddress" },
};
const FLAG_TAG: Record<string, TagRule> = {
  flags: { group: "flags", capability: "imap4flags", takes_strings: true },
};

function fail(
  code: SieveProblem["code"],
  line: number,
  detail?: string,
): never {
  throw new SieveError(code, line, detail);
}

function unique(values: string[]): string[] {
  return [...new Set(values)];
}

function merge_states(...groups: PathState[][]): PathState[] {
  const out = new Map<string, PathState>();

  for (const state of groups.flat()) {
    out.set(`${state.discarded}:${state.destination ?? ""}`, state);
  }

  return [...out.values()];
}

function count_conditions(
  conditions: Condition[],
  depth: number,
  patterns: Set<string>,
): { nodes: number; depth: number } {
  const total = { nodes: 0, depth };

  for (const condition of conditions) {
    total.nodes++;
    if (
      condition.type === "and" ||
      condition.type === "or" ||
      condition.type === "not"
    ) {
      const inner = count_conditions(
        condition.type === "not" ? [condition.condition] : condition.conditions,
        depth + 1,
        patterns,
      );

      total.nodes += inner.nodes;
      total.depth = Math.max(total.depth, inner.depth);
    } else if (
      "operator" in condition &&
      condition.operator === "matches_regex"
    ) {
      patterns.add(`${condition.case_sensitive}:${condition.value}`);
    }
  }

  return total;
}

class SieveCompiler {
  private readonly builder = new ConditionBuilder();
  private readonly required = new Set<string>();
  private readonly problems: SieveProblem[] = [];
  private readonly path_problems: SieveProblem[] = [];
  private readonly warnings: SieveWarning[] = [];
  private readonly folders_to_create = new Map<string, string>();
  private readonly deliveries = new Map<
    string,
    { folder: string; condition: Logic }
  >();
  private readonly finished: PathState[][] = [];
  private readonly delivered: Logic[] = [];
  private pending_flag_lines: number[] = [];
  private opaque_tests = 0;
  private first_discard_line = 0;
  private seen: Logic;
  private flagged: Logic;
  private discarded: Logic;
  private delivered_seen: Logic;
  private delivered_flagged: Logic;

  constructor(private readonly options: SieveCompileOptions) {
    const { no } = this.builder;

    this.seen = no;
    this.flagged = no;
    this.discarded = no;
    this.delivered_seen = no;
    this.delivered_flagged = no;
  }

  compile(commands: SieveCommand[]): SieveCompileResult {
    let body_start = 0;

    while (commands[body_start]?.name === "require") {
      const command = commands[body_start++];

      this.attempt(() => this.run_require(command));
    }
    const { states } = this.run_block(
      commands.slice(body_start),
      this.builder.yes,
      [{ destination: null, discarded: false }],
      true,
    );

    this.finished.push(states);
    for (const line of this.pending_flag_lines) {
      this.warn("flag_after_delivery", line);
    }
    const trash = this.undelivered(this.discarded);
    const endings = this.finished.flat();

    if (
      trash === this.builder.yes ||
      (endings.length > 0 &&
        endings.every((state) => state.discarded && !state.destination))
    ) {
      this.path_problems.push({
        code: "discards_everything",
        line: this.first_discard_line,
      });
    }
    const problems = this.problems.length ? this.problems : this.path_problems;

    if (problems.length > 0) {
      return {
        rules: [],
        effects: [],
        problems: [...problems].sort((a, b) => a.line - b.line),
        warnings: [],
        folders_to_create: [],
      };
    }
    const { rules, effects } = this.emit(trash);

    if (rules.length === 0) this.warn("no_effect", 1);

    return {
      rules,
      effects,
      problems: [],
      warnings: this.warnings.sort((a, b) => a.line - b.line),
      folders_to_create: [...this.folders_to_create.values()],
    };
  }

  private warn(code: SieveWarningCode, line: number) {
    this.warnings.push({ code, line });
  }

  private attempt<T>(run: () => T): T | null {
    try {
      return run();
    } catch (error) {
      if (!(error instanceof SieveError)) throw error;
      this.problems.push(error.problem);

      return null;
    }
  }

  private run_require(command: SieveCommand) {
    const { positional } = this.read_arguments(command, {});

    this.refuse_tests(command);
    this.refuse_block(command);
    const [names] = this.strings_of(command, positional, 1);

    for (const name of names) {
      if (CAPABILITIES.has(name)) {
        this.required.add(name);
      } else {
        this.required.add(name);
        this.problems.push({
          code: "extension_unsupported",
          line: command.line,
          detail: name,
        });
      }
    }
  }

  private run_block(
    commands: SieveCommand[],
    entry: Logic,
    incoming: PathState[],
    reachable: boolean,
  ): { stopped: Logic; states: PathState[] } {
    const { builder } = this;
    let stopped = builder.no;
    let states = incoming;
    let warned = !reachable;
    let index = 0;

    while (index < commands.length) {
      const command = commands[index];
      const condition = builder.all(entry, builder.negate(stopped));
      const live = reachable && condition !== builder.no && states.length > 0;

      if (!live && !warned) {
        this.warn("unreachable", command.line);
        warned = true;
      }
      if (command.name === "if") {
        const chain = [command];

        index++;
        while (
          index < commands.length &&
          (commands[index].name === "elsif" || commands[index].name === "else")
        ) {
          chain.push(commands[index]);
          if (commands[index++].name === "else") break;
        }
        const outcome = this.run_chain(chain, condition, states, live);

        stopped = builder.any(stopped, outcome.stopped);
        if (live) states = outcome.states;
        continue;
      }
      index++;
      if (command.name === "stop") {
        this.attempt(() => this.read_plain(command));
        if (live) this.finished.push(states);
        stopped = builder.yes;
        states = [];
        continue;
      }
      const next = this.attempt(() =>
        this.run_action(command, condition, states, live),
      );

      if (live && next) states = next;
    }

    return { stopped, states };
  }

  private run_chain(
    chain: SieveCommand[],
    condition: Logic,
    states: PathState[],
    live: boolean,
  ): { stopped: Logic; states: PathState[] } {
    const { builder } = this;
    const after: PathState[][] = [];
    let earlier = builder.no;
    let stopped = builder.no;

    for (const branch of chain) {
      const test =
        this.attempt(() => this.branch_test(branch)) ?? this.opaque_test();
      const taken = builder.all(builder.negate(earlier), test);
      const entry = builder.all(condition, taken);
      const block = branch.block ?? [];
      const reachable = live && entry !== builder.no;

      if (live && !reachable && block.length > 0) {
        this.warn("unreachable", block[0].line);
      }
      const outcome = this.run_block(block, entry, states, reachable);

      if (reachable) {
        after.push(outcome.states);
        stopped = builder.any(stopped, builder.all(taken, outcome.stopped));
      }
      earlier = builder.any(earlier, test);
    }
    if (builder.all(condition, builder.negate(earlier)) !== builder.no) {
      after.push(states);
    }

    return { stopped, states: merge_states(...after) };
  }

  private branch_test(branch: SieveCommand): Logic {
    if (branch.arguments.length > 0 || !branch.block) {
      fail("arguments_invalid", branch.line, branch.name);
    }
    if (branch.name === "else") {
      this.refuse_tests(branch);

      return this.builder.yes;
    }
    if (branch.tests.length !== 1) {
      fail("arguments_invalid", branch.line, branch.name);
    }

    return this.run_test(branch.tests[0]);
  }

  private opaque_test(): Logic {
    return this.builder.leaf(header_present(`invalid-${this.opaque_tests++}`));
  }

  private run_action(
    command: SieveCommand,
    condition: Logic,
    states: PathState[],
    live: boolean,
  ): PathState[] {
    switch (command.name) {
      case "keep":
        return this.run_keep(command, condition, states, live);
      case "fileinto":
        return this.run_fileinto(command, condition, states, live);
      case "discard":
        this.read_plain(command);
        if (!live) return states;
        this.first_discard_line ||= command.line;
        this.discarded = this.builder.any(this.discarded, condition);

        return merge_states(states.map((s) => ({ ...s, discarded: true })));
      case "addflag":
      case "setflag":
      case "removeflag":
        this.run_flags(command, condition, states, live);

        return states;
      case "require":
        return fail("require_not_first", command.line);
      case "elsif":
      case "else":
        return fail("arguments_invalid", command.line, command.name);
      default:
        return fail("command_unsupported", command.line, command.name);
    }
  }

  private run_keep(
    command: SieveCommand,
    condition: Logic,
    states: PathState[],
    live: boolean,
  ): PathState[] {
    const { tags, positional } = this.read_arguments(command, FLAG_TAG);

    this.refuse_tests(command);
    this.refuse_block(command);
    this.strings_of(command, positional, 0);
    const flags = this.flag_override(tags, command.line);

    return live
      ? this.deliver(INBOX, "", condition, states, flags, command.line)
      : states;
  }

  private run_fileinto(
    command: SieveCommand,
    condition: Logic,
    states: PathState[],
    live: boolean,
  ): PathState[] {
    this.need("fileinto", command.line);
    const { tags, positional } = this.read_arguments(command, {
      ...FLAG_TAG,
      create: { group: "create", capability: "mailbox" },
    });

    this.refuse_tests(command);
    this.refuse_block(command);
    const [names] = this.strings_of(command, positional, 1, true);
    const flags = this.flag_override(tags, command.line);
    const folder = names[0];
    const destination = this.find_folder(
      folder,
      tags.has("create"),
      command.line,
    );

    return live
      ? this.deliver(
          destination,
          folder,
          condition,
          states,
          flags,
          command.line,
        )
      : states;
  }

  private find_folder(name: string, create: boolean, line: number): string {
    if (/^inbox$/i.test(name)) return INBOX;
    const found = this.options.resolve_folder(name);

    if (found.kind === "folder") return `folder:${found.token}`;
    if (found.kind === "ambiguous") fail("folder_ambiguous", line, name);
    if (found.kind === "label") fail("folder_is_label", line, name);
    if (found.kind === "not_allowed") fail("folder_not_allowed", line, name);
    if (!create || !name.trim()) fail("folder_missing", line, name);
    this.folders_to_create.set(name, name);

    return `create:${name}`;
  }

  private deliver(
    destination: string,
    folder: string,
    condition: Logic,
    states: PathState[],
    override: Flags | null,
    line: number,
  ): PathState[] {
    const { builder } = this;
    const possible = states.filter(
      (state) =>
        !state.destination ||
        state.destination === destination ||
        this.overlaps(state.destination, condition),
    );

    if (
      possible.some(
        (state) => state.destination && state.destination !== destination,
      )
    ) {
      this.path_problems.push({ code: "two_destinations", line });

      return states;
    }
    const repeated = possible.some(
      (state) => state.destination === destination,
    );
    const combine = (previous: Logic, value: Logic) =>
      builder.any(
        repeated ? builder.all(builder.negate(condition), previous) : previous,
        builder.all(condition, value),
      );
    const constant = (value: boolean) => (value ? builder.yes : builder.no);

    this.delivered_seen = combine(
      this.delivered_seen,
      override ? constant(override.seen) : this.seen,
    );
    this.delivered_flagged = combine(
      this.delivered_flagged,
      override ? constant(override.flagged) : this.flagged,
    );
    this.delivered.push(condition);
    this.deliveries.set(destination, {
      folder,
      condition: builder.any(
        this.deliveries.get(destination)?.condition ?? builder.no,
        condition,
      ),
    });
    this.pending_flag_lines = [];

    return merge_states(possible.map((state) => ({ ...state, destination })));
  }

  private undelivered(condition: Logic): Logic {
    const { builder } = this;

    return condition === builder.no
      ? condition
      : builder.all(condition, builder.negate(builder.any(...this.delivered)));
  }

  private overlaps(destination: string, condition: Logic): boolean {
    const earlier = this.deliveries.get(destination)?.condition;

    return (
      !!earlier && this.builder.all(earlier, condition) !== this.builder.no
    );
  }

  private run_flags(
    command: SieveCommand,
    condition: Logic,
    states: PathState[],
    live: boolean,
  ) {
    const { builder } = this;

    this.need("imap4flags", command.line);
    const { positional } = this.read_arguments(command, {});

    this.refuse_tests(command);
    this.refuse_block(command);
    const [names] = this.strings_of(command, positional, 1);
    const flags = this.read_flags(names, command.line);

    if (!live) return;
    if (
      states.every((state) => state.destination !== null || state.discarded)
    ) {
      this.pending_flag_lines.push(command.line);
    }
    const update = (previous: Logic, named: boolean) => {
      if (command.name === "addflag") {
        return named ? builder.any(previous, condition) : previous;
      }
      if (command.name === "setflag" && named) {
        return builder.any(previous, condition);
      }

      return command.name === "setflag" || named
        ? builder.all(previous, builder.negate(condition))
        : previous;
    };

    this.seen = update(this.seen, flags.seen);
    this.flagged = update(this.flagged, flags.flagged);
  }

  private flag_override(
    tags: ReadArguments["tags"],
    line: number,
  ): Flags | null {
    const flags = tags.get("flags");

    return flags ? this.read_flags(flags.values, line) : null;
  }

  private read_flags(values: string[], line: number): Flags {
    const flags = { seen: false, flagged: false };

    for (const name of values.flatMap((v) => v.split(/\s+/)).filter(Boolean)) {
      const lower = name.toLowerCase();

      if (lower === "\\seen") flags.seen = true;
      else if (lower === "\\flagged") flags.flagged = true;
      else fail("flag_unsupported", line, name);
    }

    return flags;
  }

  private run_test(test: SieveTest): Logic {
    const { builder } = this;

    switch (test.name) {
      case "true":
      case "false":
        this.read_plain_test(test);

        return test.name === "true" ? builder.yes : builder.no;
      case "not":
        this.read_group_test(test);
        if (test.tests.length !== 1) {
          fail("arguments_invalid", test.line, test.name);
        }

        return builder.negate(this.run_test(test.tests[0]));
      case "allof":
      case "anyof": {
        this.read_group_test(test);
        const parts = test.tests.map(
          (inner) =>
            this.attempt(() => this.run_test(inner)) ?? this.opaque_test(),
        );

        return test.name === "allof"
          ? builder.all(...parts)
          : builder.any(...parts);
      }
      case "exists":
        return this.exists_test(test);
      case "size":
        return this.size_test(test);
      case "header":
        return this.header_test(test);
      case "address":
        return this.address_test(test);
      case "body":
        return this.body_test(test);
      default:
        return fail("test_unsupported", test.line, test.name);
    }
  }

  private exists_test(test: SieveTest): Logic {
    const { positional } = this.read_arguments(test, {});

    this.refuse_tests(test);
    const [names] = this.strings_of(test, positional, 1);

    return this.builder.all(
      ...this.header_names(names, test.line).map((name) =>
        this.builder.leaf(header_present(name)),
      ),
    );
  }

  private size_test(test: SieveTest): Logic {
    const { tags, positional } = this.read_arguments(test, {
      over: { group: "size" },
      under: { group: "size" },
    });
    const limit = positional[0];
    const direction = tags.get("size")?.name;

    this.refuse_tests(test);
    if (!direction || positional.length !== 1 || limit.kind !== "number") {
      return fail("arguments_invalid", test.line, test.name);
    }

    return this.builder.leaf({
      type: "total_size",
      operator: direction === "over" ? "greater_than" : "less_than",
      value: limit.value,
    });
  }

  private header_test(test: SieveTest): Logic {
    const { tags, positional } = this.read_arguments(test, MATCH_TAGS);

    this.refuse_tests(test);
    const [names, keys] = this.strings_of(test, positional, 2);
    const headers = this.header_names(names, test.line);
    const patterns = this.patterns(tags, keys, test.line);

    this.check_product(headers.length, patterns.length, test.line);

    return this.builder.any(
      ...headers.flatMap((name) =>
        patterns.map((pattern) =>
          this.builder.leaf(pattern.text_condition({ type: "header", name })),
        ),
      ),
    );
  }

  private body_test(test: SieveTest): Logic {
    this.need("body", test.line);
    const { tags, positional } = this.read_arguments(test, {
      ...MATCH_TAGS,
      text: { group: "transform" },
    });

    this.refuse_tests(test);
    const [keys] = this.strings_of(test, positional, 1);

    return this.builder.any(
      ...this.patterns(tags, keys, test.line).map((pattern) =>
        this.builder.leaf(pattern.text_condition({ type: "body" })),
      ),
    );
  }

  private address_test(test: SieveTest): Logic {
    const { builder } = this;
    const { tags, positional } = this.read_arguments(test, ADDRESS_TAGS);

    this.refuse_tests(test);
    const [names, keys] = this.strings_of(test, positional, 2);
    const part = (tags.get("part")?.name ?? "all") as SieveAddressPart;
    const patterns = this.patterns(tags, keys, test.line);
    const headers = this.header_names(names, test.line);

    this.check_product(headers.length, patterns.length, test.line);

    return builder.any(
      ...headers.map((name) => {
        const field = ADDRESS_FIELDS.get(name);

        if (!field) return fail("address_header_unsupported", test.line, name);
        const matched = builder.any(
          ...this.merge_addresses(
            patterns.flatMap(
              (pattern) => pattern.address_condition(field, part) ?? [],
            ),
          ).map((condition) => builder.leaf(condition)),
        );

        return field === "reply_to"
          ? builder.all(
              builder.leaf({
                ...header_present(name),
                value: "[^\\s,]",
              } as LeafCondition),
              matched,
            )
          : matched;
      }),
    );
  }

  private merge_addresses(conditions: LeafCondition[]): LeafCondition[] {
    const out: LeafCondition[] = [];
    const open = new Map<string, LeafCondition & { value: string }>();

    for (const condition of conditions) {
      if (
        !("operator" in condition) ||
        condition.operator !== "is" ||
        !("value" in condition)
      ) {
        out.push(condition);
        continue;
      }
      const key = String(condition.case_sensitive);
      const previous = open.get(key);
      const joined = previous && `${previous.value},${condition.value}`;

      if (previous && joined && utf8_length(joined) <= MAX_ADDRESS_LIST_BYTES) {
        previous.value = joined;
      } else {
        const started = { ...condition };

        open.set(key, started);
        out.push(started);
      }
    }

    return out;
  }

  private patterns(
    tags: ReadArguments["tags"],
    keys: string[],
    line: number,
  ): PatternCompiler[] {
    const match = (tags.get("match")?.name ?? "is") as SieveMatchType;
    const comparator = tags.get("comparator")?.values[0] ?? "i;ascii-casemap";

    if (comparator !== "i;ascii-casemap" && comparator !== "i;octet") {
      fail("comparator_unsupported", line, comparator);
    }

    return unique(keys).map(
      (key) =>
        new PatternCompiler(match, key, comparator as SieveComparator, line),
    );
  }

  private header_names(names: string[], line: number): string[] {
    for (const name of names) {
      if (!HEADER_NAME.test(name)) fail("header_name_invalid", line, name);
    }

    return unique(names.map((name) => name.toLowerCase()));
  }

  private check_product(headers: number, keys: number, line: number) {
    if (headers * keys > MAX_TESTS_PER_COMMAND) {
      fail("script_too_complex", line);
    }
  }

  private need(capability: string, line: number) {
    if (!this.required.has(capability)) {
      fail("extension_not_required", line, capability);
    }
  }

  private read_plain(command: SieveCommand) {
    if (command.arguments.length > 0) {
      fail("arguments_invalid", command.line, command.name);
    }
    this.refuse_tests(command);
    this.refuse_block(command);
  }

  private read_plain_test(test: SieveTest) {
    if (test.arguments.length > 0) {
      fail("arguments_invalid", test.line, test.name);
    }
    this.refuse_tests(test);
  }

  private read_group_test(test: SieveTest) {
    if (test.arguments.length > 0 || test.tests.length === 0) {
      fail("arguments_invalid", test.line, test.name);
    }
  }

  private refuse_tests(node: SieveTest) {
    if (node.tests.length > 0) fail("arguments_invalid", node.line, node.name);
  }

  private refuse_block(command: SieveCommand) {
    if (command.block) fail("arguments_invalid", command.line, command.name);
  }

  private read_arguments(
    node: SieveTest,
    allowed: Record<string, TagRule>,
  ): ReadArguments {
    const tags: ReadArguments["tags"] = new Map();
    const positional: SieveArgument[] = [];

    for (let i = 0; i < node.arguments.length; i++) {
      const argument = node.arguments[i];

      if (argument.kind !== "tag") {
        positional.push(argument);
        continue;
      }
      const rule = Object.prototype.hasOwnProperty.call(allowed, argument.name)
        ? allowed[argument.name]
        : fail("argument_unsupported", argument.line, `:${argument.name}`);

      if (rule.capability) this.need(rule.capability, argument.line);
      if (positional.length > 0 || tags.has(rule.group)) {
        fail("arguments_invalid", argument.line, `:${argument.name}`);
      }
      let values: string[] = [];

      if (rule.takes_strings) {
        const next = node.arguments[++i];

        if (
          next?.kind !== "strings" ||
          (rule.group === "comparator" && next.is_list)
        ) {
          return fail("arguments_invalid", argument.line, `:${argument.name}`);
        }
        values = next.values;
      }
      tags.set(rule.group, { name: argument.name, values });
    }

    return { tags, positional };
  }

  private strings_of(
    node: SieveTest,
    positional: SieveArgument[],
    count: number,
    single = false,
  ): string[][] {
    if (positional.length !== count) {
      fail("arguments_invalid", node.line, node.name);
    }

    return positional.map((argument) =>
      argument.kind === "strings" && !(single && argument.is_list)
        ? argument.values
        : fail("arguments_invalid", node.line, node.name),
    );
  }

  private emit(trash: Logic): Pick<SieveCompileResult, "rules" | "effects"> {
    const { builder } = this;
    const implicitly_kept = (condition: Logic) =>
      this.undelivered(
        condition === builder.no
          ? condition
          : builder.all(condition, builder.negate(this.discarded)),
      );
    const grouped = new Map<
      number,
      { condition: Logic; actions: Action[]; effects: SieveEffect[] }
    >();
    const add = (condition: Logic, action: Action, effect: SieveEffect) => {
      if (condition === builder.no) return;
      const group = grouped.get(condition.id) ?? {
        condition,
        actions: [],
        effects: [],
      };

      group.actions.push(action);
      group.effects.push(effect);
      grouped.set(condition.id, group);
    };

    for (const [destination, { folder, condition }] of this.deliveries) {
      if (destination === INBOX) continue;
      add(
        condition,
        {
          type: "move_to",
          folder_token: destination.slice(destination.indexOf(":") + 1),
        },
        { kind: "move", folder },
      );
    }
    add(trash, DISCARD_ACTION, { kind: "trash" });
    add(
      builder.any(this.delivered_seen, implicitly_kept(this.seen)),
      { type: "mark_as", state: "read" },
      { kind: "read" },
    );
    add(
      builder.any(this.delivered_flagged, implicitly_kept(this.flagged)),
      { type: "star", value: true },
      { kind: "star" },
    );
    const groups = [...grouped.values()];

    return {
      rules: groups.map((group, index) => ({
        name: this.options.rule_name(index + 1),
        color: "indigo",
        enabled: true,
        ...emit_rule_conditions(group.condition),
        actions: group.actions,
      })),
      effects: groups.map((group) => group.effects),
    };
  }
}

function refused(problem: SieveProblem): SieveCompileResult {
  return {
    rules: [],
    effects: [],
    problems: [problem],
    warnings: [],
    folders_to_create: [],
  };
}

function rules_fit(rules: CreateRuleRequest[]): boolean {
  const patterns = new Set<string>();
  let script_nodes = 0;

  for (const rule of rules) {
    const size = count_conditions(rule.conditions, 1, patterns);

    script_nodes += size.nodes;
    if (
      size.nodes > SIEVE_LIMITS.rule_nodes ||
      size.depth > SIEVE_LIMITS.condition_depth
    ) {
      return false;
    }
  }

  return (
    script_nodes <= SIEVE_LIMITS.script_nodes &&
    patterns.size <= SIEVE_LIMITS.regex_conditions &&
    utf8_length(JSON.stringify(rules)) <= SIEVE_LIMITS.body_bytes
  );
}

export function compile_sieve(
  source: string,
  options: SieveCompileOptions,
): SieveCompileResult {
  try {
    const result = new SieveCompiler(options).compile(parse_sieve(source));

    if (result.rules.length > SIEVE_LIMITS.rules) {
      return refused({ code: "too_many_rules", line: 1 });
    }

    return rules_fit(result.rules)
      ? result
      : refused({ code: "script_too_complex", line: 1 });
  } catch (error) {
    if (error instanceof SieveError) return refused(error.problem);
    if (error instanceof ConditionTooComplex) {
      return refused({ code: "script_too_complex", line: 1 });
    }
    throw error;
  }
}
