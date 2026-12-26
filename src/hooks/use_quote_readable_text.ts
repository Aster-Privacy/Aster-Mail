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
import type { RefObject } from "react";

import { useEffect, useId } from "react";

import {
  QUOTE_SCOPE_ATTRIBUTE,
  build_quote_readable_css,
} from "@/lib/compose_quote_readable";

export function use_quote_readable_text(
  editor_ref: RefObject<HTMLElement | null>,
): void {
  const scope = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  useEffect(() => {
    if (typeof document === "undefined") return;

    const style_element = document.createElement("style");
    let watched: HTMLElement | null = null;
    let frame = 0;

    const content_observer = new MutationObserver(() => schedule());

    const update = () => {
      frame = 0;

      const editor = editor_ref.current;

      if (editor !== watched) {
        content_observer.disconnect();
        watched = editor;

        if (editor) {
          content_observer.observe(editor, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["style", "color", "bgcolor"],
          });
        }
      }

      style_element.textContent = "";

      if (!editor) return;

      editor.setAttribute(QUOTE_SCOPE_ATTRIBUTE, scope);

      const css = build_quote_readable_css(editor, scope);

      if (!css) {
        style_element.remove();

        return;
      }

      style_element.textContent = css;
      if (!style_element.isConnected) document.head.appendChild(style_element);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();

    const theme_observer = new MutationObserver(schedule);
    const theme_options = {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    };

    theme_observer.observe(document.documentElement, theme_options);
    theme_observer.observe(document.body, theme_options);
    document.addEventListener("focusin", schedule);

    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;

    media?.addEventListener?.("change", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      content_observer.disconnect();
      theme_observer.disconnect();
      document.removeEventListener("focusin", schedule);
      media?.removeEventListener?.("change", schedule);
      style_element.remove();
    };
  }, [editor_ref, scope]);
}
