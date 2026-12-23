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
import type { SieveCommand, SieveTest } from "@/lib/sieve/types";

export type AddressHeader = "from" | "to" | "cc" | "reply-to";

export interface ReferenceMessage {
  addresses: Partial<Record<AddressHeader, string[]>>;
  headers: [name: string, value: string][];
  body: string;
  size: number;
}

export interface ReferenceOutcome {
  folder: string;
  trashed: boolean;
  seen: boolean;
  flagged: boolean;
}

export class SeveralDestinations extends Error {}

interface RunState {
  flags: Set<string>;
  copies: Map<string, Set<string>>;
  implicit_keep: boolean;
  stopped: boolean;
}

export function address_header_text(addresses: string[]): string {
  return addresses.map((address) => `Someone <${address}>`).join(", ");
}

export function message_header_entries(
  message: ReferenceMessage,
): [string, string][] {
  return [
    ...Object.entries(message.addresses).map(
      ([name, list]): [string, string] => [name, address_header_text(list)],
    ),
    ...message.headers,
  ];
}

function fold_ascii(text: string): string {
  return text.replace(/[A-Z]/g, (c) =>
    String.fromCharCode(c.charCodeAt(0) + 32),
  );
}

function octets(text: string): string[] {
  return Array.from(new TextEncoder().encode(text), (octet) =>
    String.fromCharCode(octet),
  );
}

function wildcard_match(pattern: string[], text: string[]): boolean {
  let reachable = new Set([0]);

  for (let i = 0; i < pattern.length; i++) {
    const next = new Set<number>();

    if (pattern[i] === "*") {
      const first = Math.min(...reachable);

      for (let at = first; at <= text.length; at++) next.add(at);
    } else {
      const wanted = pattern[i] === "\\" ? pattern[++i] : null;

      for (const at of reachable) {
        if (at >= text.length) continue;
        if (
          wanted === null
            ? pattern[i] === "?" || pattern[i] === text[at]
            : wanted === text[at]
        ) {
          next.add(at + 1);
        }
      }
    }
    if (next.size === 0) return false;
    reachable = next;
  }

  return reachable.has(text.length);
}

function tag_names(test: SieveTest): string[] {
  return test.arguments.flatMap((a) => (a.kind === "tag" ? [a.name] : []));
}

function matcher(test: SieveTest): (value: string) => boolean {
  const tags = tag_names(test);
  const lists = test.arguments.flatMap((a) =>
    a.kind === "strings" ? [a.values] : [],
  );
  const exact = tags.includes("comparator") && lists[0][0] === "i;octet";
  const normal = (text: string) => (exact ? text : fold_ascii(text));
  const keys = lists[lists.length - 1].map(normal);

  return (value) => {
    const text = normal(value);

    return keys.some((key) => {
      if (tags.includes("contains")) return text.includes(key);
      if (tags.includes("matches")) {
        return wildcard_match(octets(key), octets(text));
      }

      return text === key;
    });
  };
}

function header_names(test: SieveTest): string[] {
  const lists = test.arguments.flatMap((a) =>
    a.kind === "strings" ? [a.values] : [],
  );
  const at = tag_names(test).includes("comparator") ? 1 : 0;

  return lists[at].map((name) => name.toLowerCase());
}

function address_part(address: string, tags: string[]): string | null {
  const at = address.lastIndexOf("@");
  const local = address.slice(0, at);
  const plus = local.indexOf("+");

  if (tags.includes("localpart")) return local;
  if (tags.includes("domain")) return address.slice(at + 1);
  if (tags.includes("user")) return plus < 0 ? local : local.slice(0, plus);
  if (tags.includes("detail")) return plus < 0 ? null : local.slice(plus + 1);

  return address;
}

function run_test(test: SieveTest, message: ReferenceMessage): boolean {
  const tags = tag_names(test);

  switch (test.name) {
    case "true":
      return true;
    case "false":
      return false;
    case "not":
      return !run_test(test.tests[0], message);
    case "allof":
      return test.tests.every((inner) => run_test(inner, message));
    case "anyof":
      return test.tests.some((inner) => run_test(inner, message));
    case "size": {
      const limit = test.arguments.find((a) => a.kind === "number");

      if (limit?.kind !== "number") throw new Error("size");

      return tags.includes("over")
        ? message.size > limit.value
        : message.size < limit.value;
    }
    case "exists":
      return header_names(test).every((name) =>
        message_header_entries(message).some(
          ([other]) => other.toLowerCase() === name,
        ),
      );
    case "header": {
      const names = header_names(test);
      const matches = matcher(test);

      return message_header_entries(message).some(
        ([name, value]) => names.includes(name.toLowerCase()) && matches(value),
      );
    }
    case "address": {
      const matches = matcher(test);

      return header_names(test)
        .flatMap((name) => message.addresses[name as AddressHeader] ?? [])
        .map((address) => address_part(address, tags))
        .some((part) => part !== null && matches(part));
    }
    case "body":
      return matcher(test)(message.body);
    default:
      throw new Error(test.name);
  }
}

function read_flags(values: string[]): string[] {
  return values.flatMap((value) => value.toLowerCase().split(" "));
}

function run_command(command: SieveCommand, state: RunState) {
  const lists = command.arguments.flatMap((a) =>
    a.kind === "strings" ? [a.values] : [],
  );
  const own_flags = command.arguments.some(
    (a) => a.kind === "tag" && a.name === "flags",
  );

  switch (command.name) {
    case "require":
      break;
    case "stop":
      state.stopped = true;
      break;
    case "discard":
      state.implicit_keep = false;
      break;
    case "keep":
    case "fileinto": {
      const name =
        command.name === "keep" ? "inbox" : lists[lists.length - 1][0];

      state.implicit_keep = false;
      state.copies.set(
        name.toLowerCase() === "inbox" ? "inbox" : name,
        new Set(own_flags ? read_flags(lists[0]) : state.flags),
      );
      if (state.copies.size > 1) throw new SeveralDestinations();
      break;
    }
    case "setflag":
      state.flags = new Set(read_flags(lists[0]));
      break;
    case "addflag":
      for (const flag of read_flags(lists[0])) state.flags.add(flag);
      break;
    case "removeflag":
      for (const flag of read_flags(lists[0])) state.flags.delete(flag);
      break;
    default:
      throw new Error(command.name);
  }
}

function run_block(
  commands: SieveCommand[],
  message: ReferenceMessage,
  state: RunState,
) {
  let chain_done = false;

  for (const command of commands) {
    if (state.stopped) return;
    if (["if", "elsif", "else"].includes(command.name)) {
      if (command.name === "if") chain_done = false;
      if (
        !chain_done &&
        (command.name === "else" || run_test(command.tests[0], message))
      ) {
        chain_done = true;
        run_block(command.block ?? [], message, state);
      }
    } else {
      run_command(command, state);
    }
  }
}

export function run_reference(
  commands: SieveCommand[],
  message: ReferenceMessage,
): ReferenceOutcome {
  const state: RunState = {
    flags: new Set(),
    copies: new Map(),
    implicit_keep: true,
    stopped: false,
  };

  run_block(commands, message, state);
  if (state.implicit_keep) state.copies.set("inbox", state.flags);
  const [copy] = state.copies;

  return {
    folder: copy?.[0] ?? "inbox",
    trashed: !copy,
    seen: copy?.[1].has("\\seen") ?? false,
    flagged: copy?.[1].has("\\flagged") ?? false,
  };
}
