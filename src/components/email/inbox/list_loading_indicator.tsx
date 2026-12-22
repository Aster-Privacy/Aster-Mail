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
import { useCallback, useState } from "react";

import {
  use_list_load_stage,
  type ListLoadStage,
} from "@/components/email/inbox/use_list_load_stage";
import { use_i18n } from "@/lib/i18n/context";
import {
  use_loading_toast,
  type LoadingToastAction,
} from "@/lib/loading_toast_store";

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
  const labels: Record<Exclude<ListLoadStage, "hidden">, string> = {
    loading: t("mail.list_loading"),
    slow: t("common.loading_stuck"),
    offline: t("mail.list_offline_waiting"),
    error: t("mail.list_load_failed_title"),
  };
  const label = labels[stage === "hidden" ? "loading" : stage];
  const handle_retry = useCallback(() => {
    set_attempt((count) => count + 1);
    on_retry();
  }, [on_retry]);
  const actions: LoadingToastAction[] = [];

  if (stage !== "hidden" && stage !== "loading") {
    if (stage !== "offline") {
      actions.push({
        id: "retry",
        label: t("common.try_again_action"),
        run: handle_retry,
      });
    }
    if (on_go_back) {
      actions.push({ id: "back", label: t("common.go_back"), run: on_go_back });
    }
    if (stage === "error") {
      actions.push({
        id: "reload",
        label: t("common.reload_page"),
        run: on_reload,
      });
    }
  }

  use_loading_toast(
    stage !== "hidden" || pending
      ? {
          due: stage !== "hidden",
          priority: true,
          content: {
            kind: "list",
            label,
            spinner: stage === "hidden" || stage === "loading" || stage === "slow",
            stage,
            actions: actions.length ? actions : undefined,
          },
        }
      : null,
  );

  return (
    <>
      <span
        aria-atomic="true"
        aria-live="polite"
        className="sr-only"
        role="status"
      >
        {stage !== "hidden" && stage !== "error" ? label : ""}
      </span>
      <span className="sr-only" role="alert">
        {stage === "error" ? label : ""}
      </span>
    </>
  );
}
