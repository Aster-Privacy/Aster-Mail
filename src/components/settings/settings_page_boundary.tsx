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
import type { ReactNode } from "react";

import { useState } from "react";

import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { ErrorBoundary } from "@/components/ui/error_boundary";
import { use_i18n } from "@/lib/i18n/context";

interface SettingsPageBoundaryProps {
  page: string;
  children: ReactNode;
}

export function SettingsPageBoundary({
  page,
  children,
}: SettingsPageBoundaryProps) {
  const { t } = use_i18n();
  const [attempt, set_attempt] = useState(0);

  return (
    <ErrorBoundary
      fallback={
        <LoadFailedNotice
          message={t("common.something_went_wrong")}
          on_retry={() => set_attempt((previous) => previous + 1)}
        />
      }
      reset_key={`${page}:${attempt}`}
    >
      {children}
    </ErrorBoundary>
  );
}
