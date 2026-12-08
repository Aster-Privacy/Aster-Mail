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
export const AVATAR_COLORS = [
  "#1565c0",
  "#c62828",
  "#2e7d32",
  "#b45309",
  "#7b1fa2",
  "#ad1457",
  "#c2149f",
  "#512da8",
  "#bf360c",
  "#00796b",
  "#303f9f",
  "#827717",
  "#5d4037",
  "#0277bd",
  "#33691e",
  "#a16207",
] as const;

const AVATAR_TRIM_CODE_UNITS = new Set([
  0x0009, 0x000a, 0x000b, 0x000c, 0x000d, 0x0020, 0x0085, 0x00a0, 0x1680,
  0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005, 0x2006, 0x2007, 0x2008,
  0x2009, 0x200a, 0x2028, 0x2029, 0x202f, 0x205f, 0x3000, 0xfeff,
]);

const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;
const UINT32_RANGE = 4294967296;

const utf8_encoder = new TextEncoder();

export function normalize_avatar_input(value?: string | null): string {
  if (!value) return "";

  let start = 0;
  let end = value.length;

  while (start < end && AVATAR_TRIM_CODE_UNITS.has(value.charCodeAt(start))) {
    start++;
  }
  while (end > start && AVATAR_TRIM_CODE_UNITS.has(value.charCodeAt(end - 1))) {
    end--;
  }

  let result = "";

  for (let i = start; i < end; i++) {
    const unit = value.charCodeAt(i);

    result +=
      unit >= 0x41 && unit <= 0x5a
        ? String.fromCharCode(unit + 0x20)
        : value[i];
  }

  return result;
}

export function get_avatar_key(
  email?: string | null,
  name?: string | null,
): string {
  const normalized_email = normalize_avatar_input(email);

  if (normalized_email) return normalized_email;

  return normalize_avatar_input(name) || "?";
}

export function avatar_hash(key: string): number {
  let hash = FNV_OFFSET_BASIS;

  for (const byte of utf8_encoder.encode(key)) {
    hash = Math.imul(hash ^ byte, FNV_PRIME) >>> 0;
  }

  return hash >>> 0;
}

export function get_avatar_color_index(key: string): number {
  return Math.floor((avatar_hash(key) * AVATAR_COLORS.length) / UINT32_RANGE);
}

export function get_avatar_color(key: string): string {
  return AVATAR_COLORS[get_avatar_color_index(key)];
}

function to_linear(channel: number): number {
  return channel <= 0.03928
    ? channel / 12.92
    : Math.pow((channel + 0.055) / 1.055, 2.4);
}

const AVATAR_LUMINANCE_CROSSOVER = 0.55;

function get_relative_luminance(hex: string): number | null {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;

  if (full.length !== 6 || /[^0-9a-fA-F]/.test(full)) return null;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  return 0.2126 * to_linear(r) + 0.7152 * to_linear(g) + 0.0722 * to_linear(b);
}

export function get_contrast_text(hex: string): "#ffffff" | "#111827" {
  const luminance = get_relative_luminance(hex);

  if (luminance === null) return "#ffffff";

  return luminance > AVATAR_LUMINANCE_CROSSOVER ? "#111827" : "#ffffff";
}

export function css_color_to_hex(color: string): string | null {
  const value = color.trim();

  if (value.startsWith("#")) return value;

  const channels = value.match(/-?\d*\.?\d+%?/g);

  if (!channels || channels.length < 3) return null;

  const [r, g, b] = channels.slice(0, 3).map((channel) => {
    const parsed = Number.parseFloat(channel);

    if (!Number.isFinite(parsed)) return 0;

    return Math.min(
      255,
      Math.max(0, channel.endsWith("%") ? (parsed / 100) * 255 : parsed),
    );
  });

  const to_hex = (channel: number) =>
    Math.round(channel).toString(16).padStart(2, "0");

  return `#${to_hex(r)}${to_hex(g)}${to_hex(b)}`;
}
