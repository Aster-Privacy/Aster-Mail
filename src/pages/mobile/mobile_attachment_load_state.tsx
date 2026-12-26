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
import type { ThreadAttachmentLoad } from "@/pages/mobile/use_thread_message_attachments";

import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { Skeleton } from "@/components/ui/skeleton";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";

const UNKNOWN_COUNT_LOADING_DELAY_MS = 400;

export function MobileAttachmentLoadState({
  count,
  load,
  on_retry,
}: {
  count: number;
  load: ThreadAttachmentLoad;
  on_retry: () => void;
}) {
  const { t } = use_i18n();
  const show_unknown_loading = use_delayed_flag(
    load === "loading" && count === 0,
    UNKNOWN_COUNT_LOADING_DELAY_MS,
    0,
  );

  if (load === "failed") {
    return (
      <div className="px-4 pb-3">
        <LoadFailedNotice compact on_retry={on_retry} />
      </div>
    );
  }

  if (load !== "loading" || (!count && !show_unknown_loading)) return null;

  return (
    <div
      aria-busy="true"
      aria-label={t("common.loading")}
      className="space-y-2 px-4 pb-3"
      role="status"
    >
      {count ? (
        Array.from({ length: count }, (_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-xl" />
        ))
      ) : (
        <span className="text-xs text-txt-muted animate-pulse">
          {t("common.loading")}
        </span>
      )}
    </div>
  );
}
