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
import { Button } from "@aster/ui";

import { Skeleton } from "@/components/ui/skeleton";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import { VIEWER_LOAD_DEADLINE_MS } from "@/services/load_deadline";

const REVEAL_DELAY_MS = 80;

export type EmailOpenSkeletonVariant = "full" | "split" | "popup" | "detail";

interface EmailOpenSkeletonProps {
  variant?: EmailOpenSkeletonVariant;
  is_message_shown?: boolean;
  reveal_delay_ms?: number;
  open_id?: string | null;
  on_retry?: () => void;
}

function SlowOpenRetry({ on_retry }: { on_retry: () => void }) {
  const { t } = use_i18n();
  const is_slow = use_delayed_flag(true, VIEWER_LOAD_DEADLINE_MS, 0);

  if (!is_slow) return null;

  return (
    <div className="pointer-events-auto absolute inset-x-0 bottom-10 z-20 flex justify-center">
      <Button variant="outline" onClick={on_retry}>
        {t("common.retry")}
      </Button>
    </div>
  );
}

export function EmailOpenSkeleton({
  variant,
  is_message_shown = false,
  reveal_delay_ms = REVEAL_DELAY_MS,
  open_id,
  on_retry,
}: EmailOpenSkeletonProps) {
  const is_revealed = use_delayed_flag(!is_message_shown, reveal_delay_ms, 0);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 w-full",
        variant === "popup" && "mx-auto max-w-4xl",
      )}
    >
      <div
        aria-busy="true"
        className={
          is_message_shown
            ? "pointer-events-none"
            : "pointer-events-none absolute inset-0 z-10 bg-surf-primary"
        }
      >
        {is_revealed && !is_message_shown && (
          <div
            aria-hidden="true"
            className={cn(
              "px-4 py-4 sm:px-5 sm:py-5",
              variant === "popup" && "mx-auto w-full max-w-4xl",
            )}
            data-testid="email_open_skeleton"
          >
            <Skeleton className="h-7 w-3/5" />
            <div className="mt-6 flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-40 max-w-full" />
                <Skeleton className="h-3 w-56 max-w-full" />
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-4/5" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        )}
      </div>
      {!is_message_shown && on_retry && (
        <SlowOpenRetry key={open_id} on_retry={on_retry} />
      )}
    </div>
  );
}
