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
type Rgb = [number, number, number];

const NEUTRAL_NAMES =
  /^(?:black|white|gray|grey|darkgray|darkgrey|dimgray|dimgrey|lightgray|lightgrey|silver|gainsboro|whitesmoke|slategray|slategrey|darkslategray|darkslategrey|lightslategray|lightslategrey|windowtext|window|canvas|canvastext)$/;
const MAX_NEUTRAL_CHROMA = 40;
const MAX_PALE_NEUTRAL_CHROMA = 24;
const MAX_FILL_NEUTRAL_CHROMA = 12;
const MIN_PALE_LIGHTNESS = 0.75;
const MIN_PAGE_LIGHTNESS = 0.9;
const MAX_NEUTRAL_SATURATION = 0.2;
const MAX_INK_LIGHTNESS = 0.25;
const MAX_INK_CHROMA = 60;
const MAX_NEUTRAL_OK_CHROMA = 0.06;
const MAX_NEUTRAL_LAB_CHROMA = 20;
const MAX_FILL_OK_CHROMA = 0.02;
const MAX_FILL_LAB_CHROMA = 8;
const TABLE_TAGS = new Set([
  "TABLE",
  "THEAD",
  "TBODY",
  "TFOOT",
  "TR",
  "TD",
  "TH",
]);

function channel_values(value: string): number[] {
  const inner = value.slice(value.indexOf("(") + 1, value.lastIndexOf(")"));

  return inner
    .split("/")[0]
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((part) => {
      const number = parseFloat(part);

      return part.endsWith("%") ? number / 100 : number;
    });
}

function hex_to_rgb(value: string): Rgb | null {
  const match = value.match(/^#([0-9a-f]{3,8})$/);

  if (!match) return null;

  const digits = match[1];
  const full =
    digits.length < 6 ? digits.replace(/./g, (digit) => digit + digit) : digits;

  return [0, 2, 4].map((at) => parseInt(full.slice(at, at + 2), 16)) as Rgb;
}

function hsl_to_rgb(hue: number, saturation: number, light: number): Rgb {
  const amount = saturation * Math.min(light, 1 - light);
  const channel = (offset: number) => {
    const k = (offset + hue / 30) % 12;

    return Math.round(
      255 * (light - amount * Math.max(-1, Math.min(k - 3, 9 - k, 1))),
    );
  };

  return [channel(0), channel(8), channel(4)];
}

function to_rgb(value: string): Rgb | null {
  if (value.startsWith("#")) return hex_to_rgb(value);

  const channels = value.includes("(") ? channel_values(value) : [];

  if (channels.length < 3 || channels.some(Number.isNaN)) return null;
  if (value.startsWith("rgb")) {
    const scale = value.includes("%") ? 255 : 1;

    return channels.slice(0, 3).map((c) => c * scale) as Rgb;
  }
  if (value.startsWith("hsl")) {
    return hsl_to_rgb(channels[0], channels[1], channels[2]);
  }

  return null;
}

function color_value(raw: string): string {
  return raw
    .replace(/!\s*important/i, "")
    .trim()
    .toLowerCase();
}

function is_neutral(raw: string, is_fill: boolean): boolean {
  const value = color_value(raw);
  const max_ok = is_fill ? MAX_FILL_OK_CHROMA : MAX_NEUTRAL_OK_CHROMA;
  const max_lab = is_fill ? MAX_FILL_LAB_CHROMA : MAX_NEUTRAL_LAB_CHROMA;

  if (NEUTRAL_NAMES.test(value)) return true;
  if (value.startsWith("oklch(")) return channel_values(value)[1] <= max_ok;
  if (value.startsWith("lch(")) return channel_values(value)[1] <= max_lab;
  if (value.startsWith("lab(")) {
    const [, a, b] = channel_values(value);

    return Math.hypot(a, b) <= max_lab;
  }

  const rgb = to_rgb(value);

  if (!rgb) return false;

  const high = Math.max(...rgb);
  const low = Math.min(...rgb);
  const chroma = high - low;
  const light = (high + low) / 510;

  if (light <= MAX_INK_LIGHTNESS && chroma <= MAX_INK_CHROMA) return true;
  if (is_fill) return chroma <= MAX_FILL_NEUTRAL_CHROMA;
  if (light >= MIN_PALE_LIGHTNESS) return chroma <= MAX_PALE_NEUTRAL_CHROMA;

  const saturation =
    chroma === 0 ? 0 : chroma / 255 / (1 - Math.abs(2 * light - 1));

  return chroma <= MAX_NEUTRAL_CHROMA || saturation <= MAX_NEUTRAL_SATURATION;
}

export function is_neutral_color(raw: string): boolean {
  return is_neutral(raw, false);
}

function is_page_color(raw: string): boolean {
  const value = color_value(raw);

  if (
    /^(?:transparent|inherit|initial|unset|none|white|window|canvas)$/.test(
      value,
    )
  )
    return true;

  const rgb = to_rgb(value);

  if (!rgb) return false;

  const light = (Math.max(...rgb) + Math.min(...rgb)) / 510;

  return light >= MIN_PAGE_LIGHTNESS && is_neutral(value, true);
}

function declarations_of(el: Element): [string, string][] {
  return (el.getAttribute("style") || "")
    .split(";")
    .map((declaration): [string, string] => {
      const colon = declaration.indexOf(":");

      return colon === -1
        ? ["", ""]
        : [
            declaration.slice(0, colon).trim().toLowerCase(),
            declaration.slice(colon + 1).trim(),
          ];
    })
    .filter(([property]) => property !== "");
}

function write_declarations(el: Element, declarations: [string, string][]) {
  if (declarations.length === 0) {
    el.removeAttribute("style");

    return;
  }

  el.setAttribute(
    "style",
    declarations.map(([property, value]) => `${property}: ${value}`).join("; "),
  );
}

function sits_on_fill(el: Element): boolean {
  for (let node: Element | null = el; node; node = node.parentElement) {
    const attribute = node.getAttribute("bgcolor");
    const fills = declarations_of(node)
      .filter(([property]) => property === "background-color")
      .map(([, value]) => value);

    if (attribute) fills.push(attribute);
    if (fills.some((value) => !is_page_color(value))) return true;
  }

  return false;
}

export function normalize_clipboard_styles(root: HTMLElement): void {
  const elements = Array.from(root.querySelectorAll("*"));

  for (const el of elements) {
    if (TABLE_TAGS.has(el.tagName) || !el.hasAttribute("style")) continue;

    write_declarations(
      el,
      declarations_of(el).filter(
        ([property, value]) =>
          property !== "background-color" || !is_neutral(value, true),
      ),
    );
  }

  for (const el of elements) {
    const on_fill = sits_on_fill(el);
    const kept = declarations_of(el).filter(
      ([property, value]) =>
        property !== "color" || on_fill || !is_neutral_color(value),
    );

    if (
      el.tagName === "P" &&
      !kept.some(([property]) => property.startsWith("margin"))
    ) {
      kept.push(["margin", "0"]);
    }

    write_declarations(el, kept);
  }
}
