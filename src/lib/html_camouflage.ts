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
const CAMOUFLAGE_SCAN_LIMIT = 200_000;
const NON_CONTENT_SELECTOR = "script, style, template, head, title, noscript";
const COLOR_RE = /(?:^|;)\s*color\s*:\s*([^;!]+)/i;
const BACKGROUND_RE = /(?:^|;)\s*background(?:-color)?\s*:\s*([^;!]+)/i;
const RULE_RE = /([^{}@]+)\{([^{}]*)\}/g;
const INVISIBLE_RE = /[\s​-‍﻿]/g;

function normalize_paint(raw: string | null | undefined): string | null {
  if (!raw) return null;

  const value = raw.trim().toLowerCase();
  const hex = /#([0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-f])/.exec(value);

  if (hex) {
    const digits = hex[1];

    return (
      "#" +
      (digits.length === 3
        ? digits
            .split("")
            .map((c) => c + c)
            .join("")
        : digits)
    );
  }

  const rgb = /rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/.exec(value);

  if (rgb) {
    return (
      "#" +
      [rgb[1], rgb[2], rgb[3]]
        .map((n) => Math.min(255, Number(n)).toString(16).padStart(2, "0"))
        .join("")
    );
  }

  const name = value.split(/\s/)[0];

  if (name === "white") return "#ffffff";
  if (name === "black") return "#000000";
  if (name === "transparent") return "transparent";

  return null;
}

function sheet_paints(
  doc: Document,
  property: RegExp,
): Map<Element, string> {
  const painted = new Map<Element, string>();
  const css = Array.from(doc.querySelectorAll("style"))
    .map((el) => el.textContent ?? "")
    .join(" ")
    .replace(/\/\*[\s\S]*?\*\//g, "");

  for (const rule of css.matchAll(RULE_RE)) {
    const paint = normalize_paint(property.exec(rule[2])?.[1]);

    if (!paint) continue;

    for (const part of rule[1].split(",")) {
      try {
        doc.querySelectorAll(part.trim()).forEach((el) => painted.set(el, paint));
      } catch {
        continue;
      }
    }
  }

  return painted;
}

function nearest_paint(
  start: Element | null,
  property: RegExp,
  sheet: Map<Element, string>,
  attribute?: string,
): string | null {
  let el = start;

  while (el) {
    const inline = normalize_paint(property.exec(el.getAttribute("style") ?? "")?.[1]);
    const attr = attribute ? normalize_paint(el.getAttribute(attribute)) : null;
    const found = inline ?? sheet.get(el) ?? attr;

    if (found) return found;
    el = el.parentElement;
  }

  return null;
}

export function html_text_is_camouflaged(html: string | undefined): boolean {
  if (!html || html.length > CAMOUFLAGE_SCAN_LIMIT) return false;

  try {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const colors = sheet_paints(doc, COLOR_RE);
    const backgrounds = sheet_paints(doc, BACKGROUND_RE);

    if (doc.body.querySelector("svg, video, canvas, picture")) return false;

    const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
    let seen = 0;

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;

      if (!parent || parent.closest(NON_CONTENT_SELECTOR)) continue;
      if ((node.textContent ?? "").replace(INVISIBLE_RE, "") === "") continue;

      seen += 1;

      const color = nearest_paint(parent, COLOR_RE, colors);
      const background = nearest_paint(parent, BACKGROUND_RE, backgrounds, "bgcolor");

      if (color !== "transparent" && (color === null || color !== background)) {
        return false;
      }
    }

    return seen > 0;
  } catch {
    return false;
  }
}
