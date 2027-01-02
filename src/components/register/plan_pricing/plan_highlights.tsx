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
import type { PlanCode, PlanRow } from "./plan_pricing_data";

import {
  AtSymbolIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  CircleStackIcon,
  ComputerDesktopIcon,
  FolderIcon,
  GlobeAltIcon,
  IdentificationIcon,
  InboxStackIcon,
  PaperClipIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";

import { FAMILY_CARDS, INDIVIDUAL_CARDS } from "./plan_pricing_data";

import { use_i18n } from "@/lib/i18n/context";

type Translate = ReturnType<typeof use_i18n>["t"];

export const PLAN_ROW_ICONS: Record<string, typeof CheckCircleIcon> = {
  storage: CircleStackIcon,
  aliases: AtSymbolIcon,
  family_aliases: AtSymbolIcon,
  domains: GlobeAltIcon,
  external: InboxStackIcon,
  calendar: CalendarDaysIcon,
  attachments: PaperClipIcon,
  accounts: UserGroupIcon,
  folders: FolderIcon,
  privacy: ShieldCheckIcon,
  vanguard: ShieldCheckIcon,
  bridge: ComputerDesktopIcon,
  display_address: IdentificationIcon,
};

export function translate_plan_key(
  t: Translate,
  key: string,
  params?: Record<string, string | number>,
): string {
  return t(key as Parameters<Translate>[0], params);
}

export function PlanRowText({ row }: { row: PlanRow }) {
  const { t } = use_i18n();

  return (
    <>
      {row.strong && (
        <strong>
          {row.strong.startsWith("plan_pricing.")
            ? translate_plan_key(t, row.strong, row.params)
            : row.strong}
        </strong>
      )}
      {row.strong ? " " : ""}
      {translate_plan_key(t, row.key, row.params)}
    </>
  );
}

export function plan_rows_for(code: string | null | undefined): PlanRow[] {
  return (
    [...INDIVIDUAL_CARDS, ...FAMILY_CARDS].find(
      (card) => card.code === (code as PlanCode),
    )?.rows ?? []
  );
}

export function PlanHighlights({
  rows,
  class_name = "",
}: {
  rows: PlanRow[];
  class_name?: string;
}) {
  return (
    <ul className={`space-y-2.5 text-start ${class_name}`}>
      {rows.map((row) => {
        const RowIcon = PLAN_ROW_ICONS[row.id] ?? CheckCircleIcon;

        return (
          <li
            key={row.id}
            className="flex items-start gap-3 text-[13px] leading-5 text-txt-secondary [&_strong]:font-semibold [&_strong]:text-txt-primary"
          >
            <RowIcon
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 flex-shrink-0 text-txt-primary"
            />
            <span className="min-w-0">
              <PlanRowText row={row} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}
