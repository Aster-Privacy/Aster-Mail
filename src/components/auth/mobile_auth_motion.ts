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
import type { Variants, Transition } from "framer-motion";

export const stagger_container: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.02,
      delayChildren: 0,
    },
  },
};

export const fade_up_item: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.15,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export const page_slide_transition: Transition = {
  duration: 0.15,
  ease: [0.25, 0.46, 0.45, 0.94],
};

export const button_tap = {
  opacity: 0.85,
  transition: { duration: 0.08 },
};

export const DEPTH_INPUT_CLASS =
  "h-[52px] w-full rounded-xl border border-[var(--border-secondary)] bg-[var(--bg-tertiary)] px-4 text-base text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.2)] transition-all duration-150";

export const DEPTH_INPUT_WRAPPER_CLASS =
  "flex items-center rounded-[var(--aster-radius-field)] bg-[var(--aster-field-bg)] focus-within:outline focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-[var(--accent-color)]";

export const DEPTH_CTA_CLASS =
  "aster_btn aster_btn_depth !h-[52px] w-full !rounded-xl !text-base font-semibold disabled:opacity-50";

export const DEPTH_CTA_STYLE: React.CSSProperties = {};

export const DEPTH_SECONDARY_CLASS =
  "aster_auth_secondary h-[52px] w-full rounded-xl font-semibold text-base disabled:opacity-50";

export const LABEL_CLASS =
  "mb-2 block text-sm font-medium text-[var(--text-primary)]";

export const BACK_BUTTON_CLASS =
  "-ms-2.5 flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] transition-colors active:bg-[var(--aster-hover)]";

export const INNER_INPUT_CLASS =
  "!h-11 flex-1 min-w-0 !bg-transparent !shadow-none !rounded-none !border-none focus:!shadow-none focus:!outline-none";

export const INNER_INPUT_WITH_ICON_CLASS =
  "!h-11 flex-1 min-w-0 !bg-transparent !ps-3 !shadow-none !rounded-none !border-none focus:!shadow-none focus:!outline-none";

export const INPUT_ICON_CLASS =
  "flex items-center ps-4 text-[var(--text-muted)]";
