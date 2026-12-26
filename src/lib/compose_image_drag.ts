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
import { useSyncExternalStore } from "react";

export const COMPOSE_IMAGE_DRAG_TYPE = "application/x-compose-image";

const INLINE_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
]);

export type ComposeImageDrag =
  | { kind: "inline"; root: Element; image: HTMLImageElement; done: () => void }
  | { kind: "attachment"; root: Element; file: File; remove: () => void };

let current: ComposeImageDrag | null = null;
let pending: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function publish(next: ComposeImageDrag | null): void {
  if (current === next) return;

  current?.root
    .querySelectorAll("[data-image-drop-target]")
    .forEach((node) => node.removeAttribute("data-image-drop-target"));
  current = next;
  if (next?.kind === "attachment") {
    next.root
      .querySelector("[data-rich-drop]")
      ?.setAttribute("data-image-drop-target", "");
  }
  listeners.forEach((listener) => listener());
}

export function end_image_drag(): void {
  if (pending !== null) clearTimeout(pending);
  pending = null;
  window.removeEventListener("dragend", end_image_drag);
  publish(null);
}

export function begin_image_drag(
  data_transfer: DataTransfer | null,
  drag: ComposeImageDrag,
): void {
  end_image_drag();
  data_transfer?.setData(COMPOSE_IMAGE_DRAG_TYPE, drag.kind);
  window.addEventListener("dragend", end_image_drag);
  pending = setTimeout(() => {
    pending = null;
    publish(drag);
  }, 0);
}

export function is_compose_image_drag(
  data_transfer: DataTransfer | null,
): boolean {
  return Array.from(data_transfer?.types ?? []).includes(
    COMPOSE_IMAGE_DRAG_TYPE,
  );
}

export function peek_image_drag(): ComposeImageDrag | null {
  return current;
}

export function can_inline_type(mime_type: string): boolean {
  return INLINE_IMAGE_TYPES.has(mime_type);
}

export function inline_image_file(image: HTMLImageElement): File | null {
  const match = /^data:([^;,]+);base64,(.*)$/s.exec(
    image.getAttribute("src") ?? "",
  );

  if (!match || !can_inline_type(match[1])) return null;

  try {
    const bytes = Uint8Array.from(atob(match[2]), (c) => c.charCodeAt(0));
    const extension = match[1].slice("image/".length);

    return new File(
      [bytes],
      image.getAttribute("data-filename") || `image.${extension}`,
      { type: match[1] },
    );
  } catch {
    return null;
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export function use_image_drag(): ComposeImageDrag | null {
  return useSyncExternalStore(subscribe, peek_image_drag);
}
