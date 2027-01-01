//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/16/solid";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown_menu";
import { RequiredPlanPill } from "@/components/settings/aliases/feature_lock";

export interface AliasDomainGroup {
  label: string;
  domains: string[];
  is_locked?: boolean;
}

interface AliasDomainMenuProps {
  label: string;
  domain: string;
  groups: AliasDomainGroup[];
  disabled?: boolean;
  on_select: (domain: string) => void;
  on_close: () => void;
}

export function domain_menu_inset(domain: string): string {
  return `calc(min(${domain.length + 1}ch, 55%) + 2.75rem)`;
}

export function AliasDomainMenu({
  label,
  domain,
  groups,
  disabled,
  on_select,
  on_close,
}: AliasDomainMenuProps) {
  const shown_groups = groups.filter((group) => group.domains.length > 0);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          aria-label={`${label}: @${domain}`}
          className="notranslate absolute end-2 top-1/2 inline-flex min-h-[32px] max-w-[calc(55%+2rem)] -translate-y-1/2 items-center gap-1 rounded-[var(--aster-radius-item)] px-1.5 text-sm text-txt-secondary transition-colors hover:bg-[var(--aster-hover)] hover:text-txt-primary focus-visible:ring-2 focus-visible:ring-[var(--accent-color)] disabled:pointer-events-none disabled:opacity-50"
          disabled={disabled}
          translate="no"
          type="button"
        >
          <span className="min-w-0 truncate">@{domain}</span>
          <ChevronDownIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-64"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          on_close();
        }}
      >
        {shown_groups.map((group) => (
          <div key={group.label} aria-label={group.label} role="group">
            {shown_groups.length > 1 && (
              <DropdownMenuLabel className="px-2.5 text-xs font-medium text-txt-muted">
                {group.label}
              </DropdownMenuLabel>
            )}
            {group.domains.map((item) => (
              <DropdownMenuItem
                key={item}
                className="notranslate justify-between"
                translate="no"
                onSelect={() => on_select(item)}
              >
                <span className="min-w-0 truncate" title={item}>
                  @{item}
                </span>
                {group.is_locked ? (
                  <RequiredPlanPill feature="star" />
                ) : item === domain ? (
                  <CheckIcon aria-hidden="true" />
                ) : null}
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
