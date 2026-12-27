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

import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { ChevronRightIcon } from "@/components/icons/theme_icons";

interface SidebarSectionHeadingProps {
  label: string;
  is_collapsed: boolean;
  section_collapsed: boolean;
  on_toggle: () => void;
  right_slot?: ReactNode;
  data_onboarding?: string;
}

export function SidebarSectionHeading({
  label,
  is_collapsed,
  section_collapsed,
  on_toggle,
  right_slot,
  data_onboarding,
}: SidebarSectionHeadingProps) {
  if (is_collapsed) return null;

  return (
    <div
      className="sidebar_section_heading"
      data-onboarding={data_onboarding}
      data-section-open={section_collapsed ? "false" : "true"}
    >
      <button
        aria-expanded={!section_collapsed}
        className="sidebar_section_heading_btn"
        type="button"
        onClick={on_toggle}
      >
        <span className="truncate">{label}</span>
        <ChevronRightIcon
          aria-hidden="true"
          className="sidebar_section_heading_chevron rtl:-scale-x-100"
        />
      </button>
      {right_slot !== undefined && (
        <div className="sidebar_section_heading_actions">{right_slot}</div>
      )}
    </div>
  );
}

interface SidebarSectionSlotProps {
  is_collapsed: boolean;
  heading: ReactNode;
  rail: ReactNode;
}

export function SidebarSectionSlot({
  is_collapsed,
  heading,
  rail,
}: SidebarSectionSlotProps) {
  return (
    <div data-sidebar-section="">
      {heading}
      {is_collapsed && <div data-sidebar-section-rail="">{rail}</div>}
    </div>
  );
}

interface SidebarExpandRowProps {
  is_collapsed?: boolean;
  expanded: boolean;
  more_label: string;
  less_label: string;
  on_toggle: () => void;
}

export function SidebarExpandRow({
  is_collapsed = false,
  expanded,
  more_label,
  less_label,
  on_toggle,
}: SidebarExpandRowProps) {
  const label = expanded ? less_label : more_label;

  return (
    <button
      aria-expanded={expanded}
      aria-label={is_collapsed ? label : undefined}
      className="sidebar-nav-btn sidebar_expand_row text-[var(--text-secondary)] relative w-full flex items-center rounded-[var(--aster-radius-item)] h-8 text-[14px] gap-2.5 px-2.5"
      data-rail-tip={is_collapsed ? label : undefined}
      type="button"
      onClick={on_toggle}
    >
      <ChevronDownIcon
        aria-hidden="true"
        className={`size-4 shrink-0 transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
      />
      <span className="min-w-0 flex-1 text-start truncate">
        {label}
      </span>
    </button>
  );
}

interface SidebarEmptyRowProps {
  children: ReactNode;
}

export function SidebarEmptyRow({ children }: SidebarEmptyRowProps) {
  return (
    <p
      className="flex min-h-8 items-end pt-1.5 ps-6.5 pe-2.5 text-[13px] leading-5 text-txt-muted"
      data-sidebar-empty
    >
      <span className="truncate">{children}</span>
    </p>
  );
}
