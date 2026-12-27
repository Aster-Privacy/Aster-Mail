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
import { Skeleton } from "@/components/ui/skeleton";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";

const LINE_WIDTHS = ["w-11/12", "w-full", "w-4/5", "w-2/3"];

export function MessageBodySkeleton({ height }: { height: string }) {
  const { t } = use_i18n();
  const show_lines = use_delayed_flag(true, 80, 0);

  return (
    <div
      aria-busy="true"
      aria-label={t("common.loading")}
      className="space-y-3 overflow-hidden py-2"
      data-testid="message_body_placeholder"
      role="status"
      style={{ height }}
    >
      {show_lines &&
        LINE_WIDTHS.map((width) => (
          <Skeleton key={width} className={`h-3 rounded ${width}`} />
        ))}
    </div>
  );
}
