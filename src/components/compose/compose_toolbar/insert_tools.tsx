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
import type {} from "@/lib/i18n/types";
import type { ComposeToolbarState } from "@/components/compose/compose_shared";

import {
  useId,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { PaperClipIcon, PhotoIcon } from "@heroicons/react/20/solid";
import { FaceSmileIcon } from "@/components/icons/theme_icons";

import { LinkTool } from "./link_tool";
import {
  ToolbarButton,
  toolbar_button_class,
  use_anchored_layer,
  use_frozen_selection,
} from "./shared";

import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import {
  LazyEmojiPicker,
  preload_emoji_picker,
} from "@/components/compose/lazy_emoji_picker";

const INLINE_IMAGE_ACCEPT = "image/png,image/jpeg,image/gif,image/webp";
const EMOJI_PICKER_WIDTH = 416;
const EMOJI_PICKER_HEIGHT = 440;
const VIEWPORT_MARGIN = 8;

function clamp(value: number, max: number): number {
  return Math.max(VIEWPORT_MARGIN, Math.min(value, max - VIEWPORT_MARGIN));
}

function emoji_picker_position(anchor: DOMRect, picker: HTMLElement | null) {
  const width = picker?.offsetWidth || EMOJI_PICKER_WIDTH;
  const height = picker?.offsetHeight || EMOJI_PICKER_HEIGHT;

  return {
    left: clamp(anchor.right - width, window.innerWidth - width),
    top: clamp(anchor.top - height - 8, window.innerHeight - height),
  };
}

export function InsertTools({ compose }: { compose: ComposeToolbarState }) {
  const { t } = use_i18n();
  const editor = compose.editor;
  const { freeze_selection, apply_with_frozen_selection } =
    use_frozen_selection(editor);

  const [show_emoji, set_show_emoji] = useState(false);
  const [emoji_pos, set_emoji_pos] = useState({ left: 0, top: 0 });
  const emoji_btn_ref = useRef<HTMLButtonElement>(null);
  const emoji_picker_ref = useRef<HTMLDivElement>(null);
  const emoji_panel_id = useId();
  const image_input_ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!show_emoji) return;

    const handle_click_outside = (e: MouseEvent) => {
      const target = e.target as Node;

      if (emoji_btn_ref.current?.contains(target)) return;
      if (emoji_picker_ref.current?.contains(target)) return;
      set_show_emoji(false);
    };

    document.addEventListener("mousedown", handle_click_outside);

    return () =>
      document.removeEventListener("mousedown", handle_click_outside);
  }, [show_emoji]);

  const close_emoji = useCallback(() => set_show_emoji(false), []);

  use_escape_layer(show_emoji, close_emoji, "compose_emoji_picker");

  const emoji_visible = use_anchored_layer(
    show_emoji,
    emoji_btn_ref,
    (rect) =>
      set_emoji_pos(emoji_picker_position(rect, emoji_picker_ref.current)),
    close_emoji,
  );

  useLayoutEffect(() => {
    const picker = emoji_picker_ref.current;
    const anchor = emoji_btn_ref.current;

    if (!emoji_visible || !picker || !anchor) return;

    const place = () =>
      set_emoji_pos(
        emoji_picker_position(anchor.getBoundingClientRect(), picker),
      );
    const observer = new ResizeObserver(place);

    place();
    observer.observe(picker);

    return () => observer.disconnect();
  }, [emoji_visible]);

  return (
    <>
      <ToolbarButton
        compose_action="attach"
        title={t("mail.attach_file")}
        onClick={compose.trigger_file_select}
      >
        <PaperClipIcon className="w-5 h-5" />
      </ToolbarButton>

      {editor && !compose.is_plain_text_mode && (
        <>
          <ToolbarButton
            title={t("mail.insert_image")}
            onClick={() => {
              freeze_selection();
              image_input_ref.current?.click();
            }}
          >
            <PhotoIcon className="w-5 h-5" />
          </ToolbarButton>
          <input
            ref={image_input_ref}
            multiple
            accept={INLINE_IMAGE_ACCEPT}
            className="hidden"
            data-testid="compose_inline_image_input"
            type="file"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);

              e.target.value = "";
              if (files.length === 0) return;
              apply_with_frozen_selection(() => editor.insert_files(files));
            }}
          />
          <LinkTool editor={editor} />
        </>
      )}

      {editor && (
        <div>
          <button
            ref={emoji_btn_ref}
            aria-controls={show_emoji ? emoji_panel_id : undefined}
            aria-expanded={show_emoji}
            aria-haspopup="dialog"
            className={toolbar_button_class(show_emoji)}
            title={t("common.emoji")}
            type="button"
            onClick={() => {
              if (!show_emoji) freeze_selection();
              set_show_emoji(!show_emoji);
            }}
            onFocus={preload_emoji_picker}
            onMouseDown={(e) => e.preventDefault()}
            onPointerEnter={preload_emoji_picker}
          >
            <FaceSmileIcon className="w-5 h-5" />
          </button>
          {createPortal(
            emoji_visible && (
              <div
                ref={emoji_picker_ref}
                className="aster_floating_anim fixed"
                data-state="open"
                id={emoji_panel_id}
                style={{
                  zIndex: 9999,
                  left: emoji_pos.left,
                  top: emoji_pos.top,
                  transformOrigin: "center bottom",
                }}
              >
                <LazyEmojiPicker
                  anchor_ref={emoji_btn_ref}
                  on_dismiss={close_emoji}
                  on_select={(emoji) => {
                    apply_with_frozen_selection(() =>
                      editor.insert_emoji(emoji),
                    );
                    set_show_emoji(false);
                  }}
                />
              </div>
            ),
            document.body,
          )}
        </div>
      )}
    </>
  );
}
