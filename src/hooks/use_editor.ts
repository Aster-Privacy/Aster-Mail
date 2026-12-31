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
import { useCallback, useEffect, useRef } from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { sanitize_compose_paste, sanitize_html } from "@/lib/html_sanitizer";
import {
  find_own_signature,
  append_signature_node,
  remove_signature_node,
  to_plain_text_signature_node,
} from "@/lib/signature_html";
import {
  get_compose_sanitize_options,
  proxy_compose_image_sources,
} from "@/lib/compose_image_sources";
import {
  defer_compose_images,
  restore_deferred_compose_images,
} from "@/lib/compose_deferred_images";
import { COMPOSE_DEFERRED_SRC_ATTRIBUTE } from "@/lib/compose_deferred_markup";
import { ensure_cell_placeholders } from "@/lib/signature_table";
import { clear_editor_when_blank } from "@/lib/editor_blank";
import { read_compose_editor_html } from "@/lib/editable_quoted_html";
import { sync_list_direction } from "@/lib/text_direction";
import { use_compose_image_hydration } from "@/hooks/use_compose_image_hydration";
import {
  type HeadingLevel,
  type TextAlignment,
  type FontSizeLabel,
  type EditorFormatState,
  type UseEditorOptions,
  type ImageResizeState,
  type UseEditorReturn,
  validate_image_magic_bytes,
  MAX_PASTE_IMAGE_SIZE,
  plain_text_to_editor_html,
  strip_editor_fillers,
  editor_plain_text,
  clipboard_image_file,
  caret_range_from_point,
  place_caret,
  escape_html,
  get_selection_anchor,
  leave_link_at_caret,
  move_caret_out_of_link,
} from "@/hooks/editor_utils";
import { find_autolinks } from "@/lib/autolink";
import { use_editor_image } from "@/hooks/use_editor_image";
import { describe_would_exceed_total } from "@/services/attachment_rejection";
import { use_editor_format } from "@/hooks/use_editor_format";
import { strip_image_metadata_data_url } from "@/lib/strip_image_metadata";
import { fit_image_for_inline } from "@/services/image_size_reduction";
import {
  end_image_drag,
  is_compose_image_drag,
  peek_image_drag,
  type ComposeImageDrag,
} from "@/lib/compose_image_drag";

export type {
  HeadingLevel,
  TextAlignment,
  FontSizeLabel,
  EditorFormatState,
  UseEditorOptions,
  ImageResizeState,
  UseEditorReturn,
};

const INPUT_SERIALIZE_DELAY_MS = 150;
const handled_shortcut_events = new WeakSet<KeyboardEvent>();
const PLAIN_PASTE_WINDOW_MS = 1000;
const INLINE_IMAGE_STYLE =
  "max-width: 100%; height: auto; display: inline-block; vertical-align: bottom;";

function inline_image_html(data_url: string, name: string): string {
  return `<img src="${data_url}" data-filename="${escape_html(name)}" draggable="true" style="${INLINE_IMAGE_STYLE}" />`;
}

function editor_selection_range(editor: HTMLElement): Range | null {
  const selection = window.getSelection();

  return selection &&
    selection.rangeCount > 0 &&
    editor.contains(selection.anchorNode)
    ? selection.getRangeAt(0).cloneRange()
    : null;
}

function indent_list_item(editor: HTMLElement, outdent: boolean): boolean {
  const anchor = window.getSelection()?.anchorNode;
  const element = anchor instanceof Element ? anchor : anchor?.parentElement;
  const item = element?.closest("li");

  if (!item || !editor.contains(item)) return false;

  const can_move = outdent
    ? !!item.parentElement?.parentElement?.closest("ul, ol")
    : !!item.previousElementSibling;

  if (!can_move) return false;

  document.execCommand(outdent ? "outdent" : "indent", false);

  return true;
}

export function use_editor({
  editor_ref,
  on_change,
  enable_rich_paste = false,
  enable_keyboard_shortcuts = true,
  is_plain_text_mode = false,
  on_files_drop,
  strip_exif_on_compose = false,
  get_inline_image_budget,
  keep_pasted_styles = false,
}: UseEditorOptions): UseEditorReturn {
  const { t } = use_i18n();

  use_compose_image_hydration(editor_ref);

  const inline_image_room = useCallback((): number => {
    if (!get_inline_image_budget) return Number.POSITIVE_INFINITY;

    const editor = editor_ref.current;
    const existing = editor
      ? Array.from(
          editor.querySelectorAll(
            `img[src^="data:"]:not([${COMPOSE_DEFERRED_SRC_ATTRIBUTE}])`,
          ),
        ).reduce((total, img) => {
          const source = img.getAttribute("src") ?? "";
          const base64 = source.slice(source.indexOf(",") + 1);

          return total + Math.floor(base64.length * 0.75);
        }, 0)
      : 0;

    return get_inline_image_budget() - existing;
  }, [get_inline_image_budget, editor_ref]);

  const serialize_editor = useCallback(
    (editor: HTMLDivElement) => {
      on_change?.(
        is_plain_text_mode
          ? editor_plain_text(editor)
          : strip_editor_fillers(read_compose_editor_html(editor.innerHTML)),
      );
    },
    [on_change, is_plain_text_mode],
  );

  const plain_paste_requested_ref = useRef(0);
  const serialize_editor_ref = useRef(serialize_editor);
  const is_plain_text_mode_ref = useRef(is_plain_text_mode);

  is_plain_text_mode_ref.current = is_plain_text_mode;

  serialize_editor_ref.current = serialize_editor;

  const pending_input_ref = useRef<{
    editor: HTMLDivElement;
    timer: ReturnType<typeof setTimeout>;
  } | null>(null);

  const take_pending_input = useCallback(() => {
    const pending = pending_input_ref.current;

    if (!pending) return null;

    clearTimeout(pending.timer);
    pending_input_ref.current = null;

    return pending;
  }, []);

  const flush_input = useCallback(
    (only_editor?: HTMLElement): boolean => {
      const current = pending_input_ref.current;

      if (!current || (only_editor && current.editor !== only_editor)) {
        return false;
      }

      const pending = take_pending_input();

      if (!pending) return false;

      serialize_editor_ref.current(pending.editor);

      return true;
    },
    [take_pending_input],
  );

  const take_input = useCallback((): string | null => {
    const pending = take_pending_input();

    if (!pending) return null;

    return is_plain_text_mode_ref.current
      ? editor_plain_text(pending.editor)
      : strip_editor_fillers(
          read_compose_editor_html(pending.editor.innerHTML),
        );
  }, [take_pending_input]);

  const schedule_input = useCallback(() => {
    clear_editor_when_blank(editor_ref.current);
    if (editor_ref.current && !is_plain_text_mode_ref.current) {
      sync_list_direction(editor_ref.current);
    }

    if (pending_input_ref.current) return;

    const editor = editor_ref.current;

    if (!editor) return;

    pending_input_ref.current = {
      editor,
      timer: setTimeout(() => flush_input(), INPUT_SERIALIZE_DELAY_MS),
    };
  }, [editor_ref, flush_input]);

  useEffect(() => {
    return () => {
      const pending = pending_input_ref.current;

      if (pending) clearTimeout(pending.timer);
    };
  }, []);

  const handle_input = useCallback(() => {
    take_pending_input();

    const editor = editor_ref.current;

    if (!editor) return;

    clear_editor_when_blank(editor);
    ensure_cell_placeholders(editor);
    serialize_editor(editor);
  }, [editor_ref, serialize_editor, take_pending_input]);

  const apply_signature = useCallback(
    (html: string | null) => {
      const editor = editor_ref.current;

      if (!editor) return;

      const existing = find_own_signature(editor);

      if (!html) {
        if (!existing) return;

        remove_signature_node(existing);
        handle_input();

        return;
      }

      const sanitized = sanitize_html(html, get_compose_sanitize_options());
      const wrapper = document.createElement("div");

      wrapper.innerHTML = defer_compose_images(sanitized.html);
      const sanitized_node = wrapper.firstElementChild;

      if (!sanitized_node) return;

      const new_node = is_plain_text_mode
        ? to_plain_text_signature_node(sanitized_node)
        : sanitized_node;

      if (existing) {
        existing.replaceWith(new_node);
      } else {
        append_signature_node(editor, new_node);
      }
      handle_input();
    },
    [editor_ref, handle_input, is_plain_text_mode],
  );

  const fmt = use_editor_format(editor_ref, is_plain_text_mode, handle_input);

  const {
    selected_image_ref,
    dragged_image_ref,
    image_selection,
    update_image_rect,
    deselect_image,
    delete_selected_image,
    start_image_resize,
    set_image_width,
    set_image_preset,
    set_image_alt,
  } = use_editor_image(editor_ref, handle_input);

  const handle_paste = useCallback(
    (e: React.ClipboardEvent) => {
      e.preventDefault();
      const editor = editor_ref.current;

      if (!editor) return;

      const insert_plain_text = (text: string) => {
        const trimmed = text.trim();
        const links = trimmed ? find_autolinks(trimmed) : [];
        const is_single_url =
          !is_plain_text_mode &&
          links.length === 1 &&
          links[0].start === 0 &&
          links[0].end === trimmed.length;

        if (is_single_url) {
          const selection = window.getSelection();
          const href = links[0].href.replace(/"/g, "%22");

          if (selection && !selection.isCollapsed && selection.rangeCount) {
            document.execCommand("createLink", false, href);
          } else {
            document.execCommand(
              "insertHTML",
              false,
              `<a href="${href}">${escape_html(trimmed)}</a>`,
            );
          }
          move_caret_out_of_link(editor);
          handle_input();

          return;
        }

        if (/\r|\n/.test(text)) {
          document.execCommand(
            "insertHTML",
            false,
            plain_text_to_editor_html(text),
          );
        } else {
          document.execCommand("insertText", false, text);
        }
        handle_input();
      };

      const wants_plain_paste =
        Date.now() - plain_paste_requested_ref.current < PLAIN_PASTE_WINDOW_MS;

      plain_paste_requested_ref.current = 0;

      if (is_plain_text_mode || !enable_rich_paste || wants_plain_paste) {
        insert_plain_text(e.clipboardData.getData("text/plain"));

        return;
      }

      const html_data = e.clipboardData.getData("text/html");
      const file = clipboard_image_file(e.clipboardData, html_data);

      if (file) {
        const paste_range = editor_selection_range(editor);
        let inserted = file;
        const reader = new FileReader();

        reader.onerror = () => {
          show_toast(t("common.valid_image_error"), "error");
        };
        reader.onload = async () => {
          try {
            let data_url = reader.result as string;
            const arr_buf = Uint8Array.from(
              atob(data_url.split(",")[1] || ""),
              (c) => c.charCodeAt(0),
            ).buffer;

            if (!validate_image_magic_bytes(arr_buf, inserted.type)) {
              show_toast(t("common.valid_image_error"), "error");

              return;
            }

            if (strip_exif_on_compose) {
              const cleaned = await strip_image_metadata_data_url(data_url);

              data_url = cleaned.data_url;
              if (!cleaned.stripped) {
                show_toast(
                  t("common.metadata_not_removed", { names: inserted.name }),
                  "warning",
                  5000,
                );
              }
            }

            if (!editor.isConnected || editor_ref.current !== editor) return;

            const image_html = inline_image_html(data_url, inserted.name);
            const selection = window.getSelection();

            if (
              selection &&
              paste_range &&
              editor.contains(paste_range.startContainer)
            ) {
              const current_range =
                selection.rangeCount > 0 &&
                editor.contains(selection.anchorNode)
                  ? selection.getRangeAt(0).cloneRange()
                  : null;
              const caret_moved =
                current_range !== null &&
                (current_range.compareBoundaryPoints(
                  Range.START_TO_START,
                  paste_range,
                ) !== 0 ||
                  current_range.compareBoundaryPoints(
                    Range.END_TO_END,
                    paste_range,
                  ) !== 0);

              selection.removeAllRanges();
              selection.addRange(paste_range);
              document.execCommand("insertHTML", false, image_html);
              if (caret_moved && current_range) {
                selection.removeAllRanges();
                selection.addRange(current_range);
              }
            } else {
              editor.insertAdjacentHTML("beforeend", image_html);
            }
            handle_input();
          } catch {
            show_toast(t("common.valid_image_error"), "error");
          }
        };
        const room = Math.min(MAX_PASTE_IMAGE_SIZE, inline_image_room());
        const keep_out_of_body = () => {
          if (on_files_drop) {
            on_files_drop([file]);

            return;
          }
          show_toast(
            file.size > MAX_PASTE_IMAGE_SIZE
              ? t("common.image_size_error")
              : describe_would_exceed_total(t, file.name),
            "error",
          );
        };

        if (file.size <= room) {
          reader.readAsDataURL(file);

          return;
        }

        void fit_image_for_inline(file, room).then((fitted) => {
          if (!editor.isConnected || editor_ref.current !== editor) return;
          if (!fitted) {
            keep_out_of_body();

            return;
          }
          inserted = fitted;
          reader.readAsDataURL(fitted);
        });

        return;
      }

      if (html_data) {
        const sanitized = defer_compose_images(
          proxy_compose_image_sources(
            sanitize_compose_paste(restore_deferred_compose_images(html_data), {
              collapse_source_whitespace: true,
              from_clipboard: !keep_pasted_styles,
              plain_text: e.clipboardData.getData("text/plain"),
            }),
          ),
        );

        document.execCommand("insertHTML", false, sanitized);
        leave_link_at_caret(editor);
        handle_input();

        return;
      }

      insert_plain_text(e.clipboardData.getData("text/plain"));
    },
    [
      editor_ref,
      is_plain_text_mode,
      enable_rich_paste,
      handle_input,
      strip_exif_on_compose,
      on_files_drop,
      t,
      inline_image_room,
      keep_pasted_styles,
    ],
  );

  useEffect(() => {
    editor_ref.current?.toggleAttribute(
      "data-rich-drop",
      !is_plain_text_mode && enable_rich_paste,
    );
  });

  const move_attachment_inline = useCallback(
    async (
      drag: Extract<ComposeImageDrag, { kind: "attachment" }>,
      editor: HTMLDivElement,
      range: Range | null,
    ) => {
      const room = Math.min(
        MAX_PASTE_IMAGE_SIZE,
        inline_image_room() + drag.file.size,
      );
      const file = await fit_image_for_inline(drag.file, room);

      if (!file) {
        show_toast(describe_would_exceed_total(t, drag.file.name), "error");

        return;
      }

      const data_url = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => reject(reader.error);
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      const bytes = Uint8Array.from(atob(data_url.split(",")[1] || ""), (c) =>
        c.charCodeAt(0),
      ).buffer;

      if (!validate_image_magic_bytes(bytes, file.type)) {
        show_toast(t("common.valid_image_error"), "error");

        return;
      }

      if (!editor.isConnected || editor_ref.current !== editor) return;

      const image = document.createElement("img");

      image.setAttribute("src", data_url);
      image.setAttribute("data-filename", drag.file.name);
      image.setAttribute("draggable", "true");
      image.style.cssText = INLINE_IMAGE_STYLE;

      if (range && editor.contains(range.startContainer)) {
        range.insertNode(image);
      } else {
        editor.appendChild(image);
      }
      drag.remove();
      handle_input();
    },
    [editor_ref, inline_image_room, handle_input, t],
  );

  const handle_drag_over = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const insert_files = useCallback(
    (files: ArrayLike<File>, drop_range: Range | null = null) => {
      const drop_editor = editor_ref.current;
      const target =
        drop_range && drop_editor?.contains(drop_range.startContainer)
          ? drop_range
          : drop_editor
            ? editor_selection_range(drop_editor)
            : null;
      const image_files: File[] = [];
      const non_image_files: File[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];

        if (
          file.type.startsWith("image/") &&
          file.type !== "image/svg+xml" &&
          file.size <= MAX_PASTE_IMAGE_SIZE
        ) {
          image_files.push(file);
        } else {
          non_image_files.push(file);
        }
      }

      const inline_files: File[] = [];
      const oversized_files: File[] = [];
      const can_place_inline =
        !!drop_editor && !is_plain_text_mode && enable_rich_paste;
      let room = can_place_inline ? inline_image_room() : 0;

      for (const file of image_files) {
        if (can_place_inline && file.size <= room) {
          inline_files.push(file);
          room -= file.size;
        } else {
          oversized_files.push(file);
        }
      }

      if (drop_editor && inline_files.length > 0) {
        const read_image_html = async (file: File): Promise<string | null> => {
          try {
            let data_url = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();

              reader.onerror = () => reject(reader.error);
              reader.onload = () => resolve(reader.result as string);
              reader.readAsDataURL(file);
            });
            const arr_buf = Uint8Array.from(
              atob(data_url.split(",")[1] || ""),
              (c) => c.charCodeAt(0),
            ).buffer;

            if (!validate_image_magic_bytes(arr_buf, file.type)) {
              show_toast(t("common.valid_image_error"), "error");

              return null;
            }

            if (strip_exif_on_compose) {
              const cleaned = await strip_image_metadata_data_url(data_url);

              data_url = cleaned.data_url;
              if (!cleaned.stripped) {
                show_toast(
                  t("common.metadata_not_removed", { names: file.name }),
                  "warning",
                  5000,
                );
              }
            }

            return inline_image_html(data_url, file.name);
          } catch {
            show_toast(t("common.valid_image_error"), "error");

            return null;
          }
        };

        void Promise.all(inline_files.map(read_image_html)).then((images) => {
          const image_html = images.filter(Boolean).join(" ");

          if (!image_html) return;
          if (!drop_editor.isConnected || editor_ref.current !== drop_editor)
            return;

          drop_editor.focus();
          if (target && drop_editor.contains(target.startContainer)) {
            place_caret(target);
          }
          document.execCommand("insertHTML", false, image_html);
          handle_input();
        });
      }

      const all_non_inline = [...non_image_files, ...oversized_files];

      if (all_non_inline.length > 0) {
        if (on_files_drop) {
          on_files_drop(all_non_inline);
        } else if (non_image_files.length > 0) {
          show_toast(t("common.valid_image_error"), "error");
        } else {
          show_toast(t("common.image_size_error"), "error");
        }
      }
    },
    [
      editor_ref,
      is_plain_text_mode,
      enable_rich_paste,
      handle_input,
      on_files_drop,
      strip_exif_on_compose,
      t,
      inline_image_room,
    ],
  );

  const handle_drop = useCallback(
    (e: React.DragEvent) => {
      const editor = editor_ref.current;
      const drag = peek_image_drag();

      if (
        is_compose_image_drag(e.dataTransfer) &&
        !(dragged_image_ref.current && editor)
      ) {
        e.preventDefault();
        e.stopPropagation();
        end_image_drag();

        if (
          drag?.kind === "attachment" &&
          editor &&
          drag.root.contains(editor) &&
          !is_plain_text_mode &&
          enable_rich_paste
        ) {
          void move_attachment_inline(
            drag,
            editor,
            caret_range_from_point(e.clientX, e.clientY),
          ).catch(() => show_toast(t("common.valid_image_error"), "error"));
        }

        return;
      }

      if (dragged_image_ref.current && editor) {
        end_image_drag();
        e.preventDefault();
        e.stopPropagation();
        const img = dragged_image_ref.current;

        dragged_image_ref.current = null;

        const range = caret_range_from_point(e.clientX, e.clientY);

        if (range && editor.contains(range.startContainer)) {
          img.remove();
          range.insertNode(img);
          const after = document.createRange();

          after.setStartAfter(img);
          after.collapse(true);
          const sel = window.getSelection();

          if (sel) {
            sel.removeAllRanges();
            sel.addRange(after);
          }
          handle_input();
          selected_image_ref.current = img;
          update_image_rect();
        }

        return;
      }

      const files = e.dataTransfer?.files;

      if (!files || files.length === 0) {
        if (!editor || !e.dataTransfer) return;

        const dropped_html = is_plain_text_mode
          ? ""
          : e.dataTransfer.getData("text/html");
        const dropped_text = e.dataTransfer.getData("text/plain");

        if (!dropped_html && !dropped_text) return;

        e.preventDefault();
        e.stopPropagation();

        const range = caret_range_from_point(e.clientX, e.clientY);

        editor.focus();

        if (range && editor.contains(range.startContainer)) {
          place_caret(range);
        }

        if (dropped_html) {
          document.execCommand(
            "insertHTML",
            false,
            defer_compose_images(
              proxy_compose_image_sources(
                sanitize_compose_paste(
                  restore_deferred_compose_images(dropped_html),
                  {
                    collapse_source_whitespace: true,
                    from_clipboard: !keep_pasted_styles,
                    plain_text: dropped_text,
                  },
                ),
              ),
            ),
          );
        } else if (/\r|\n/.test(dropped_text)) {
          document.execCommand(
            "insertHTML",
            false,
            plain_text_to_editor_html(dropped_text),
          );
        } else {
          document.execCommand("insertText", false, dropped_text);
        }
        handle_input();

        return;
      }

      e.preventDefault();
      e.stopPropagation();

      insert_files(files, caret_range_from_point(e.clientX, e.clientY));
    },
    [
      editor_ref,
      is_plain_text_mode,
      enable_rich_paste,
      handle_input,
      update_image_rect,
      t,
      move_attachment_inline,
      insert_files,
      keep_pasted_styles,
    ],
  );

  const get_html = useCallback((): string => {
    return strip_editor_fillers(
      read_compose_editor_html(editor_ref.current?.innerHTML || ""),
    );
  }, [editor_ref]);

  const set_html = useCallback(
    (html: string) => {
      const editor = editor_ref.current;

      if (editor) {
        editor.innerHTML = defer_compose_images(
          proxy_compose_image_sources(
            sanitize_compose_paste(restore_deferred_compose_images(html), {
              keep_signature_marker: true,
            }),
          ),
        );
        handle_input();
      }
    },
    [editor_ref, handle_input],
  );

  const focus = useCallback(() => {
    editor_ref.current?.focus();
  }, [editor_ref]);

  const get_link_at_selection = useCallback((): HTMLAnchorElement | null => {
    const editor = editor_ref.current;

    return editor ? get_selection_anchor(editor) : null;
  }, [editor_ref]);

  useEffect(() => {
    let pending_frame: number | null = null;

    const handle_selection = () => {
      const editor = editor_ref.current;
      const selection = window.getSelection();

      if (!editor || !selection || selection.rangeCount === 0) return;
      if (!editor.contains(selection.anchorNode)) return;

      fmt.save_selection();

      if (pending_frame !== null) return;

      pending_frame = requestAnimationFrame(() => {
        pending_frame = null;
        fmt.check_active_formats();
      });
    };

    document.addEventListener("selectionchange", handle_selection);

    return () => {
      if (pending_frame !== null) cancelAnimationFrame(pending_frame);
      document.removeEventListener("selectionchange", handle_selection);
    };
  }, [editor_ref, fmt.check_active_formats, fmt.save_selection]);

  useEffect(() => {
    const editor = editor_ref.current;

    if (!editor) return;

    const handle_keydown = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;

      if (
        !mod &&
        !e.altKey &&
        !e.isComposing &&
        (e.key === "Enter" || e.key === " ")
      ) {
        leave_link_at_caret(editor);
      }

      if (e.key === "Tab" && !mod && !e.altKey && !e.defaultPrevented) {
        if (is_plain_text_mode) return;
        if (!indent_list_item(editor, e.shiftKey)) return;

        e.preventDefault();
        handle_input();
        requestAnimationFrame(fmt.check_active_formats);

        return;
      }

      if (!mod || handled_shortcut_events.has(e)) return;

      handled_shortcut_events.add(e);

      const key = e.key.toLowerCase();

      if (is_plain_text_mode || !enable_keyboard_shortcuts) {
        if (
          !e.shiftKey &&
          !e.altKey &&
          (key === "b" || key === "i" || key === "u")
        ) {
          e.preventDefault();
        }

        return;
      }

      if (e.shiftKey && key === "v") {
        plain_paste_requested_ref.current = Date.now();

        return;
      }

      if (
        !e.shiftKey &&
        (e.code === "BracketRight" || e.code === "BracketLeft")
      ) {
        e.preventDefault();
        document.execCommand(
          e.code === "BracketRight" ? "indent" : "outdent",
          false,
        );
        handle_input();
        requestAnimationFrame(fmt.check_active_formats);

        return;
      }

      if (!e.shiftKey && e.code === "Backslash") {
        e.preventDefault();
        fmt.remove_formatting();

        return;
      }

      if (key === "b") {
        e.preventDefault();
        if (!e.repeat) fmt.toggle_bold();

        return;
      }

      if (key === "i") {
        e.preventDefault();
        if (!e.repeat) fmt.toggle_italic();

        return;
      }

      if (key === "u") {
        e.preventDefault();
        if (!e.repeat) fmt.toggle_underline();

        return;
      }

      if (e.shiftKey && key === "x") {
        e.preventDefault();
        if (!e.repeat) fmt.toggle_strikethrough();

        return;
      }

      if (e.shiftKey && e.code === "Digit7") {
        e.preventDefault();
        document.execCommand("insertOrderedList", false);
        handle_input();
        requestAnimationFrame(fmt.check_active_formats);

        return;
      }

      if (e.shiftKey && e.code === "Digit8") {
        e.preventDefault();
        document.execCommand("insertUnorderedList", false);
        handle_input();
        requestAnimationFrame(fmt.check_active_formats);

        return;
      }

      if (e.shiftKey && e.code === "Digit9") {
        e.preventDefault();
        fmt.insert_blockquote();

        return;
      }
    };

    editor.addEventListener("keydown", handle_keydown);

    return () => editor.removeEventListener("keydown", handle_keydown);
  }, [
    editor_ref,
    enable_keyboard_shortcuts,
    is_plain_text_mode,
    handle_input,
    fmt.check_active_formats,
    fmt.insert_blockquote,
    fmt.toggle_bold,
    fmt.toggle_italic,
    fmt.toggle_underline,
    fmt.toggle_strikethrough,
    fmt.remove_formatting,
  ]);

  return {
    format_state: fmt.format_state,
    exec_format: fmt.exec_format,
    toggle_bold: fmt.toggle_bold,
    toggle_italic: fmt.toggle_italic,
    toggle_underline: fmt.toggle_underline,
    toggle_strikethrough: fmt.toggle_strikethrough,
    toggle_ordered_list: fmt.toggle_ordered_list,
    toggle_unordered_list: fmt.toggle_unordered_list,
    insert_blockquote: fmt.insert_blockquote,
    insert_horizontal_rule: fmt.insert_horizontal_rule,
    set_heading: fmt.set_heading,
    set_alignment: fmt.set_alignment,
    remove_formatting: fmt.remove_formatting,
    insert_link: fmt.insert_link,
    get_link_at_selection,
    insert_emoji: fmt.insert_emoji,
    insert_text: fmt.insert_text,
    insert_html: fmt.insert_html,
    apply_signature,
    set_font_color: fmt.set_font_color,
    set_background_color: fmt.set_background_color,
    remove_background_color: fmt.remove_background_color,
    set_font_size: fmt.set_font_size,
    set_font_family: fmt.set_font_family,
    handle_paste,
    insert_files,
    handle_drop,
    handle_drag_over,
    handle_input,
    schedule_input,
    flush_input,
    take_input,
    save_selection: fmt.save_selection,
    restore_selection: fmt.restore_selection,
    get_html,
    set_html,
    focus,
    is_mac: fmt.is_mac,
    image_selection,
    deselect_image,
    start_image_resize,
    delete_selected_image,
    set_image_width,
    set_image_preset,
    set_image_alt,
  };
}
