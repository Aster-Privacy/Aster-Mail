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
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { Button } from "@aster/ui";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";

interface TimeChoiceProps {
  format: (value: number) => string;
  on_change: (value: number) => void;
  options: readonly number[];
  value: number;
  is_option_disabled?: (value: number) => boolean;
}

export function TimeChoice({
  format,
  on_change,
  options,
  value,
  is_option_disabled,
}: TimeChoiceProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="min-w-[88px] gap-2 tabular-nums"
          size="lg"
          type="button"
          variant="outline"
        >
          {format(value)}
          <ChevronDownIcon
            aria-hidden="true"
            className="h-4 w-4 text-txt-secondary"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="center"
        avoidCollisions={false}
        className="max-h-[min(14rem,var(--radix-dropdown-menu-content-available-height))] min-w-28 overflow-y-auto tabular-nums"
        side="top"
        sideOffset={6}
      >
        <DropdownMenuRadioGroup
          value={String(value)}
          onValueChange={(next) => on_change(Number(next))}
        >
          {options.map((option) => (
            <DropdownMenuRadioItem
              key={option}
              disabled={is_option_disabled?.(option)}
              value={String(option)}
            >
              {format(option)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
