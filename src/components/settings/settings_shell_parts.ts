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
export const SETTINGS_BREADCRUMB_LINK_CLASS =
  "rounded-sm outline-none transition-colors hover:text-txt-primary hover:underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent-color)_50%,transparent)]";

export const SETTINGS_SHELL_ROOT_CLASS = "flex w-full h-full overflow-hidden";

export const SETTINGS_ASIDE_CLASS =
  "hidden md:flex flex-col flex-shrink-0 h-full";

export const SETTINGS_ASIDE_FILL_CLASS = "bg-sidebar-bg-custom";

export const SETTINGS_BACK_WRAP_CLASS = "ps-3 pe-1 pt-2 pb-3";

export const SETTINGS_BACK_BUTTON_CLASS = "w-full !h-10 gap-2";

export const SETTINGS_BACK_ICON_CLASS =
  "w-[15px] h-[15px] flex-shrink-0 rtl:-scale-x-100";

export const SETTINGS_NAV_CLASS =
  "min-h-0 flex-1 pb-6 overflow-y-auto [mask-image:linear-gradient(to_bottom,black_calc(100%-28px),transparent)]";

export const SETTINGS_NAV_SHELL_CLASS = "sidebar_slim_scroll ps-3 pe-1";

export const SETTINGS_NAV_POPUP_CLASS = "px-3";

export const SETTINGS_NAV_INDICATOR_CLASS =
  "pointer-events-none absolute start-0 w-full rounded-lg";

export const SETTINGS_NAV_ICON_CLASS = "w-[17px] h-[17px] flex-shrink-0";

export const SETTINGS_NAV_GROUP_LABEL_CLASS =
  "text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 mb-1.5 text-txt-muted";

export const SETTINGS_MOBILE_NAV_CLASS = "md:hidden flex-1 overflow-y-auto";

export const SETTINGS_MOBILE_NAV_ITEM_CLASS =
  "w-full flex items-center gap-3 px-4 py-3 text-[15px] transition-colors duration-150 text-txt-primary border-b border-b-edge-primary border border-edge-primary";

export const SETTINGS_MOBILE_NAV_ICON_CLASS =
  "w-5 h-5 flex-shrink-0 text-txt-secondary";

export const SETTINGS_CONTENT_WRAP_CLASS =
  "flex-1 min-h-0 min-w-0 flex flex-col overflow-hidden";

export const SETTINGS_CONTENT_WRAP_PADDING_CLASS = "p-1 md:p-2";

export const SETTINGS_CARD_CLASS =
  "flex-1 w-full overflow-hidden flex flex-col min-h-0 transition-colors duration-200 bg-surf-primary";

export const SETTINGS_CARD_RADIUS_CLASS = "rounded-lg md:rounded-xl";

export const SETTINGS_CARD_HEADER_CLASS =
  "flex items-center gap-4 px-4 md:px-6 py-3.5 flex-shrink-0 border-b border-b-edge-secondary";

export const SETTINGS_CARD_HEADER_LEAD_CLASS =
  "flex items-center gap-3 min-w-0 flex-shrink-0";

export const SETTINGS_CARD_TITLE_CLASS =
  "text-[17px] font-semibold text-txt-primary flex-shrink-0 truncate";

export const SETTINGS_CARD_HEADER_TRAIL_CLASS =
  "flex flex-1 items-center justify-end";

export const SETTINGS_SCROLL_PADDING_CLASS =
  "p-4 md:px-10 md:py-8 xl:px-16 2xl:px-24";

export const SETTINGS_SCROLL_CLASS =
  "flex-1 overflow-y-auto overflow-x-hidden relative flex-col";

export const SETTINGS_SCROLL_STYLE = {
  scrollbarGutter: "stable both-edges",
  overflowAnchor: "none",
} as const;

export const SETTINGS_COLUMN_CLASS = "w-full max-w-[1040px] mx-auto";

export const SETTINGS_PAGE_HEADER_CLASS = "hidden md:block mb-7";

export const SETTINGS_CRUMBS_CLASS =
  "mb-2 flex items-center gap-1 text-[12px] text-txt-muted";

export const SETTINGS_CRUMB_CHEVRON_CLASS = "h-3 w-3 shrink-0 rtl:-scale-x-100";

export const SETTINGS_PAGE_TITLE_CLASS =
  "text-[26px] font-bold text-txt-primary";

export function settings_nav_item_class(is_selected: boolean): string {
  return `w-full flex items-center gap-2.5 px-2.5 h-[34px] rounded-lg text-[13px] transition-colors duration-150 relative z-[1] font-medium ${is_selected ? "" : "hover:bg-[var(--aster-hover)]"}`;
}

export function settings_nav_item_color(is_selected: boolean): string {
  return is_selected ? "var(--text-primary)" : "var(--text-secondary)";
}
