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
import type { ReactNode } from "react";

import { useEffect, useRef, useState } from "react";
import { InformationCircleIcon } from "@heroicons/react/16/solid";
import { Popover, PopoverContent, PopoverTrigger } from "@aster/ui";

const CLOSE_DELAY_MS = 120;

export function HoverInfo({
  title,
  description,
  label,
  children,
}: {
  title?: string;
  description: string;
  label: string;
  children: ReactNode;
}) {
  const [open, set_open] = useState(false);
  const close_timer = useRef<number | null>(null);

  const cancel_close = () => {
    if (close_timer.current !== null) {
      window.clearTimeout(close_timer.current);
      close_timer.current = null;
    }
  };

  const show = () => {
    cancel_close();
    set_open(true);
  };

  const hide_soon = () => {
    cancel_close();
    close_timer.current = window.setTimeout(() => {
      close_timer.current = null;
      set_open(false);
    }, CLOSE_DELAY_MS);
  };

  useEffect(() => cancel_close, []);

  return (
    <Popover open={open} onOpenChange={set_open}>
      <PopoverTrigger asChild>
        <button
          aria-label={label}
          className="-my-1 inline-flex cursor-default items-center gap-1 rounded-full py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          type="button"
          onBlur={hide_soon}
          onFocus={show}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") show();
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") hide_soon();
          }}
        >
          {children}
          <InformationCircleIcon
            aria-hidden="true"
            className="h-4 w-4 text-txt-muted"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="aster_info_popover z-[200]"
        collisionPadding={12}
        sideOffset={6}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onPointerEnter={show}
        onPointerLeave={hide_soon}
      >
        {title && <p className="aster_info_popover_title">{title}</p>}
        <p className="aster_info_popover_body">{description}</p>
      </PopoverContent>
    </Popover>
  );
}
