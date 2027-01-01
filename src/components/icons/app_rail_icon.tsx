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

import {
  DATED_ICON_FONT_STACK,
  DATED_ICON_FONT_WEIGHT,
  dated_icon_box,
  use_dated_calendar_layout,
} from "@/lib/dated_calendar_icon";

export type AppRailIconName = "calendar" | "contacts" | "security";

type BrandIconName = Exclude<AppRailIconName, "calendar">;

interface AppRailIconProps {
  name: AppRailIconName;
}

const ICON_SIZE = 24;
const ICON_CLASS = "app_rail_icon";
const ART_SIZE = 1932;
const CALENDAR_ART_SIZE = 256;
const TILE_FILL = "var(--rail-icon-color)";
const DETAIL_FILL = "var(--rail-icon-detail)";

function ContactsArt({ shade_id }: { shade_id: string }) {
  return (
    <>
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={shade_id}
          x1="708"
          x2="1838"
          y1="0"
          y2="0"
        >
          <stop offset="0" stopColor="#000000" stopOpacity="0.24" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M460 81H250A156 156 0 0 0 94 237V1695A156 156 0 0 0 250 1851H460Z"
        fill={TILE_FILL}
      />
      <path
        d="M584 81H1682A156 156 0 0 1 1838 237V1695A156 156 0 0 1 1682 1851H584Z"
        fill={TILE_FILL}
      />
      <path
        d="M708 81H1682A156 156 0 0 1 1838 237V1695A156 156 0 0 1 1682 1851H708Z"
        fill={`url(#${shade_id})`}
      />
      <circle cx="1273" cy="653" fill={DETAIL_FILL} r="235" />
      <path
        d="M843 1388A430 430 0 0 1 1703 1388A38 38 0 0 1 1681 1424A980 980 0 0 1 865 1424A38 38 0 0 1 843 1388Z"
        fill={DETAIL_FILL}
      />
    </>
  );
}

function SecurityArt({ shade_id }: { shade_id: string }) {
  return (
    <>
      <defs>
        <linearGradient
          gradientUnits="userSpaceOnUse"
          id={shade_id}
          x1="0"
          x2="0"
          y1="963"
          y2="1851"
        >
          <stop offset="0" stopColor="#000000" stopOpacity="0.32" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      <path
        d="M94 852V237A156 156 0 0 1 250 81H1682A156 156 0 0 1 1838 237V852H1625A698.6 698.6 0 0 0 308 852Z"
        fill={TILE_FILL}
      />
      <path
        d="M94 963H391A588 588 0 0 1 1542 963H1838V1695A156 156 0 0 1 1682 1851H250A156 156 0 0 1 94 1695Z"
        fill={TILE_FILL}
      />
      <path
        d="M94 1088H395A125 125 0 0 0 517 989A459 459 0 0 1 1415 989A125 125 0 0 0 1537 1088H1838V1695A156 156 0 0 1 1682 1851H250A156 156 0 0 1 94 1695Z"
        fill={`url(#${shade_id})`}
      />
      <circle cx="966" cy="1249" fill={DETAIL_FILL} r="160" />
      <rect
        fill={DETAIL_FILL}
        height="343"
        rx="80"
        width="161"
        x="885.5"
        y="1300"
      />
    </>
  );
}

function BrandIcon({ name }: { name: BrandIconName }) {
  const shade_id = `rail_icon_${useId().replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      className={ICON_CLASS}
      data-app-rail-icon={name}
      focusable="false"
      height={ICON_SIZE}
      viewBox={`0 0 ${ART_SIZE} ${ART_SIZE}`}
      width={ICON_SIZE}
      xmlns="http://www.w3.org/2000/svg"
    >
      {name === "contacts" ? (
        <ContactsArt shade_id={shade_id} />
      ) : (
        <SecurityArt shade_id={shade_id} />
      )}
    </svg>
  );
}

function CalendarIcon() {
  const shade_id = `rail_icon_${useId().replace(/:/g, "")}`;
  const layout = use_dated_calendar_layout("rail");
  const label_scale = CALENDAR_ART_SIZE / dated_icon_box("rail").width;

  return (
    <svg
      aria-hidden="true"
      className={`${ICON_CLASS} app_rail_icon_calendar`}
      data-dated-calendar-icon="rail"
      focusable="false"
      height={ICON_SIZE}
      viewBox={`0 0 ${CALENDAR_ART_SIZE} ${CALENDAR_ART_SIZE}`}
      width={ICON_SIZE}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient
          cx="25"
          cy="34"
          gradientUnits="userSpaceOnUse"
          id={shade_id}
          r="200"
        >
          <stop
            offset="0"
            style={{ stopColor: "var(--rail-calendar-back-start)" }}
          />
          <stop
            offset="0.45"
            style={{ stopColor: "var(--rail-calendar-back-middle)" }}
          />
          <stop
            offset="1"
            style={{ stopColor: "var(--rail-calendar-back-end)" }}
          />
        </radialGradient>
      </defs>
      <path
        d="M39 34H217A14 14 0 0 1 231 48V87H95A16 16 0 0 0 79 103V223H39A14 14 0 0 1 25 209V48A14 14 0 0 1 39 34Z"
        fill={`url(#${shade_id})`}
      />
      <path
        d="M94 72H231V87H95A16 16 0 0 0 79 103V223H64V102A30 30 0 0 1 94 72Z"
        fill="var(--rail-calendar-edge)"
      />
      <path
        d="M100 99H231V215A8 8 0 0 1 223 223H94V105A6 6 0 0 1 100 99Z"
        fill="var(--rail-calendar-page)"
      />
      {layout && (
        <text
          fill={DETAIL_FILL}
          fontFamily={DATED_ICON_FONT_STACK}
          fontSize={layout.font_px * label_scale}
          fontWeight={DATED_ICON_FONT_WEIGHT}
          style={{ fontKerning: "none" }}
          textAnchor="middle"
          textRendering="geometricPrecision"
          x={layout.x * label_scale}
          y={layout.y * label_scale}
        >
          {layout.label}
        </text>
      )}
    </svg>
  );
}

export function AppRailIcon({ name }: AppRailIconProps) {
  if (name === "calendar") return <CalendarIcon />;

  return <BrandIcon name={name} />;
}
