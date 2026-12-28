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
const RTL_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const FIRST_STRONG_CHAR = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]|\p{L}/u;
const LIST_MARK = "data-aster-dir";
const LIST_TAGS = new Set(["UL", "OL"]);
const LINE_HOLDER_TAGS = new Set(["DIV", "BLOCKQUOTE", "LI", "TD", "TH"]);
const TEXT_BLOCK_TAGS = new Set([
  "P",
  "PRE",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
]);
const CONTAINER_TAGS = new Set([
  "TABLE",
  "THEAD",
  "TBODY",
  "TFOOT",
  "TR",
  "CENTER",
  "SECTION",
  "ARTICLE",
  "HEADER",
  "FOOTER",
  "FIGURE",
]);
const SKIPPED_TAGS = new Set(["STYLE", "SCRIPT", "TEMPLATE", "HR"]);

function is_block(node: Node): boolean {
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const tag = (node as Element).tagName;

  return (
    LINE_HOLDER_TAGS.has(tag) ||
    TEXT_BLOCK_TAGS.has(tag) ||
    LIST_TAGS.has(tag) ||
    CONTAINER_TAGS.has(tag) ||
    SKIPPED_TAGS.has(tag)
  );
}

function reads_right_to_left(text: string): boolean {
  const first = FIRST_STRONG_CHAR.exec(text)?.[0];

  return !!first && RTL_CHAR.test(first);
}

function mark_list(list: Element): void {
  if (list.hasAttribute("dir") && !list.hasAttribute(LIST_MARK)) return;

  if (reads_right_to_left(list.textContent ?? "")) {
    list.setAttribute("dir", "rtl");
    list.setAttribute(LIST_MARK, "1");
  } else if (list.hasAttribute(LIST_MARK)) {
    list.removeAttribute("dir");
    list.removeAttribute(LIST_MARK);
  }
}

export function sync_list_direction(editor: HTMLElement): void {
  editor.querySelectorAll("ul, ol").forEach(mark_list);
}

function wrap_line(run: ChildNode[], line_break: ChildNode | null): void {
  const text = run.map((node) => node.textContent ?? "").join("");

  if (!FIRST_STRONG_CHAR.test(text)) return;

  const first = run[0];
  const line = first.ownerDocument!.createElement("div");

  line.setAttribute("dir", "auto");
  first.parentNode!.insertBefore(line, first);
  line.append(...run);
  line_break?.remove();
}

function mark_children(container: ParentNode): void {
  let run: ChildNode[] = [];

  const end_run = (line_break: ChildNode | null) => {
    if (run.length > 0) wrap_line(run, line_break);
    run = [];
  };

  for (const node of Array.from(container.childNodes)) {
    if (node.nodeName === "BR") {
      end_run(node);
    } else if (is_block(node)) {
      end_run(null);
      mark_element(node as Element);
    } else {
      run.push(node);
    }
  }
  end_run(null);
}

function mark_element(element: Element): void {
  const tag = element.tagName;

  if (SKIPPED_TAGS.has(tag)) return;

  if (LIST_TAGS.has(tag)) {
    if (element.hasAttribute("dir") && !element.hasAttribute(LIST_MARK)) return;
    mark_list(element);
    Array.from(element.children).forEach(mark_element);

    return;
  }

  const is_marked_list_child = element.parentElement?.hasAttribute(LIST_MARK);

  if (element.hasAttribute("dir") && !is_marked_list_child) return;

  if (TEXT_BLOCK_TAGS.has(tag)) {
    element.setAttribute("dir", "auto");

    return;
  }

  if (!LINE_HOLDER_TAGS.has(tag)) {
    mark_children(element);

    return;
  }

  const has_lines = Array.from(element.childNodes).some(
    (node, index, nodes) =>
      is_block(node) || (node.nodeName === "BR" && index < nodes.length - 1),
  );

  if (has_lines) {
    mark_children(element);
  } else if (FIRST_STRONG_CHAR.test(element.textContent ?? "")) {
    element.setAttribute("dir", "auto");
  }
}

export function apply_text_direction(root: ParentNode): void {
  if (!RTL_CHAR.test(root.textContent ?? "")) return;

  mark_children(root);
}

export function with_text_direction(html: string): string {
  if (!RTL_CHAR.test(html)) return html;

  const template = document.createElement("template");

  template.innerHTML = html;
  apply_text_direction(template.content);

  return template.innerHTML;
}
