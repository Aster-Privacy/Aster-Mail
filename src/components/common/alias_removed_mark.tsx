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
import { ShieldExclamationIcon } from "@heroicons/react/24/solid";

import { ExplainTip } from "@/components/ui/explain_tip";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function AliasRemovedMark({ className }: { className?: string }) {
  const { t } = use_i18n();

  return (
    <ExplainTip tip={t("errors.alias_removed_for_safety_body")}>
      <span
        className={cn(
          "inline-flex flex-shrink-0 items-center gap-1 whitespace-nowrap rounded-[4px] text-xs font-medium text-txt-secondary",
          className,
        )}
        data-testid="alias_removed_mark"
        role="note"
        tabIndex={0}
      >
        <ShieldExclamationIcon
          aria-hidden="true"
          className="h-4 w-4 flex-shrink-0 text-[var(--color-warning)]"
        />
        {t("errors.alias_removed_for_safety")}
      </span>
    </ExplainTip>
  );
}
