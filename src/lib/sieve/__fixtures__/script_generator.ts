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
  AddressHeader,
  ReferenceMessage,
} from "@/lib/sieve/__fixtures__/reference_interpreter";

export class SeededRandom {
  constructor(private state: number) {}

  next(): number {
    this.state = (this.state + 0x6d2b79f5) | 0;
    let t = Math.imul(this.state ^ (this.state >>> 15), 1 | this.state);

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  below(limit: number): number {
    return Math.floor(this.next() * limit);
  }

  chance(probability: number): boolean {
    return this.next() < probability;
  }

  pick<T>(values: readonly T[]): T {
    return values[this.below(values.length)];
  }

  some<T>(values: readonly T[], most: number): T[] {
    return Array.from({ length: 1 + this.below(most) }, () =>
      this.pick(values),
    );
  }
}

const ADDRESSES = [
  "ana@example.com",
  "Ana@Example.COM",
  "ana+news@example.com",
  "ana+news+more@example.com",
  "ana+@example.com",
  "bo.li@shop.example.net",
  "bo.li+deals@shop.example.net",
  "news@lists.example.org",
];
const TEXTS = [
  "",
  "Weekly report",
  "weekly REPORT",
  "[team] Weekly report (final)",
  "Invoice 42 $10.00",
  "a*b?c\\d",
  "café Été",
  "CAFÉ été",
  "x",
  "report\u{1F600}",
];
const EXACT_KEYS = [
  ...TEXTS,
  "Report",
  "week",
  "[team]",
  "$10.00",
  "Invoice.42",
  "afé",
  "É",
  "e",
];
const WILDCARD_KEYS = [
  "*",
  "?",
  "**",
  "*report*",
  "Weekly*",
  "*REPORT",
  "[*]*",
  "?nvoice ??*",
  "a\\*b\\?c\\\\d",
  "*caf? *",
  "*caf?? *",
  "report????",
  "??*??",
  "report?",
  "*\\",
  "w*y r*t",
  "",
];
const ADDRESS_KEYS = [
  ...ADDRESSES,
  "ana",
  "bo.li",
  "example.com",
  "EXAMPLE.com",
  "shop.example.net",
  "news",
  "news+more",
  "ana+news",
  "deals",
  "lists.example.org",
  "",
  "example",
  "@example.com",
];
const ADDRESS_WILDCARDS = [
  "*",
  "*@example.com",
  "ana*",
  "*.example.*",
  "a?a",
  "news*",
  "*+*",
  "bo.??",
  "?*",
  "",
];
const SIZES = [0, 99, 100, 1000, 1024, 2048];

export const FOLDERS = ["Work", "Shop", "Lists/News"];

function quote(text: string): string {
  return `"${text.replace(/[\\"]/g, "\\$&")}"`;
}

function strings(random: SeededRandom, values: string[]): string {
  return values.length === 1 && random.chance(0.6)
    ? quote(values[0])
    : `[${values.map(quote).join(", ")}]`;
}

function match_arguments(
  random: SeededRandom,
  exact: string[],
  wildcards: string[],
): { tags: string; keys: string } {
  const match = random.pick(["", ":is", ":contains", ":matches"]);
  const comparator = random.pick([
    "",
    "",
    "",
    ':comparator "i;ascii-casemap"',
    ':comparator "i;octet"',
  ]);

  return {
    tags: `${comparator} ${match}`,
    keys: strings(
      random,
      random.some(match === ":matches" ? wildcards : exact, 3),
    ),
  };
}

function random_test(random: SeededRandom, depth: number): string {
  const kind = random.below(depth > 0 ? 9 : 6);

  switch (kind) {
    case 0: {
      const { tags, keys } = match_arguments(random, EXACT_KEYS, WILDCARD_KEYS);
      const names = random.some(["Subject", "x-tag", "X-Missing"], 2);

      return `header ${tags} ${strings(random, names)} ${keys}`;
    }
    case 1:
    case 2: {
      const { tags, keys } = match_arguments(
        random,
        ADDRESS_KEYS,
        ADDRESS_WILDCARDS,
      );
      const part = random.pick([
        "",
        ":all",
        ":localpart",
        ":domain",
        ":user",
        ":detail",
      ]);
      const names = random.some(["From", "to", "Cc", "Reply-To"], 2);

      return `address ${part} ${tags} ${strings(random, names)} ${keys}`;
    }
    case 3:
      return `exists ${strings(
        random,
        random.some(["x-tag", "Subject", "cc", "reply-to", "from"], 2),
      )}`;
    case 4:
      return random.chance(0.15)
        ? random.pick(["true", "false"])
        : `size ${random.pick([":over", ":under"])} ${random.pick([
            "0",
            "99",
            "100",
            "1K",
            "1000",
          ])}`;
    case 5: {
      const { tags, keys } = match_arguments(random, EXACT_KEYS, WILDCARD_KEYS);

      return `body :text ${tags} ${keys}`;
    }
    case 6:
      return `not ${random_test(random, depth - 1)}`;
    default: {
      const inner = Array.from({ length: 1 + random.below(3) }, () =>
        random_test(random, depth - 1),
      );

      return `${kind === 7 ? "allof" : "anyof"} (${inner.join(", ")})`;
    }
  }
}

function random_flags(random: SeededRandom): string {
  return random.pick([
    '"\\\\Seen"',
    '"\\\\Flagged"',
    '["\\\\seen", "\\\\FLAGGED"]',
    '"\\\\Seen \\\\Flagged"',
  ]);
}

function random_action(random: SeededRandom, home: string): string {
  const flags = random.chance(0.2) ? `:flags ${random_flags(random)} ` : "";

  switch (random.below(8)) {
    case 0:
    case 1:
    case 2:
      return `fileinto ${flags}${quote(
        random.chance(0.75) ? home : random.pick([...FOLDERS, "INBOX"]),
      )};`;
    case 3:
      return random.chance(0.5) ? `keep ${flags};` : "discard;";
    case 4:
      return "discard;";
    case 5:
      return "stop;";
    default:
      return `${random.pick(["addflag", "setflag", "removeflag"])} ${random_flags(random)};`;
  }
}

function random_block(
  random: SeededRandom,
  depth: number,
  home: string,
): string {
  const out: string[] = [];

  for (let i = 1 + random.below(3); i > 0; i--) {
    if (depth === 0 || random.chance(0.5)) {
      out.push(random_action(random, home));
      continue;
    }
    const branch = () => {
      const inner = random.chance(0.4) ? random.pick(FOLDERS) : home;
      const block = random_block(random, depth - 1, inner);

      return `{\n${block}\n${random.chance(0.5) ? "stop;\n" : ""}}`;
    };

    out.push(`if ${random_test(random, 2)} ${branch()}`);
    while (random.chance(0.3)) {
      out.push(`elsif ${random_test(random, 1)} ${branch()}`);
    }
    if (random.chance(0.3)) out.push(`else ${branch()}`);
  }

  return out.join("\n");
}

export function random_script(random: SeededRandom): string {
  return [
    'require ["fileinto", "imap4flags", "body", "subaddress", "comparator-i;octet"];',
    random_block(random, 2, random.pick(FOLDERS)),
  ].join("\n");
}

export function random_message(random: SeededRandom): ReferenceMessage {
  const addresses: ReferenceMessage["addresses"] = {
    from: [random.pick(ADDRESSES)],
  };

  for (const name of ["to", "cc", "reply-to"] as AddressHeader[]) {
    if (random.chance(0.6)) addresses[name] = random.some(ADDRESSES, 3);
  }
  const headers: ReferenceMessage["headers"] = [];

  if (random.chance(0.9)) headers.push(["Subject", random.pick(TEXTS)]);
  while (random.chance(0.45)) headers.push(["X-Tag", random.pick(TEXTS)]);

  return {
    addresses,
    headers,
    body: random.pick(TEXTS),
    size: random.pick(SIZES),
  };
}
