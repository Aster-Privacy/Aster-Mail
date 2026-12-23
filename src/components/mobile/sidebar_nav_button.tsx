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
import type { MobileSidebarNavButtonProps } from "@aster/ui";
import type { SidebarCountKind } from "@/components/common/sidebar_count";

import { MobileSidebarNavButton } from "@aster/ui";

import { CountBadge } from "@/components/common/count_badge";
import { SidebarRowTrailing } from "@/components/common/sidebar_row_trailing";
import { app_locale } from "@/utils/date_format";

export interface SidebarNavButtonProps extends Omit<
  MobileSidebarNavButtonProps,
  "locale"
> {
  count_kind?: SidebarCountKind;
  has_mute_slot?: boolean;
  muted_label?: string;
}

export function SidebarNavButton({
  count,
  count_kind = "unread",
  has_mute_slot = true,
  muted_label,
  trailing,
  ...props
}: SidebarNavButtonProps) {
  return (
    <MobileSidebarNavButton
      {...props}
      locale={app_locale()}
      trailing={
        <SidebarRowTrailing
          is_mobile
          has_mute_slot={has_mute_slot}
          muted_label={muted_label}
        >
          {trailing}
          <CountBadge is_mobile count={count ?? 0} kind={count_kind} />
        </SidebarRowTrailing>
      }
    />
  );
}
