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
import * as React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";

import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

export interface SearchFieldProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "size" | "type"
> {
  value: string;
  on_value_change: (value: string) => void;
  size?: "sm" | "md";
  wrapper_class_name?: string;
  trailing?: React.ReactNode;
}

const FIELD_SIZES = {
  sm: "h-9 ps-9 pe-9 text-[13px]",
  md: "h-10 ps-11 pe-10 text-sm",
};

const ICON_SIZES = {
  sm: "start-3 h-4 w-4",
  md: "start-4 h-5 w-5",
};

export const SearchField = React.forwardRef<HTMLInputElement, SearchFieldProps>(
  (
    {
      value,
      on_value_change,
      size = "md",
      wrapper_class_name,
      trailing,
      className,
      placeholder,
      "aria-label": aria_label,
      ...props
    },
    ref,
  ) => {
    const { t } = use_i18n();
    const inner_ref = React.useRef<HTMLInputElement | null>(null);

    React.useImperativeHandle(ref, () => inner_ref.current!, []);

    return (
      <div className={cn("relative w-full min-w-0", wrapper_class_name)}>
        <MagnifyingGlassIcon
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 -translate-y-1/2",
            ICON_SIZES[size],
          )}
          style={{ color: "var(--icon-muted)" }}
        />
        <input
          ref={inner_ref}
          aria-label={aria_label ?? placeholder}
          autoComplete="off"
          className={cn(
            "aster_search_inline w-full rounded-full border-0 [&::-webkit-search-cancel-button]:appearance-none text-txt-primary placeholder:text-[var(--text-secondary)] outline-none focus:outline-none focus:ring-0",
            FIELD_SIZES[size],
            className,
          )}
          placeholder={placeholder}
          spellCheck={false}
          type="search"
          value={value}
          onChange={(event) => on_value_change(event.target.value)}
          {...props}
        />
        {trailing ? (
          <div className="absolute end-3 top-1/2 flex -translate-y-1/2 items-center">
            {trailing}
          </div>
        ) : (
          value.length > 0 && (
            <button
              aria-label={t("common.clear")}
              className="absolute end-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-txt-muted transition-colors hover:bg-surf-hover hover:text-txt-primary"
              type="button"
              onClick={() => {
                on_value_change("");
                inner_ref.current?.focus();
              }}
            >
              <XMarkIcon className="h-4 w-4" />
            </button>
          )
        )}
      </div>
    );
  },
);

SearchField.displayName = "SearchField";
