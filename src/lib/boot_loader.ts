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
import type { TranslationKey } from "@/lib/i18n/types";

const LOADER_ID = "initial-loader";
const ROOT_ID = "root";
const STATE_ATTRIBUTE = "data-boot-state";
const APP_ATTRIBUTE = "data-boot-app";
const FAILED_STATE = "failed";

export const BOOT_LOADER_TEXT_KEYS = {
  loading: "common.loading",
  stuck: "common.loading_stuck",
  failed_title: "common.boot_failed_title",
  failed_text: "common.boot_failed_text",
  try_again: "common.try_again",
  clear_cache: "common.boot_clear_cache",
  privacy: "settings.inbox_footer_privacy",
  terms: "settings.inbox_footer_terms",
  legal: "settings.inbox_footer_legal",
} as const satisfies Record<string, TranslationKey>;

export type BootLoaderTextName = keyof typeof BOOT_LOADER_TEXT_KEYS;

export type BootLoaderLabels = Record<BootLoaderTextName, string>;

export function strip_trailing_ellipsis(text: string): string {
  return text.replace(/(\.{3}|…)\s*$/, "");
}

function current_document(): Document | undefined {
  return typeof document === "undefined" ? undefined : document;
}

export function boot_root_has_content(
  doc: Document | undefined = current_document(),
): boolean {
  const root = doc?.getElementById(ROOT_ID);

  return !!root && root.childElementCount > 0;
}

let active_loaders = 0;
let pending_frame: number | undefined;
let pending_removal: number | undefined;

export function hold_boot_loader(): () => void {
  active_loaders++;
  document.getElementById(LOADER_ID)?.setAttribute(APP_ATTRIBUTE, "running");
  if (pending_removal !== undefined) {
    window.clearTimeout(pending_removal);
    pending_removal = undefined;
    const loader = document.getElementById(LOADER_ID);

    if (loader) {
      loader.style.removeProperty("pointer-events");
      loader.style.removeProperty("opacity");
      loader.style.removeProperty("transition");
    }
  }

  return () => {
    active_loaders--;
    dismiss_boot_loader();
  };
}

export function dismiss_boot_loader(): void {
  const loader = document.getElementById(LOADER_ID);

  if (
    !loader ||
    active_loaders ||
    pending_frame !== undefined ||
    pending_removal !== undefined
  ) {
    return;
  }

  pending_frame = window.requestAnimationFrame(() => {
    pending_frame = undefined;
    if (active_loaders || !loader.isConnected || !boot_root_has_content()) {
      return;
    }
    loader.style.pointerEvents = "none";
    loader.style.transition = "opacity 0.12s ease-out";
    loader.style.opacity = "0";
    pending_removal = window.setTimeout(() => {
      pending_removal = undefined;
      loader.remove();
    }, 120);
  });
}

export function align_boot_animations(node: Element | null): void {
  const animations = node?.getAnimations?.({ subtree: true }) ?? [];

  for (const animation of animations) {
    animation.startTime = 0;
  }
}

export function boot_loader_state(
  doc: Document | undefined = current_document(),
): string | null {
  return doc?.getElementById(LOADER_ID)?.getAttribute(STATE_ATTRIBUTE) ?? null;
}

export function reveal_boot_fallback(
  doc: Document | undefined = current_document(),
): boolean {
  const loader = doc?.getElementById(LOADER_ID);

  if (!loader) return false;
  loader.setAttribute(STATE_ATTRIBUTE, FAILED_STATE);
  loader.setAttribute("aria-busy", "false");

  return true;
}

export function when_boot_root_has_content(
  run: () => void,
  doc: Document | undefined = current_document(),
): () => void {
  if (!doc || boot_root_has_content(doc)) {
    run();

    return () => {};
  }

  const root = doc.getElementById(ROOT_ID);

  if (!root) {
    run();

    return () => {};
  }

  const observer = new MutationObserver(() => {
    if (!boot_root_has_content(doc)) return;
    observer.disconnect();
    run();
  });

  observer.observe(root, { childList: true });

  return () => observer.disconnect();
}

function is_label_name(name: string | null): name is BootLoaderTextName {
  return (
    !!name && Object.prototype.hasOwnProperty.call(BOOT_LOADER_TEXT_KEYS, name)
  );
}

export function localize_boot_loader(
  labels: BootLoaderLabels,
  doc: Document | undefined = current_document(),
): void {
  const loader = doc?.getElementById(LOADER_ID);

  if (!loader) return;

  loader.querySelectorAll("[data-boot-text]").forEach((el) => {
    const name = el.getAttribute("data-boot-text");

    if (is_label_name(name) && labels[name]) el.textContent = labels[name];
  });

  loader.querySelectorAll("[data-boot-label]").forEach((el) => {
    const name = el.getAttribute("data-boot-label");

    if (is_label_name(name) && labels[name]) {
      el.setAttribute("aria-label", labels[name]);
    }
  });
}
