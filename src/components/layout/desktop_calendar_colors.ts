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

export type EventColorName =
  | "red"
  | "orange"
  | "yellow"
  | "green"
  | "teal"
  | "blue"
  | "purple"
  | "pink"
  | "brown"
  | "gray";

const EVENT_COLOR_FILLS: Record<
  EventColorName,
  { hex: string; fill: string; dark_fill: string }
> = {
  red: { hex: "#ef4444", fill: "#c9453c", dark_fill: "#ec5f55" },
  orange: { hex: "#f97316", fill: "#e8935a", dark_fill: "#f58a4b" },
  yellow: { hex: "#eab308", fill: "#e9bd55", dark_fill: "#edb93f" },
  green: { hex: "#22c55e", fill: "#2f7d54", dark_fill: "#35a26c" },
  teal: { hex: "#14b8a6", fill: "#2c7a80", dark_fill: "#27a0a8" },
  blue: { hex: "#3b82f6", fill: "#3d63c9", dark_fill: "#5b82f5" },
  purple: { hex: "#a855f7", fill: "#7b57b5", dark_fill: "#9b74ea" },
  pink: { hex: "#ec4899", fill: "#b94a78", dark_fill: "#e0629a" },
  brown: { hex: "#8d5a3b", fill: "#8d5e33", dark_fill: "#b5804e" },
  gray: { hex: "#9aa0a6", fill: "#8e95a3", dark_fill: "#9aa1ae" },
};

const LEGACY_EVENT_COLORS: Record<string, EventColorName> = {
  rose: "red",
  amber: "orange",
  lime: "green",
  emerald: "green",
  cyan: "teal",
  sky: "blue",
  indigo: "blue",
  violet: "purple",
  fuchsia: "purple",
  slate: "gray",
  "#c62f2f": "red",
  "#f08a24": "orange",
  "#f2c218": "yellow",
  "#2e7d43": "green",
  "#0b7a8c": "teal",
  "#3c62d6": "blue",
  "#8642ad": "purple",
  "#b8237a": "pink",
  "#86501f": "brown",
  grey: "gray",
  "#c4392f": "red",
  "#f43f5e": "red",
  "#b23651": "red",
  "#be123c": "red",
  "#b4521f": "orange",
  "#f59e0b": "orange",
  "#9a5d10": "orange",
  "#b45309": "orange",
  "#c2410c": "orange",
  "#836a12": "yellow",
  "#84cc16": "green",
  "#5a7a22": "green",
  "#10b981": "green",
  "#14775c": "green",
  "#15803d": "green",
  "#0b8043": "green",
  "#3f51b5": "blue",
  "#8e24aa": "purple",
  "#f4511e": "red",
  "#d50000": "red",
  "#14737c": "teal",
  "#06b6d4": "teal",
  "#13708f": "teal",
  "#0f766e": "teal",
  "#0ea5e9": "blue",
  "#2b69ad": "blue",
  "#0369a1": "blue",
  "#039be5": "blue",
  "#6366f1": "blue",
  "#5249c4": "blue",
  "#2563eb": "blue",
  "#1d4ed8": "blue",
  "#8b5cf6": "purple",
  "#6d4bc4": "purple",
  "#d946ef": "purple",
  "#a33d9a": "purple",
  "#b53a70": "pink",
  "#be185d": "pink",
  "#d81b60": "pink",
  "#64748b": "gray",
  "#56606e": "gray",
  "#475569": "gray",
};

const READABLE_INK_LIGHT = "#ffffff";

const READABLE_INK_DARK = "#111827";

function expand_hex(color: string): string | null {
  const value = color.trim().toLowerCase();

  if (/^#[0-9a-f]{3,4}$/.test(value)) {
    return `#${value
      .slice(1, 4)
      .split("")
      .map((digit) => digit + digit)
      .join("")}`;
  }

  if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(value)) {
    return value.slice(0, 7);
  }

  return null;
}

function color_name_of(value: string): EventColorName | null {
  for (const [name, entry] of Object.entries(EVENT_COLOR_FILLS)) {
    if (entry.hex === value || entry.fill === value || name === value) {
      return name as EventColorName;
    }
  }

  return LEGACY_EVENT_COLORS[value] ?? null;
}

export function event_fill_color(color: string, is_dark = false): string {
  if (color.startsWith("var(")) {
    return color;
  }

  const hex = expand_hex(color);

  if (hex === null) {
    return color;
  }

  const name = color_name_of(hex);

  if (name === null) return hex;

  return is_dark
    ? EVENT_COLOR_FILLS[name].dark_fill
    : EVENT_COLOR_FILLS[name].fill;
}

function relative_luminance(hex: string): number {
  const to_linear = (offset: number) => {
    const scaled = parseInt(hex.slice(offset, offset + 2), 16) / 255;

    return scaled <= 0.04045
      ? scaled / 12.92
      : Math.pow((scaled + 0.055) / 1.055, 2.4);
  };

  return 0.2126 * to_linear(1) + 0.7152 * to_linear(3) + 0.0722 * to_linear(5);
}

export function event_ink_color(fill: string): string {
  const hex = expand_hex(fill);

  if (hex === null) {
    return "var(--accent-color-foreground, #ffffff)";
  }

  const luminance = relative_luminance(hex);
  const light_ratio = 1.05 / (luminance + 0.05);
  const dark_ratio =
    (luminance + 0.05) / (relative_luminance(READABLE_INK_DARK) + 0.05);

  return dark_ratio > light_ratio ? READABLE_INK_DARK : READABLE_INK_LIGHT;
}
