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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { signup_domains, type SignupDomain } from "@/lib/mail_domains";

interface DomainDropdownProps {
  label: string;
  domain: string;
  disabled?: boolean;
  on_select: (domain: SignupDomain) => void;
  on_close: () => void;
}

export const DomainDropdown = ({
  label,
  domain,
  disabled,
  on_select,
  on_close,
}: DomainDropdownProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <button
        aria-label={`${label}: @${domain}`}
        className="notranslate absolute end-2 top-1/2 inline-flex min-h-[32px] max-lg:min-h-[44px] -translate-y-1/2 items-center gap-1 rounded-[var(--aster-radius-item)] px-1.5 text-sm text-txt-secondary transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary disabled:pointer-events-none disabled:opacity-50"
        disabled={disabled}
        translate="no"
        type="button"
      >
        @{domain}
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </DropdownMenuTrigger>
    <DropdownMenuContent
      align="end"
      className="w-44"
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        on_close();
      }}
    >
      {signup_domains().map((item) => (
        <DropdownMenuItem
          key={item}
          className="notranslate"
          translate="no"
          onClick={() => on_select(item)}
        >
          @{item}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
