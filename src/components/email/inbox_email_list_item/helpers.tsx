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
import type { InboxEmail } from "@/types/email";
import type { AttachmentPreviewEntry } from "@/hooks/use_attachment_previews";
import type { ListToggleOptions } from "@/lib/list_click_selection";
import type { ReactNode } from "react";

import { useRef, useState } from "react";
import {
  EllipsisHorizontalIcon,
  StarIcon,
} from "@/components/icons/theme_icons";
import { StarIcon as StarIconSolid } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { is_compact_density } from "@/lib/list_density";
import { truncate_with_ellipsis } from "@/utils/preview_text";
import { type SelectionSnapshot } from "@/components/email/inbox/selection_snapshot";
import { format_bytes } from "@/lib/utils";

export interface InboxEmailListItemProps extends React.HTMLAttributes<HTMLDivElement> {
  email: InboxEmail;
  density: string;
  show_profile_pictures: boolean;
  show_email_preview: boolean;
  show_message_size?: boolean;
  show_thread_count?: boolean;
  search_preview_node?: React.ReactNode;
  current_view?: string;
  is_active?: boolean;
  is_focused?: boolean;
  selection?: React.RefObject<SelectionSnapshot>;
  on_toggle_select: (id: string, options?: ListToggleOptions) => void;
  on_email_click: (id: string) => void;
  on_email_double_click?: (id: string) => void;
  on_archive?: (email: InboxEmail) => void;
  on_spam?: (email: InboxEmail) => void;
  on_delete?: (email: InboxEmail) => void;
  on_toggle_read?: (email: InboxEmail) => void;
  on_toggle_star?: (email: InboxEmail) => void;
  on_restore?: (email: InboxEmail) => void;
  on_move_to_inbox?: (email: InboxEmail) => void;
  on_mark_not_spam?: (email: InboxEmail) => void;
  attachment_previews?: AttachmentPreviewEntry;
}

export function format_email_size(bytes: number): string {
  return format_bytes(bytes);
}

export function get_density_classes(
  density: string,
  compact_mode: boolean,
): string {
  return is_compact_density(density, compact_mode) ? "h-10" : "h-12";
}

export const MAIL_ROW_LAYOUT = {
  row: "flex items-center gap-2 sm:gap-3 px-3 sm:px-4 w-full border-t border-edge-secondary",
  select_slot: "relative flex-shrink-0 flex items-center justify-center",
  content:
    "mail_row_content flex-1 min-w-0 flex items-center gap-3 sm:gap-6 overflow-hidden",
  sender:
    "flex items-center gap-1.5 min-w-0 sm:w-44 sm:shrink-0 sm:max-w-[45%] overflow-hidden pe-px",
  subject: "flex-1 min-w-0 overflow-hidden flex items-center gap-1.5",
  mobile_date: "text-xs tabular-nums whitespace-nowrap sm:hidden shrink-0",
  meta: "mail_row_meta hidden sm:flex items-center gap-2 flex-shrink-0 ms-auto",
} as const;

export const FORWARDED_VIA_LABEL_CLASS = "min-w-0 shrink-[1000] truncate";

export const PREVIEW_CHAR_CAP = 140;

export function truncate_preview(preview: string, max_cap?: number): string {
  const char_budget = Math.min(max_cap ?? PREVIEW_CHAR_CAP, PREVIEW_CHAR_CAP);

  return truncate_with_ellipsis(preview, char_budget);
}

export function format_mobile_timestamp(timestamp: string): string {
  if (timestamp.includes("/") || timestamp.includes("-")) {
    const parts = timestamp.split(/[/\-]/);

    if (parts.length >= 2) {
      return `${parts[0]}/${parts[1]}`;
    }
  }

  return timestamp;
}

export function StarToggleButton({
  email,
  on_toggle_star,
}: {
  email: InboxEmail;
  on_toggle_star: (email: InboxEmail) => void;
}) {
  const { t } = use_i18n();
  const star_ref = useRef<HTMLButtonElement>(null);

  const handle_click = () => {
    on_toggle_star(email);
    const el = star_ref.current;

    if (el) {
      el.style.transform = "scale(1.35)";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.style.transform = "scale(1)";
        });
      });
    }
  };

  const label = email.is_starred ? t("mail.unstar") : t("mail.star");

  return (
    <button
      ref={star_ref}
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-inset"
      title={label}
      type="button"
      onClick={handle_click}
    >
      {email.is_starred ? (
        <StarIconSolid className="size-[18px] text-amber-600 dark:text-amber-400" />
      ) : (
        <StarIcon className="size-[18px] text-txt-secondary" />
      )}
    </button>
  );
}

export function fit_row_fade(row: HTMLElement) {
  const content = row.querySelector(".mail_row_content");
  const covers = [...row.querySelectorAll(".mail_row_actions")]
    .map((node) => node.getBoundingClientRect())
    .filter((rect) => rect.width > 0);

  if (!content || covers.length === 0) {
    row.style.removeProperty("--row_fade");

    return;
  }

  const box = content.getBoundingClientRect();
  const chip = row
    .querySelector('[data-testid="row-copy-code"]')
    ?.getBoundingClientRect();
  const is_rtl = getComputedStyle(row).direction === "rtl";
  const edge = is_rtl
    ? Math.max(...covers.map((rect) => rect.right))
    : Math.min(...covers.map((rect) => rect.left));
  const reach = is_rtl ? edge - box.left : box.right - edge;
  const chip_clear =
    !!chip?.width && (is_rtl ? chip.left >= edge : chip.right <= edge);
  const chip_limit =
    chip && chip_clear
      ? (is_rtl ? chip.left - box.left : box.right - chip.right) - 24
      : reach;

  row.style.setProperty("--row_fade", `${Math.min(reach, chip_limit)}px`);
}

export function RowActions({
  children,
  trailing,
}: {
  children: ReactNode;
  trailing?: ReactNode;
}) {
  const { t } = use_i18n();
  const [open, set_open] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const label = t("common.more");

  return (
    <div
      data-press-skip
      className="mail_row_action_slot contents"
      data-testid="row-hover-actions"
    >
      <div className="mail_row_actions absolute top-0 bottom-px end-0 z-10 hidden items-center gap-1 ps-3 pe-3 sm:pe-4 group-[:hover:not([data-menu-used])]:flex group-[:has(:focus-visible):not([data-menu-used])]:flex @max-[600px]/mail-list:hidden!">
        {children}
        {trailing}
      </div>
      <button
        ref={trigger}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        className="mail_row_actions absolute end-2 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full focus-visible:ring-2 @max-[600px]/mail-list:group-[:hover:not([data-menu-used])]:inline-flex @max-[600px]/mail-list:group-[:has(:focus-visible):not([data-menu-used])]:inline-flex @max-[600px]/mail-list:aria-expanded:inline-flex"
        title={label}
        type="button"
        onClick={() => set_open(!open)}
      >
        <EllipsisHorizontalIcon className="size-5 text-txt-secondary" />
      </button>
      {open && (
        <Popover open onOpenChange={set_open}>
          <PopoverAnchor virtualRef={trigger} />
          <PopoverContent
            data-press-skip
            align="end"
            aria-label={label}
            className="flex w-auto max-w-[calc(100vw-16px)] flex-wrap items-center gap-1 p-1"
            collisionPadding={8}
            onClickCapture={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest("button")
              ) {
                set_open(false);
              }
            }}
            onEscapeKeyDown={() => trigger.current?.focus()}
            onInteractOutside={(event) => {
              if (trigger.current?.contains(event.target as Node))
                event.preventDefault();
            }}
          >
            {children}
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}

export function RowActionButton({
  label,
  tip = label,
  on_click,
  children,
}: {
  label: string;
  tip?: string;
  on_click: () => void;
  children: ReactNode;
}) {
  return (
    <button
      aria-label={label}
      className="inline-flex size-8 items-center justify-center rounded-full hover:bg-black/10 dark:hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-inset"
      title={tip}
      type="button"
      onClick={on_click}
    >
      {children}
    </button>
  );
}

export function sweep_drag_images(): void {
  document
    .querySelectorAll('[data-astermail-drag-image="1"]')
    .forEach((node) => node.remove());
}

if (typeof window !== "undefined") {
  window.addEventListener("dragend", sweep_drag_images);
  window.addEventListener("drop", sweep_drag_images);
}
