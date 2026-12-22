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
import type { SidebarCountKind } from "@/components/common/sidebar_count";

import {
  sidebar_count_class,
  use_sidebar_count_label,
} from "@/components/common/sidebar_count";
import { app_locale } from "@/utils/date_format";

const MAX_MOBILE_COUNT = 999;

interface CountBadgeProps {
  count: number;
  kind?: SidebarCountKind;
  is_active?: boolean;
  is_mobile?: boolean;
}

export function CountBadge({
  count,
  kind = "unread",
  is_active = false,
  is_mobile = false,
}: CountBadgeProps) {
  const count_label = use_sidebar_count_label();
  const safe_count = Number.isFinite(count) ? Math.floor(count) : 0;

  if (safe_count <= 0) return null;

  const label = count_label(kind, safe_count);
  const is_capped = is_mobile && safe_count > MAX_MOBILE_COUNT;
  const shown = is_capped ? MAX_MOBILE_COUNT : safe_count;

  return (
    <span
      aria-label={label}
      className={`${is_mobile ? "shrink-0 text-[13px]" : "text-[12px]"} ${sidebar_count_class(kind, is_active)}`}
      role="img"
      title={label}
    >
      {`${shown.toLocaleString(app_locale())}${is_capped ? "+" : ""}`}
    </span>
  );
}
