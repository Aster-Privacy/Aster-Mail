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
import type { UseEditorReturn } from "@/hooks/use_editor";
import type {
  ImageResizeHandle,
  ImageSizePreset,
} from "@/lib/compose_image_size";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

import { use_i18n } from "@/lib/i18n/context";
import { is_composing } from "@/utils/ime";
import { apply_input_transform } from "@/utils/input_transform";
import {
  IMAGE_RESIZE_HANDLES,
  IMAGE_SIZE_PRESETS,
  MIN_IMAGE_WIDTH,
  current_image_preset,
  get_editor_content_width,
  step_image_width,
} from "@/lib/compose_image_size";

type ImageResizeEditor = Pick<
  UseEditorReturn,
  | "image_selection"
  | "start_image_resize"
  | "delete_selected_image"
  | "set_image_width"
  | "set_image_preset"
  | "set_image_alt"
  | "deselect_image"
>;

interface ImageResizeOverlayProps {
  editor: ImageResizeEditor;
  container_ref: React.RefObject<HTMLElement | null>;
}

const HANDLE_HIT_SIZE = 24;
const TOOLBAR_HEIGHT = 32;
const TOOLBAR_GAP = 6;

const HANDLE_PLACEMENT: Record<
  ImageResizeHandle,
  { class_name: string; cursor: string }
> = {
  nw: {
    class_name: "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
    cursor: "nwse-resize",
  },
  ne: {
    class_name: "top-0 right-0 translate-x-1/2 -translate-y-1/2",
    cursor: "nesw-resize",
  },
  sw: {
    class_name: "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
    cursor: "nesw-resize",
  },
  se: {
    class_name: "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
    cursor: "nwse-resize",
  },
};

export function compute_toolbar_top(
  img_top: number,
  img_height: number,
  container_height: number,
  scroll_top: number,
): number {
  const space_bottom = container_height + scroll_top - (img_top + img_height);
  const space_top = img_top - scroll_top;

  if (space_bottom >= TOOLBAR_HEIGHT + TOOLBAR_GAP) {
    return img_height + TOOLBAR_GAP;
  }

  if (space_top >= TOOLBAR_HEIGHT + TOOLBAR_GAP) {
    return -TOOLBAR_HEIGHT - TOOLBAR_GAP;
  }

  return Math.max(0, img_height - TOOLBAR_HEIGHT - 4);
}

function focus_editor_after(
  editor: HTMLElement | null,
  img: HTMLImageElement | null,
) {
  if (!editor) return;

  editor.focus();

  if (!img || !img.isConnected) return;

  const range = document.createRange();
  const selection = window.getSelection();

  range.setStartAfter(img);
  range.collapse(true);
  selection?.removeAllRanges();
  selection?.addRange(range);
}

const MENU_EDGE_GAP = 8;

const PRESET_LABEL_KEYS = {
  small: "mail.image_size_small",
  best_fit: "mail.image_size_best_fit",
  original: "mail.image_size_original",
} as const;

const MENU_BUTTON_CLASS =
  "inline-flex h-7 cursor-pointer items-center whitespace-nowrap rounded-[var(--aster-radius-item)] border-none bg-transparent px-2 text-xs text-txt-primary hover:bg-[var(--aster-floating-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent-color,#3b82f6)] aria-pressed:bg-[var(--aster-floating-hover)] aria-pressed:font-semibold [@media(pointer:coarse)]:h-9";

export function compute_menu_left(
  image_left: number,
  menu_width: number,
  container_width: number,
): number {
  const overflow = image_left + menu_width + MENU_EDGE_GAP - container_width;

  return overflow > 0 ? -Math.min(overflow, image_left) : 0;
}

function ImageMenu({
  img,
  top,
  image_left,
  container_width,
  current,
  on_preset,
  on_alt,
  on_remove,
  on_key_down,
}: {
  img: HTMLImageElement;
  top: number;
  image_left: number;
  container_width: number;
  current: ImageSizePreset | null;
  on_preset: (preset: ImageSizePreset) => void;
  on_alt: (alt: string) => void;
  on_remove: () => void;
  on_key_down: (e: React.KeyboardEvent) => void;
}) {
  const { t } = use_i18n();
  const menu_ref = useRef<HTMLDivElement>(null);
  const [alt, set_alt] = useState<string | null>(null);
  const [left, set_left] = useState(0);
  const is_editing_alt = alt !== null;

  useLayoutEffect(() => {
    const width = menu_ref.current?.offsetWidth ?? 0;

    set_left(compute_menu_left(image_left, width, container_width));
  }, [image_left, container_width, is_editing_alt]);

  const save_alt = () => {
    if (alt === null) return;

    on_alt(alt.trim());
    set_alt(null);
  };

  const handle_alt_key = (e: React.KeyboardEvent) => {
    e.stopPropagation();

    if (is_composing(e)) return;

    if (e.key === "Enter") {
      e.preventDefault();
      save_alt();
    } else if (e.key === "Escape") {
      e.preventDefault();
      set_alt(null);
    }
  };

  return (
    <div
      ref={menu_ref}
      aria-label={t("mail.image_options")}
      className="pointer-events-auto absolute flex w-max flex-wrap items-center gap-0.5 rounded-[var(--aster-radius-item)] bg-[var(--aster-floating-bg)] p-0.5 shadow-[var(--aster-floating-shadow)]"
      data-image-menu=""
      role="toolbar"
      style={{
        top: `${top}px`,
        left: `${left}px`,
        maxWidth: container_width
          ? `${container_width - MENU_EDGE_GAP * 2}px`
          : undefined,
      }}
    >
      {alt === null ? (
        <>
          {IMAGE_SIZE_PRESETS.map((preset) => (
            <button
              key={preset}
              aria-pressed={current === preset}
              className={MENU_BUTTON_CLASS}
              type="button"
              onClick={() => on_preset(preset)}
              onKeyDown={on_key_down}
              onMouseDown={(e) => e.preventDefault()}
            >
              {t(PRESET_LABEL_KEYS[preset])}
            </button>
          ))}
          <button
            className={MENU_BUTTON_CLASS}
            type="button"
            onClick={() => set_alt(img.getAttribute("alt") ?? "")}
            onKeyDown={on_key_down}
            onMouseDown={(e) => e.preventDefault()}
          >
            {t("mail.image_edit_alt_text")}
          </button>
          <button
            className={MENU_BUTTON_CLASS}
            type="button"
            onClick={on_remove}
            onKeyDown={on_key_down}
            onMouseDown={(e) => e.preventDefault()}
          >
            {t("common.remove")}
          </button>
        </>
      ) : (
        <>
          <input
            autoFocus
            aria-label={t("mail.image_alt_text_label")}
            className="h-7 w-44 min-w-0 rounded-[var(--aster-radius-item)] border-none bg-[var(--aster-field-bg)] px-2 text-xs text-txt-primary outline-none [@media(pointer:coarse)]:h-9"
            placeholder={t("mail.image_alt_text_label")}
            type="text"
            value={alt}
            onChange={(e) => set_alt(apply_input_transform(e.target, (v) => v))}
            onKeyDown={handle_alt_key}
          />
          <button
            className={MENU_BUTTON_CLASS}
            type="button"
            onClick={save_alt}
          >
            {t("common.save")}
          </button>
        </>
      )}
    </div>
  );
}

export function ImageResizeOverlay({
  editor,
  container_ref,
}: ImageResizeOverlayProps) {
  const { t } = use_i18n();
  const {
    image_selection,
    start_image_resize,
    delete_selected_image,
    set_image_width,
    set_image_preset,
    set_image_alt,
    deselect_image,
  } = editor;
  const selected_image = useSyncExternalStore(
    image_selection.subscribe,
    image_selection.get_snapshot,
  );
  const container = container_ref.current;
  const img = selected_image?.image;

  if (!img || !selected_image?.rect || !container || !img.isConnected) {
    return null;
  }

  const editor_el = img.closest<HTMLElement>("[data-compose-editor]");
  const container_rect = container.getBoundingClientRect();
  const img_rect = img.getBoundingClientRect();
  const top = img_rect.top - container_rect.top + container.scrollTop;
  const left = img_rect.left - container_rect.left + container.scrollLeft;
  const toolbar_top = compute_toolbar_top(
    top,
    img_rect.height,
    container.clientHeight,
    container.scrollTop,
  );
  const max_width = get_editor_content_width(editor_el);
  const width = Math.round(img_rect.width);
  const height = Math.round(img_rect.height);

  const remove_image = () => {
    delete_selected_image();
    focus_editor_after(editor_el, null);
  };

  const preview = selected_image.preview;
  const box_width = preview?.width ?? img_rect.width;
  const box_height = preview?.height ?? img_rect.height;
  const box_top = preview?.handle.startsWith("n")
    ? top + img_rect.height - box_height
    : top;
  const box_left = preview?.handle.endsWith("w")
    ? left + img_rect.width - box_width
    : left;
  const chosen_width = parseFloat(img.getAttribute("width") ?? "") || width;

  const handle_menu_key_down = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape") return;

    e.preventDefault();
    e.stopPropagation();
    deselect_image();
    focus_editor_after(editor_el, img);
  };

  const handle_key_down = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      deselect_image();
      focus_editor_after(editor_el, img);

      return;
    }

    if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      remove_image();

      return;
    }

    const next = step_image_width(width, e.key, e.shiftKey, max_width);

    if (next === null) return;

    e.preventDefault();
    set_image_width(next);
  };

  return (
    <div
      className="pointer-events-none absolute z-10"
      data-image-resize-overlay=""
      style={{
        top: `${box_top}px`,
        left: `${box_left}px`,
        width: `${box_width}px`,
        height: `${box_height}px`,
      }}
    >
      <div className="pointer-events-none absolute inset-0 rounded-[2px] border-2 border-[var(--accent-color,#3b82f6)]" />
      {IMAGE_RESIZE_HANDLES.map((handle) => {
        const placement = HANDLE_PLACEMENT[handle];
        const is_primary = handle === "se";
        const slider_props = is_primary
          ? {
              role: "slider",
              tabIndex: 0,
              "aria-label": t("mail.resize_image"),
              "aria-orientation": "horizontal" as const,
              "aria-valuemin": MIN_IMAGE_WIDTH,
              "aria-valuemax": Number.isFinite(max_width)
                ? Math.round(max_width)
                : undefined,
              "aria-valuenow": width,
              "aria-valuetext": `${width} × ${height}`,
              onKeyDown: handle_key_down,
            }
          : { "aria-hidden": true, tabIndex: -1 };

        return (
          <div
            key={handle}
            className={`pointer-events-auto absolute flex items-center justify-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-color,#3b82f6)] ${placement.class_name}`}
            data-image-resize-handle={handle}
            style={{
              width: `${HANDLE_HIT_SIZE}px`,
              height: `${HANDLE_HIT_SIZE}px`,
              cursor: placement.cursor,
              touchAction: "none",
            }}
            {...slider_props}
            onMouseDown={(e) => e.preventDefault()}
            onPointerDown={(e) => start_image_resize(e, handle)}
          >
            <span className="block h-2.5 w-2.5 rounded-[2px] border border-white bg-[var(--accent-color,#3b82f6)] shadow-sm" />
          </div>
        );
      })}
      {preview ? (
        <span
          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[var(--aster-radius-item)] bg-black/75 px-2 py-0.5 text-[11px] tabular-nums text-white"
          style={{ top: `${toolbar_top}px` }}
        >
          {preview.width} × {preview.height}
        </span>
      ) : (
        <ImageMenu
          key={img.src}
          container_width={container.clientWidth}
          current={current_image_preset(
            chosen_width,
            img.naturalWidth,
            max_width,
          )}
          image_left={left}
          img={img}
          top={toolbar_top}
          on_alt={set_image_alt}
          on_key_down={handle_menu_key_down}
          on_preset={set_image_preset}
          on_remove={remove_image}
        />
      )}
    </div>
  );
}
