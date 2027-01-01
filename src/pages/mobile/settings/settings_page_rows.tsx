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

import type {
  MobileSettingsRow,
  SettingsListPageLayout,
} from "./settings_layout";
import type { SettingsSection } from "./shared";

import { createContext, useContext } from "react";
import { ChevronRightIcon } from "@heroicons/react/20/solid";

import { RELATED_SETTINGS_ROWS } from "./settings_layout";
import { SettingsGroup, SettingsHeader } from "./shared";

import { use_i18n } from "@/lib/i18n/context";

export const OpenSettingsSectionContext = createContext<
  ((id: SettingsSection) => void) | null
>(null);

interface SettingsPageRowsProps {
  title?: string;
  rows: MobileSettingsRow[];
  hints?: Partial<Record<SettingsSection, string | null | undefined>>;
  on_open: (id: SettingsSection) => void;
}

export function SettingsPageRows({
  title,
  rows,
  hints,
  on_open,
}: SettingsPageRowsProps) {
  const { t } = use_i18n();

  return (
    <SettingsGroup title={title}>
      {rows.map(({ id, label, hint, icon: RowIcon }) => (
        <button
          key={id}
          className="flex w-full items-center gap-3 px-4 py-3 text-start active:opacity-80"
          type="button"
          onClick={() => on_open(id)}
        >
          <RowIcon className="h-5 w-5 shrink-0 text-[var(--text-primary)]" />
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] text-[var(--text-primary)]">
              {t(label)}
            </span>
            {hint && (
              <span className="mt-0.5 block text-[13px] text-[var(--text-muted)]">
                {t(hint)}
              </span>
            )}
          </span>
          {hints?.[id] && (
            <span className="shrink-0 text-[13px] tabular-nums text-[var(--text-muted)]">
              {hints[id]}
            </span>
          )}
          <ChevronRightIcon className="h-5 w-5 shrink-0 text-[var(--text-muted)] rtl:-scale-x-100" />
        </button>
      ))}
    </SettingsGroup>
  );
}

export function RelatedSettingsRows({ section }: { section: SettingsSection }) {
  const on_open = useContext(OpenSettingsSectionContext);
  const rows = RELATED_SETTINGS_ROWS[section];

  if (!on_open || !rows) return null;

  return <SettingsPageRows rows={rows} on_open={on_open} />;
}

interface SettingsListPageSectionProps {
  page: SettingsListPageLayout;
  hints?: SettingsPageRowsProps["hints"];
  on_open: (id: SettingsSection) => void;
  on_back: () => void;
  on_close: () => void;
}

export function SettingsListPageSection({
  page,
  hints,
  on_open,
  on_back,
  on_close,
}: SettingsListPageSectionProps) {
  const { t } = use_i18n();

  return (
    <>
      <SettingsHeader
        on_back={on_back}
        on_close={on_close}
        title={t(page.title)}
      />
      <div className="flex-1 overflow-y-auto pb-12 pt-2">
        {page.groups
          .filter((rows) => rows.length > 0)
          .map((rows) => (
            <SettingsPageRows
              key={rows[0].id}
              hints={hints}
              rows={rows}
              on_open={on_open}
            />
          ))}
      </div>
    </>
  );
}
