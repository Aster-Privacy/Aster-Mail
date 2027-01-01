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
import { flash_settings_row } from "@/lib/settings_highlight";

const PENDING_ANCHOR_KEY = "aster_settings_anchor";
const LINK_ANCHOR = /^#sec-[a-z0-9-]+$/;
const ANCHOR_WAIT_MS = 3000;
const ANCHOR_SETTLE_MS = 2500;
const ANCHOR_OFFSET_PX = 24;
const DRIFT_TOLERANCE_PX = 4;
const USER_SCROLL_EVENTS = [
  "wheel",
  "touchstart",
  "pointerdown",
  "keydown",
] as const;

type SettingsAlign = "start" | "center";

let active_seek = 0;
let used_link_hash = "";

export function set_pending_settings_anchor(anchor: string) {
  try {
    sessionStorage.setItem(PENDING_ANCHOR_KEY, anchor);
  } catch {
    return;
  }
}

function take_link_anchor(): string | null {
  const { hash } = window.location;

  if (hash === used_link_hash || !LINK_ANCHOR.test(hash)) return null;
  used_link_hash = hash;

  return hash.slice(1);
}

export function consume_pending_settings_anchor(): string | null {
  try {
    const anchor = sessionStorage.getItem(PENDING_ANCHOR_KEY);

    if (anchor) sessionStorage.removeItem(PENDING_ANCHOR_KEY);

    return anchor ?? take_link_anchor();
  } catch {
    return take_link_anchor();
  }
}

function find_scroll_container(el: HTMLElement): HTMLElement | null {
  let container: HTMLElement | null = el.parentElement;

  while (container && container !== document.body) {
    const { overflowY } = window.getComputedStyle(container);

    if (overflowY === "auto" || overflowY === "scroll") {
      return container;
    }

    container = container.parentElement;
  }

  return null;
}

function container_target_top(
  el: HTMLElement,
  container: HTMLElement,
  align: SettingsAlign,
) {
  const rect = el.getBoundingClientRect();
  const lead =
    align === "center"
      ? Math.max(ANCHOR_OFFSET_PX, (container.clientHeight - rect.height) / 2)
      : ANCHOR_OFFSET_PX;
  const target =
    container.scrollTop +
    (rect.top - container.getBoundingClientRect().top) -
    lead;
  const max_top = container.scrollHeight - container.clientHeight;

  return Math.max(0, Math.min(target, max_top));
}

function scroll_to_element(el: HTMLElement, align: SettingsAlign) {
  const container = find_scroll_container(el);

  if (!container) {
    el.scrollIntoView({ behavior: "instant", block: align });

    return;
  }

  const top = container_target_top(el, container, align);

  if (Math.abs(top - container.scrollTop) <= DRIFT_TOLERANCE_PX) return;
  container.scrollTo({ top, behavior: "instant" });
}

export function on_user_scroll(callback: () => void): () => void {
  const remove = () => {
    for (const name of USER_SCROLL_EVENTS) {
      window.removeEventListener(name, handle, true);
    }
  };
  const handle = () => {
    remove();
    callback();
  };

  for (const name of USER_SCROLL_EVENTS) {
    window.addEventListener(name, handle, { capture: true, passive: true });
  }

  return remove;
}

function hold_position(
  el: HTMLElement,
  seek: number,
  align: SettingsAlign,
  on_stop: () => void,
) {
  const deadline = Date.now() + ANCHOR_SETTLE_MS;

  const check = () => {
    if (seek !== active_seek) return;
    if (!el.isConnected || Date.now() > deadline) {
      on_stop();

      return;
    }
    if (find_scroll_container(el)) scroll_to_element(el, align);
    requestAnimationFrame(check);
  };

  scroll_to_element(el, align);
  requestAnimationFrame(check);
}

export function show_settings_element(
  el: HTMLElement,
  align: SettingsAlign = "center",
) {
  const seek = ++active_seek;
  const release = on_user_scroll(() => {
    if (seek === active_seek) active_seek += 1;
  });

  hold_position(el, seek, align, release);
}

export function scroll_to_settings_anchor(id: string, wait_for_mount = false) {
  const deadline = Date.now() + ANCHOR_WAIT_MS;
  const seek = ++active_seek;
  const release = on_user_scroll(() => {
    if (seek === active_seek) active_seek += 1;
  });

  const run = () => {
    if (seek !== active_seek) return;

    const el = document.getElementById(id);

    if (el) {
      hold_position(el, seek, "start", release);
      const highlight = el.matches(".aster_island_row")
        ? el
        : (el.querySelector<HTMLElement>(".aster_island_row") ?? el);

      flash_settings_row(highlight);

      return;
    }

    if (!wait_for_mount || Date.now() > deadline) {
      release();

      return;
    }

    requestAnimationFrame(run);
  };

  requestAnimationFrame(() => requestAnimationFrame(run));
}
