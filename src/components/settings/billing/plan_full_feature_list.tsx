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
import { useMemo } from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { IslandRow, IslandSection } from "@aster/ui";

import {
  CATEGORY_ICONS,
  FeatureLabel,
  get_plan_comparison_rows,
  group_rows,
  type ColumnKey,
} from "@/components/settings/billing/plan_comparison_table";
import { use_i18n } from "@/lib/i18n/context";

export function PlanFullFeatureList({ plan }: { plan: ColumnKey }) {
  const { t } = use_i18n();
  const groups = useMemo(
    () =>
      group_rows(
        get_plan_comparison_rows(t).filter((row) => row[plan] !== "-"),
      ),
    [t, plan],
  );
  const category_icons = useMemo(
    () => new Map(CATEGORY_ICONS.map(([key, icon]) => [t(key), icon])),
    [t],
  );

  return (
    <div
      className="columns-1 gap-4 sm:columns-2"
      data-testid="plan-full-features"
    >
      {groups.map((group) => {
        const Icon = category_icons.get(group.category);

        return (
          <div key={group.category} className="mb-4 break-inside-avoid">
            <IslandSection
              divided
              icon={Icon ? <Icon /> : undefined}
              title={group.category}
            >
              {group.rows.map((row) => (
                <IslandRow
                  key={row.label}
                  label={<FeatureLabel label={row.label} tip={row.tip} />}
                  value={
                    row[plan] === "✓" ? (
                      <>
                        <CheckCircleIcon
                          aria-hidden="true"
                          className="h-5 w-5"
                          style={{ color: "var(--accent-blue)" }}
                        />
                        <span className="sr-only">
                          {t("settings.plan_compare_included")}
                        </span>
                      </>
                    ) : (
                      <span className="text-[13px] font-semibold text-txt-primary">
                        {row[plan]}
                      </span>
                    )
                  }
                />
              ))}
            </IslandSection>
          </div>
        );
      })}
    </div>
  );
}
