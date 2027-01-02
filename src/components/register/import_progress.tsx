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
import { Spinner } from "@aster/ui";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

import { MovingProgressBar } from "@/components/ui/moving_progress_bar";
import { use_i18n } from "@/lib/i18n/context";

export interface ImportProgress {
  status: "starting" | "running" | "done" | "failed";
  provider_name: string;
  done: number;
  total: number;
  size_bytes: number;
  is_new_only?: boolean;
}

interface ImportProgressBarProps {
  progress: ImportProgress | null;
  is_quiet_start?: boolean;
}

export const ImportProgressBar = ({
  progress,
  is_quiet_start = false,
}: ImportProgressBarProps) => {
  const { t } = use_i18n();

  if (!progress) return null;
  if (
    progress.status === "failed" ||
    (is_quiet_start && progress.status === "starting")
  ) {
    return (
      <p className="mt-6 text-center text-sm text-txt-muted" role="status">
        {progress.status === "failed"
          ? t("auth.setup_import_failed")
          : t("auth.setup_bring_started")}
      </p>
    );
  }
  if (progress.status === "done") {
    return (
      <p
        className="mt-6 flex w-full items-center justify-center gap-2 text-sm font-medium"
        role="status"
        style={{ color: "var(--color-success)" }}
      >
        <CheckCircleIcon aria-hidden="true" className="h-5 w-5 flex-shrink-0" />
        {progress.is_new_only
          ? t("auth.setup_mode_done", { provider: progress.provider_name })
          : t("auth.setup_import_done")}
      </p>
    );
  }
  const is_starting = progress.total <= 0;
  const percent = is_starting
    ? 100
    : Math.min(100, (progress.done / progress.total) * 100);
  const label = is_starting
    ? t("auth.setup_import_starting")
    : t("auth.setup_import_progress", {
        done: progress.done,
        total: progress.total,
      });

  return (
    <div className="mt-5 w-full">
      <div className="flex items-center justify-center gap-2 text-sm text-txt-tertiary">
        <Spinner size="sm" />
        <p className="tabular-nums">{label}</p>
      </div>
      <MovingProgressBar
        className="mt-5"
        label={label}
        percent={is_starting ? null : percent}
      />
    </div>
  );
};
