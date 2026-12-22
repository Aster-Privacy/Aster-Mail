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
import { useSyncExternalStore, type ReactNode } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

import { ExplainTip } from "@/components/ui/explain_tip";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import {
  is_sending_limited,
  subscribe_sending_state,
} from "@/services/sending_state";

export function use_is_sending_limited(): boolean {
  return useSyncExternalStore(subscribe_sending_state, is_sending_limited);
}

interface SendingLimitedTipProps {
  is_disabled?: boolean;
  children: ReactNode;
}

export function SendingLimitedTip({
  is_disabled = false,
  children,
}: SendingLimitedTipProps) {
  const { t } = use_i18n();
  const is_limited = use_is_sending_limited();

  return (
    <ExplainTip
      position="top"
      tip={is_limited ? t("errors.sending_limited_body") : null}
    >
      {is_limited && is_disabled ? (
        <span className="inline-flex flex-shrink-0 [&>button]:pointer-events-none">
          {children}
        </span>
      ) : (
        children
      )}
    </ExplainTip>
  );
}

export function SendingLimitedMark({ className }: { className?: string }) {
  const { t } = use_i18n();

  return (
    <ExplainTip tip={t("errors.sending_limited_body")}>
      <span
        className={cn(
          "inline-flex items-center gap-1 whitespace-nowrap rounded-[4px] align-middle",
          className,
        )}
        data-testid="sending_limited_mark"
        role="note"
        tabIndex={0}
      >
        <ExclamationTriangleIcon
          aria-hidden="true"
          className="h-4 w-4 flex-shrink-0 text-[var(--color-warning)]"
        />
        {t("errors.sending_limited")}
      </span>
    </ExplainTip>
  );
}
