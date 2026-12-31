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
import { parse_markup } from "./cid_resolver";
import { lift_data_images } from "./data_image_lift";

const SLOT_PREFIX = "data-aster-slot-";

const CID_ATTRIBUTES = new Set([
  "src",
  "srcset",
  "background",
  "poster",
  "style",
]);

const PATCHABLE_ATTRIBUTES = new Set(["src", "srcset", "background", "poster"]);

const BLOB_CANDIDATE = /^\s*blob:[^\s,"']+(?:\s+[\d.]+[wx])?\s*$/i;

const CID_URL = /cid:[^"')\s,]+/gi;

const BLOB_URL = /blob:[^"')\s,]+/gi;

export interface CidImagePatch {
  slot: number;
  attributes: [string, string][];
}

export interface CidImagePlan {
  slot_attribute: string;
  patches: CidImagePatch[];
}

function blanked(value: string, pattern: RegExp): string {
  return value.replace(pattern, "\u0000");
}

function has_cid_url(element: Element): boolean {
  return Array.from(element.attributes).some(
    ({ name, value }) =>
      CID_ATTRIBUTES.has(name) && value.toLowerCase().includes("cid:"),
  );
}

function has_cid_stylesheet(element: Element): boolean {
  return (
    element.localName === "style" && /cid:/i.test(element.textContent ?? "")
  );
}

function element_patch(
  before: Element,
  after: Element,
): [string, string][] | null {
  const attributes: [string, string][] = [];

  for (const { name, value } of Array.from(before.attributes)) {
    const next = after.getAttribute(name);

    if (next === null || next === value || /cid:/i.test(next)) continue;
    if (!PATCHABLE_ATTRIBUTES.has(name)) return null;
    if (!next.split(",").every((part) => BLOB_CANDIDATE.test(part))) {
      return null;
    }

    attributes.push([name, next]);
  }

  return attributes;
}

export function plan_cid_image_patch(
  shown: string,
  resolved: string,
  slot_attribute: string,
): CidImagePlan | null {
  if (typeof DOMParser === "undefined" || !/cid:/i.test(shown)) return null;

  const shown_images = lift_data_images(shown);
  const resolved_images = lift_data_images(resolved);
  const before = parse_markup(shown_images.html);
  const after = parse_markup(resolved_images.html);

  if (before.elements.length !== after.elements.length) return null;
  if (before.elements.some(has_cid_stylesheet)) return null;

  const before_shape = shown_images.restore(
    blanked(before.serialize(), CID_URL),
  );
  const after_shape = resolved_images.restore(
    blanked(blanked(after.serialize(), BLOB_URL), CID_URL),
  );

  if (before_shape !== after_shape) return null;

  const patches: CidImagePatch[] = [];
  let slot = 0;

  for (let index = 0; index < before.elements.length; index += 1) {
    const element = before.elements[index];

    if (!has_cid_url(element)) continue;

    const attributes = element_patch(element, after.elements[index]);

    if (attributes === null) return null;
    if (attributes.length > 0) patches.push({ slot, attributes });
    slot += 1;
  }

  return { slot_attribute, patches };
}

export function new_slot_attribute(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));

  return (
    SLOT_PREFIX +
    Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("")
  );
}

export function mark_cid_slots(html: string, slot_attribute: string): string {
  if (typeof document === "undefined" || !/cid:/i.test(html)) return html;

  const lifted = lift_data_images(html);
  const markup = parse_markup(lifted.html);
  const slots = markup.elements.filter(has_cid_url);

  if (slots.length === 0) return html;

  slots.forEach((element, slot) =>
    element.setAttribute(slot_attribute, String(slot)),
  );

  return lifted.restore(markup.serialize());
}

export function apply_cid_image_patch(
  doc: Document,
  plan: CidImagePlan,
  on_image_settled: () => void,
): void {
  for (const element of Array.from(
    doc.querySelectorAll(`[${plan.slot_attribute}]`),
  )) {
    element.removeAttribute("data-cid-pending");
  }

  for (const { slot, attributes } of plan.patches) {
    const element = doc.querySelector(`[${plan.slot_attribute}="${slot}"]`);

    if (!element) continue;

    element.addEventListener("load", on_image_settled, { once: true });
    element.addEventListener("error", on_image_settled, { once: true });

    for (const [name, value] of attributes) element.setAttribute(name, value);
  }
}
