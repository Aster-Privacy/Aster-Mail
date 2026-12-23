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
import type { SieveArgument, SieveCommand, SieveTest } from "@/lib/sieve/types";

import { tokenize_sieve, type SieveToken } from "@/lib/sieve/lexer";
import { SIEVE_LIMITS, SieveError } from "@/lib/sieve/types";

class SieveParser {
  private position = 0;

  constructor(private readonly tokens: SieveToken[]) {}

  parse(): SieveCommand[] {
    const commands = this.commands(0);

    if (this.current().kind !== "end") this.unexpected();

    return commands;
  }

  private current(): SieveToken {
    return this.tokens[this.position];
  }

  private at_symbol(text: string): boolean {
    const token = this.current();

    return token.kind === "symbol" && token.text === text;
  }

  private take_symbol(text: string): boolean {
    if (!this.at_symbol(text)) return false;
    this.position++;

    return true;
  }

  private unexpected(): never {
    const token = this.current();

    throw new SieveError(
      "unexpected_text",
      token.line,
      token.kind === "end"
        ? undefined
        : token.kind === "number"
          ? String(token.value)
          : token.kind === "tag"
            ? `:${token.text}`
            : token.text.slice(0, 40),
    );
  }

  private commands(depth: number): SieveCommand[] {
    const out: SieveCommand[] = [];

    while (this.current().kind === "identifier") out.push(this.command(depth));

    return out;
  }

  private command(depth: number): SieveCommand {
    const command = this.named_node(0);

    if (this.at_symbol("{")) {
      const open_line = this.current().line;

      if (depth >= SIEVE_LIMITS.depth) {
        throw new SieveError("nesting_too_deep", open_line);
      }
      this.position++;
      const block = this.commands(depth + 1);

      if (this.current().kind === "end") {
        throw new SieveError("unclosed_block", open_line);
      }
      if (!this.take_symbol("}")) this.unexpected();

      return { ...command, block };
    }
    if (!this.take_symbol(";")) {
      const token = this.current();

      if (
        token.kind !== "end" &&
        token.kind !== "identifier" &&
        !this.at_symbol("}")
      ) {
        this.unexpected();
      }
      throw new SieveError(
        "missing_semicolon",
        this.tokens[this.position - 1].line,
      );
    }

    return { ...command, block: null };
  }

  private named_node(test_depth: number): SieveTest {
    const token = this.current();

    if (token.kind !== "identifier") this.unexpected();
    if (test_depth > SIEVE_LIMITS.depth) {
      throw new SieveError("nesting_too_deep", token.line);
    }
    this.position++;
    const args: SieveArgument[] = [];

    for (let next = this.argument(); next; next = this.argument()) {
      args.push(next);
    }

    return {
      name: token.text,
      line: token.line,
      arguments: args,
      tests: this.nested_tests(test_depth + 1),
    };
  }

  private nested_tests(depth: number): SieveTest[] {
    const token = this.current();

    if (token.kind === "identifier") {
      const previous = this.tokens[this.position - 1];
      const takes_test =
        previous.kind === "identifier" &&
        ["if", "elsif", "not"].includes(previous.text);

      return takes_test ? [this.named_node(depth)] : [];
    }
    if (!this.take_symbol("(")) return [];
    const tests = [this.named_node(depth)];

    while (this.take_symbol(",")) tests.push(this.named_node(depth));
    if (!this.take_symbol(")")) this.unexpected();

    return tests;
  }

  private argument(): SieveArgument | null {
    const token = this.current();

    if (token.kind === "tag") {
      this.position++;

      return { kind: "tag", name: token.text, line: token.line };
    }
    if (token.kind === "number") {
      this.position++;

      return { kind: "number", value: token.value, line: token.line };
    }
    if (token.kind === "string") {
      this.position++;

      return {
        kind: "strings",
        values: [token.text],
        is_list: false,
        line: token.line,
      };
    }

    return this.at_symbol("[") ? this.string_list() : null;
  }

  private string_list(): SieveArgument {
    const line = this.current().line;
    const values: string[] = [];

    this.position++;
    do {
      const token = this.current();

      if (token.kind !== "string") this.unexpected();
      values.push(token.text);
      this.position++;
      if (values.length > SIEVE_LIMITS.list_entries) {
        throw new SieveError("list_too_long", line);
      }
    } while (this.take_symbol(","));
    if (!this.take_symbol("]")) this.unexpected();

    return { kind: "strings", values, is_list: true, line };
  }
}

export function parse_sieve(source: string): SieveCommand[] {
  return new SieveParser(tokenize_sieve(source)).parse();
}
