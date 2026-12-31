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
import { inline_image_file } from "@/lib/compose_image_drag";
import type {
  ImageResizeHandle,
  ImageSizePreset,
} from "@/lib/compose_image_size";

export type HeadingLevel = "p" | "h1" | "h2" | "h3";
export type TextAlignment = "left" | "center" | "right" | "justify";
export type FontSizeLabel = "small" | "normal" | "large" | "huge";

export const FONT_SIZE_MAP: Record<FontSizeLabel, string> = {
  small: "12px",
  normal: "14px",
  large: "18px",
  huge: "24px",
};

export const FONT_SIZE_INDEX_MAP: Record<FontSizeLabel, string> = {
  small: "2",
  normal: "3",
  large: "5",
  huge: "7",
};

const FONT_ATTRIBUTES_HANDLED = new Set(["size", "color", "face", "style"]);

export function font_size_label_from_px(px: string): FontSizeLabel | null {
  const labels = Object.keys(FONT_SIZE_MAP) as FontSizeLabel[];

  return labels.find((label) => FONT_SIZE_MAP[label] === px) ?? null;
}

export const DEFAULT_FONT_FAMILY = "inherit";

export interface FontFamilyOption {
  name: string;
  stack: string;
  label_key?: "common.font_family_monospace";
}

export const MONOSPACE_FONT_STACK =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', 'Courier New', monospace";

export const FONT_FAMILY_OPTIONS: FontFamilyOption[] = [
  { name: "Arial", stack: "Arial, Helvetica, sans-serif" },
  { name: "Helvetica", stack: "Helvetica, Arial, sans-serif" },
  { name: "Verdana", stack: "Verdana, Geneva, sans-serif" },
  { name: "Tahoma", stack: "Tahoma, Geneva, sans-serif" },
  { name: "Trebuchet MS", stack: "'Trebuchet MS', Helvetica, sans-serif" },
  { name: "Georgia", stack: "Georgia, serif" },
  { name: "Times New Roman", stack: "'Times New Roman', Times, serif" },
  {
    name: "Palatino",
    stack: "'Palatino Linotype', Palatino, 'Book Antiqua', serif",
  },
  { name: "Garamond", stack: "Garamond, 'EB Garamond', Georgia, serif" },
  {
    name: "Monospace",
    stack: MONOSPACE_FONT_STACK,
    label_key: "common.font_family_monospace",
  },
  { name: "Courier New", stack: "'Courier New', Courier, monospace" },
  {
    name: "Lucida Console",
    stack: "'Lucida Console', Monaco, 'Courier New', monospace",
  },
];

export function is_allowed_font_family(family: string): boolean {
  return (
    family === DEFAULT_FONT_FAMILY ||
    FONT_FAMILY_OPTIONS.some((option) => option.stack === family)
  );
}

function primary_font_family(css: string): string {
  return (
    css
      .split(",")[0]
      ?.trim()
      .replace(/^["']|["']$/g, "")
      .toLowerCase() ?? ""
  );
}

export function font_family_option_from_css(
  css: string,
): FontFamilyOption | null {
  const primary = primary_font_family(css);

  if (!primary) return null;

  return (
    FONT_FAMILY_OPTIONS.find(
      (option) =>
        option.name.toLowerCase() === primary ||
        primary_font_family(option.stack) === primary,
    ) ?? null
  );
}

function resolved_font_family(node: Node, root: HTMLElement): string {
  let element: HTMLElement | null =
    node.nodeType === Node.ELEMENT_NODE
      ? (node as HTMLElement)
      : node.parentElement;

  while (element && element !== root.parentElement) {
    const inline = element.style?.fontFamily;

    if (inline && inline !== "inherit") return inline;

    const face =
      element.tagName === "FONT" ? element.getAttribute("face") : null;

    if (face) return face;

    if (element === root) break;

    element = element.parentElement;
  }

  return root.isConnected ? window.getComputedStyle(root).fontFamily : "";
}

export function selection_font_family(
  root: HTMLElement,
  range: Range,
): string {
  if (range.collapsed) {
    const container =
      range.startContainer.nodeType === Node.ELEMENT_NODE
        ? (range.startContainer.childNodes[range.startOffset] ??
          range.startContainer)
        : range.startContainer;

    return resolved_font_family(container, root);
  }

  const walker = document.createTreeWalker(
    range.commonAncestorContainer,
    NodeFilter.SHOW_TEXT,
  );
  const families = new Set<string>();
  let first = "";
  let node = walker.nextNode();

  if (!node && range.commonAncestorContainer.nodeType === Node.TEXT_NODE) {
    node = range.commonAncestorContainer;
  }

  while (node) {
    const text = node.textContent ?? "";
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : text.length;

    if (
      range.intersectsNode(node) &&
      text.slice(start, end).replace(/\u200B/g, "").trim() !== ""
    ) {
      const family = resolved_font_family(node, root);

      if (!first) first = family;
      families.add(primary_font_family(family));
    }

    node = walker.nextNode();
  }

  if (families.size === 0) {
    return resolved_font_family(range.startContainer, root);
  }

  return families.size === 1 ? first : "";
}

export function replace_font_element(
  font: HTMLElement,
  px: string,
): HTMLSpanElement {
  const span = document.createElement("span");

  if (font.style.cssText) {
    span.style.cssText = font.style.cssText;
  }

  Array.from(font.attributes).forEach((attribute) => {
    if (FONT_ATTRIBUTES_HANDLED.has(attribute.name)) return;

    span.setAttribute(attribute.name, attribute.value);
  });

  const color = font.getAttribute("color");

  if (color && !span.style.color) {
    span.style.color = color;
  }

  const face = font.getAttribute("face");

  if (face && !span.style.fontFamily) {
    span.style.fontFamily = face;
  }

  span.style.fontSize = px;

  while (font.firstChild) {
    span.appendChild(font.firstChild);
  }

  font.replaceWith(span);

  return span;
}

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{3,8}$/;

export function validate_hex_color(color: string): boolean {
  return HEX_COLOR_REGEX.test(color);
}

export function get_closest_list(
  node: Node | null,
): HTMLUListElement | HTMLOListElement | null {
  if (!node) return null;

  let current: Node | null = node;

  while (current) {
    if (current.nodeType === Node.ELEMENT_NODE) {
      const tag = (current as HTMLElement).tagName;

      if (tag === "UL" || tag === "OL") {
        return current as HTMLUListElement | HTMLOListElement;
      }
    }
    current = current.parentNode;
  }

  return null;
}

export function is_inside_list(
  node: Node | null,
  list_type: "ul" | "ol",
): boolean {
  const list = get_closest_list(node);

  if (!list) return false;

  return list.tagName.toLowerCase() === list_type;
}

export function is_inside_tag(node: Node | null, tag_name: string): boolean {
  let current: Node | null = node;

  while (current) {
    if (
      current.nodeType === Node.ELEMENT_NODE &&
      (current as HTMLElement).tagName.toLowerCase() === tag_name.toLowerCase()
    ) {
      return true;
    }
    current = current.parentNode;
  }

  return false;
}

export function get_current_block_tag(node: Node | null): string {
  const block_tags = new Set([
    "p",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "div",
    "blockquote",
    "pre",
  ]);
  let current: Node | null = node;

  while (current) {
    if (current.nodeType === Node.ELEMENT_NODE) {
      const tag = (current as HTMLElement).tagName.toLowerCase();

      if (block_tags.has(tag)) {
        return tag;
      }
    }
    current = current.parentNode;
  }

  return "div";
}

export function escape_html(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const ESCAPED_PLAIN_TEXT_ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#039;": "'",
};

export function escaped_html_to_plain_text(html: string): string | null {
  const lines = html.split("<br>");

  for (const line of lines) {
    if (/[<>"']/.test(line)) return null;
    if (/&(?!(?:amp|lt|gt|quot|#039);)/.test(line)) return null;
  }

  return lines
    .map((line) =>
      line.replace(
        /&(?:amp|lt|gt|quot|#039);/g,
        (entity) => ESCAPED_PLAIN_TEXT_ENTITIES[entity],
      ),
    )
    .join("\n");
}

export function preserve_plain_spaces(escaped_line: string): string {
  return escaped_line.replace(/^ /, "&nbsp;").replace(/ {2}/g, " &nbsp;");
}

export function plain_text_to_editor_html(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) =>
      line === ""
        ? "<div><br></div>"
        : `<div>${preserve_plain_spaces(escape_html(line))}</div>`,
    )
    .join("");
}

const EDITOR_LINE_TAGS = new Set([
  "ADDRESS",
  "ARTICLE",
  "ASIDE",
  "BLOCKQUOTE",
  "CENTER",
  "DD",
  "DIV",
  "DL",
  "DT",
  "FIGCAPTION",
  "FIGURE",
  "FOOTER",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "HEADER",
  "HR",
  "LI",
  "OL",
  "P",
  "PRE",
  "SECTION",
  "TABLE",
  "TR",
  "UL",
]);

const EDITOR_SKIPPED_TAGS = new Set(["SCRIPT", "STYLE", "TEMPLATE"]);

export function editor_plain_text(root: HTMLElement): string {
  const lines: string[] = [];
  let current = "";
  let open = false;

  const end_line = () => {
    lines.push(current);
    current = "";
    open = false;
  };

  const visit = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node as Text).data
        .replace(/\u200B/g, "")
        .replace(/\r\n?/g, "\n")
        .split("\n");

      parts.forEach((part, index) => {
        if (index > 0) end_line();
        if (part) {
          current += part;
          open = true;
        }
      });

      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const el = node as Element;
    const tag = el.tagName.toUpperCase();

    if (EDITOR_SKIPPED_TAGS.has(tag)) return;

    if (tag === "BR") {
      end_line();

      return;
    }

    const is_line = EDITOR_LINE_TAGS.has(tag);

    if (is_line && open) end_line();

    for (const child of Array.from(el.childNodes)) visit(child);

    if (is_line && open) end_line();
  };

  for (const child of Array.from(root.childNodes)) visit(child);

  if (open) end_line();

  return lines.join("\n");
}

export function strip_editor_fillers(html: string): string {
  return html.replace(/\u200B/g, "");
}

function body_has_pasted_text(body: HTMLElement): boolean {
  return !!body.textContent?.replace(/\u00A0/g, " ").trim();
}

export function pasted_html_has_text(html: string): boolean {
  return (
    !!html &&
    body_has_pasted_text(
      new DOMParser().parseFromString(html, "text/html").body,
    )
  );
}

export function clipboard_image_file(
  clipboard: DataTransfer,
  html: string,
): File | null {
  const body = html
    ? new DOMParser().parseFromString(html, "text/html").body
    : null;

  if (body && body_has_pasted_text(body)) return null;

  for (const item of Array.from(clipboard.items ?? [])) {
    if (!item.type.startsWith("image/") || item.type === "image/svg+xml")
      continue;
    const file = item.getAsFile();

    if (file) return file;
  }

  const file = Array.from(clipboard.files ?? []).find(
    (candidate) =>
      candidate.type.startsWith("image/") && candidate.type !== "image/svg+xml",
  );

  if (file) return file;

  const images = body?.querySelectorAll("img");

  if (images?.length !== 1) return null;
  const src = images[0].getAttribute("src") ?? "";

  if (
    !src.startsWith("data:image/") ||
    src.length * 0.75 <= MAX_PASTE_IMAGE_SIZE
  )
    return null;

  images[0].removeAttribute("data-filename");

  return inline_image_file(images[0]);
}

export function caret_range_from_point(x: number, y: number): Range | null {
  if (typeof document.caretRangeFromPoint === "function") {
    return document.caretRangeFromPoint(x, y);
  }

  const position = (
    document as Document & {
      caretPositionFromPoint?: (
        x: number,
        y: number,
      ) => { offsetNode: Node; offset: number } | null;
    }
  ).caretPositionFromPoint?.(x, y);

  if (!position) return null;

  const range = document.createRange();

  range.setStart(position.offsetNode, position.offset);
  range.collapse(true);

  return range;
}

const LINK_URL_PARTS = /%[0-9A-Fa-f]{2}|%|[^%]+/g;

export function encode_link_url(url: string): string | null {
  try {
    return url.replace(LINK_URL_PARTS, (part) => {
      if (part === "%") return "%25";
      if (part.startsWith("%")) return part;

      return encodeURI(part);
    });
  } catch {
    return null;
  }
}

export function get_selection_anchor(
  editor: HTMLElement,
): HTMLAnchorElement | null {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0) return null;

  const find_anchor = (node: Node | null): HTMLAnchorElement | null => {
    let current: Node | null = node;

    while (current && current !== editor) {
      if (
        current.nodeType === Node.ELEMENT_NODE &&
        (current as HTMLElement).tagName === "A"
      ) {
        return current as HTMLAnchorElement;
      }
      current = current.parentNode;
    }

    return null;
  };

  const anchor = find_anchor(selection.anchorNode);

  if (!anchor || !editor.contains(anchor)) return null;
  if (selection.isCollapsed) return anchor;

  return find_anchor(selection.focusNode) === anchor ? anchor : null;
}

export function place_caret(range: Range): void {
  const selection = window.getSelection();

  if (!selection) return;

  selection.removeAllRanges();
  selection.addRange(range);
}

function enclosing_link(
  node: Node | null,
  editor: HTMLElement,
): HTMLAnchorElement | null {
  let current: Node | null = node;

  while (current && current !== editor) {
    if (
      current.nodeType === Node.ELEMENT_NODE &&
      (current as HTMLElement).tagName === "A"
    ) {
      return current as HTMLAnchorElement;
    }
    current = current.parentNode;
  }

  return null;
}

function trailing_link(node: Node | null): HTMLAnchorElement | null {
  let current: Node | null = node;

  while (current && current.nodeType === Node.ELEMENT_NODE) {
    if ((current as HTMLElement).tagName === "A") {
      return current as HTMLAnchorElement;
    }
    current = current.lastChild;
  }

  return null;
}

function link_ending_at(
  container: Node,
  offset: number,
  editor: HTMLElement,
): HTMLAnchorElement | null {
  const inside = enclosing_link(container, editor);

  if (inside) {
    const rest = document.createRange();

    rest.setStart(container, offset);
    rest.setEnd(inside, inside.childNodes.length);

    return rest.toString().replace(/\u200B/g, "") === "" ? inside : null;
  }

  if (container.nodeType !== Node.ELEMENT_NODE || offset === 0) return null;

  const before = trailing_link(container.childNodes[offset - 1] ?? null);

  return before && editor.contains(before) ? before : null;
}

export function move_caret_after_link(anchor: HTMLAnchorElement): void {
  const parent = anchor.parentNode;
  const selection = window.getSelection();

  if (!parent || !selection) return;

  const spacer = document.createTextNode("\u200B");

  parent.insertBefore(spacer, anchor.nextSibling);

  const after = document.createRange();

  after.setStart(spacer, 1);
  after.collapse(true);
  selection.removeAllRanges();
  selection.addRange(after);
}

export function move_caret_out_of_link(editor: HTMLElement): void {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0) return;

  const anchor = enclosing_link(selection.getRangeAt(0).endContainer, editor);

  if (anchor) move_caret_after_link(anchor);
}

export function leave_link_at_caret(editor: HTMLElement): boolean {
  const selection = window.getSelection();

  if (!selection || selection.rangeCount === 0 || !selection.isCollapsed) {
    return false;
  }

  const range = selection.getRangeAt(0);

  if (!editor.contains(range.endContainer)) return false;

  const anchor = link_ending_at(range.endContainer, range.endOffset, editor);

  if (!anchor) return false;

  move_caret_after_link(anchor);

  return true;
}

const IMAGE_MAGIC_BYTES: Record<string, number[]> = {
  "image/png": [0x89, 0x50, 0x4e, 0x47],
  "image/jpeg": [0xff, 0xd8, 0xff],
  "image/gif": [0x47, 0x49, 0x46],
  "image/webp": [0x52, 0x49, 0x46, 0x46],
};

export function validate_image_magic_bytes(
  data: ArrayBuffer,
  mime_type: string,
): boolean {
  const expected = IMAGE_MAGIC_BYTES[mime_type];

  if (!expected) return false;

  const bytes = new Uint8Array(data.slice(0, expected.length));

  return expected.every((b, i) => bytes[i] === b);
}

export const MAX_PASTE_IMAGE_SIZE = 2 * 1024 * 1024;

export interface EditorFormatState {
  active_formats: Set<string>;
  current_heading: HeadingLevel;
  current_alignment: TextAlignment;
  is_in_blockquote: boolean;
  is_in_ordered_list: boolean;
  is_in_unordered_list: boolean;
  current_font_color: string;
  current_bg_color: string;
  current_font_size: string;
  current_font_family: string;
}

export interface UseEditorOptions {
  editor_ref: React.RefObject<HTMLDivElement | null>;
  on_change?: (html: string) => void;
  enable_rich_paste?: boolean;
  enable_keyboard_shortcuts?: boolean;
  is_plain_text_mode?: boolean;
  on_files_drop?: (files: File[]) => void;
  strip_exif_on_compose?: boolean;
  get_inline_image_budget?: () => number;
  keep_pasted_styles?: boolean;
}

export interface ImageResizeState {
  image: HTMLImageElement | null;
  rect: DOMRect | null;
  preview?: ImageResizePreview | null;
}

export interface ImageResizePreview {
  handle: ImageResizeHandle;
  width: number;
  height: number;
}

export interface ImageSelectionStore {
  subscribe: (listener: () => void) => () => void;
  get_snapshot: () => ImageResizeState;
}

export interface UseEditorReturn {
  format_state: EditorFormatState;

  exec_format: (command: string, value?: string, use_css?: boolean) => void;
  toggle_bold: () => void;
  toggle_italic: () => void;
  toggle_underline: () => void;
  toggle_strikethrough: () => void;
  toggle_ordered_list: () => void;
  toggle_unordered_list: () => void;
  insert_blockquote: () => void;
  insert_horizontal_rule: () => boolean;
  set_heading: (level: HeadingLevel) => void;
  set_alignment: (alignment: TextAlignment) => void;
  remove_formatting: () => void;
  insert_link: (url: string, text?: string) => void;
  get_link_at_selection: () => HTMLAnchorElement | null;
  insert_emoji: (emoji: string) => void;
  insert_text: (text: string) => void;
  insert_html: (html: string) => void;
  apply_signature: (html: string | null) => void;
  set_font_color: (color: string) => void;
  set_background_color: (color: string) => void;
  remove_background_color: () => void;
  set_font_size: (size: FontSizeLabel) => void;
  set_font_family: (family: string) => void;

  handle_paste: (e: React.ClipboardEvent) => void;
  insert_files: (files: ArrayLike<File>, drop_range?: Range | null) => void;
  handle_drop: (e: React.DragEvent) => void;
  handle_drag_over: (e: React.DragEvent) => void;
  handle_input: () => void;
  schedule_input: () => void;
  flush_input: (only_editor?: HTMLElement) => boolean;
  take_input: () => string | null;

  save_selection: () => void;
  restore_selection: () => void;

  get_html: () => string;
  set_html: (html: string) => void;
  focus: () => void;
  is_mac: boolean;

  image_selection: ImageSelectionStore;
  deselect_image: () => void;
  start_image_resize: (
    e: React.PointerEvent,
    handle: ImageResizeHandle,
  ) => void;
  delete_selected_image: () => void;
  set_image_width: (width: number) => void;
  set_image_preset: (preset: ImageSizePreset) => void;
  set_image_alt: (alt: string) => void;
}
