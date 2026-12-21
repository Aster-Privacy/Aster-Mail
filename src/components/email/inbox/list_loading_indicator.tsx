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
import { use_exit_presence } from "@/hooks/use_exit_presence";
import { use_loading_slot } from "@/hooks/use_loading_slot";
import { useCallback, useRef, useState } from "react";
import { Button, Spinner } from "@aster/ui";

import {
  use_list_load_stage,
  type ListLoadStage,
} from "@/components/email/inbox/use_list_load_stage";
import { use_i18n } from "@/lib/i18n/context";

interface ListLoadingIndicatorProps {
  pending: boolean;
  failed: boolean;
  is_online: boolean;
  scope_key: string;
  quiet_loading?: boolean;
  on_retry: () => void;
  on_go_back: (() => void) | null;
  on_reload?: () => void;
}

function reload_window(): void {
  window.location.reload();
}

export function ListLoadingIndicator({
  pending,
  failed,
  is_online,
  scope_key,
  quiet_loading = false,
  on_retry,
  on_go_back,
  on_reload = reload_window,
}: ListLoadingIndicatorProps): React.ReactElement {
  const { t } = use_i18n();
  const [attempt, set_attempt] = useState(0);
  const load_stage = use_list_load_stage({
    pending,
    failed,
    is_online,
    run_key: `${scope_key}|${attempt}`,
  });
  const stage: ListLoadStage =
    quiet_loading && load_stage === "loading" ? "hidden" : load_stage;
  const last_stage_ref = useRef<ListLoadStage>("loading");

  if (stage !== "hidden") last_stage_ref.current = stage;
  const visible = use_loading_slot(stage !== "hidden", true);
  const mounted = use_exit_presence(visible);
  const shown_stage = last_stage_ref.current;
  const labels: Record<Exclude<ListLoadStage, "hidden">, string> = {
    loading: t("mail.list_loading"),
    slow: t("common.loading_stuck"),
    offline: t("mail.list_offline_waiting"),
    error: t("mail.list_load_failed_title"),
  };
  const label = labels[shown_stage === "hidden" ? "loading" : shown_stage];
  const has_actions = visible && stage !== "loading";
  const has_spinner = shown_stage === "loading" || shown_stage === "slow";
  const handle_retry = useCallback(() => {
    set_attempt((count) => count + 1);
    on_retry();
  }, [on_retry]);

  return (
    <div
      data-mail-loading={visible ? "list" : undefined}
      style={{ display: mounted ? "flex" : "none" }}
      className="pointer-events-none fixed inset-x-0 top-3 z-[100] justify-center px-3"
    >
      <span
        aria-atomic="true"
        aria-live="polite"
        className="sr-only"
        role="status"
      >
        {visible && stage !== "error" ? label : ""}
      </span>
      <span className="sr-only" role="alert">
        {stage === "error" ? label : ""}
      </span>
      <div
        className={`app_loading_toast ${
          has_actions ? "pointer-events-auto" : ""
        }`}
        data-list-loading-indicator={visible ? stage : "hidden"}
        data-state={visible ? "open" : "closed"}
      >
        {visible && has_spinner && (
          <Spinner
            className="shrink-0"
            data-list-loading-spinner=""
            size="md"
          />
        )}
        <span aria-hidden="true">{label}</span>
        {has_actions && (
          <span className="flex items-center gap-1">
            {stage !== "offline" && (
              <Button size="sm" variant="outline" onClick={handle_retry}>
                {t("common.try_again_action")}
              </Button>
            )}
            {on_go_back && (
              <Button size="sm" variant="outline" onClick={on_go_back}>
                {t("common.go_back")}
              </Button>
            )}
            {stage === "error" && (
              <Button size="sm" variant="outline" onClick={on_reload}>
                {t("common.reload_page")}
              </Button>
            )}
          </span>
        )}
      </div>
    </div>
  );
}
