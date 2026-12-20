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
import type { PillVariant } from "@aster/ui";

import { Fragment } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { PillButton } from "@aster/ui";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";

export interface DecisionMenuOption {
  value: string;
  label: string;
  hint?: string;
}

export interface DecisionMenuGroup {
  key: string;
  label: string;
  value: string;
  options: DecisionMenuOption[];
  on_change: (value: string) => void;
}

interface DecisionSplitButtonProps {
  label: string;
  menu_label: string;
  variant: PillVariant;
  disabled?: boolean;
  groups: DecisionMenuGroup[];
  shortcut?: "y" | "n";
  on_primary: () => void;
}

export function DecisionSplitButton({
  label,
  menu_label,
  variant,
  disabled = false,
  groups,
  shortcut,
  on_primary,
}: DecisionSplitButtonProps) {
  const shown = groups.filter((group) => group.options.length > 1);

  return (
    <div className="inline-flex items-stretch">
      <PillButton
        aria-keyshortcuts={shortcut}
        className={shown.length > 0 ? "rounded-e-none pe-3" : undefined}
        disabled={disabled}
        size="sm"
        type="button"
        variant={variant}
        onClick={on_primary}
      >
        {label}
      </PillButton>
      {shown.length > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <PillButton
              aria-label={menu_label}
              className="rounded-s-none border-s border-s-[color-mix(in_srgb,currentColor_22%,transparent)] px-2"
              disabled={disabled}
              size="sm"
              type="button"
              variant={variant}
            >
              <ChevronDownIcon aria-hidden className="h-4 w-4" />
            </PillButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="min-w-[240px]">
            {shown.map((group, index) => (
              <Fragment key={group.key}>
                {index > 0 && <DropdownMenuSeparator />}
                <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={group.value}
                  onValueChange={group.on_change}
                >
                  {group.options.map((option) => (
                    <DropdownMenuRadioItem
                      key={option.value}
                      value={option.value}
                      onSelect={(event) => event.preventDefault()}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate">{option.label}</span>
                        {option.hint && (
                          <span className="text-[12.5px] leading-4 text-txt-muted">
                            {option.hint}
                          </span>
                        )}
                      </span>
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </Fragment>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
