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
import { useEffect, useMemo, useState } from "react";

import { qr_layout } from "@/lib/qr_layout";

const MODULE_COLOR = "#0f172a";

const pixel_ratio = () => window.devicePixelRatio || 1;

function use_pixel_ratio() {
  const [ratio, set_ratio] = useState(pixel_ratio);

  useEffect(() => {
    const update = () => set_ratio(pixel_ratio());

    window.addEventListener("resize", update);

    return () => window.removeEventListener("resize", update);
  }, []);

  return ratio;
}

interface RoundedQrCodeProps {
  value: string;
  size?: number;
  aria_label?: string;
}

export const RoundedQrCode = ({
  value,
  size = 240,
  aria_label,
}: RoundedQrCodeProps) => {
  const ratio = use_pixel_ratio();
  const { canvas, unit, modules, finders } = useMemo(
    () => qr_layout(value, Math.floor(size * ratio)),
    [value, size, ratio],
  );

  return (
    <div
      aria-label={aria_label}
      className="overflow-hidden rounded-2xl bg-white"
      role={aria_label ? "img" : undefined}
      style={{ width: size, height: size }}
    >
      <svg
        aria-hidden="true"
        className="block max-w-none"
        fill={MODULE_COLOR}
        style={{ width: canvas / ratio, height: canvas / ratio }}
        viewBox={`0 0 ${canvas} ${canvas}`}
      >
        <path d={modules} shapeRendering="crispEdges" />
        {finders.map(({ x, y }) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <rect height={unit * 7} rx={unit * 2} width={unit * 7} />
            <rect
              fill="#ffffff"
              height={unit * 5}
              rx={unit * 1.25}
              width={unit * 5}
              x={unit}
              y={unit}
            />
            <rect
              height={unit * 3}
              rx={unit * 0.9}
              width={unit * 3}
              x={unit * 2}
              y={unit * 2}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};
