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
import type { Badge } from "@/services/api/user";

import { memo } from "react";
import { BadgeChip as BadgeChipView } from "@aster/ui";

import { app_locale } from "@/utils/date_format";

interface BadgeChipProps {
  badge: Badge;
  size?: "xs" | "sm" | "md";
  show_find_order?: boolean;
  show_label?: boolean;
  className?: string;
  title?: string;
}

export const BadgeChip = memo(function BadgeChip(props: BadgeChipProps) {
  return (
    <BadgeChipView
      {...props}
      className={['mail_label_chip mail_member_badge', props.size === 'md' && 'mail_label_open', props.className].filter(Boolean).join(' ')}
      locale={app_locale()}
    />
  );
});
