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
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { use_i18n } from "@/lib/i18n/context";
import type { TranslationKey } from "@/lib/i18n/types";

export type RecordStatus = "verified" | "warning" | "failed";

export const RECORD_STATUS_CHIP_CLASS =
  "inline-flex items-center gap-1.5 rounded-lg bg-[var(--aster-field-bg)] px-2 py-1 transition-colors duration-150 hover:bg-[var(--aster-field-hover)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand data-[state=open]:bg-[var(--aster-field-hover)]";

interface RecordStatusChipProps {
  label: string;
  status: RecordStatus;
  about: TranslationKey;
}

const STATUS_STYLE = {
  verified: {
    icon: CheckCircleIcon,
    color: "text-green-700 dark:text-green-500",
    title: "common.dns_status_verified",
    note: "common.dns_status_verified_note",
  },
  warning: {
    icon: ExclamationTriangleIcon,
    color: "text-yellow-700 dark:text-yellow-500",
    title: "common.dns_status_warning",
    note: "common.dns_status_warning_note",
  },
  failed: {
    icon: ExclamationCircleIcon,
    color: "text-red-500",
    title: "common.dns_status_failed",
    note: "common.dns_status_failed_note",
  },
} as const;

export function RecordStatusChip({
  label,
  status,
  about,
}: RecordStatusChipProps) {
  const { t } = use_i18n();
  const style = STATUS_STYLE[status];
  const Icon = style.icon;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className={RECORD_STATUS_CHIP_CLASS} type="button">
          <Icon className={`size-4 shrink-0 ${style.color}`} />
          <span className="text-xs font-medium text-txt-primary">{label}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="aster_info_popover z-[200] cursor-text select-text"
        data-selectable
        collisionPadding={12}
        sideOffset={6}
      >
        <p className="aster_info_popover_title">
          <Icon className={style.color} />
          <span>{t(style.title)}</span>
        </p>
        <p className="aster_info_popover_body">{t(style.note)}</p>
        <p className="aster_info_popover_body !mt-2 !text-txt-muted">
          {t(about)}
        </p>
      </PopoverContent>
    </Popover>
  );
}
