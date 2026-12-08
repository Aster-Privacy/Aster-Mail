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
import { describe, it, expect } from "vitest";

import {
  AVATAR_COLORS,
  avatar_hash,
  get_avatar_color,
  get_avatar_color_index,
  get_avatar_key,
  get_contrast_text,
  normalize_avatar_input,
} from "./avatar_color";

function channel_to_linear(channel: number): number {
  return channel <= 0.03928
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4);
}

function contrast_with_white(hex: string): number {
  const value = parseInt(hex.slice(1), 16);
  const luminance =
    0.2126 * channel_to_linear(((value >> 16) & 255) / 255) +
    0.7152 * channel_to_linear(((value >> 8) & 255) / 255) +
    0.0722 * channel_to_linear((value & 255) / 255);

  return 1.05 / (luminance + 0.05);
}

import { PROFILE_COLORS } from "@/constants/profile";

describe("get_contrast_text", () => {
  it("returns white initials on every pickable profile color", () => {
    for (const color of PROFILE_COLORS) {
      expect(get_contrast_text(color)).toBe("#ffffff");
    }
  });

  it("returns dark text on a light background", () => {
    expect(get_contrast_text("#ffffff")).toBe("#111827");
    expect(get_contrast_text("#fff")).toBe("#111827");
    expect(get_contrast_text("#fde047")).toBe("#111827");
  });

  it("returns white text on a dark background", () => {
    expect(get_contrast_text("#000000")).toBe("#ffffff");
    expect(get_contrast_text("#1e3a5f")).toBe("#ffffff");
  });

  it("falls back to white for malformed input", () => {
    expect(get_contrast_text("")).toBe("#ffffff");
    expect(get_contrast_text("#zzzzzz")).toBe("#ffffff");
    expect(get_contrast_text("nonsense")).toBe("#ffffff");
  });
});

describe("get_avatar_color", () => {
  it("is deterministic for the same identifier", () => {
    expect(get_avatar_color("alice@example.com")).toBe(
      get_avatar_color("alice@example.com"),
    );
  });

  it("always returns a 6-digit hex color", () => {
    for (const id of ["a", "bob@aster.cx", "李雷", "🎉", ""]) {
      expect(get_avatar_color(id)).toMatch(/^#[0-9a-f]{6}$/);
    }
  });
});

const SHARED_AVATAR_VECTORS: [string, string, string, number, number][] = [
  ["alice@example.com", "", "alice@example.com", 0x94a4b546, 9],
  ["Alice@Example.COM", "Alice", "alice@example.com", 0x94a4b546, 9],
  ["  alice@example.com\u{a}", "", "alice@example.com", 0x94a4b546, 9],
  [
    "\u{a0}alice@example.com\u{feff}",
    "Alice",
    "alice@example.com",
    0x94a4b546,
    9,
  ],
  ["\u{9}alice@EXAMPLE.com\u{3000}", "", "alice@example.com", 0x94a4b546, 9],
  ["bob@astermail.org", "Bob", "bob@astermail.org", 0x9b9ce9e8, 9],
  ["qa@astermail.org", "", "qa@astermail.org", 0x86be960f, 8],
  ["zoe@example.com", "Zoe", "zoe@example.com", 0x1779ab94, 1],
  ["sher@aster.cx", "", "sher@aster.cx", 0x356e6e57, 3],
  ["noreply@astermail.org", "Aster", "noreply@astermail.org", 0x61c21c2a, 6],
  [
    "john.doe+newsletter@sub.example.co.uk",
    "",
    "john.doe+newsletter@sub.example.co.uk",
    0x8774bf94,
    8,
  ],
  ["user_name-99@domain.io", "", "user_name-99@domain.io", 0x37af5647, 3],
  ["", "Maya Chen", "maya chen", 0x60b951f7, 6],
  ["   ", "  MAYA CHEN ", "maya chen", 0x60b951f7, 6],
  ["", "", "?", 0x3a0cb08e, 3],
  ["\u{9}", " ", "?", 0x3a0cb08e, 3],
  ["", "\u{674e}\u{96f7}", "\u{674e}\u{96f7}", 0x34eb561f, 3],
  [
    "\u{674e}\u{96f7}@\u{4f8b}\u{5b50}.\u{4e2d}\u{56fd}",
    "",
    "\u{674e}\u{96f7}@\u{4f8b}\u{5b50}.\u{4e2d}\u{56fd}",
    0x91f72cfa,
    9,
  ],
  ["", "Jos\u{e9} \u{c1}lvarez", "jos\u{e9} \u{c1}lvarez", 0xe5e94f8b, 14],
  [
    "\u{d6}D\u{d6}@example.com",
    "",
    "\u{d6}d\u{d6}@example.com",
    0xab036ed8,
    10,
  ],
  [
    "\u{130}stanbul@example.com",
    "",
    "\u{130}stanbul@example.com",
    0xa0e7939d,
    10,
  ],
  ["\u{200b}zero@width.com", "", "\u{200b}zero@width.com", 0xb46880e5, 11],
  ["", "\u{1f389}", "\u{1f389}", 0x70d77d09, 7],
  [
    "",
    "\u{1f469}\u{200d}\u{1f469}\u{200d}\u{1f467}\u{200d}\u{1f466} family",
    "\u{1f469}\u{200d}\u{1f469}\u{200d}\u{1f467}\u{200d}\u{1f466} family",
    0xbba8ec0d,
    11,
  ],
  ["x".repeat(1000), "", "x".repeat(1000), 0x07d18165, 0],
  ["\u{1f600}".repeat(300), "Smile", "\u{1f600}".repeat(300), 0x5eae22a5, 5],
];

const EXPECTED_PALETTE = [
  "#1565c0",
  "#c62828",
  "#2e7d32",
  "#b45309",
  "#7b1fa2",
  "#ad1457",
  "#00838f",
  "#512da8",
  "#bf360c",
  "#00796b",
  "#303f9f",
  "#827717",
  "#5d4037",
  "#0277bd",
  "#33691e",
  "#a16207",
];

const GOLDEN_CONTRAST: [string, string][] = [
  ["#1e88e5", "#ffffff"],
  ["#e53935", "#ffffff"],
  ["#43a047", "#ffffff"],
  ["#fb8c00", "#ffffff"],
  ["#8e24aa", "#ffffff"],
  ["#d81b60", "#ffffff"],
  ["#00acc1", "#ffffff"],
  ["#5e35b1", "#ffffff"],
  ["#f4511e", "#ffffff"],
  ["#00897b", "#ffffff"],
  ["#3949ab", "#ffffff"],
  ["#c0ca33", "#ffffff"],
  ["#6d4c41", "#ffffff"],
  ["#039be5", "#ffffff"],
  ["#7cb342", "#ffffff"],
  ["#ff6f00", "#ffffff"],
  ["#3b82f6", "#ffffff"],
  ["#8b5cf6", "#ffffff"],
  ["#ec4899", "#ffffff"],
  ["#ef4444", "#ffffff"],
  ["#f97316", "#ffffff"],
  ["#22c55e", "#ffffff"],
  ["#14b8a6", "#ffffff"],
  ["#6b7280", "#ffffff"],
  ["#ffffff", "#111827"],
  ["#fff", "#111827"],
  ["#FFF", "#111827"],
  ["#000000", "#ffffff"],
  ["#000", "#ffffff"],
  ["#fde047", "#111827"],
  ["#FDE047", "#111827"],
  ["#1e3a5f", "#ffffff"],
  ["#e5e7eb", "#111827"],
  ["#9ca3af", "#ffffff"],
  ["3b82f6", "#ffffff"],
  ["fde047", "#111827"],
  ["#abc", "#ffffff"],
  ["#c8cb04", "#ffffff"],
  ["#75dc0e", "#111827"],
];

describe("avatar golden vectors", () => {
  it("uses the shared palette in its fixed order", () => {
    expect([...AVATAR_COLORS]).toEqual(EXPECTED_PALETTE);
  });

  it("keeps white initials at 4.5:1 or better on every swatch", () => {
    for (const color of AVATAR_COLORS) {
      expect(get_contrast_text(color)).toBe("#ffffff");
      expect(contrast_with_white(color)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(SHARED_AVATAR_VECTORS)(
    "maps email %j and name %j",
    (email, name, key, hash, index) => {
      expect(get_avatar_key(email, name)).toBe(key);
      expect(avatar_hash(key)).toBe(hash);
      expect(get_avatar_color_index(key)).toBe(index);
      expect(get_avatar_color(get_avatar_key(email, name))).toBe(
        AVATAR_COLORS[index],
      );
    },
  );

  it("matches the published FNV-1a 32-bit reference values", () => {
    expect(avatar_hash("")).toBe(0x811c9dc5);
    expect(avatar_hash("a")).toBe(0xe40c292c);
    expect(avatar_hash("foobar")).toBe(0xbf9cf968);
  });

  it("keeps the index in range for edge-case input", () => {
    const inputs = [
      "",
      "\u{d800}",
      "\u{dfff}x",
      "\u{0}",
      "\u{1f600}".repeat(5000),
      "a".repeat(100000),
    ];

    for (const input of inputs) {
      const index = get_avatar_color_index(input);

      expect(Number.isInteger(index)).toBe(true);
      expect(index).toBeGreaterThanOrEqual(0);
      expect(index).toBeLessThan(AVATAR_COLORS.length);
    }
  });

  it("normalizes only surrounding whitespace and ASCII case", () => {
    expect(normalize_avatar_input("  MiXeD@Case.ORG \n")).toBe(
      "mixed@case.org",
    );
    expect(normalize_avatar_input("\u{200b}a")).toBe("\u{200b}a");
    expect(normalize_avatar_input("\u{c9}LODIE")).toBe("\u{c9}lodie");
    expect(normalize_avatar_input(undefined)).toBe("");
    expect(normalize_avatar_input(null)).toBe("");
  });

  it.each(GOLDEN_CONTRAST)("picks text for %j as %j", (hex, text) => {
    expect(get_contrast_text(hex)).toBe(text);
  });
});
