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
import type { DecryptedTag } from "@/hooks/use_tags";

import { useMemo } from "react";
import { CheckIcon, PlusIcon } from "@heroicons/react/24/outline";

import { MobileBottomSheet } from "@/components/mobile/mobile_bottom_sheet";
import { LabelMenuIcon } from "@/components/ui/email_tag";
import { order_tags_as_tree, tag_option_indent } from "@/hooks/tag_tree";
import { use_i18n } from "@/lib/i18n/context";

const ROW_PADDING = 12;

interface MobileLabelSheetProps {
  is_open: boolean;
  tags: DecryptedTag[];
  assigned_tokens: string[];
  partial_tokens?: string[];
  on_close: () => void;
  on_toggle: (tag_token: string, is_adding: boolean) => void;
  on_create: () => void;
}

export function MobileLabelSheet({
  is_open,
  tags,
  assigned_tokens,
  partial_tokens = [],
  on_close,
  on_toggle,
  on_create,
}: MobileLabelSheetProps): React.ReactElement {
  const { t } = use_i18n();
  const options = useMemo(() => order_tags_as_tree(tags), [tags]);

  return (
    <MobileBottomSheet
      aria_label={t("common.labels")}
      is_open={is_open}
      on_close={on_close}
    >
      <div className="px-4 pb-4">
        <h3 className="mb-3 text-[16px] font-semibold text-[var(--text-primary)]">
          {t("common.labels")}
        </h3>
        {options.length === 0 && (
          <p className="px-3 py-3 text-[14px] text-[var(--text-muted)]">
            {t("common.no_labels_yet")}
          </p>
        )}
        <div className="space-y-1">
          {options.map(({ tag, depth }) => {
            const is_assigned = assigned_tokens.includes(tag.tag_token);
            const is_partial =
              !is_assigned && partial_tokens.includes(tag.tag_token);

            return (
              <button
                key={tag.id}
                aria-checked={is_partial ? "mixed" : is_assigned}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
                data-testid={`mobile-label-option-${tag.id}`}
                role="checkbox"
                style={
                  depth > 0
                    ? {
                        paddingInlineStart:
                          ROW_PADDING + tag_option_indent(depth),
                      }
                    : undefined
                }
                type="button"
                onClick={() => on_toggle(tag.tag_token, !is_assigned)}
              >
                <LabelMenuIcon color={tag.color} icon={tag.icon} />
                <span className="flex-1 truncate text-[14px] font-medium text-[var(--text-primary)]">
                  {tag.name}
                </span>
                {(is_assigned || is_partial) && (
                  <CheckIcon
                    className={`h-5 w-5 shrink-0 text-[var(--text-primary)] ${is_partial ? "opacity-50" : ""}`}
                  />
                )}
              </button>
            );
          })}
          <button
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-start active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_create}
          >
            <PlusIcon className="h-4 w-4 text-[var(--text-muted)]" />
            <span className="text-[14px] text-[var(--text-primary)]">
              {t("common.create_new_label")}
            </span>
          </button>
        </div>
      </div>
    </MobileBottomSheet>
  );
}
