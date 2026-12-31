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
import type { RejectedChange } from "@/services/calendar/mutation_queue";

import { useEffect, useState } from "react";
import { Button } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { ignore_error } from "@/lib/ignore_error";
import {
  calendar_mutation_queue,
  subscribe_calendar_queue,
} from "@/services/calendar/mutation_queue";

export function UnsentCalendarChanges() {
  const { t } = use_i18n();
  const [changes, set_changes] = useState<RejectedChange[]>([]);

  useEffect(() => {
    const refresh = () => set_changes(calendar_mutation_queue.get_rejected());
    const unsubscribe = subscribe_calendar_queue((event) => {
      if (
        event.type === "rejected_changed" ||
        event.type === "pending_changed"
      ) {
        refresh();
      }
    });

    calendar_mutation_queue
      .ensure_loaded()
      .then(refresh)
      .catch((error: unknown) =>
        ignore_error("components/calendar/unsent_calendar_changes", error),
      );

    return unsubscribe;
  }, []);

  return (
    <>
      {changes.map((change) => (
        <div
          key={change.id}
          className="mx-3 mb-2 flex flex-shrink-0 items-center gap-2 rounded-lg bg-surf-secondary px-3 py-2"
          data-testid="unsent_calendar_change"
          role="status"
        >
          <div className="min-w-0 flex-1 text-[12px]">
            <p className="truncate text-txt-primary">
              {change.title || t("calendar.untitled_event")}
            </p>
            <p className="text-txt-secondary">
              {t("calendar.change_not_saved")}
            </p>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              void calendar_mutation_queue.retry_rejected(change.id)
            }
          >
            {t("common.retry")}
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              void calendar_mutation_queue.discard_rejected(change.id)
            }
          >
            {t("common.discard")}
          </Button>
        </div>
      ))}
    </>
  );
}
