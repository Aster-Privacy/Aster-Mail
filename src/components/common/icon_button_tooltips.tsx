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
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  enclosing_menu,
  has_own_popup_open,
  place_tip,
  tip_covers_open_surface,
} from "@/lib/tip_placement";

const SHOW_DELAY_MS = 450;

interface TipTarget {
  element: HTMLElement;
  label: string;
}

function find_target(node: EventTarget | null): TipTarget | null {
  if (!(node instanceof Element)) return null;

  const element = node.closest<HTMLElement>(
    "button[aria-label], a[aria-label], [role='button'][aria-label]",
  );

  if (!element || element.title || element.textContent?.trim()) return null;

  const label = element.getAttribute("aria-label")?.trim();

  return label ? { element, label } : null;
}

function has_own_tooltip(element: HTMLElement): boolean {
  return (
    element.hasAttribute("aria-describedby") ||
    has_own_popup_open(element) ||
    !!document.querySelector(".aster_tip_portal:not([data-icon-tip])")
  );
}

export function IconButtonTooltips() {
  const [target, set_target] = useState<TipTarget | null>(null);
  const tip_ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let pending: HTMLElement | null = null;

    const hide = () => {
      clearTimeout(timer);
      pending = null;
      set_target(null);
    };

    const schedule = (node: EventTarget | null) => {
      const found = find_target(node);

      if (found && found.element === pending) return;

      hide();
      if (!found) return;

      pending = found.element;
      timer = setTimeout(() => {
        if (!found.element.isConnected || has_own_tooltip(found.element)) {
          return;
        }

        set_target(found);
      }, SHOW_DELAY_MS);
    };

    const on_pointer_over = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      schedule(event.target);
    };

    const on_focus_in = (event: FocusEvent) => {
      const node = event.target;

      if (node instanceof Element && node.matches(":focus-visible")) {
        schedule(node);
      }
    };

    document.addEventListener("pointerover", on_pointer_over);
    document.addEventListener("focusin", on_focus_in);
    document.addEventListener("focusout", hide);
    document.addEventListener("pointerdown", hide, true);
    document.addEventListener("keydown", hide, true);
    document.addEventListener("scroll", hide, true);
    window.addEventListener("blur", hide);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", on_pointer_over);
      document.removeEventListener("focusin", on_focus_in);
      document.removeEventListener("focusout", hide);
      document.removeEventListener("pointerdown", hide, true);
      document.removeEventListener("keydown", hide, true);
      document.removeEventListener("scroll", hide, true);
      window.removeEventListener("blur", hide);
    };
  }, []);

  useLayoutEffect(() => {
    const tip = tip_ref.current;

    if (!tip || !target) return;

    const size = { width: tip.offsetWidth, height: tip.offsetHeight };
    const place = place_tip(
      target.element.getBoundingClientRect(),
      size,
      { width: window.innerWidth, height: window.innerHeight },
      enclosing_menu(target.element),
    );

    tip.style.top = `${place.top}px`;
    tip.style.left = `${place.left}px`;
    tip.style.visibility = tip_covers_open_surface(target.element, place, size)
      ? "hidden"
      : "visible";
  }, [target]);

  if (!target) return null;

  return createPortal(
    <div
      ref={tip_ref}
      data-icon-tip
      className="aster_tip_portal"
      role="tooltip"
      style={{ position: "fixed", pointerEvents: "none" }}
    >
      {target.label}
    </div>,
    document.body,
  );
}
