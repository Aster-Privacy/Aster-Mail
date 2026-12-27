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
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { ReactNode } from "react";

import { Tooltip } from "@aster/ui";

interface HeadingRingButtonProps {
  percent: number;
  color: string;
  icon: ReactNode;
  label: string;
  tip: string;
  on_click: () => void;
  action?: ReactNode;
  pending?: boolean;
  children: ReactNode;
}

export function HeadingRingButton({
  percent,
  color,
  icon,
  label,
  tip,
  on_click,
  action,
  pending = false,
  children,
}: HeadingRingButtonProps) {
  const is_full = percent >= 100;

  return (
    <div
      className={`inline-flex h-9 items-center self-center rounded-full bg-[color-mix(in_srgb,var(--text-muted)_14%,transparent)] transition-colors hover:bg-[color-mix(in_srgb,var(--text-muted)_22%,transparent)] ${action ? "pe-1.5" : ""}`}
    >
      <Tooltip tip={tip}>
        <button
          aria-busy={pending || undefined}
          aria-label={label}
          disabled={pending}
          className={`inline-flex h-9 items-center gap-2.5 rounded-full ps-1.5 text-sm font-medium leading-none tabular-nums text-txt-primary focus-visible:ring-2 focus-visible:ring-brand ${action ? "pe-3" : "pe-3.5"}`}
          data-percent={percent}
          type="button"
          onClick={on_click}
        >
          <span
            aria-hidden="true"
            className="relative grid size-7 shrink-0 place-items-center"
          >
            <svg
              className="absolute inset-0 size-7"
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
              {percent > 0 && (
                <circle
                  cx="16"
                  cy="16"
                  pathLength="100"
                  r="13.5"
                  stroke={color}
                  strokeDasharray={`${percent} 100`}
                  strokeLinecap={is_full ? "butt" : "round"}
                  strokeWidth="3.5"
                  transform="rotate(-90 16 16)"
                />
              )}
            </svg>
            {icon}
          </span>
          <span className="flex h-8 items-center leading-normal">
            {children}
          </span>
        </button>
      </Tooltip>
      {action}
    </div>
  );
}
