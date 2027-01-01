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
import { useState, type DragEvent, type ReactNode } from "react";
import { DocumentArrowUpIcon } from "@heroicons/react/24/solid";
import { Island, IslandRow } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";

export interface FilePickRow {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  on_press: () => void;
}

interface FilePickListProps {
  rows: FilePickRow[];
  on_drop?: (event: DragEvent<HTMLDivElement>) => void;
  disabled?: boolean;
  className?: string;
}

export function FilePickList({
  rows,
  on_drop,
  disabled = false,
  className,
}: FilePickListProps) {
  const { t } = use_i18n();
  const [is_over, set_is_over] = useState(false);
  const accepts_drop = !!on_drop && !disabled;

  return (
    <div
      className={className}
      data-testid="file_pick_list"
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          set_is_over(false);
        }
      }}
      onDragOver={(event) => {
        event.preventDefault();
        if (accepts_drop) set_is_over(true);
      }}
      onDrop={(event) => {
        event.preventDefault();
        set_is_over(false);
        if (accepts_drop) on_drop(event);
      }}
    >
      <Island
        divided
        className={
          is_over
            ? "outline-2 -outline-offset-2 outline-[var(--accent-color)]"
            : undefined
        }
      >
        {rows.map((row, index) => (
          <IslandRow
            key={row.id}
            chevron
            description={row.description}
            disabled={disabled}
            icon={
              row.icon ?? (
                <DocumentArrowUpIcon aria-hidden="true" className="h-5 w-5" />
              )
            }
            label={
              is_over && index === 0 ? t("settings.drop_files_here") : row.label
            }
            on_press={row.on_press}
          />
        ))}
      </Island>
    </div>
  );
}
