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
import type { ContinuousStatus } from "@/components/email/inbox/use_continuous_list";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@aster/ui";

import { Spinner } from "@/components/ui/spinner";
import { VIEWPORT_FILL_FILTERED_MAX_ATTEMPTS } from "@/components/mobile/list_window";
import { use_i18n } from "@/lib/i18n/context";

const NEAR_END_MARGIN = "0px 0px 600px 0px";

function asks_on(status: ContinuousStatus): boolean {
  return status === "idle" || status === "failed";
}

interface ListEndStatusProps {
  status: ContinuousStatus;
  row_count: number;
  on_near_end: () => void;
  on_retry: () => void;
  root: Element | null;
}

export function ListEndStatus({
  status,
  row_count,
  on_near_end,
  on_retry,
  root,
}: ListEndStatusProps): React.ReactElement {
  const { t } = use_i18n();
  const sentinel_ref = useRef<HTMLDivElement>(null);
  const near_ref = useRef(false);
  const status_ref = useRef(status);
  const row_count_ref = useRef(row_count);
  const asks_ref = useRef({ row_count, count: 0 });
  const [paused, set_paused] = useState(false);
  const on_near_end_ref = useRef(on_near_end);

  status_ref.current = status;
  on_near_end_ref.current = on_near_end;
  row_count_ref.current = row_count;

  const ask = useCallback(() => {
    const asks = asks_ref.current;

    if (asks.row_count !== row_count_ref.current) {
      asks.row_count = row_count_ref.current;
      asks.count = 0;
    }
    if (asks.count >= VIEWPORT_FILL_FILTERED_MAX_ATTEMPTS) {
      set_paused(true);

      return;
    }
    asks.count += 1;
    set_paused(false);
    on_near_end_ref.current();
  }, []);

  const load_more = useCallback(() => {
    asks_ref.current.count = 0;
    ask();
  }, [ask]);

  useEffect(() => {
    const sentinel = sentinel_ref.current;

    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const near = entries[entries.length - 1]?.isIntersecting === true;

        near_ref.current = near;
        if (near && asks_on(status_ref.current)) ask();
      },
      { root, rootMargin: NEAR_END_MARGIN },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [root, ask]);

  useEffect(() => {
    if (asks_on(status) && near_ref.current) ask();
  }, [status, ask]);

  return (
    <div ref={sentinel_ref}>
      {status === "loading" && (
        <div
          aria-label={t("common.loading_more")}
          className="flex items-center justify-center py-4"
          role="status"
        >
          <Spinner className="text-[var(--text-muted)]" size="sm" />
        </div>
      )}
      {status === "idle" && paused && (
        <div className="flex items-center justify-center py-4">
          <Button size="sm" variant="outline" onClick={load_more}>
            {t("common.load_more")}
          </Button>
        </div>
      )}
      {status === "failed" && (
        <div className="flex items-center justify-center gap-3 py-4">
          <span className="text-sm text-[var(--text-muted)]">
            {t("mail.list_load_more_failed")}
          </span>
          <Button size="sm" variant="outline" onClick={on_retry}>
            {t("common.retry")}
          </Button>
        </div>
      )}
    </div>
  );
}
