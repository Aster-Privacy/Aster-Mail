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
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { brotliDecompressSync } from "node:zlib";

import { describe, it, expect } from "vitest";

import { emoji_categories } from "@/config/emoji";
import {
  apply_skin_tone,
  is_tone_capable,
  skin_tones,
} from "@/config/emoji/skin_tones";

const WOFF2_TAGS = (
  "cmap head hhea hmtx maxp name OS/2 post cvt_ fpgm glyf loca prep CFF_ VORG " +
  "EBDT EBLC gasp hdmx kern LTSH PCLT VDMX vhea vmtx BASE GDEF GPOS GSUB EBSC " +
  "JSTF MATH CBDT CBLC COLR CPAL SVG_ sbix acnt avar bdat bloc bsln cvar fdsc " +
  "feat fmtx fvar gvar hsty just lcar mort morx opbd prop trak Zapf Silf Glat " +
  "Gloc Feat Sill"
).split(" ");
const WOFF2_HEADER_SIZE = 48;
const VARIATION_SELECTOR = 0xfe0f;

interface Ligature {
  components: number[];
  glyph: number;
}

function read_tables(file: Buffer): Map<string, Buffer> {
  const table_count = file.readUInt16BE(12);
  const compressed_size = file.readUInt32BE(20);
  const entries: { tag: string; size: number }[] = [];
  let position = WOFF2_HEADER_SIZE;

  const read_base128 = () => {
    let value = 0;
    let byte: number;

    do {
      byte = file[position++];
      value = value * 128 + (byte & 0x7f);
    } while (byte & 0x80);

    return value;
  };

  for (let index = 0; index < table_count; index++) {
    const flags = file[position++];
    let tag = WOFF2_TAGS[flags & 0x3f];

    if ((flags & 0x3f) === 0x3f) {
      tag = file.toString("latin1", position, position + 4);
      position += 4;
    }
    const version = flags >> 6;
    const is_outline = tag === "glyf" || tag === "loca";
    const is_transformed = is_outline ? version !== 3 : version !== 0;
    const original_size = read_base128();

    entries.push({
      tag,
      size: is_transformed ? read_base128() : original_size,
    });
  }

  const data = brotliDecompressSync(
    file.subarray(position, position + compressed_size),
  );
  const tables = new Map<string, Buffer>();
  let offset = 0;

  for (const { tag, size } of entries) {
    tables.set(tag, data.subarray(offset, offset + size));
    offset += size;
  }

  return tables;
}

function read_characters(cmap: Buffer): Map<number, number> {
  const characters = new Map<number, number>();

  for (let index = 0; index < cmap.readUInt16BE(2); index++) {
    const table = cmap.subarray(cmap.readUInt32BE(8 + index * 8));

    if (table.readUInt16BE(0) !== 12) continue;

    for (let group = 0; group < table.readUInt32BE(12); group++) {
      const start = table.readUInt32BE(16 + group * 12);
      const end = table.readUInt32BE(20 + group * 12);
      const glyph = table.readUInt32BE(24 + group * 12);

      for (let code_point = start; code_point <= end; code_point++) {
        characters.set(code_point, glyph + code_point - start);
      }
    }
  }

  return characters;
}

function read_coverage(table: Buffer): number[] {
  const count = table.readUInt16BE(2);
  const glyphs: number[] = [];

  for (let index = 0; index < count; index++) {
    if (table.readUInt16BE(0) === 1) {
      glyphs.push(table.readUInt16BE(4 + index * 2));
      continue;
    }
    const end = table.readUInt16BE(6 + index * 6);

    for (let glyph = table.readUInt16BE(4 + index * 6); glyph <= end; glyph++) {
      glyphs.push(glyph);
    }
  }

  return glyphs;
}

function read_ligatures(gsub: Buffer): Map<number, Ligature[]> {
  const ligatures = new Map<number, Ligature[]>();
  const lookups = gsub.subarray(gsub.readUInt16BE(8));

  for (let index = 0; index < lookups.readUInt16BE(0); index++) {
    const lookup = lookups.subarray(lookups.readUInt16BE(2 + index * 2));

    for (let sub = 0; sub < lookup.readUInt16BE(4); sub++) {
      let table = lookup.subarray(lookup.readUInt16BE(6 + sub * 2));
      let type = lookup.readUInt16BE(0);

      if (type === 7) {
        type = table.readUInt16BE(2);
        table = table.subarray(table.readUInt32BE(4));
      }
      if (type !== 4) continue;

      read_coverage(table.subarray(table.readUInt16BE(2))).forEach(
        (first, position) => {
          const set = table.subarray(table.readUInt16BE(6 + position * 2));
          const entries = ligatures.get(first) ?? [];

          for (let item = 0; item < set.readUInt16BE(0); item++) {
            const entry = set.subarray(set.readUInt16BE(2 + item * 2));
            const components: number[] = [];

            for (let part = 1; part < entry.readUInt16BE(2); part++) {
              components.push(entry.readUInt16BE(2 + part * 2));
            }
            entries.push({ components, glyph: entry.readUInt16BE(0) });
          }
          ligatures.set(first, entries);
        },
      );
    }
  }

  return ligatures;
}

function read_color_glyphs(colr: Buffer): Set<number> {
  const glyphs = new Set<number>();
  const records = colr.subarray(colr.readUInt32BE(4));

  for (let index = 0; index < colr.readUInt16BE(2); index++) {
    if (records.readUInt16BE(index * 6 + 4) > 0) {
      glyphs.add(records.readUInt16BE(index * 6));
    }
  }

  return glyphs;
}

const font_file = readFileSync(
  join(process.cwd(), "public/fonts/Twemoji.woff2"),
);
const tables = read_tables(font_file);
const characters = read_characters(tables.get("cmap")!);
const ligatures = read_ligatures(tables.get("GSUB")!);
const color_glyphs = read_color_glyphs(tables.get("COLR")!);

function shape(emoji: string): number[] {
  const glyphs = Array.from(
    emoji,
    (char) => characters.get(char.codePointAt(0)!) ?? 0,
  );
  const shaped: number[] = [];

  for (let index = 0; index < glyphs.length; index++) {
    const match = ligatures
      .get(glyphs[index])
      ?.find(({ components }) =>
        components.every((glyph, part) => glyphs[index + 1 + part] === glyph),
      );

    shaped.push(match?.glyph ?? glyphs[index]);
    index += match?.components.length ?? 0;
  }

  return shaped.filter((glyph) => glyph !== characters.get(VARIATION_SELECTOR));
}

function is_drawn(emoji: string): boolean {
  const glyphs = shape(emoji);

  return glyphs.length === 1 && color_glyphs.has(glyphs[0]);
}

function describe_emoji(emoji: string): string {
  return Array.from(emoji, (char) => char.codePointAt(0)!.toString(16)).join(
    " ",
  );
}

const picker_emoji = Object.values(emoji_categories).flatMap((category) =>
  category.entries.map((entry) => entry.emoji),
);

describe("emoji font coverage", () => {
  it("draws every picker emoji as one color glyph", () => {
    expect(picker_emoji.length).toBeGreaterThan(1000);
    expect(
      picker_emoji.filter((emoji) => !is_drawn(emoji)).map(describe_emoji),
    ).toEqual([]);
  });

  it("draws every skin tone of every picker emoji that takes one", () => {
    const toned = picker_emoji
      .filter(is_tone_capable)
      .flatMap((emoji) =>
        skin_tones.map((tone) => apply_skin_tone(emoji, tone)),
      );

    expect(toned.length).toBeGreaterThan(500);
    expect(
      toned.filter((emoji) => !is_drawn(emoji)).map(describe_emoji),
    ).toEqual([]);
  });

  it("does not draw an emoji the font has no picture for", () => {
    expect(is_drawn(String.fromCodePoint(0x1fbff))).toBe(false);
    expect(is_drawn(String.fromCodePoint(0x1f98c, 0x1f3fb))).toBe(false);
  });

  it("requests a new address whenever the font file changes", () => {
    const css = readFileSync(
      join(process.cwd(), "src/styles/fonts.css"),
      "utf8",
    );
    const version = createHash("sha256")
      .update(font_file)
      .digest("hex")
      .slice(0, 8);

    expect(css.match(/\/fonts\/Twemoji\.woff2[^']*/g)).toEqual([
      `/fonts/Twemoji.woff2?v=${version}`,
      `/fonts/Twemoji.woff2?v=${version}`,
    ]);
  });
});
