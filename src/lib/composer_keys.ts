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

import type { KeyboardEvent as ReactKeyboardEvent } from "react";

import { MAIL_EVENTS } from "@/hooks/mail_events";
import { has_open_overlay_layer } from "@/lib/overlay_layer_stack";

export const COMPOSE_ROOT_SELECTOR = "[data-compose-root]";
export const COMPOSE_BODY_SELECTOR = "[data-compose-editor]";

const FIELD_STOPS = ["to", "cc", "bcc", "subject"];

const TABBABLE_SELECTOR =
  'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"], [contenteditable=""]';

function is_hidden(element: HTMLElement): boolean {
  let node: HTMLElement | null = element;

  while (node) {
    if (node.hasAttribute("inert") || node.hidden) return true;
    const style = window.getComputedStyle(node);

    if (style.display === "none" || style.visibility === "hidden") return true;
    node = node.parentElement;
  }

  return false;
}

function is_tabbable(element: HTMLElement): boolean {
  if (element.getAttribute("tabindex") === "-1") return false;
  if (element.matches(":disabled")) return false;
  if (element.matches('input[type="hidden"], input[type="file"]')) return false;

  return !is_hidden(element);
}

function tabbable_within(container: ParentNode): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(TABBABLE_SELECTOR),
  ).filter(is_tabbable);
}

function precedes(first: Node, second: Node): boolean {
  return !!(
    first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING
  );
}

export function composer_tab_sequence(root: HTMLElement): HTMLElement[] {
  const all = tabbable_within(root);
  const find = (selector: string) =>
    all.find((element) => element.matches(selector));
  const fields = FIELD_STOPS.map((stop) =>
    find(`[data-compose-tab="${stop}"]`),
  );
  const body = find(COMPOSE_BODY_SELECTOR);
  const send = find('[data-compose-tab="send"]');
  const primary = [...fields, body, send].filter(
    (element): element is HTMLElement => !!element,
  );

  if (primary.length === 0) return all;

  const others = all.filter((element) => !primary.includes(element));
  const first_field = fields.find((element) => !!element) ?? body;
  const leading = others.filter(
    (element) => !!first_field && precedes(element, first_field),
  );
  const field_extras = others.filter(
    (element) =>
      !leading.includes(element) && !!body && precedes(element, body),
  );
  const trailing = others.filter(
    (element) => !leading.includes(element) && !field_extras.includes(element),
  );

  return [...leading, ...primary, ...field_extras, ...trailing];
}

function neighbor_outside(
  root: HTMLElement,
  backwards: boolean,
): HTMLElement | undefined {
  const outside = tabbable_within(document).filter(
    (element) => !root.contains(element),
  );

  return backwards
    ? outside.filter((element) => precedes(element, root)).pop()
    : outside.find((element) => precedes(root, element));
}

function move_focus(
  root: HTMLElement,
  target: HTMLElement,
  backwards: boolean,
): boolean {
  const sequence = composer_tab_sequence(root);
  const index = sequence.indexOf(target);

  if (index < 0) return false;

  const next =
    sequence[index + (backwards ? -1 : 1)] ?? neighbor_outside(root, backwards);

  if (!next) return false;

  next.focus();

  return true;
}

function query(root: HTMLElement, selector: string): HTMLElement | null {
  return (
    Array.from(root.querySelectorAll<HTMLElement>(selector)).find(
      (element) => !element.matches(":disabled") && !is_hidden(element),
    ) ?? null
  );
}

function click_action(root: HTMLElement, action: string): boolean {
  const element = query(root, `[data-compose-action~="${action}"]`);
  const control = element?.matches("button")
    ? element
    : (element?.querySelector("button") ?? element);

  control?.click();

  return !!element;
}

function focus_stop(root: HTMLElement, stop: string): boolean {
  const element = query(root, `[data-compose-tab="${stop}"]`);

  element?.focus();

  return !!element;
}

function reveal_and_focus(
  root: HTMLElement,
  stop: string,
  action: string,
): void {
  if (focus_stop(root, stop)) return;
  if (!click_action(root, action)) return;

  window.setTimeout(() => focus_stop(root, stop), 0);
}

function run_shortcut(
  root: HTMLElement,
  target: HTMLElement,
  key: string,
  has_shift: boolean,
): boolean {
  if (key === "enter") {
    if (has_shift) return click_action(root, "schedule");

    window.setTimeout(
      () => query(root, '[data-compose-tab="send"]')?.click(),
      0,
    );

    return true;
  }

  if (!has_shift) {
    if (key === "s") {
      window.dispatchEvent(new CustomEvent(MAIL_EVENTS.FLUSH_DRAFTS));

      return true;
    }

    if (key === "k" && target.closest(COMPOSE_BODY_SELECTOR)) {
      return click_action(root, "link");
    }

    return false;
  }

  switch (key) {
    case "c":
      reveal_and_focus(root, "cc", "show_cc");

      return true;
    case "b":
      reveal_and_focus(root, "bcc", "show_bcc");

      return true;
    case "f": {
      const sender = query(root, "[data-compose-from] button[aria-haspopup]");

      sender?.focus();

      return !!sender;
    }
    case "o":
      return focus_stop(root, "to");
    case "s":
      reveal_and_focus(root, "subject", "edit_subject");

      return true;
    case "a":
      return click_action(root, "attach");
    case "m":
      return click_action(root, "minimize");
    default:
      return false;
  }
}

export function handle_composer_key(
  e: ReactKeyboardEvent<HTMLElement>,
  on_close?: () => void,
): void {
  const root = e.currentTarget;
  const target = e.target;

  if (e.nativeEvent.defaultPrevented || e.nativeEvent.isComposing) return;
  if (!(target instanceof HTMLElement) || !root.contains(target)) return;

  const has_cmd = e.metaKey || e.ctrlKey;

  if (e.altKey) return;

  if (e["key"] === "Tab") {
    if (!has_cmd && move_focus(root, target, e.shiftKey)) e.preventDefault();

    return;
  }

  if (e["key"] === "Escape") {
    if (has_cmd || e.shiftKey || e.repeat || has_open_overlay_layer()) return;
    const closed = click_action(root, "close");

    if (closed || on_close) {
      if (!closed) on_close?.();
      e.preventDefault();
      e.stopPropagation();
    }

    return;
  }

  if (!has_cmd) return;

  const key = e["key"].toLowerCase();

  if (e.repeat) {
    if (key === "s" || key === "enter") e.preventDefault();

    return;
  }

  if (run_shortcut(root, target, key, e.shiftKey)) {
    e.preventDefault();
    e.stopPropagation();
  }
}
