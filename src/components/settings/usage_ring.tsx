// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import type { ReactNode } from "react";

import { Tooltip } from "@aster/ui";

interface UsageRingProps {
  percent: number;
  color?: string;
  icon?: ReactNode;
  label: string;
  tip?: string;
  children?: ReactNode;
}

export function UsageRing({
  percent,
  color = "var(--accent-color)",
  icon,
  label,
  tip,
  children,
}: UsageRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  const ring = (
    <span
      aria-label={label}
      className="inline-flex h-8 items-center gap-2 self-center text-sm font-medium leading-none tabular-nums text-txt-primary"
      role="img"
    >
      <span
        aria-hidden="true"
        className="relative grid size-8 shrink-0 place-items-center"
      >
        <svg
          className="absolute inset-0 size-8"
          fill="none"
          viewBox="0 0 32 32"
        >
          <circle
            cx="16"
            cy="16"
            r="13.5"
            stroke="var(--text-muted)"
            strokeOpacity="0.28"
            strokeWidth="3.5"
          />
          {clamped > 0 && (
            <circle
              cx="16"
              cy="16"
              pathLength="100"
              r="13.5"
              stroke={color}
              strokeDasharray={`${clamped} 100`}
              strokeLinecap="round"
              strokeWidth="3.5"
              transform="rotate(-90 16 16)"
            />
          )}
        </svg>
        {icon}
      </span>
      {children && (
        <span
          aria-hidden="true"
          className="flex h-8 items-center leading-normal"
        >
          {children}
        </span>
      )}
    </span>
  );

  return tip ? <Tooltip tip={tip}>{ring}</Tooltip> : ring;
}
