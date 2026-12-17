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

import { useEffect, useRef } from "react";
import { Button } from "@aster/ui";

import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";

const NEAR_END_MARGIN = "0px 0px 600px 0px";

function asks_on(status: ContinuousStatus): boolean {
  return status === "idle" || status === "failed";
}

interface ListEndStatusProps {
  status: ContinuousStatus;
  on_near_end: () => void;
  on_retry: () => void;
  root: Element | null;
}

export function ListEndStatus({
  status,
  on_near_end,
  on_retry,
  root,
}: ListEndStatusProps): React.ReactElement {
  const { t } = use_i18n();
  const sentinel_ref = useRef<HTMLDivElement>(null);
  const near_ref = useRef(false);
  const status_ref = useRef(status);
  const on_near_end_ref = useRef(on_near_end);

  status_ref.current = status;
  on_near_end_ref.current = on_near_end;

  useEffect(() => {
    const sentinel = sentinel_ref.current;

    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const near = entries.some((entry) => entry.isIntersecting);

        near_ref.current = near;
        if (near && asks_on(status_ref.current)) {
          on_near_end_ref.current();
        }
      },
      { root, rootMargin: NEAR_END_MARGIN },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    if (asks_on(status) && near_ref.current) {
      on_near_end_ref.current();
    }
  }, [status]);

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
