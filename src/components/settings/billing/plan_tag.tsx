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

interface PlanTagProps {
  children: ReactNode;
  tone?: "accent" | "neutral";
  className?: string;
}

const TONES = {
  accent: {
    backgroundColor: "var(--accent-color)",
    color: "var(--accent-fg, #ffffff)",
  },
  neutral: {
    backgroundColor: "color-mix(in srgb, var(--text-primary) 12%, transparent)",
    color: "var(--text-primary)",
  },
};

export function PlanTag({
  children,
  tone = "accent",
  className = "",
}: PlanTagProps) {
  return (
    <span
      className={`inline-flex flex-shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold leading-4 ${className}`}
      data-testid="plan_tag"
      style={TONES[tone]}
    >
      {children}
    </span>
  );
}
