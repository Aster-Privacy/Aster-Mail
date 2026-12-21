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
import type { ToastPositionLayout } from "@/components/toast/toast_position";

import { useLayoutEffect, useState, type RefObject } from "react";

const FOOTER_SELECTOR = "[data-compose-footer]";
const TOAST_SELECTOR = ".bg-modal-bg.border";
const TOAST_ZONE_PX = 80;
const CLEARANCE_GAP_PX = 8;

interface FooterRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export function compose_footer_lift(
  footers: FooterRect[],
  toast: { left: number; right: number },
  viewport_height: number,
): number {
  return footers
    .filter(
      (footer) =>
        footer.bottom > footer.top &&
        footer.top < viewport_height &&
        footer.left < toast.right &&
        footer.right > toast.left,
    )
    .sort((a, b) => b.bottom - a.bottom)
    .reduce(
      (lift, footer) =>
        viewport_height - footer.bottom < lift + TOAST_ZONE_PX
          ? Math.max(lift, viewport_height - footer.top)
          : lift,
      0,
    );
}

export function lift_clear_of_compose_footer<T extends ToastPositionLayout>(
  layout: T,
  lift: number,
): T {
  if (lift <= 0 || !("bottom" in layout.style)) return layout;

  return {
    ...layout,
    style: {
      bottom: `max(${layout.style.bottom}, ${Math.round(lift) + CLEARANCE_GAP_PX}px)`,
    },
  };
}

export function use_compose_footer_lift(
  host_ref: RefObject<HTMLElement>,
): number {
  const [lift, set_lift] = useState(0);

  useLayoutEffect(() => {
    const host = host_ref.current;

    if (!host) return;

    const measure = () => {
      const toast = host.querySelector(TOAST_SELECTOR);

      set_lift(
        toast
          ? compose_footer_lift(
              Array.from(document.querySelectorAll(FOOTER_SELECTOR), (footer) =>
                footer.getBoundingClientRect(),
              ),
              toast.getBoundingClientRect(),
              window.innerHeight,
            )
          : 0,
      );
    };

    const observer = new MutationObserver(measure);

    observer.observe(host, { childList: true, subtree: true });
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [host_ref]);

  return lift;
}
