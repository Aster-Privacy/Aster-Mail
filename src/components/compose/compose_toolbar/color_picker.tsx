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
import type {} from "@/lib/i18n/types";
import type {} from "@/components/compose/compose_shared";

import { useId, useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Tooltip } from "@aster/ui";

import { PRESET_COLORS, use_anchored_layer } from "./shared";

import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { top_when_cut_off_above } from "@/lib/tip_placement";

function normalize_hex_color(value: string): string | null {
  const trimmed = value.trim().toLowerCase().replace(/^#/, "");

  if (/^[0-9a-f]{3}$/.test(trimmed)) {
    const [r, g, b] = trimmed;

    return `#${r}${r}${g}${g}${b}${b}`;
  }

  if (/^[0-9a-f]{6}$/.test(trimmed)) {
    return `#${trimmed}`;
  }

  return null;
}

export function ColorPickerPopover({
  font_color,
  bg_color,
  on_font_color_change,
  on_bg_color_change,
  on_bg_color_remove,
  on_before_open,
}: {
  font_color: string;
  bg_color: string;
  on_font_color_change: (color: string) => void;
  on_bg_color_change: (color: string) => void;
  on_bg_color_remove?: () => void;
  on_before_open?: () => void;
}) {
  const { t } = use_i18n();
  const [open, set_open] = useState(false);
  const [mode, set_mode] = useState<"text" | "highlight">("text");
  const [pos, set_pos] = useState<{
    top: number;
    center_x: number;
    flipped_top: number | null;
  }>({ top: 0, center_x: 0, flipped_top: null });
  const [custom_hex, set_custom_hex] = useState("#000000");
  const button_ref = useRef<HTMLButtonElement>(null);
  const dropdown_ref = useRef<HTMLDivElement>(null);
  const hex_input_ref = useRef<HTMLInputElement>(null);
  const panel_id = useId();

  useEffect(() => {
    if (!open) return;

    const handle_click_outside = (e: MouseEvent) => {
      const target = e.target as Node;

      if (button_ref.current?.contains(target)) return;
      if (dropdown_ref.current?.contains(target)) return;
      set_open(false);
    };

    document.addEventListener("mousedown", handle_click_outside);

    return () =>
      document.removeEventListener("mousedown", handle_click_outside);
  }, [open]);

  const active_color =
    mode === "text" ? font_color || "#000000" : bg_color || "#ffff00";

  useEffect(() => {
    if (!open) return;
    set_custom_hex(active_color);
  }, [open, mode]);

  const close_popover = useCallback(() => set_open(false), []);

  use_escape_layer(open, close_popover, "compose_color_picker");

  const visible = use_anchored_layer(
    open,
    button_ref,
    (rect) =>
      set_pos({
        top: rect.top,
        center_x: rect.left + rect.width / 2,
        flipped_top: top_when_cut_off_above(
          rect,
          dropdown_ref.current?.offsetHeight ?? 0,
          window.innerHeight,
        ),
      }),
    close_popover,
  );

  const handle_color_select = (color: string) => {
    set_custom_hex(color);
    if (mode === "text") {
      on_font_color_change(color);
    } else {
      on_bg_color_change(color);
    }
    set_open(false);
  };

  return (
    <div>
      <Tooltip position="top" tip={t("mail.font_color")}>
        <button
          ref={button_ref}
          aria-controls={open ? panel_id : undefined}
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label={t("mail.font_color")}
          className="press_scale w-9 h-9 flex items-center justify-center flex-shrink-0 rounded-full transition-transform duration-150 hover:bg-[var(--aster-hover)] text-txt-tertiary hover:text-txt-primary"
          type="button"
          onClick={() => {
            if (!open) {
              on_before_open?.();
            }
            set_open(!open);
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          <div className="w-4 h-4 flex flex-col items-center justify-end">
            <svg className="w-4 h-3.5" fill="currentColor" viewBox="0 0 24 20">
              <path d="M11 2L5.5 16h2.25l1.12-3h6.25l1.12 3h2.25L13 2h-2zm-1.38 9L12 4.67 14.38 11H9.62z" />
            </svg>
            <div
              className="w-full h-[3px] rounded-sm"
              style={{ backgroundColor: font_color || "#000000" }}
            />
          </div>
        </button>
      </Tooltip>
      {createPortal(
        visible && (
          <div
            ref={dropdown_ref}
            className="aster_floating aster_floating_anim fixed -translate-x-1/2 w-[280px]"
            data-state="open"
            id={panel_id}
            style={{
              zIndex: 9999,
              left: Math.min(
                Math.max(pos.center_x, 148),
                Math.max(148, window.innerWidth - 148),
              ),
              ...(pos.flipped_top === null
                ? { bottom: window.innerHeight - pos.top + 8 }
                : { top: pos.flipped_top }),
            }}
          >
            <div className="p-2 pb-0">
              <div className="aster_segmented" role="group">
                <button
                  aria-pressed={mode === "text"}
                  className="aster_segmented_option !min-h-8 gap-1.5 !text-xs"
                  type="button"
                  onClick={() => set_mode("text")}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 24 20"
                  >
                    <path d="M11 2L5.5 16h2.25l1.12-3h6.25l1.12 3h2.25L13 2h-2zm-1.38 9L12 4.67 14.38 11H9.62z" />
                  </svg>
                  {t("mail.font_color")}
                </button>
                <button
                  aria-pressed={mode === "highlight"}
                  className="aster_segmented_option !min-h-8 gap-1.5 !text-xs"
                  type="button"
                  onClick={() => set_mode("highlight")}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.75 7L14 3.25l-10 10V17h3.75l10-10zm2.96-2.96a.996.996 0 000-1.41L18.37.29a.996.996 0 00-1.41 0L15 2.25 18.75 6l1.96-1.96z" />
                    <path d="M2 20h20v4H2z" opacity="0.3" />
                  </svg>
                  {t("mail.highlight_color")}
                </button>
              </div>
            </div>
            <div className="p-2.5">
              {mode === "highlight" && on_bg_color_remove && (
                <button
                  className="mb-2.5 w-full flex items-center gap-2 rounded-md px-1 py-1 text-xs text-txt-secondary hover:bg-[var(--aster-hover)] hover:text-txt-primary"
                  type="button"
                  onClick={() => {
                    on_bg_color_remove();
                    set_open(false);
                  }}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <svg
                    aria-hidden="true"
                    className="w-6 h-6 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10.5"
                      stroke="rgba(128,128,128,0.45)"
                    />
                    <path
                      d="M5 19L19 5"
                      stroke="#ef4444"
                      strokeLinecap="round"
                      strokeWidth="1.75"
                    />
                  </svg>
                  {t("mail.remove_highlight")}
                </button>
              )}
              <div className="grid grid-cols-8 gap-1.5">
                {PRESET_COLORS.map((color) => {
                  const selected =
                    color.toLowerCase() === active_color.toLowerCase();

                  return (
                    <button
                      key={color}
                      className="w-6 h-6 rounded-full cursor-pointer transition-transform duration-100 hover:scale-125"
                      style={{
                        backgroundColor: color,
                        boxShadow: selected
                          ? `0 0 0 2px var(--bg-modal, ${color === "#ffffff" ? "#fff" : "transparent"}), 0 0 0 3.5px var(--text-primary)`
                          : color === "#ffffff" || color === "#efefef"
                            ? "inset 0 0 0 1px rgba(128,128,128,0.45)"
                            : "none",
                      }}
                      title={color}
                      type="button"
                      onClick={() => handle_color_select(color)}
                      onMouseDown={(e) => e.preventDefault()}
                    />
                  );
                })}
              </div>
              <div className="mt-2.5 pt-2.5 flex items-center gap-2 border-t border-[var(--aster-floating-divider)]">
                <div
                  className="w-6 h-6 rounded-full flex-shrink-0"
                  style={{
                    backgroundColor: active_color,
                    boxShadow:
                      active_color === "#ffffff"
                        ? "inset 0 0 0 1px rgba(128,128,128,0.45)"
                        : "none",
                  }}
                />
                <Input
                  ref={hex_input_ref}
                  className="w-full bg-transparent"
                  maxLength={7}
                  placeholder="#000000"
                  size="sm"
                  type="text"
                  value={custom_hex}
                  onChange={(e) => {
                    const val = e.target.value;
                    const caret = e.target.selectionStart;

                    set_custom_hex(val);
                    if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                      if (mode === "text") {
                        on_font_color_change(val);
                      } else {
                        on_bg_color_change(val);
                      }
                      requestAnimationFrame(() => {
                        const input = hex_input_ref.current;

                        if (!input) return;

                        input.focus();
                        if (caret !== null) {
                          input.setSelectionRange(caret, caret);
                        }
                      });
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const normalized = normalize_hex_color(custom_hex);

                      if (normalized) {
                        set_custom_hex(normalized);
                        if (mode === "text") {
                          on_font_color_change(normalized);
                        } else {
                          on_bg_color_change(normalized);
                        }
                      }
                      set_open(false);
                    }
                  }}
                  onMouseDown={(e) => e.stopPropagation()}
                />
              </div>
            </div>
          </div>
        ),
        document.body,
      )}
    </div>
  );
}
