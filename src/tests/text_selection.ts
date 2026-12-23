//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const flat_css = readFileSync(
  resolve(process.cwd(), "src/styles/globals.css"),
  "utf8",
)
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/\s+/g, " ");

function selectors_with(marker: string, declaration: string): string {
  const rule = flat_css
    .split("}")
    .find((part) => part.includes(marker) && part.includes(declaration));

  if (!rule) throw new Error(`no rule for ${marker}`);

  return rule.slice(rule.lastIndexOf("}") + 1, rule.lastIndexOf("{")).trim();
}

const blocked = selectors_with("summary, label,", "user-select: none");
const allowed = selectors_with("[data-selectable] *", "user-select: text");

export function is_text_selectable(target: Element): boolean {
  let element: Element | null = target;

  while (element) {
    if (element.classList.contains("select-text")) return true;
    if (element.classList.contains("select-none")) return false;
    if (element.matches(allowed)) return true;
    if (element.matches(blocked)) return false;
    element = element.parentElement;
  }

  return true;
}

export function element_with_text(root: ParentNode, text: string): Element {
  const found = Array.from(root.querySelectorAll("*")).find(
    (element) =>
      element.childElementCount === 0 && element.textContent === text,
  );

  if (!found) throw new Error(`no element with ${text}`);

  return found;
}
