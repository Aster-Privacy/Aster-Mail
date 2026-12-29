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
import type { ShortcutActionId } from "@/constants/keyboard_shortcuts";

import { useCallback, useEffect, useRef } from "react";

import {
  COMPOSE_BODY_SELECTOR,
  COMPOSE_ROOT_SELECTOR,
} from "@/lib/composer_keys";
import { is_list_selection_context } from "@/lib/multi_click_selection";
import { has_open_overlay_layer } from "@/lib/overlay_layer_stack";
import { is_scroll_key, scroll_with_key } from "@/lib/scroll_keys";

export type KeyboardShortcutHandler = () => void;

export type KeyboardShortcutHandlers = {
  [K in `on_${ShortcutActionId}`]?: KeyboardShortcutHandler;
};

export interface UseKeyboardShortcutsConfig {
  is_any_modal_open: boolean;
  has_focused_email: boolean;
  has_viewed_email: boolean;
  handlers: KeyboardShortcutHandlers;
  enabled?: boolean;
  disable_on_touch?: boolean;
  navigation_throttle_ms?: number;
}

const EDITABLE_INPUT_TYPES = new Set([
  "text",
  "password",
  "email",
  "number",
  "search",
  "tel",
  "url",
  "date",
  "datetime-local",
  "month",
  "week",
  "time",
]);

const EDITABLE_ROLES = new Set([
  "textbox",
  "searchbox",
  "combobox",
  "spinbutton",
]);

function get_active_element(
  root: Document | ShadowRoot = document,
): Element | null {
  const active = root.activeElement;

  if (active?.shadowRoot) {
    return get_active_element(active.shadowRoot) ?? active;
  }

  return active;
}

function is_in_menu(): boolean {
  return Boolean(
    get_active_element()?.closest(
      '[role="menu"], [role="menubar"], [data-radix-menu-content]',
    ),
  );
}

const DISMISSABLE_LAYER_SELECTOR =
  '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [data-radix-popper-content-wrapper]';

function has_open_dismissable_layer(): boolean {
  return document.querySelector(DISMISSABLE_LAYER_SELECTOR) !== null;
}

function is_typing(): boolean {
  const active = get_active_element();

  if (!active) return false;

  const tag_name = active.tagName.toUpperCase();

  if (tag_name === "TEXTAREA") return true;

  if (tag_name === "INPUT") {
    const input = active as HTMLInputElement;
    const input_type = (input.type || "text").toLowerCase();

    return EDITABLE_INPUT_TYPES.has(input_type);
  }

  if (tag_name === "SELECT") return true;

  if (active.getAttribute("contenteditable") === "true") return true;
  if (active.closest("[contenteditable='true']")) return true;

  const role = active.getAttribute("role");

  if (role && EDITABLE_ROLES.has(role)) return true;

  if (active instanceof HTMLElement && active.isContentEditable) return true;

  return false;
}

const ACTIVATABLE_ROLES = new Set([
  "button",
  "link",
  "menuitem",
  "menuitemcheckbox",
  "menuitemradio",
  "option",
  "tab",
  "checkbox",
  "radio",
  "switch",
]);

function is_activatable_focus(): boolean {
  const active = get_active_element();

  if (!active) return false;

  const tag_name = active.tagName.toUpperCase();

  if (tag_name === "BUTTON" || tag_name === "SUMMARY") return true;
  if (tag_name === "A" && active.hasAttribute("href")) return true;

  const role = active.getAttribute("role");

  return !!role && ACTIVATABLE_ROLES.has(role);
}

function get_select_all_region(): HTMLElement | null {
  const active = get_active_element();
  const region_from_focus = active?.closest?.("[data-selectable-region]");

  if (region_from_focus instanceof HTMLElement) return region_from_focus;

  const anchor = window.getSelection()?.anchorNode;
  const anchor_element =
    anchor instanceof HTMLElement ? anchor : anchor?.parentElement;
  const region_from_selection = anchor_element?.closest(
    "[data-selectable-region]",
  );

  return region_from_selection instanceof HTMLElement
    ? region_from_selection
    : null;
}

function select_region_contents(region: HTMLElement): void {
  const selection = window.getSelection();

  if (!selection) return;

  const range = document.createRange();

  range.selectNodeContents(region);
  selection.removeAllRanges();
  selection.addRange(range);
}

function is_touch_device(): boolean {
  if (typeof window === "undefined") return false;

  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
  );
}

const DEFAULT_NAVIGATION_THROTTLE_MS = 50;

export function use_keyboard_shortcuts(
  config: UseKeyboardShortcutsConfig,
): void {
  const {
    is_any_modal_open,
    has_focused_email,
    has_viewed_email,
    handlers,
    enabled = true,
    disable_on_touch = false,
    navigation_throttle_ms = DEFAULT_NAVIGATION_THROTTLE_MS,
  } = config;

  const handlers_ref = useRef(handlers);

  handlers_ref.current = handlers;

  const last_navigation_time_ref = useRef(0);
  const pending_go_ref = useRef(false);
  const pending_go_time_ref = useRef(0);

  const state_ref = useRef({
    is_any_modal_open,
    has_focused_email,
    has_viewed_email,
    enabled,
    disable_on_touch,
    navigation_throttle_ms,
  });

  state_ref.current = {
    is_any_modal_open,
    has_focused_email,
    has_viewed_email,
    enabled,
    disable_on_touch,
    navigation_throttle_ms,
  };

  const handle_keydown = useCallback((e: KeyboardEvent) => {
    const {
      is_any_modal_open: is_modal_prop_open,
      has_focused_email,
      has_viewed_email,
      enabled,
      disable_on_touch,
      navigation_throttle_ms,
    } = state_ref.current;
    const h = handlers_ref.current;

    if (!enabled) return;
    if (disable_on_touch && is_touch_device()) return;

    const key = e.key.toLowerCase();
    const code = e.code;
    const has_cmd = e.metaKey || e.ctrlKey;
    const has_shift = e.shiftKey;
    const has_alt = e.altKey;
    const is_layout_unknown = e.key === "Unidentified" || e.key === "Dead";

    if (has_alt) return;

    const is_any_modal_open = is_modal_prop_open || has_open_overlay_layer();

    const handle = (handler?: () => void, allow_repeat = false) => {
      if (!handler) return false;
      if (e.repeat && !allow_repeat) return false;

      e.preventDefault();
      e.stopPropagation();
      handler();

      return true;
    };

    const handle_throttled = (handler?: () => void) => {
      if (!handler) return false;

      const now = Date.now();
      const elapsed = now - last_navigation_time_ref.current;

      if (elapsed < navigation_throttle_ms) return false;

      last_navigation_time_ref.current = now;
      e.preventDefault();
      e.stopPropagation();
      handler();

      return true;
    };

    const active_element = get_active_element();

    if (has_cmd && key === "k" && !has_shift) {
      if (active_element?.closest(COMPOSE_BODY_SELECTOR)) return;

      handle(h.on_search);

      return;
    }

    if (has_cmd && has_shift && key === "p") {
      handle(h.on_command_palette);

      return;
    }

    if (is_in_menu()) return;

    if (has_cmd && key === "a" && !has_shift) {
      if (e.defaultPrevented) return;
      if (is_typing()) return;

      const region = get_select_all_region();

      if (region) {
        e.preventDefault();
        e.stopPropagation();

        if (e.repeat) return;

        select_region_contents(region);

        return;
      }

      if (is_any_modal_open) return;

      e.preventDefault();
      e.stopPropagation();

      if (e.repeat) return;
      if (has_viewed_email && !is_list_selection_context()) return;

      window.dispatchEvent(new CustomEvent("astermail:keyboard-select-all"));

      return;
    }

    if (is_typing()) return;
    if (is_any_modal_open) return;
    if (active_element?.closest(COMPOSE_ROOT_SELECTOR)) return;

    if (key === "c" && !has_cmd && !has_shift) {
      handle(h.on_compose);

      return;
    }

    const is_question_mark =
      key === "?" || (is_layout_unknown && code === "Slash" && has_shift);

    if (is_question_mark && !has_cmd) {
      handle(h.on_show_shortcuts);

      return;
    }

    if (
      pending_go_ref.current &&
      Date.now() - pending_go_time_ref.current < 1200
    ) {
      pending_go_ref.current = false;

      if (!has_cmd && !has_shift) {
        if (key === "i") return void handle(h.on_go_inbox);
        if (key === "s") return void handle(h.on_go_starred);
        if (key === "t") return void handle(h.on_go_sent);
        if (key === "d") return void handle(h.on_go_drafts);
        if (key === "a") return void handle(h.on_go_all);
      }
    } else {
      pending_go_ref.current = false;
    }

    if (key === "g" && !has_cmd && !has_shift) {
      pending_go_ref.current = true;
      pending_go_time_ref.current = Date.now();
      e.preventDefault();

      return;
    }

    if (key === "j" && !has_cmd && !has_shift) {
      handle_throttled(h.on_next_email);

      return;
    }

    if (key === "k" && !has_cmd && !has_shift) {
      handle_throttled(h.on_prev_email);

      return;
    }

    if ((key === "enter" || key === "o") && !has_cmd && !has_shift) {
      if (key === "enter" && is_activatable_focus()) return;

      if (has_focused_email) {
        handle(h.on_open_email);
      }

      return;
    }

    if (key === "u" && !has_cmd && !has_shift) {
      handle(h.on_close_viewer);

      return;
    }

    const is_slash =
      key === "/" || (is_layout_unknown && code === "Slash" && !has_shift);

    if (is_slash && !has_cmd) {
      handle(h.on_search);

      return;
    }

    const has_email = has_focused_email || has_viewed_email;

    if (key === "l" && has_shift && !has_cmd) {
      handle(h.on_lock_folders);

      return;
    }

    if (!has_email) return;

    if (key === "e" && !has_cmd && !has_shift) {
      handle(h.on_archive);

      return;
    }

    const is_hash =
      key === "#" || (is_layout_unknown && code === "Digit3" && has_shift);

    const is_delete_key = key === "delete" && !has_cmd && !has_shift;

    if ((is_hash && !has_cmd) || is_delete_key) {
      handle(h.on_delete);

      return;
    }

    const is_exclamation =
      key === "!" || (is_layout_unknown && code === "Digit1" && has_shift);

    if (is_exclamation && !has_cmd) {
      handle(h.on_spam);

      return;
    }

    if (key === "s" && !has_cmd && !has_shift) {
      handle(h.on_toggle_star);

      return;
    }

    if (key === "b" && !has_cmd && !has_shift) {
      handle(h.on_snooze);

      return;
    }

    if (key === "l" && !has_cmd && !has_shift) {
      handle(h.on_labels);

      return;
    }

    if (key === "x" && !has_cmd && !has_shift) {
      handle(h.on_select_email);

      return;
    }

    if (key === "i" && has_shift && !has_cmd) {
      handle(h.on_mark_read);

      return;
    }

    if (key === "u" && has_shift && !has_cmd) {
      handle(h.on_mark_unread);

      return;
    }

    if (key === "r" && !has_cmd && !has_shift) {
      if (has_viewed_email) {
        handle(h.on_reply);
      }

      return;
    }

    if (key === "a" && !has_cmd && !has_shift) {
      if (has_viewed_email) {
        handle(h.on_reply_all);
      }

      return;
    }

    if (key === "f" && !has_cmd && !has_shift) {
      if (has_viewed_email) {
        handle(h.on_forward);
      }

      return;
    }
  }, []);

  const handle_escape = useCallback((e: KeyboardEvent) => {
    if (e.key !== "Escape" || e.defaultPrevented || e.repeat) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const {
      is_any_modal_open: is_modal_prop_open,
      has_viewed_email,
      enabled,
      disable_on_touch,
    } = state_ref.current;

    if (!enabled || !has_viewed_email) return;
    if (disable_on_touch && is_touch_device()) return;
    if (is_modal_prop_open || has_open_overlay_layer()) return;
    if (is_in_menu() || is_typing() || has_open_dismissable_layer()) return;

    const handler = handlers_ref.current.on_close_viewer;

    if (!handler) return;

    e.preventDefault();
    handler();
  }, []);

  const last_pointer_ref = useRef<Element | null>(null);

  const handle_scroll_key = useCallback((e: KeyboardEvent) => {
    if (!is_scroll_key(e)) return;

    const { is_any_modal_open: is_modal_prop_open, disable_on_touch } =
      state_ref.current;

    if (disable_on_touch && is_touch_device()) return;
    if (is_modal_prop_open || has_open_overlay_layer()) return;

    const active = get_active_element();
    const last = last_pointer_ref.current;
    const has_focus = active && active !== document.body;
    const origin = has_focus ? active : last?.isConnected ? last : null;

    scroll_with_key(e, origin);
  }, []);

  useEffect(() => {
    const remember_pointer = (e: Event) => {
      last_pointer_ref.current = e.target instanceof Element ? e.target : null;
    };

    document.addEventListener("pointerdown", remember_pointer, true);
    window.addEventListener("keydown", handle_scroll_key);

    return () => {
      document.removeEventListener("pointerdown", remember_pointer, true);
      window.removeEventListener("keydown", handle_scroll_key);
    };
  }, [handle_scroll_key]);

  useEffect(() => {
    document.addEventListener("keydown", handle_keydown, { capture: true });
    window.addEventListener("keydown", handle_escape);

    return () => {
      document.removeEventListener("keydown", handle_keydown, {
        capture: true,
      });
      window.removeEventListener("keydown", handle_escape);
    };
  }, [handle_keydown, handle_escape]);
}

export { is_typing, is_touch_device, get_active_element };
