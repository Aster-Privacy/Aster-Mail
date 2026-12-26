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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

const { use_editor } = await import("./use_editor");
const { AttachmentListSimple } =
  await import("@/components/compose/compose_attachments");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const PNG_URL = `data:image/png;base64,${btoa(String.fromCharCode(...PNG))}`;

type Item = {
  id: string;
  name: string;
  size: string;
  size_bytes: number;
  mime_type: string;
  data: ArrayBuffer;
};

const item = (id: string, name: string, mime_type: string): Item => ({
  id,
  name,
  size: "8 B",
  size_bytes: 8,
  mime_type,
  data: new Uint8Array(PNG).buffer,
});

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let initial: Item[] = [];
let accept = 1;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const list_ref = useRef<HTMLDivElement>(null!);
  const [attachments, set_attachments] = useState<Item[]>(initial);
  const editor = use_editor({
    editor_ref,
    enable_rich_paste: true,
    get_inline_image_budget: () => 1024 * 1024,
  });

  return (
    <div data-compose-root="">
      <div
        ref={editor_ref}
        contentEditable
        data-testid="editor"
        suppressContentEditableWarning
        onDrop={editor.handle_drop}
      />
      <AttachmentListSimple
        add_files={async (files: File[]) => {
          if (accept === 0) return 0;
          set_attachments((prev) => [
            ...prev,
            item("added", files[0].name, files[0].type),
          ]);

          return 1;
        }}
        add_label="add"
        attachments={attachments}
        attachments_scroll_ref={list_ref}
        remove_attachment={(id: string) =>
          set_attachments((prev) => prev.filter((a) => a.id !== id))
        }
        trigger_file_select={() => undefined}
      />
    </div>
  );
}

function transfer() {
  const data = new Map<string, string>();

  return {
    setData: (type: string, value: string) => data.set(type, value),
    getData: (type: string) => data.get(type) ?? "",
    get types() {
      return Array.from(data.keys());
    },
    files: [],
    effectAllowed: "all",
  };
}

async function fire(
  target: Element,
  type: string,
  data: ReturnType<typeof transfer>,
): Promise<void> {
  const event = new Event(type, { bubbles: true, cancelable: true });

  Object.assign(event, { dataTransfer: data, clientX: 0, clientY: 0 });
  await act(async () => {
    target.dispatchEvent(event);
    await new Promise((resolve) => setTimeout(resolve, 5));
  });
}

const editor_node = () =>
  container!.querySelector<HTMLDivElement>("[data-testid=editor]")!;
const zone = () =>
  container!.querySelector<HTMLDivElement>(
    "[data-testid=inline_image_drop_zone]",
  );
const rows = () =>
  Array.from(container!.querySelectorAll("button[aria-label]")).length;
const row = () =>
  container!.querySelector("button[aria-label]")!.parentElement!;

async function mount(items: Item[] = []): Promise<void> {
  initial = items;
  await act(async () => {
    root!.render(<Harness />);
  });
}

function add_inline_image(): HTMLImageElement {
  editor_node().innerHTML = `<div>hi<img src="${PNG_URL}" data-filename="a.png"></div>`;

  return editor_node().querySelector("img")!;
}

describe("dragging images between the body and the attachments", () => {
  beforeEach(() => {
    accept = 1;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root!.unmount());
    container!.remove();
  });

  it("turns an inline image into an attachment", async () => {
    await mount();
    const image = add_inline_image();
    const data = transfer();

    await fire(image, "dragstart", data);
    expect(zone()!.hidden).toBe(false);
    await fire(zone()!, "drop", data);

    expect(editor_node().querySelector("img")).toBeNull();
    expect(rows()).toBe(1);
    expect(container!.textContent).toContain("a.png");
    expect(zone()!.hidden).toBe(true);
  });

  it("keeps the inline image when the attachment is rejected", async () => {
    accept = 0;
    await mount();
    const image = add_inline_image();
    const data = transfer();

    await fire(image, "dragstart", data);
    await fire(zone()!, "drop", data);

    expect(editor_node().querySelectorAll("img")).toHaveLength(1);
    expect(rows()).toBe(0);
  });

  it("turns an image attachment into an inline image", async () => {
    await mount([item("one", "photo.png", "image/png")]);
    const data = transfer();

    await fire(row(), "dragstart", data);
    expect(editor_node().hasAttribute("data-image-drop-target")).toBe(true);
    await fire(editor_node(), "drop", data);
    await vi.waitFor(() =>
      expect(editor_node().querySelectorAll("img")).toHaveLength(1),
    );
    await act(async () => undefined);

    expect(editor_node().querySelector("img")!.dataset.filename).toBe(
      "photo.png",
    );
    expect(rows()).toBe(0);
    expect(editor_node().hasAttribute("data-image-drop-target")).toBe(false);
  });

  it("changes nothing when the drag ends outside a target", async () => {
    await mount([item("one", "photo.png", "image/png")]);
    const data = transfer();

    await fire(row(), "dragstart", data);
    await fire(row(), "dragend", data);

    expect(rows()).toBe(1);
    expect(editor_node().querySelector("img")).toBeNull();
    expect(editor_node().hasAttribute("data-image-drop-target")).toBe(false);
  });

  it("does not offer to inline other files", async () => {
    await mount([item("one", "doc.pdf", "application/pdf")]);

    expect(row().getAttribute("draggable")).toBe("false");
  });
});
