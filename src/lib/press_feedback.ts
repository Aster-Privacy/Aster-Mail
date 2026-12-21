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
export const PRESS_ATTRIBUTE = "data-aster-press";
export const PRESS_MODE_ATTRIBUTE = "data-aster-press-mode";
export const PRESS_WAVE_ATTRIBUTE = "data-aster-press-wave";
export const PRESS_MIN_HOLD_MS = 225;
export const PRESS_RELEASE_MS = 375;
export const PRESS_TOUCH_DELAY_MS = 150;
export const PRESS_SLOP_PX = 8;
export const RIPPLE_SOLID_SHARE = 0.65;
export const RIPPLE_START_SHARE = 0.1;

const RIPPLE_PROPERTIES = [
  "--aster-ripple-from-x",
  "--aster-ripple-from-y",
  "--aster-ripple-from-r",
  "--aster-ripple-to-x",
  "--aster-ripple-to-y",
  "--aster-ripple-to-r",
  "--aster-ripple-dx",
  "--aster-ripple-dy",
  "--aster-ripple-scale",
] as const;

const OVERLAY_CLASS = "aster_press_overlay";

const INTERACTIVE_SELECTOR = [
  "button",
  '[role="button"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="option"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="treeitem"]',
  '[role="link"]',
  "summary",
  "a[href]",
  "[data-pressable]",
].join(",");

export const RIPPLE_ATTRIBUTE = "data-ripple";
export const RIPPLE_ROW_ATTRIBUTE = "data-ripple-row";
export const ROW_PRIMARY_ATTRIBUTE = "data-row-primary";

const RIPPLE_SELECTOR = [
  `[${RIPPLE_ATTRIBUTE}]`,
  `[${RIPPLE_ROW_ATTRIBUTE}]`,
  ".aster_btn_primary",
  ".aster_btn_destructive",
  ".aster_btn_depth",
  ".aster_btn_depth_destructive",
].join(",");

const EDITABLE_SELECTOR =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"], [contenteditable="plaintext-only"]';

const DISABLED_SELECTOR =
  ':disabled, [aria-disabled="true"], [data-disabled], [data-no-press], .account_menu_surface, .account_avatar_button';

const SELECTABLE_SELECTOR = "[data-selectable], .select-text";

const SKIP_SELECTOR = "[data-press-skip]";

const CLOSING_SURFACE_SELECTOR = [
  '[role="dialog"][data-state="closed"]',
  '[role="alertdialog"][data-state="closed"]',
  '[role="menu"][data-state="closed"]',
  '[role="listbox"][data-state="closed"]',
].join(",");

const OWNER_DRIFT_PX = 2;
const OWNER_MIN_SCALE = 0.5;
const OWNER_FADE_TOLERANCE = 0.05;

const MAX_HIDDEN_CHECK_DEPTH = 6;

const MAX_POINTER_FALLBACK_DEPTH = 8;
const MAX_FALLBACK_VIEWPORT_SHARE = 0.25;

type PressMode = "tint" | "shade" | "filter";

function is_inline_text(el: Element): boolean {
  return getComputedStyle(el).display === "inline";
}

function is_visually_hidden(el: Element): boolean {
  let node: Element | null = el;
  let depth = 0;

  while (node && depth < MAX_HIDDEN_CHECK_DEPTH) {
    const style = getComputedStyle(node);

    if (style.visibility === "hidden" || parseFloat(style.opacity) === 0) {
      return true;
    }
    node = node.parentElement;
    depth += 1;
  }

  return false;
}

function ancestor_opacity(el: Element): number {
  let node: Element | null = el.parentElement;
  let opacity = 1;

  while (node && node !== document.documentElement) {
    opacity *= parseFloat(getComputedStyle(node).opacity) || 0;
    if (opacity === 0) return 0;
    node = node.parentElement;
  }

  return opacity;
}

export function is_point_inside(
  rect: { left: number; top: number; right: number; bottom: number },
  x: number,
  y: number,
): boolean {
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

function find_pointer_cursor_host(start: Element): HTMLElement | null {
  let node: Element | null = start;
  let depth = 0;

  while (node && depth < MAX_POINTER_FALLBACK_DEPTH) {
    if (!(node instanceof HTMLElement)) return null;
    if (node === document.body || node === document.documentElement) {
      return null;
    }
    const cursor = getComputedStyle(node).cursor;

    if (cursor !== "pointer") return null;
    const parent: HTMLElement | null = node.parentElement;
    const parent_cursor = parent ? getComputedStyle(parent).cursor : "auto";

    if (parent_cursor !== "pointer") {
      const rect = node.getBoundingClientRect();
      const viewport = window.innerWidth * window.innerHeight;

      if (
        viewport > 0 &&
        rect.width * rect.height > viewport * MAX_FALLBACK_VIEWPORT_SHARE
      ) {
        return null;
      }

      return node;
    }
    node = parent;
    depth += 1;
  }

  return null;
}

export function find_interactive_target(
  start: EventTarget | null,
): HTMLElement | null {
  if (!(start instanceof Element)) return null;
  if (start.closest(EDITABLE_SELECTOR)) return null;
  const matched = start.closest(`${INTERACTIVE_SELECTOR},${RIPPLE_SELECTOR}`);
  const target =
    matched instanceof HTMLElement ? matched : find_pointer_cursor_host(start);

  if (!target) return null;
  if (target.matches(SKIP_SELECTOR)) return null;
  if (target.closest(DISABLED_SELECTOR)) return null;
  if (is_visually_hidden(target)) return null;
  if (target.matches('a[href], [role="link"]') && is_inline_text(target)) {
    return null;
  }

  return target;
}

export function find_press_target(
  start: EventTarget | null,
): HTMLElement | null {
  const target = find_interactive_target(start);

  if (!target) return null;
  if (target.hasAttribute(ROW_PRIMARY_ATTRIBUTE)) {
    const row = target.closest(`[${RIPPLE_ROW_ATTRIBUTE}]`);

    return row instanceof HTMLElement ? row : null;
  }
  if (!target.matches(RIPPLE_SELECTOR)) return null;
  const skip = start instanceof Element ? start.closest(SKIP_SELECTOR) : null;

  if (skip && target.contains(skip)) return null;

  return target;
}

function parse_alpha(color: string): number {
  if (color === "transparent") return 0;
  const match = color.match(/rgba?\(([^)]+)\)/);

  if (!match) return 1;
  const parts = match[1].split(/[\s,/]+/).filter(Boolean);

  if (parts.length < 4) return 1;
  const alpha = parts[3];

  return alpha.endsWith("%") ? parseFloat(alpha) / 100 : parseFloat(alpha);
}

function parse_luminance(color: string): number | null {
  const match = color.match(/rgba?\(([^)]+)\)/);

  if (!match) return null;
  const parts = match[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(parseFloat);

  if (parts.length < 3 || parts.some((p) => Number.isNaN(p))) return null;

  return (0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2]) / 255;
}

export function pick_press_mode(el: HTMLElement): PressMode {
  const style = getComputedStyle(el);

  if (style.backgroundImage && style.backgroundImage !== "none") {
    return "filter";
  }
  if (parse_alpha(style.backgroundColor) < 0.5) return "tint";
  const text = parse_luminance(style.color);
  const background = parse_luminance(style.backgroundColor);

  if (text !== null && background !== null && text > background) {
    return "shade";
  }

  return "tint";
}

export interface RippleGeometry {
  from_x: number;
  from_y: number;
  from_r: number;
  to_x: number;
  to_y: number;
  to_r: number;
}

export function ripple_geometry(
  width: number,
  height: number,
  press_x: number | null,
  press_y: number | null,
): RippleGeometry {
  const to_x = width / 2;
  const to_y = height / 2;
  const half_diagonal = Math.sqrt(width * width + height * height) / 2;
  const from_x =
    press_x === null ? to_x : Math.min(Math.max(press_x, 0), width);
  const from_y =
    press_y === null ? to_y : Math.min(Math.max(press_y, 0), height);

  return {
    from_x,
    from_y,
    from_r: Math.max(width, height) * RIPPLE_START_SHARE,
    to_x,
    to_y,
    to_r: half_diagonal / RIPPLE_SOLID_SHARE,
  };
}

export interface RippleMotion {
  dx: number;
  dy: number;
  scale: number;
}

export function ripple_motion(geometry: RippleGeometry): RippleMotion {
  return {
    dx: geometry.from_x - geometry.to_x,
    dy: geometry.from_y - geometry.to_y,
    scale: geometry.to_r > 0 ? geometry.from_r / geometry.to_r : 1,
  };
}

function round_tenth(value: number): number {
  return Math.round(value * 10) / 10;
}

function apply_ripple(el: HTMLElement, geometry: RippleGeometry): void {
  const motion = ripple_motion(geometry);
  const values = [
    `${round_tenth(geometry.from_x)}px`,
    `${round_tenth(geometry.from_y)}px`,
    `${round_tenth(geometry.from_r)}px`,
    `${round_tenth(geometry.to_x)}px`,
    `${round_tenth(geometry.to_y)}px`,
    `${round_tenth(geometry.to_r)}px`,
    `${round_tenth(motion.dx)}px`,
    `${round_tenth(motion.dy)}px`,
    `${Math.round(motion.scale * 1000) / 1000}`,
  ];

  RIPPLE_PROPERTIES.forEach((name, index) => {
    el.style.setProperty(name, values[index]);
  });
}

function clear_ripple(el: HTMLElement): void {
  RIPPLE_PROPERTIES.forEach((name) => el.style.removeProperty(name));
}

export function start_press_feedback(): () => void {
  if (typeof document === "undefined") return () => {};

  let current: HTMLElement | null = null;
  let down_at = 0;
  let is_down = false;
  let hold_timer: ReturnType<typeof setTimeout> | null = null;
  let release_timer: ReturnType<typeof setTimeout> | null = null;
  let touch_timer: ReturnType<typeof setTimeout> | null = null;
  let pending_touch: HTMLElement | null = null;
  let tracked_pointer: number | null = null;
  let origin_x = 0;
  let origin_y = 0;
  let wave = 0;
  let tracked_type = "";
  let overlay: HTMLElement | null = null;
  let overlay_owner: HTMLElement | null = null;
  let overlay_rect: DOMRect | null = null;
  let overlay_opacity = 1;
  let watch_frame: number | null = null;
  let size_frame: number | null = null;
  let ripple_size: { width: number; height: number } | null = null;
  let press_share: { x: number; y: number } | null = null;

  const get_overlay = (): HTMLElement => {
    if (overlay && overlay.isConnected) return overlay;
    overlay = document.createElement("div");
    overlay.className = OVERLAY_CLASS;
    overlay.setAttribute("aria-hidden", "true");
    document.body.appendChild(overlay);

    return overlay;
  };

  const stop_watch = () => {
    if (watch_frame !== null) cancelAnimationFrame(watch_frame);
    watch_frame = null;
  };

  const hide_overlay = () => {
    stop_watch();
    overlay_rect = null;
    if (!overlay) return;
    overlay.removeAttribute(PRESS_ATTRIBUTE);
    overlay.removeAttribute(PRESS_MODE_ATTRIBUTE);
    overlay.removeAttribute(PRESS_WAVE_ATTRIBUTE);
    overlay_owner = null;
  };

  const clear_timers = () => {
    if (hold_timer) clearTimeout(hold_timer);
    if (release_timer) clearTimeout(release_timer);
    if (touch_timer) clearTimeout(touch_timer);
    hold_timer = null;
    release_timer = null;
    touch_timer = null;
  };

  const is_owner_gone = (owner: HTMLElement): boolean => {
    if (!owner.isConnected) return true;
    if (owner.closest(CLOSING_SURFACE_SELECTOR)) return true;
    const rect = owner.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return true;
    // A portaled ripple must never paint over a surface that now covers its owner.
    if (typeof document.elementFromPoint === "function") {
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      );
      if (hit && hit !== owner && !owner.contains(hit)) return true;
    }
    if (overlay_rect) {
      const center_dx =
        rect.left +
        rect.width / 2 -
        (overlay_rect.left + overlay_rect.width / 2);
      const center_dy =
        rect.top +
        rect.height / 2 -
        (overlay_rect.top + overlay_rect.height / 2);

      if (
        Math.abs(center_dx) > OWNER_DRIFT_PX ||
        Math.abs(center_dy) > OWNER_DRIFT_PX ||
        rect.width < overlay_rect.width * OWNER_MIN_SCALE ||
        rect.height < overlay_rect.height * OWNER_MIN_SCALE
      ) {
        return true;
      }
    }

    return ancestor_opacity(owner) < overlay_opacity - OWNER_FADE_TOLERANCE;
  };

  const follow_owner = (owner: HTMLElement) => {
    if (!overlay) return;
    const rect = owner.getBoundingClientRect();

    if (overlay.style.left !== `${rect.left}px`)
      overlay.style.left = `${rect.left}px`;
    if (overlay.style.top !== `${rect.top}px`)
      overlay.style.top = `${rect.top}px`;
    if (overlay.style.width !== `${rect.width}px`)
      overlay.style.width = `${rect.width}px`;
    if (overlay.style.height !== `${rect.height}px`)
      overlay.style.height = `${rect.height}px`;
  };

  const guard_overlay = (): boolean => {
    if (!overlay_owner) return false;
    if (!is_owner_gone(overlay_owner)) return false;
    hide_overlay();

    return true;
  };

  const watch_overlay = () => {
    watch_frame = null;
    if (!overlay_owner || guard_overlay()) return;
    follow_owner(overlay_owner);
    watch_frame = requestAnimationFrame(watch_overlay);
  };

  const stop_size_watch = () => {
    if (size_frame !== null) cancelAnimationFrame(size_frame);
    size_frame = null;
  };

  const refit_ripple = (el: HTMLElement) => {
    if (!ripple_size) return;
    const rect = el.getBoundingClientRect();

    if (rect.width === 0 || rect.height === 0) return;
    if (
      Math.abs(rect.width - ripple_size.width) < 0.5 &&
      Math.abs(rect.height - ripple_size.height) < 0.5
    ) {
      return;
    }
    ripple_size = { width: rect.width, height: rect.height };
    const geometry = ripple_geometry(
      rect.width,
      rect.height,
      press_share ? press_share.x * rect.width : null,
      press_share ? press_share.y * rect.height : null,
    );

    apply_ripple(overlay_owner === el && overlay ? overlay : el, geometry);
  };

  const watch_size = () => {
    size_frame = null;
    const el = current;

    if (!el || !el.hasAttribute(PRESS_ATTRIBUTE)) return;
    if (!el.isConnected || !el.matches(RIPPLE_SELECTOR)) {
      clear_timers();
      is_down = false;
      clear_element(el);
      current = null;

      return;
    }
    refit_ripple(el);
    size_frame = requestAnimationFrame(watch_size);
  };

  const clear_element = (el: HTMLElement) => {
    if (el === current) {
      stop_size_watch();
      ripple_size = null;
      press_share = null;
    }
    el.removeAttribute(PRESS_ATTRIBUTE);
    el.removeAttribute(PRESS_MODE_ATTRIBUTE);
    el.removeAttribute(PRESS_WAVE_ATTRIBUTE);
    clear_ripple(el);
    if (overlay_owner === el) hide_overlay();
  };

  const set_state = (el: HTMLElement, state: "down" | "release") => {
    el.setAttribute(PRESS_ATTRIBUTE, state);
    if (overlay_owner === el && overlay) {
      overlay.setAttribute(PRESS_ATTRIBUTE, state);
    }
  };

  const press = (el: HTMLElement, point: { x: number; y: number } | null) => {
    clear_timers();
    pending_touch = null;
    if (current && current !== el) clear_element(current);
    if (el.hasAttribute(PRESS_ATTRIBUTE)) clear_element(el);
    const mode = el.classList.contains("mail_row")
      ? "tint"
      : pick_press_mode(el);
    const rect = el.getBoundingClientRect();
    const geometry = ripple_geometry(
      rect.width,
      rect.height,
      point ? point.x - rect.left : null,
      point ? point.y - rect.top : null,
    );

    wave = wave === 0 ? 1 : 0;
    const wave_name = wave === 0 ? "a" : "b";

    if (mode === "filter") {
      const layer = get_overlay();
      const style = getComputedStyle(el);

      layer.style.left = `${rect.left}px`;
      layer.style.top = `${rect.top}px`;
      layer.style.width = `${rect.width}px`;
      layer.style.height = `${rect.height}px`;
      layer.style.borderRadius = style.borderRadius;
      layer.style.color = style.color;
      apply_ripple(layer, geometry);
      layer.setAttribute(PRESS_MODE_ATTRIBUTE, "tint");
      layer.setAttribute(PRESS_WAVE_ATTRIBUTE, wave_name);
      overlay_owner = el;
      overlay_rect = rect;
      overlay_opacity = ancestor_opacity(el);
      stop_watch();
      watch_frame = requestAnimationFrame(watch_overlay);
    } else {
      apply_ripple(el, geometry);
    }
    el.setAttribute(PRESS_MODE_ATTRIBUTE, mode);
    el.setAttribute(PRESS_WAVE_ATTRIBUTE, wave_name);
    set_state(el, "down");
    current = el;
    ripple_size = { width: rect.width, height: rect.height };
    press_share =
      point && rect.width > 0 && rect.height > 0
        ? {
            x: (point.x - rect.left) / rect.width,
            y: (point.y - rect.top) / rect.height,
          }
        : null;
    stop_size_watch();
    if (!el.classList.contains("mail_row"))
      size_frame = requestAnimationFrame(watch_size);
    down_at = performance.now();
    is_down = true;
  };

  const release = () => {
    if (!current || !is_down) return;
    is_down = false;
    const el = current;
    const wait = Math.max(0, PRESS_MIN_HOLD_MS - (performance.now() - down_at));

    guard_overlay();
    hold_timer = setTimeout(() => {
      hold_timer = null;
      guard_overlay();
      set_state(el, "release");
      release_timer = setTimeout(() => {
        release_timer = null;
        guard_overlay();
        if (el.getAttribute(PRESS_ATTRIBUTE) === "release") clear_element(el);
        if (current === el) current = null;
      }, PRESS_RELEASE_MS);
    }, wait);
  };

  const cancel = () => {
    clear_timers();
    pending_touch = null;
    tracked_pointer = null;
    is_down = false;
    if (current) clear_element(current);
    current = null;
  };

  const handle_pointer_down = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = find_press_target(e.target);

    if (!target) return;
    tracked_pointer = e.pointerId;
    tracked_type = e.pointerType;
    origin_x = e.clientX;
    origin_y = e.clientY;
    const point = { x: e.clientX, y: e.clientY };

    if (e.pointerType === "touch") {
      if (touch_timer) clearTimeout(touch_timer);
      pending_touch = target;
      touch_timer = setTimeout(() => {
        touch_timer = null;
        if (pending_touch === target) press(target, point);
      }, PRESS_TOUCH_DELAY_MS);

      return;
    }
    press(target, point);
  };

  const handle_pointer_move = (e: PointerEvent) => {
    if (tracked_pointer === null || e.pointerId !== tracked_pointer) return;
    if (!is_down && !pending_touch) return;
    if (tracked_type === "touch") {
      const dx = e.clientX - origin_x;
      const dy = e.clientY - origin_y;

      if (dx * dx + dy * dy > PRESS_SLOP_PX * PRESS_SLOP_PX) cancel();

      return;
    }
    if (!current) return;
    const rect = current.getBoundingClientRect();

    if (!is_point_inside(rect, e.clientX, e.clientY)) cancel();
  };

  const handle_scroll = () => {
    if (is_down || pending_touch) cancel();
  };

  const handle_pointer_up = () => {
    tracked_pointer = null;
    if (pending_touch) {
      const el = pending_touch;

      press(el, { x: origin_x, y: origin_y });
    }
    release();
  };

  const handle_key_down = (e: KeyboardEvent) => {
    if (e.repeat) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    const active = document.activeElement;
    const target = find_press_target(active);

    if (!target || !active) return;
    if (target !== active && !active.hasAttribute(ROW_PRIMARY_ATTRIBUTE)) {
      return;
    }
    press(target, null);
  };

  const handle_key_up = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    release();
  };

  const handle_mouse_down = (e: MouseEvent) => {
    if (e.detail < 2) return;
    if (e.target instanceof Element && e.target.closest(SELECTABLE_SELECTOR)) {
      return;
    }
    const target = find_interactive_target(e.target);

    if (!target || !target.matches(INTERACTIVE_SELECTOR)) return;
    e.preventDefault();
  };

  const handle_select_start = (e: Event) => {
    if (!is_down || !current) return;
    if (!current.matches(INTERACTIVE_SELECTOR)) return;
    if (!(e.target instanceof Node)) return;
    const origin =
      e.target instanceof Element ? e.target : e.target.parentElement;

    if (
      origin &&
      origin.closest(`${EDITABLE_SELECTOR}, ${SELECTABLE_SELECTOR}`)
    ) {
      return;
    }
    if (current.contains(e.target)) e.preventDefault();
  };

  const handle_field_origin = (event: PointerEvent) => {
    const target = event.target as Element | null;
    if (!target || typeof target.closest !== "function") return;
    const field = target.closest<HTMLElement>(
      ".aster_input, .aster_field_shell, .aster_field_row",
    );
    if (!field) return;
    const rect = field.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((event.clientX - rect.left) / rect.width) * 100;
    field.style.setProperty(
      "--aster-field-ox",
      `${Math.min(100, Math.max(0, ratio)).toFixed(1)}%`,
    );
  };

  const handle_selected_row_click = (event: MouseEvent) => {
    if (event.detail === 0 || !(event.target instanceof Element)) return;
    if (event.target.closest(INTERACTIVE_SELECTOR)) return;
    const row = event.target.closest(".aster_island_row_pressable");
    if (!row?.querySelector(".aster_island_toggle_stop")) return;
    const selection = window.getSelection();
    if (
      !selection ||
      selection.isCollapsed ||
      !selection.anchorNode ||
      !selection.focusNode
    )
      return;
    if (
      row.contains(selection.anchorNode) &&
      row.contains(selection.focusNode)
    ) {
      event.stopPropagation();
      cancel();
    }
  };
  const options = { capture: true, passive: true } as const;

  document.addEventListener("click", handle_selected_row_click, true);
  document.addEventListener("pointerdown", handle_pointer_down, options);
  document.addEventListener("pointerdown", handle_field_origin, options);
  document.addEventListener("pointerup", handle_pointer_up, options);
  document.addEventListener("pointermove", handle_pointer_move, options);
  document.addEventListener("scroll", handle_scroll, options);
  document.addEventListener("pointercancel", cancel, options);
  document.addEventListener("dragstart", cancel, options);
  document.addEventListener("keydown", handle_key_down, options);
  document.addEventListener("keyup", handle_key_up, options);
  document.addEventListener("mousedown", handle_mouse_down, true);
  document.addEventListener("selectstart", handle_select_start, true);
  window.addEventListener("blur", cancel);

  return () => {
    cancel();
    document.removeEventListener("click", handle_selected_row_click, true);
    document.removeEventListener("pointerdown", handle_pointer_down, options);
    document.removeEventListener("pointerdown", handle_field_origin, options);
    document.removeEventListener("pointerup", handle_pointer_up, options);
    document.removeEventListener("pointermove", handle_pointer_move, options);
    document.removeEventListener("scroll", handle_scroll, options);
    document.removeEventListener("pointercancel", cancel, options);
    document.removeEventListener("dragstart", cancel, options);
    document.removeEventListener("keydown", handle_key_down, options);
    document.removeEventListener("keyup", handle_key_up, options);
    document.removeEventListener("mousedown", handle_mouse_down, true);
    document.removeEventListener("selectstart", handle_select_start, true);
    window.removeEventListener("blur", cancel);
    if (overlay) overlay.remove();
    overlay = null;
  };
}
