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
    <div
      className={`${is_collapsed ? "px-2 flex justify-center" : "px-2.5"} pb-3`}
    >
      <Button
        className={
          is_collapsed
            ? "w-14 h-14 min-w-14 !h-14 !p-0 flex items-center justify-center"
            : "w-full gap-2"
        }
        data-onboarding="compose-button"
        data-rail-tip={is_collapsed ? label : undefined}
        variant="depth"
        onClick={on_click}
      >
        <PencilSquareIcon
          className={is_collapsed ? "w-6 h-6" : "w-[18px] h-[18px]"}
        />
        {!is_collapsed && <span>{label}</span>}
      </Button>
    </div>
  );
}
