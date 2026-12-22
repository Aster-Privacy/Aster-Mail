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
import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export function SectionSpinner({ className }: { className?: string }) {
  const { t } = use_i18n();

  return (
    <div
      aria-label={t("common.loading")}
      className={cn("flex w-full items-center justify-center py-8", className)}
      role="status"
    >
      <Spinner aria-hidden="true" size="md" />
    </div>
  );
}
