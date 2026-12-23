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

import { tokenize_sieve } from "@/lib/sieve/lexer";
import { parse_sieve } from "@/lib/sieve/parser";
import { SIEVE_LIMITS, SieveError } from "@/lib/sieve/types";
import { SeededRandom } from "@/lib/sieve/__fixtures__/script_generator";

function problem_of(source: string) {
  try {
    parse_sieve(source);
  } catch (error) {
    if (error instanceof SieveError) return error.problem;
    throw error;
  }

  return null;
}

function first_strings(source: string): string[] {
  const [argument] = parse_sieve(source)[0].arguments;

  if (argument.kind !== "strings") throw new Error(argument.kind);

  return argument.values;
}

describe("reading scripts", () => {
  it("reads commands, tests, blocks and lines", () => {
    const [requires, first, second] = parse_sieve(
      [
        "# note",
        'require ["fileinto"];',
        'IF allof (header :Contains "a" ["b", "c"], not true) {',
        "  /* several",
        "     lines */ stop;",
        "}",
        "else { keep; }",
      ].join("\r\n"),
    );

    expect(requires).toMatchObject({ name: "require", line: 2 });
    expect(first).toMatchObject({ name: "if", line: 3 });
    expect(first.tests[0].name).toBe("allof");
    expect(first.tests[0].tests.map((test) => test.name)).toEqual([
      "header",
      "not",
    ]);
    expect(first.tests[0].tests[0].arguments[0]).toMatchObject({
      kind: "tag",
      name: "contains",
    });
    expect(first.block?.[0]).toMatchObject({ name: "stop", line: 5 });
    expect(second).toMatchObject({ name: "else", line: 7 });
  });

  it("reads escapes, multi-line strings and a byte order mark", () => {
    expect(first_strings('\uFEFFfoo "a\\"b\\\\c\\d";')).toEqual(['a"b\\cd']);
    expect(first_strings("foo text: # note\r\none\r\n..two\r\n.\r\n;")).toEqual(
      ["one\r\n.two\r\n"],
    );
    expect(first_strings('foo "one\ntwo";')[0]).toMatch(/^one\r?\ntwo$/);
  });

  it("reads number units", () => {
    const values = ["7", "2K", "3m", "1G"].map((text) => {
      const [argument] = parse_sieve(`foo ${text};`)[0].arguments;

      return argument.kind === "number" ? argument.value : null;
    });

    expect(values).toEqual([7, 2048, 3 * 1024 ** 2, 1024 ** 3]);
  });

  it.each([
    ["keep", "missing_semicolon", 1],
    ["if true { keep }", "missing_semicolon", 1],
    ["keep\nstop;", "missing_semicolon", 1],
    ["\nif true { keep;", "unclosed_block", 2],
    ['\n\nfoo "a', "unclosed_string", 3],
    ["foo text:\na\n", "unclosed_string", 1],
    ["\n/* a", "unclosed_comment", 2],
    ["keep; }", "unexpected_text", 1],
    ["\nfoo 9999999999999999999999;", "invalid_number", 2],
    ["foo \u0000;", "invalid_character", 1],
    ["foo %;", null, 1],
  ])("reports a problem in %j", (source, code, line) => {
    const problem = problem_of(source);

    expect(problem).not.toBeNull();
    expect(problem?.line).toBe(line);
    if (code) expect(problem?.code).toBe(code);
  });
});

describe("script limits", () => {
  const at_limits: [string, (n: number) => string, number, string][] = [
    [
      "size",
      (n) => `#${"a".repeat(n - 2)}\n`,
      SIEVE_LIMITS.script_bytes,
      "script_too_large",
    ],
    [
      "blocks",
      (n) => "if true {".repeat(n) + "}".repeat(n),
      SIEVE_LIMITS.depth,
      "nesting_too_deep",
    ],
    [
      "tests",
      (n) => `if ${"not ".repeat(n - 1)}true {}`,
      SIEVE_LIMITS.depth,
      "nesting_too_deep",
    ],
    [
      "strings",
      (n) => `foo "${"a".repeat(n)}";`,
      SIEVE_LIMITS.string_bytes,
      "string_too_long",
    ],
    [
      "lists",
      (n) => `foo [${Array(n).fill('"a"').join(",")}];`,
      SIEVE_LIMITS.list_entries,
      "list_too_long",
    ],
  ];

  it.each(at_limits)("holds for %s", (_name, build, limit, code) => {
    expect(problem_of(build(limit))).toBeNull();
    expect(problem_of(build(limit + 1))?.code).toBe(code);
  });

  it("counts bytes rather than characters", () => {
    expect(problem_of(`foo "${"é".repeat(500)}";`)).toBeNull();
    expect(problem_of(`foo "${"é".repeat(501)}";`)?.code).toBe(
      "string_too_long",
    );
  });
});

describe("damaged scripts", () => {
  const seed = [
    'require ["fileinto", "body"];',
    'if anyof (header :matches "subject" ["*a?", "b\\\\*"], size :over 10K) {',
    "  fileinto text:\nWork\n.\n; /* c */ stop; # d\n} else { keep; }",
  ].join("\n");
  const pieces = ['"', "{", "}", "(", ")", "[", "]", ";", ",", ":", "\\", "/*"];

  it("always give a numbered problem or a result", () => {
    const random = new SeededRandom(77);

    for (let i = 0; i < 20_000; i++) {
      let text = seed;

      for (let n = 1 + random.below(4); n > 0; n--) {
        const at = random.below(text.length + 1);

        text = random.chance(0.5)
          ? text.slice(0, at) + text.slice(at + 1 + random.below(6))
          : text.slice(0, at) +
            random.pick([
              ...pieces,
              "text:",
              "\n",
              String.fromCharCode(random.below(0x3000)),
            ]) +
            text.slice(at);
      }
      const problem = problem_of(text);

      if (problem) {
        expect(problem.line).toBeGreaterThanOrEqual(1);
        expect(problem.line).toBeLessThanOrEqual(
          text.split(/\r\n|\r|\n/).length,
        );
      }
    }
  });

  it("are read in linear time", () => {
    const started = performance.now();

    for (const text of ['"', "/*", "(", "[", "if ", "not ", "\\", "text:\n"]) {
      problem_of(text.repeat(Math.floor(32_000 / text.length)));
    }
    expect(performance.now() - started).toBeLessThan(2000);
    expect(tokenize_sieve("").length).toBeLessThanOrEqual(1);
  });
});
