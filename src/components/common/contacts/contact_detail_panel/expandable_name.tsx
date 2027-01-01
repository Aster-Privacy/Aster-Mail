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
import { useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface ExpandableNameProps {
  name: string;
  copy_label?: string;
  on_copy?: () => void;
}

export function ExpandableName({
  name,
  copy_label,
  on_copy,
}: ExpandableNameProps) {
  const label_ref = useRef<HTMLSpanElement>(null);
  const [is_clipped, set_is_clipped] = useState(false);
  const [is_expanded, set_is_expanded] = useState(false);

  useLayoutEffect(() => {
    const label = label_ref.current;

    if (!label) return;

    const measure = () => {
      label.style.whiteSpace = "nowrap";
      const overflows = label.scrollWidth > label.clientWidth;

      label.style.removeProperty("white-space");
      set_is_clipped(overflows);
      if (!overflows) set_is_expanded(false);
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(measure);

    observer.observe(label);

    return () => observer.disconnect();
  }, [name, is_clipped]);

  const label = (
    <span
      ref={label_ref}
      className={cn(
        "block",
        is_expanded ? "whitespace-normal [overflow-wrap:anywhere]" : "truncate",
      )}
      title={on_copy ? undefined : name}
    >
      {name}
    </span>
  );

  if (!is_clipped && !on_copy) return label;

  return (
    <button
      aria-expanded={is_clipped ? is_expanded : undefined}
      className="block max-w-full cursor-pointer rounded-[4px] [text-align:inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-color)]"
      title={on_copy ? copy_label : undefined}
      type="button"
      onClick={() => {
        if (is_clipped) set_is_expanded((current) => !current);
        on_copy?.();
      }}
    >
      {label}
    </button>
  );
}
