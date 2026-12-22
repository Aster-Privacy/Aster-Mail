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
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
  StrikethroughIcon,
  ListBulletIcon,
  NumberedListIcon,
} from "@heroicons/react/20/solid";
import { AlignmentGroup } from "./alignment";
import { ColorPickerPopover } from "./color_picker";
import { FontFamilySelect } from "./font_family";
import { FontSizeSelect } from "./font_size";
import { Divider, ToolbarButton, use_frozen_selection } from "./shared";

import { use_i18n } from "@/lib/i18n/context";

export type FormatToolsState = Pick<
  ComposeToolbarState,
  "editor" | "is_mac" | "active_formats" | "exec_format_command"
>;

export function FormatTools({ compose }: { compose: FormatToolsState }) {
  const { t } = use_i18n();
  const editor = compose.editor;
  const mod = compose.is_mac ? "⌘" : "Ctrl";
  const { freeze_selection, apply_with_frozen_selection } =
    use_frozen_selection(editor);

  return (
    <>
      {editor && (
        <>
          <FontFamilySelect
            font_family={editor.format_state.current_font_family}
            on_before_open={freeze_selection}
            on_change={(family) =>
              apply_with_frozen_selection(() => editor.set_font_family(family))
            }
          />
          <FontSizeSelect
            font_size={editor.format_state.current_font_size}
            on_before_open={freeze_selection}
            on_change={(size) =>
              apply_with_frozen_selection(() => editor.set_font_size(size))
            }
          />
          <Divider />
        </>
      )}

      <ToolbarButton
        active={compose.active_formats.has("bold")}
        title={`${t("mail.bold")} (${mod}+B)`}
        onClick={() => compose.exec_format_command("bold")}
      >
        <BoldIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>
      <ToolbarButton
        active={compose.active_formats.has("italic")}
        title={`${t("mail.italic")} (${mod}+I)`}
        onClick={() => compose.exec_format_command("italic")}
      >
        <ItalicIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>
      <ToolbarButton
        active={compose.active_formats.has("underline")}
        title={`${t("mail.underline")} (${mod}+U)`}
        onClick={() => compose.exec_format_command("underline")}
      >
        <UnderlineIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>
      <ToolbarButton
        active={compose.active_formats.has("strikethrough")}
        title={`${t("mail.strikethrough")} (${mod}+Shift+X)`}
        onClick={() => compose.exec_format_command("strikeThrough")}
      >
        <StrikethroughIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>

      {editor && (
        <ColorPickerPopover
          bg_color={editor.format_state.current_bg_color}
          font_color={editor.format_state.current_font_color}
          on_before_open={freeze_selection}
          on_bg_color_change={(color) =>
            apply_with_frozen_selection(() =>
              editor.set_background_color(color),
            )
          }
          on_bg_color_remove={() =>
            apply_with_frozen_selection(() => editor.remove_background_color())
          }
          on_font_color_change={(color) =>
            apply_with_frozen_selection(() => editor.set_font_color(color))
          }
        />
      )}

      <Divider />

      <ToolbarButton
        active={compose.active_formats.has("unorderedList")}
        title={t("mail.bullet_list")}
        onClick={() => editor?.toggle_unordered_list()}
      >
        <ListBulletIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>
      <ToolbarButton
        active={compose.active_formats.has("orderedList")}
        title={t("mail.numbered_list")}
        onClick={() => editor?.toggle_ordered_list()}
      >
        <NumberedListIcon aria-hidden="true" className="size-5" />
      </ToolbarButton>

      {editor && (
        <>
          <Divider />
          <AlignmentGroup
            current={editor.format_state.current_alignment}
            on_change={editor.set_alignment}
          />
        </>
      )}

      <Divider />

      <ToolbarButton
        title={t("mail.remove_formatting")}
        onClick={() => editor?.remove_formatting()}
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3.27 5L2 6.27l6.97 6.97L6.5 19h3l1.57-3.66L16.73 21 18 19.73 3.27 5zM6 5v.18L8.82 8h2.4l-.72 1.68 2.1 2.1L14.21 8H20V5H6z" />
        </svg>
      </ToolbarButton>
    </>
  );
}
