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
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

type ExplainTipPosition = "top" | "right" | "bottom" | "left";

interface ExplainTipProps {
  tip: string | null;
  position?: ExplainTipPosition;
  delay?: number;
  open_on_tap?: boolean;
  children: ReactNode;
}

export function ExplainTip({
  tip,
  position = "bottom",
  delay = 400,
  open_on_tap = false,
  children,
}: ExplainTipProps) {
  const [open, set_open] = useState(false);
  const pointer_inside_ref = useRef(false);
  const opens_on_tap_ref = useRef(false);
  const trigger_ref = useRef<HTMLButtonElement>(null);
  const is_open = open && !!tip;

  useEffect(() => {
    if (!is_open) return;

    const close = () => set_open(false);
    const close_when_hidden = () => {
      if (document.hidden) close();
    };

    window.addEventListener("blur", close);
    window.addEventListener("wheel", close, { passive: true });
    document.addEventListener("visibilitychange", close_when_hidden);

    return () => {
      window.removeEventListener("blur", close);
      window.removeEventListener("wheel", close);
      document.removeEventListener("visibilitychange", close_when_hidden);
    };
  }, [is_open]);

  const handle_open_change = (next: boolean) => {
    if (next) {
      const is_keyboard_focused =
        trigger_ref.current?.matches(":focus-visible") ?? false;

      if (!tip || document.hidden) return;
      if (!pointer_inside_ref.current && !is_keyboard_focused) return;
    }

    set_open(next);
  };

  return (
    <TooltipPrimitive.Provider delayDuration={delay} skipDelayDuration={0}>
      <TooltipPrimitive.Root open={is_open} onOpenChange={handle_open_change}>
        <TooltipPrimitive.Trigger
          ref={trigger_ref}
          asChild
          onPointerEnter={() => {
            pointer_inside_ref.current = true;
          }}
          onPointerLeave={() => {
            pointer_inside_ref.current = false;
            set_open(false);
          }}
          onPointerDown={(event) => {
            opens_on_tap_ref.current =
              open_on_tap && event.pointerType !== "mouse" && !is_open;
          }}
          onClick={(event) => {
            if (!opens_on_tap_ref.current) return;
            opens_on_tap_ref.current = false;
            event.preventDefault();
            set_open(true);
          }}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            className="aster_tip_portal"
            collisionPadding={8}
            side={position}
            sideOffset={6}
          >
            {tip}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
