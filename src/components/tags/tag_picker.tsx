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
import { LabelMenuIcon } from "@/components/ui/email_tag";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import { CheckIcon, PlusIcon } from "@heroicons/react/16/solid";

import { Input } from "@/components/ui/input";
import { use_tags, type DecryptedTag } from "@/hooks/use_tags";
import { order_tags_as_tree, tag_option_indent } from "@/hooks/tag_tree";
import { CreateTagModal } from "@/components/tags/create_tag_modal";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { fold_search_text } from "@/utils/search_fold";

const PANEL_WIDTH = 256;
const VIEWPORT_MARGIN = 8;
const ANCHOR_GAP = 4;

interface AnchorBox {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

export function place_tag_picker(
  anchor: AnchorBox,
  panel_height: number,
  viewport: { width: number; height: number },
  is_rtl: boolean,
): { top: number; left: number } {
  const wanted_left = is_rtl ? anchor.right - PANEL_WIDTH : anchor.left;
  const max_left = viewport.width - PANEL_WIDTH - VIEWPORT_MARGIN;
  const max_top = viewport.height - panel_height - VIEWPORT_MARGIN;
  const below = anchor.bottom + ANCHOR_GAP;
  const above = anchor.top - ANCHOR_GAP - panel_height;
  const wanted_top =
    below > max_top && above >= VIEWPORT_MARGIN ? above : below;

  return {
    top: Math.max(VIEWPORT_MARGIN, Math.min(wanted_top, max_top)),
    left: Math.max(VIEWPORT_MARGIN, Math.min(wanted_left, max_left)),
  };
}

function stop_propagation(event: React.SyntheticEvent): void {
  event.stopPropagation();
}

interface TagPickerProps {
  is_open: boolean;
  on_close: () => void;
  assigned_tag_tokens: string[];
  on_toggle_tag: (tag_token: string, is_adding: boolean) => void;
  position?: { top: number; left: number };
  anchor_ref?: React.RefObject<HTMLElement | null>;
}

export function TagPicker({
  is_open,
  on_close,
  assigned_tag_tokens,
  on_toggle_tag,
  position,
  anchor_ref,
}: TagPickerProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const { state: tags_state } = use_tags();
  const [search_query, set_search_query] = useState("");
  const [is_create_open, set_is_create_open] = useState(false);

  use_escape_layer(is_open, on_close, "tag_picker", false);

  const filtered_tags = useMemo(() => {
    if (!search_query.trim()) return order_tags_as_tree(tags_state.tags);

    const query = fold_search_text(search_query.trim());

    return tags_state.tags
      .filter((tag: DecryptedTag) => fold_search_text(tag.name).includes(query))
      .map((tag) => ({ tag, depth: 0 }));
  }, [tags_state.tags, search_query]);

  const panel_ref = useRef<HTMLDivElement | null>(null);
  const [computed_position, set_computed_position] = useState({
    top: 0,
    left: 0,
  });
  const position_top = position?.top;
  const position_left = position?.left;

  useLayoutEffect(() => {
    if (!is_open) return;

    const update_position = () => {
      const anchor = anchor_ref?.current;
      const has_position =
        position_top !== undefined && position_left !== undefined;

      if (!has_position && !anchor) return;

      const rect = has_position
        ? {
            top: position_top,
            bottom: position_top - ANCHOR_GAP,
            left: position_left,
            right: position_left + PANEL_WIDTH,
          }
        : anchor!.getBoundingClientRect();

      set_computed_position(
        place_tag_picker(
          rect,
          panel_ref.current?.offsetHeight ?? 0,
          { width: window.innerWidth, height: window.innerHeight },
          !!anchor && getComputedStyle(anchor).direction === "rtl",
        ),
      );
    };

    update_position();
    window.addEventListener("resize", update_position);

    return () => window.removeEventListener("resize", update_position);
  }, [is_open, position_top, position_left, anchor_ref, filtered_tags.length]);

  const is_tag_assigned = (tag_token: string) =>
    assigned_tag_tokens.includes(tag_token);

  if (!is_open) return null;

  return createPortal(
    <div
      data-no-drag
      data-popup-outside-ignore
      onClick={stop_propagation}
      onMouseDown={stop_propagation}
    >
      <div
        className="fixed inset-0 z-[60]"
        data-testid="tag-picker-backdrop"
        onClick={on_close}
      />
      <AnimatePresence>
        <motion.div
          ref={panel_ref}
          animate={{ opacity: 1, scale: 1 }}
          aria-label={t("common.labels")}
          className="fixed z-[60] w-64 rounded-[var(--aster-radius-floating)] overflow-hidden bg-[var(--aster-floating-bg,var(--modal-bg))] shadow-[var(--aster-floating-shadow)]"
          data-testid="tag-picker"
          exit={{ opacity: 0, transition: { duration: 0 } }}
          initial={reduce_motion ? false : { opacity: 0, scale: 0.98 }}
          role="dialog"
          style={{
            top: computed_position.top,
            left: computed_position.left,
          }}
          transition={{
            duration: reduce_motion ? 0 : 0.06,
            ease: [0.2, 0, 0, 1],
          }}
        >
          <div className="p-1.5">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute start-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none text-txt-muted" />
              <Input
                autoFocus
                className="w-full"
                placeholder={t("common.search_labels")}
                size="sm"
                style={{ paddingInlineStart: "34px" }}
                type="text"
                value={search_query}
                onChange={(e) => set_search_query(e.target.value)}
              />
            </div>
          </div>

          <div
            aria-label={t("common.labels")}
            className="max-h-56 overflow-y-auto px-1.5"
            role="group"
          >
            {filtered_tags.length === 0 && (
              <p className="text-[12px] px-3 py-3 text-center text-txt-muted">
                {search_query
                  ? t("common.no_matching_labels")
                  : t("common.no_labels_yet")}
              </p>
            )}
            {filtered_tags.map(({ tag, depth }) => {
              const assigned = is_tag_assigned(tag.tag_token);

              return (
                <button
                  key={tag.id}
                  aria-checked={assigned}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-[var(--aster-radius-item)] text-[13px] transition-colors hover:bg-[var(--aster-floating-hover,var(--bg-hover))] text-txt-primary"
                  data-testid={`tag-picker-option-${tag.id}`}
                  role="checkbox"
                  style={
                    depth > 0
                      ? { paddingInlineStart: 10 + tag_option_indent(depth) }
                      : undefined
                  }
                  type="button"
                  onClick={() => on_toggle_tag(tag.tag_token, !assigned)}
                >
                  <LabelMenuIcon icon={tag.icon} color={tag.color} />
                  <span className="flex-1 text-start truncate">{tag.name}</span>
                  {assigned && (
                    <CheckIcon
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: tag.color || "#3b82f6" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-1.5 border-t p-1.5 border-[var(--aster-floating-divider,var(--border-secondary))]">
            <button
              className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-[var(--aster-radius-item)] text-[12px] transition-colors hover:bg-[var(--aster-floating-hover,var(--bg-hover))] text-txt-muted"
              type="button"
              onClick={() => set_is_create_open(true)}
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>{t("common.create_new_label")}</span>
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      <CreateTagModal
        initial_name={search_query.trim()}
        is_open={is_create_open}
        on_close={() => set_is_create_open(false)}
        on_created={(tag) => on_toggle_tag(tag.tag_token, true)}
      />
    </div>,
    document.body,
  );
}
