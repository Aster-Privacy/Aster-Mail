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

import { rule_regex_matches } from "@/lib/mail_rules/rule_regex";
import { PatternCompiler } from "@/lib/sieve/patterns";

const CHARACTERS = ["a", "k", "s", "É", "ſ", "K", "€", "😀", "\n"];
const KEYS = [
  "?",
  "??",
  "???",
  "????",
  "?????",
  "?*",
  "*?",
  "??*",
  "*???",
  "?*??",
  "?*???*",
  "a?",
  "?s",
  "a??k",
  "*?k",
  "a?*",
  "a*??",
  "É?",
];

function values(length: number): string[] {
  if (length === 0) return [""];
  const shorter = values(length - 1);

  return [
    ...shorter,
    ...shorter
      .filter((text) => Array.from(text).length === length - 1)
      .flatMap((text) => CHARACTERS.map((c) => text + c)),
  ];
}

function octets(text: string): string {
  return Array.from(new TextEncoder().encode(text), (octet) =>
    String.fromCharCode(octet),
  ).join("");
}

function octet_matcher(key: string): RegExp {
  const source = octets(key).replace(/[*?]|[^a-zA-Z]/g, (c) =>
    c === "*"
      ? ".*"
      : c === "?"
        ? "."
        : `\\x${c.charCodeAt(0).toString(16).padStart(2, "0")}`,
  );

  return new RegExp(`^${source}$`, "s");
}

function lower(text: string): string {
  return text.replace(/[A-Z]/g, (c) => c.toLowerCase());
}

describe("single-octet wildcards", () => {
  const texts = values(4).map((text) => text.normalize("NFC"));

  it.each(["i;ascii-casemap", "i;octet"] as const)(
    "counts octets with %s",
    (comparator) => {
      for (const key of KEYS) {
        const leaf = new PatternCompiler(
          "matches",
          key,
          comparator,
          1,
        ).text_condition({ type: "header", name: "subject" });

        if (!("operator" in leaf) || leaf.operator !== "matches_regex") {
          throw new Error(key);
        }
        const fold = comparator === "i;octet" ? (t: string) => t : lower;
        const expected = octet_matcher(fold(key));
        const wrong = texts.filter(
          (text) =>
            rule_regex_matches(
              String(leaf.value),
              leaf.case_sensitive === true,
              text,
            ) !== expected.test(octets(fold(text))),
        );

        expect({ key, wrong: wrong.slice(0, 3) }).toEqual({ key, wrong: [] });
      }
    },
  );

  it("refuses a longer run than it can count", () => {
    expect(
      () => new PatternCompiler("matches", "a??????", "i;ascii-casemap", 1),
    ).toThrow();
  });
});
