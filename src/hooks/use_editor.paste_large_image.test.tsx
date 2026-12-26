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
import { act, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => true,
}));

const { use_editor } = await import("./use_editor");

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const JPEG_HEAD = [0xff, 0xd8, 0xff, 0xe0];
const MB = 1024 * 1024;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let paste_handler: ((e: React.ClipboardEvent) => void) | null = null;
let budget = 25 * MB;
let png_size = 0;
let jpeg_size = 0;
let alpha = 255;
const attach = vi.fn();
const original_exec = document.execCommand;

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);
  const editor = use_editor({
    editor_ref,
    enable_rich_paste: true,
    on_files_drop: attach,
    get_inline_image_budget: () => budget,
  });

  paste_handler = editor.handle_paste;

  return (
    <div
      ref={editor_ref}
      contentEditable
      data-testid="editor"
      suppressContentEditableWarning
    />
  );
}

function image_of(type: string, size: number, name = "shot.png"): File {
  const bytes = new Uint8Array(size);

  bytes.set(type === "image/png" ? PNG_HEAD : JPEG_HEAD);

  return new File([bytes], name, { type });
}

async function paste(
  file: File | null,
  html = "",
  files_only = false,
): Promise<void> {
  await act(async () => {
    paste_handler!({
      preventDefault: () => undefined,
      clipboardData: {
        items:
          file && !files_only
            ? [{ type: file.type, getAsFile: () => file }]
            : [],
        files: file ? [file] : [],
        getData: (type: string) => (type === "text/html" ? html : ""),
      },
    } as unknown as React.ClipboardEvent);
  });
}

const editor_image = () => container!.querySelector("img");

describe("pasting a large image into the body", () => {
  beforeEach(async () => {
    budget = 25 * MB;
    png_size = 300 * 1024;
    jpeg_size = 200 * 1024;
    alpha = 255;
    attach.mockClear();
    vi.stubGlobal("createImageBitmap", async () => ({
      width: 3840,
      height: 2160,
      close: () => undefined,
    }));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage: () => undefined,
      getImageData: () => ({
        data: new Uint8ClampedArray([0, 0, 0, alpha]),
      }),
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
      (callback, type = "image/png") => {
        const file = image_of(
          type,
          type === "image/png" ? png_size : jpeg_size,
        );

        callback(new Blob([file], { type }));
      },
    );
    document.execCommand = vi.fn(() => false) as typeof document.execCommand;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root!.render(<Harness />);
    });
  });

  afterEach(() => {
    act(() => root!.unmount());
    container!.remove();
    document.execCommand = original_exec;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("shrinks a screenshot over the size cap and keeps it inline", async () => {
    await paste(image_of("image/png", 3 * MB));

    await vi.waitFor(() => expect(editor_image()).not.toBeNull());
    expect(editor_image()!.src.startsWith("data:image/png;base64,")).toBe(true);
    expect(attach).not.toHaveBeenCalled();
  });

  it("uses a screenshot exposed only through the clipboard file list", async () => {
    await paste(image_of("image/png", 3 * MB), "", true);

    await vi.waitFor(() => expect(editor_image()).not.toBeNull());
    expect(attach).not.toHaveBeenCalled();
  });

  it("fits a large screenshot embedded in image-only clipboard HTML", async () => {
    const src = "data:image/png;base64,iVBORw0KGgoA" + "A".repeat(3 * MB);

    await paste(null, `<div><img src="${src}"></div>`);

    await vi.waitFor(() => expect(editor_image()).not.toBeNull());
    expect(editor_image()!.src.length).toBeLessThan(src.length);
    expect(attach).not.toHaveBeenCalled();
  });

  it("preserves the text of a rich paste alongside a clipboard image", async () => {
    await paste(
      image_of("image/png", 3 * MB),
      "<p>Caption</p><img src='cid:shot'>",
    );

    expect(document.execCommand).toHaveBeenCalledWith(
      "insertHTML",
      false,
      expect.stringContaining("Caption"),
    );
    expect(attach).not.toHaveBeenCalled();
  });

  it("switches to jpeg when an opaque image stays too large", async () => {
    png_size = 3 * MB;

    await paste(image_of("image/png", 4 * MB));

    await vi.waitFor(() => expect(editor_image()).not.toBeNull());
    expect(editor_image()!.src.startsWith("data:image/jpeg;base64,")).toBe(
      true,
    );
    expect(editor_image()!.dataset.filename).toBe("shot.jpg");
  });

  it("shrinks an image to fit the room left for the message", async () => {
    budget = 500 * 1024;

    await paste(image_of("image/png", MB));

    await vi.waitFor(() => expect(editor_image()).not.toBeNull());
    expect(attach).not.toHaveBeenCalled();
  });

  it("attaches a transparent image that cannot be made small enough", async () => {
    png_size = 3 * MB;
    alpha = 0;
    const file = image_of("image/png", 4 * MB);

    await paste(file);

    await vi.waitFor(() => expect(attach).toHaveBeenCalledWith([file]));
    expect(editor_image()).toBeNull();
  });

  it("attaches an animated format without redrawing it", async () => {
    const file = new File([new Uint8Array(3 * MB)], "clip.gif", {
      type: "image/gif",
    });

    await paste(file);

    await vi.waitFor(() => expect(attach).toHaveBeenCalledWith([file]));
    expect(editor_image()).toBeNull();
  });
});
