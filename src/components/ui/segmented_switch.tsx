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
import { useId, useRef } from "react";
import { motion } from "framer-motion";

import { use_should_reduce_motion } from "@aster/ui";

interface SegmentedSwitchOption {
  value: string | number;
  label: string;
}

interface SegmentedSwitchProps {
  options: SegmentedSwitchOption[];
  value: string | number;
  on_change: (value: string | number) => void;
  label: string;
  disabled?: boolean;
}

export function SegmentedSwitch({
  options,
  value,
  on_change,
  label,
  disabled = false,
}: SegmentedSwitchProps) {
  const group_id = useId();
  const reduce_motion = use_should_reduce_motion();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const active_index = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );

  const handle_key = (event: React.KeyboardEvent, index: number) => {
    const forward = event.key === "ArrowRight" || event.key === "ArrowDown";
    const backward = event.key === "ArrowLeft" || event.key === "ArrowUp";

    if (!forward && !backward) return;
    event.preventDefault();
    const next = (index + (forward ? 1 : -1) + options.length) % options.length;

    refs.current[next]?.focus();
    on_change(options[next].value);
  };

  return (
    <div
      aria-label={label}
      className="aster_switcher"
      data-disabled={disabled || undefined}
      role="radiogroup"
      style={{
        gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`,
      }}
    >
      {options.map((option, index) => {
        const selected = index === active_index;

        return (
          <button
            key={option.value}
            ref={(node) => {
              refs.current[index] = node;
            }}
            aria-checked={selected}
            className="aster_switcher_option"
            disabled={disabled}
            role="radio"
            tabIndex={selected ? 0 : -1}
            type="button"
            onClick={() => on_change(option.value)}
            onKeyDown={(event) => handle_key(event, index)}
          >
            {selected && (
              <motion.span
                aria-hidden="true"
                className="aster_switcher_thumb"
                layoutId={`aster_switcher_thumb_${group_id}`}
                transition={
                  reduce_motion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 520, damping: 38, mass: 0.8 }
                }
              />
            )}
            <span className="aster_switcher_label">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
