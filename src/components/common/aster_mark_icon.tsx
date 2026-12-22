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
import { useId } from "react";

export function AsterMarkIcon({
  className,
  brand = false,
}: {
  className?: string;
  brand?: boolean;
}) {
  const gradient_id = useId().replace(/:/g, "");
  const back_fill = brand ? `url(#${gradient_id}_back)` : undefined;
  const front_fill = brand ? `url(#${gradient_id}_front)` : undefined;
  const back_opacity = brand ? undefined : "0.55";

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      focusable="false"
      viewBox="183.7 211 632.6 587"
    >
      {brand && (
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={`${gradient_id}_back`}
            x1="0"
            x2="0"
            y1="211"
            y2="565"
          >
            <stop offset="0" stopColor="#2256dd" />
            <stop offset="1" stopColor="#1d45b5" />
          </linearGradient>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={`${gradient_id}_front`}
            x1="0"
            x2="0"
            y1="383"
            y2="798"
          >
            <stop offset="0" stopColor="#1c5cfb" />
            <stop offset="1" stopColor="#1f54dd" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M745.3,543.4l70.9-84v-67.4V249.4h0c0.1-10.1-3.3-20.3-10.2-28c-13.6-15.2-35.6-15.2-49.2,0L607,357.3v0l-51,46.2l122.1,157.7C701.2,570.1,728.1,563.9,745.3,543.4z"
        fill={back_fill}
        opacity={back_opacity}
      />
      <path
        d="M183.8,392.1v67.4l70.9,84c12.2,14.4,29.1,21.8,46.1,21.8c7.1,0,14.2-1.3,21-3.9L444,403.5l-51-46.2L243.1,221.3c-13.6-15.2-35.6-15.2-49.2,0c-6.9,7.7-10.3,17.9-10.2,28h0V392.1z"
        fill={back_fill}
        opacity={back_opacity}
      />
      <path
        d="M339.4,550.9l151.9-128.3c5.1-4.3,12.2-4.3,17.3,0l128.9,108.8L520.5,428.8l-2.2-2.8l0,0c-5.1-5.7-11.7-8.5-18.3-8.5s-13.2,2.8-18.3,8.5l0,0l-2.2,2.8L324.9,560C330,557.8,334.9,554.7,339.4,550.9z"
        fill={front_fill}
      />
      <path
        d="M816.2,518.8l-70.9,84c-21.8,25.9-59.1,29.2-84.7,7.5L508.7,481.9c-5.1-4.3-12.2-4.3-17.3,0L339.4,610.2c-11.4,9.6-25,14.3-38.6,14.3c-17,0-34-7.4-46.1-21.8l-70.9-84v168.8v2.4c0,55.2,39.8,99.9,89,99.9c1.5,0.1,2.9,0.1,4.3,0h445.8c1.5,0.1,2.9,0.1,4.3,0h0c49.1,0,89-44.7,89-99.9V584.4l0,0V518.8z"
        fill={front_fill}
      />
      <path
        d="M816.3,383.7L709.5,510c-4.9,5.8-13.2,6.5-19,1.7L538.6,383.4c-22.7-19.2-54.5-19.2-77.2,0L309.5,511.7c-5.8,4.9-14.1,4.1-19-1.7L183.7,383.6v75.7l71,84.1c12.2,14.4,29.1,21.8,46.1,21.8c13.6,0,27.2-4.7,38.6-14.3l151.9-128.3c5.1-4.3,12.2-4.3,17.3,0l151.9,128.3c25.7,21.7,62.9,18.4,84.7-7.5l71-84V383.7z"
        fill={front_fill}
      />
    </svg>
  );
}
