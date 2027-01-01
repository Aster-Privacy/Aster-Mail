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
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

interface LiveRangeProps {
  label: string;
  value: number;
  value_text: string;
  min: number;
  max: number;
  step?: number;
  className?: string;
  on_change: (value: number) => void;
  on_commit: () => void;
}

export function LiveRange({
  label,
  value,
  value_text,
  min,
  max,
  step = 1,
  className,
  on_change,
  on_commit,
}: LiveRangeProps) {
  const fraction = (value - min) / (max - min);

  return (
    <div
      className={cn("settings_live_range", className)}
      style={{ "--range_fraction": fraction } as CSSProperties}
    >
      <input
        aria-label={label}
        aria-valuetext={value_text}
        max={max}
        min={min}
        step={step}
        type="range"
        value={value}
        onBlur={on_commit}
        onChange={(event) => on_change(event.target.valueAsNumber)}
        onKeyUp={on_commit}
        onLostPointerCapture={on_commit}
        onPointerUp={on_commit}
      />
    </div>
  );
}
