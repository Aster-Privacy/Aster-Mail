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
import { PencilSquareIcon } from "@heroicons/react/24/solid";
import { Button } from "@aster/ui";

interface SidebarComposeButtonProps {
  label: string;
  is_collapsed: boolean;
  on_click: () => void;
}

export function SidebarComposeButton({
  label,
  is_collapsed,
  on_click,
}: SidebarComposeButtonProps) {
  return (
    <div className="px-3 pb-3" data-sidebar-compose="">
      <Button
        aria-label={is_collapsed ? label : undefined}
        className="w-full gap-2"
        data-onboarding="compose-button"
        data-rail-tip={is_collapsed ? label : undefined}
        variant="depth"
        onClick={on_click}
      >
        <PencilSquareIcon className="w-[18px] h-[18px]" />
        <span>{label}</span>
      </Button>
    </div>
  );
}
