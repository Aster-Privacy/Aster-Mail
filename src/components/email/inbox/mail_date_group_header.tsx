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
import {
  is_sender_group_key,
  type MailListGroupKey,
} from "@/lib/mail_date_groups";

import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export type MailDateGroupHeaderVariant = "desktop" | "mobile";

export const MAIL_DATE_GROUP_HEADER_HEIGHT_PX: Record<
  MailDateGroupHeaderVariant,
  number
> = {
  desktop: 32,
  mobile: 36,
};

export const MAIL_DATE_GROUP_CHEVRON_PX = 14;
export const MAIL_DATE_GROUP_NO_AVATAR_GAP_PX = 8;

const VARIANT_ROW_CLASS: Record<MailDateGroupHeaderVariant, string> = {
  desktop: "mail_date_group_header h-8 px-3 sm:px-4 border-t border-edge-secondary",
  mobile: "h-9 px-4 bg-transparent hover:bg-surf-hover",
};

const VARIANT_AVATAR_GAP_CLASS: Record<MailDateGroupHeaderVariant, string> = {
  desktop: "gap-2 sm:gap-3",
  mobile: "gap-3",
};

interface MailDateGroupHeaderProps {
  group: MailListGroupKey;
  label?: string;
  collapsed: boolean;
  on_toggle: (group: MailListGroupKey) => void;
  variant?: MailDateGroupHeaderVariant;
  avatar_slot_px?: number | null;
  is_first?: boolean;
  first_row_unread?: boolean;
  class_name?: string;
}

function MailDateGroupChevron({
  collapsed,
}: {
  collapsed: boolean;
}): React.ReactElement {
  return (
    <svg
      aria-hidden
      className={cn(
        "shrink-0 origin-center transition-transform duration-150 ease-out motion-reduce:transition-none",
        collapsed && "-rotate-90 rtl:rotate-90",
      )}
      data-date-group-chevron=""
      fill="none"
      height={MAIL_DATE_GROUP_CHEVRON_PX}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      viewBox="0 0 14 14"
      width={MAIL_DATE_GROUP_CHEVRON_PX}
    >
      <path d="M3.5 5.25 7 8.75l3.5-3.5" />
    </svg>
  );
}

export function MailDateGroupHeader({
  group,
  label,
  collapsed,
  on_toggle,
  variant = "desktop",
  avatar_slot_px = null,
  is_first = false,
  first_row_unread = false,
  class_name,
}: MailDateGroupHeaderProps): React.ReactElement {
  const { t } = use_i18n();
  const has_avatar_column = avatar_slot_px !== null && avatar_slot_px > 0;
  const chevron = <MailDateGroupChevron collapsed={collapsed} />;
  const text = is_sender_group_key(group)
    ? label || t("mail.sender_group_unknown")
    : t(`mail.date_group_${group}`);

  return (
    <button
      aria-expanded={!collapsed}
      className={cn(
        "flex w-full shrink-0 items-center text-start text-txt-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40",
        VARIANT_ROW_CLASS[variant],
        is_first && "border-t-transparent",
        variant === "desktop" &&
          first_row_unread &&
          "mail_date_group_header_unread",
        has_avatar_column ? VARIANT_AVATAR_GAP_CLASS[variant] : "gap-2",
        class_name,
      )}
      data-date-group={group}
      type="button"
      onClick={() => on_toggle(group)}
      onContextMenu={(e) => e.stopPropagation()}
    >
      {has_avatar_column ? (
        <span
          className="flex shrink-0 items-center justify-center"
          data-date-group-slot=""
          style={{ width: avatar_slot_px }}
        >
          {chevron}
        </span>
      ) : (
        chevron
      )}
      <span className="min-w-0 truncate text-[13px] font-semibold leading-none -translate-y-[0.375px]">
        {text}
      </span>
    </button>
  );
}
