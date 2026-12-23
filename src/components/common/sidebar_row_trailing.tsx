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

import { BellSlashIcon } from "@heroicons/react/24/outline";

interface SidebarRowTrailingProps {
  children?: ReactNode;
  has_mute_slot?: boolean;
  is_mobile?: boolean;
  muted_label?: string;
}

export function SidebarRowTrailing({
  children,
  has_mute_slot = true,
  is_mobile = false,
  muted_label,
}: SidebarRowTrailingProps) {
  const size_class = is_mobile ? "h-4 w-4" : "h-3.5 w-3.5";

  return (
    <span
      className="flex shrink-0 items-center gap-1.5"
      data-sidebar-trailing="true"
    >
      {children}
      {has_mute_slot && (
        <span
          className={`flex shrink-0 items-center justify-center ${size_class}`}
          data-mute-slot="true"
        >
          {muted_label && (
            <BellSlashIcon
              aria-hidden={false}
              aria-label={muted_label}
              className={`shrink-0 text-icon-muted ${size_class}`}
              data-folder-muted="true"
              role="img"
              title={muted_label}
            />
          )}
        </span>
      )}
    </span>
  );
}
