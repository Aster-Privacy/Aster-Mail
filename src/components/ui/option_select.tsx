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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EMPTY_VALUE = "__empty__";

export interface OptionSelectItem {
  value: string;
  label: string;
}

interface OptionSelectProps {
  "aria-label"?: string;
  "data-testid"?: string;
  className?: string;
  disabled?: boolean;
  id?: string;
  options: readonly OptionSelectItem[];
  value: string;
  on_value_change: (value: string) => void;
}

export function OptionSelect({
  options,
  value,
  disabled,
  on_value_change,
  ...trigger_props
}: OptionSelectProps) {
  return (
    <Select
      disabled={disabled}
      value={value || EMPTY_VALUE}
      onValueChange={(next) =>
        on_value_change(next === EMPTY_VALUE ? "" : next)
      }
    >
      <SelectTrigger {...trigger_props}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value || EMPTY_VALUE}
            value={option.value || EMPTY_VALUE}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
