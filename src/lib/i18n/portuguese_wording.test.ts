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
import { describe, expect, it } from "vitest";

import { pt } from "./translations/pt";
import { pt_br } from "./translations/pt-BR";

const SEARCH_SECTIONS = ["settings_keywords", "settings_search"];

function flatten(node: unknown, path: string[] = []): [string, string][] {
  if (typeof node === "string") return [[path.join("."), node]];
  if (!node || typeof node !== "object") return [];

  return Object.entries(node).flatMap(([key, value]) =>
    flatten(value, [...path, key]),
  );
}

function matching(table: unknown, pattern: RegExp): string[] {
  return flatten(table)
    .filter(([key]) => !SEARCH_SECTIONS.includes(key.split(".")[0]))
    .filter(([, value]) => pattern.test(value))
    .map(([key, value]) => `${key}: ${value}`);
}

const CIPHER_WORDS = /(?<!\p{L})(de)?cifr(ar|a|am|aram|agem|ad[oa]s?)(?!\p{L})/iu;

const COMPOSE_ACTIONS = [
  "mail.compose",
  "mail.compose_email",
  "mail.shortcut_compose_new",
  "settings.compose",
  "settings.plain_text_compose_label",
  "settings.ghost_aliases_compose_cta",
  "settings.compose_from_selected_alias",
  "settings.info_compose_from_selected_alias_title",
  "common.compose_email_label",
  "common.compose_new_email",
];

function compose_actions(table: unknown, verb: string): string[] {
  const strings = new Map(flatten(table));

  return COMPOSE_ACTIONS.filter(
    (key) => strings.get(key)?.split(" ")[0] !== verb,
  ).map((key) => `${key}: ${strings.get(key)}`);
}

describe("Portuguese wording", () => {
  it("says encriptação in European Portuguese", () => {
    expect(matching(pt, CIPHER_WORDS)).toEqual([]);
    expect(matching(pt, /criptograf(ia|ar|ad[oa]s?)(?!\p{L})/iu)).toEqual([]);
  });

  it("says criptografia in Brazilian Portuguese", () => {
    expect(matching(pt_br, CIPHER_WORDS)).toEqual([]);
    expect(matching(pt_br, /encripta/iu)).toEqual([]);
  });

  it("uses the download verb of each country", () => {
    expect(
      matching(pt, /(?<!\p{L})baix(ar|e|em|ad[oa]s?|ando)(?!\p{L})/iu),
    ).toEqual([]);
    expect(matching(pt_br, /(?<!\p{L})descarreg/iu)).toEqual([]);
  });

  it("names the compose action Compor in European Portuguese", () => {
    expect(compose_actions(pt, "Compor")).toEqual([]);
    expect(matching(pt, /(?<!\p{L})redigi/iu)).toEqual([]);
  });

  it("names the compose action Redigir in Brazilian Portuguese", () => {
    expect(compose_actions(pt_br, "Redigir")).toEqual([]);
    expect(matching(pt_br, /(?<!\p{L})compor(?!\p{L})/iu)).toEqual([]);
  });

  it("uses one name for the compose window and section", () => {
    for (const table of [pt, pt_br]) {
      expect(matching(table, /janelas? de (redação|escrita)/iu)).toEqual([]);
      expect(matching(table, /em Escrever(?!\p{L})/u)).toEqual([]);
      expect(table.settings_search?.composing_and_replies).toBe(
        table.settings?.composing_and_replies,
      );
    }
  });
});
