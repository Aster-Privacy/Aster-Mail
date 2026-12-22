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
import { message_chip_tip } from "@/components/email/message_chip_tip";
import {
  EmailTag,
  hex_to_variant,
  type TagIconName,
} from "@/components/ui/email_tag";
import { use_i18n } from "@/lib/i18n/context";
import { format_number } from "@/lib/utils";

const MAX_VISIBLE_LABELS = 3;

interface MobileLabelChipsProps {
  tags: { id: string; name: string; color?: string; icon?: string }[];
  className?: string;
  show_all?: boolean;
}

export function MobileLabelChips({
  tags,
  className = "",
  show_all = false,
}: MobileLabelChipsProps): React.ReactElement | null {
  const { t } = use_i18n();
  const named = tags.filter((tag) => tag.name);

  if (named.length === 0) return null;

  const visible = show_all ? named : named.slice(0, MAX_VISIBLE_LABELS);
  const hidden_count = named.length - visible.length;

  return (
    <div
      className={`flex min-w-0 items-center gap-1.5 ${show_all ? "flex-wrap" : "overflow-hidden"} ${className}`}
      data-testid="mobile-label-chips"
    >
      {visible.map((tag) => (
        <EmailTag
          key={tag.id}
          className="max-w-[8rem] text-xs"
          custom_color={tag.color}
          icon={tag.icon as TagIconName}
          label={tag.name}
          show_icon={!!tag.icon}
          tip={message_chip_tip(t, "label", tag.name)}
          variant={tag.color ? hex_to_variant(tag.color) : "neutral"}
        />
      ))}
      {hidden_count > 0 && (
        <span className="shrink-0 text-xs text-[var(--text-muted)]">
          +{format_number(hidden_count)}
        </span>
      )}
    </div>
  );
}
