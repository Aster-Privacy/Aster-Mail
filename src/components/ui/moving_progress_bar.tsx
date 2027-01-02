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
interface MovingProgressBarProps {
  percent: number | null;
  label?: string;
  className?: string;
}

export function MovingProgressBar({
  percent,
  label,
  className = "",
}: MovingProgressBarProps) {
  const is_unknown = percent === null;
  const value = is_unknown ? 100 : Math.min(100, Math.max(0, percent));

  return (
    <div
      aria-label={label}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={is_unknown ? undefined : Math.round(value)}
      className={`relative h-1 w-full overflow-hidden rounded-full ${className}`}
      role="progressbar"
      style={{
        backgroundColor:
          "color-mix(in srgb, var(--text-primary) 10%, transparent)",
      }}
    >
      <div
        className="relative h-full overflow-hidden rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
        style={{
          width: `${value}%`,
          backgroundColor: is_unknown
            ? "color-mix(in srgb, var(--accent-color) 35%, transparent)"
            : "var(--accent-color)",
        }}
      >
        <div className="moving_progress_sweep absolute inset-y-0 w-1/3" />
      </div>
    </div>
  );
}
