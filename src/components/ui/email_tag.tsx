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
import { forwardRef } from "react";
import {
  EmailTag as SharedEmailTag,
  Tooltip,
  type EmailTagProps,
} from "@aster/ui";
import type { TranslationKey } from "@/lib/i18n/types";
import type { TagColorVariant, TagIconName, TagVariant } from "@aster/ui";

import { tag_icon_map, TAG_ICON_GROUPS as ui_tag_icon_groups } from "@aster/ui";

import { normalize_hex } from "@/lib/color_wheel";

export {
  email_tag_variants,
  tag_icon_map,
  TAG_COLOR_PRESETS,
  TAG_ICONS,
} from "@aster/ui";
export type {
  EmailTagProps,
  TagIconName,
  TagColorVariant,
  TagVariant,
} from "@aster/ui";

export function hex_to_variant(hex: string | null | undefined): TagVariant {
  return normalize_hex(hex) ? "custom" : "neutral";
}

export const TAG_ICON_GROUPS = ui_tag_icon_groups as {
  key: string;
  label_key: TranslationKey;
  icons: TagIconName[];
}[];

export function tag_color_label_key(variant: TagColorVariant): TranslationKey {
  return `common.color_${variant}`;
}

export function tag_icon_label_key(icon: TagIconName): TranslationKey {
  return `common.tag_icon_${icon.replace(/-/g, "_")}` as TranslationKey;
}

export function LabelMenuIcon({
  icon,
  color,
  className = "",
}: {
  icon?: string | null;
  color?: string | null;
  className?: string;
}) {
  const Glyph =
    icon && Object.prototype.hasOwnProperty.call(tag_icon_map, icon)
      ? tag_icon_map[icon as TagIconName]
      : null;
  const tint = color || "var(--accent-color)";
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-4 shrink-0 items-center justify-center ${className}`}
      style={{ color: tint }}
    >
      {Glyph ? (
        <Glyph className="size-4" />
      ) : (
        <span className="size-2.5 rounded-full bg-current" />
      )}
    </span>
  );
}

export const EmailTag = forwardRef<
  HTMLSpanElement,
  EmailTagProps & { tip?: string }
>(function EmailTag({ className = "", tip, ...props }, ref) {
  const badge = (
    <SharedEmailTag
      {...props}
      ref={ref}
      className={`mail_label_chip ${className}`}
      muted={false}
      tabIndex={tip ? 0 : props.tabIndex}
    />
  );

  return tip ? <Tooltip tip={tip}>{badge}</Tooltip> : badge;
});
