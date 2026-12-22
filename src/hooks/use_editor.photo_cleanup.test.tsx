// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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

import { build_photo, exif_segment } from "@/lib/__fixtures__/jpeg_photo";

const toast = vi.hoisted(() => ({ show_toast: vi.fn() }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: { names?: string }) =>
      params?.names ? `${key}:${params.names}` : key,
  }),
}));

vi.mock("@/components/toast/simple_toast", () => toast);

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => false,
}));

const { use_editor } = await import("./use_editor");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;
let editor: ReturnType<typeof use_editor>;
const original_exec = document.execCommand;
const inserted = vi.fn();

function Harness() {
  const editor_ref = useRef<HTMLDivElement | null>(null);

  editor = use_editor({
    editor_ref,
    enable_rich_paste: true,
    strip_exif_on_compose: true,
  });

  return (
    <div
      ref={editor_ref}
      contentEditable
      suppressContentEditableWarning
      data-testid="editor"
    />
  );
}

function photo_file(bytes: Uint8Array): File {
  return new File([bytes], "beach.jpg", { type: "image/jpeg" });
}

function paste(file: File) {
  editor.handle_paste({
    preventDefault: () => undefined,
    clipboardData: {
      items: [{ type: file.type, getAsFile: () => file }],
      getData: () => "",
    },
  } as unknown as React.ClipboardEvent);
}

function drop(file: File) {
  editor.handle_drop({
    preventDefault: () => undefined,
    stopPropagation: () => undefined,
    dataTransfer: {
      files: [file],
      items: [],
      types: ["Files"],
      getData: () => "",
    },
  } as unknown as React.DragEvent);
}

beforeEach(async () => {
  toast.show_toast.mockClear();
  inserted.mockClear();
  document.execCommand = inserted as unknown as typeof document.execCommand;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root.render(<Harness />));

  const range = document.createRange();

  range.selectNodeContents(container.querySelector("[data-testid=editor]")!);
  window.getSelection()!.removeAllRanges();
  window.getSelection()!.addRange(range);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  document.execCommand = original_exec;
});

describe.each([
  ["pasted", paste],
  ["dropped", drop],
])("a photo %s into the message body", (_label, place) => {
  it("warns when it keeps its metadata", async () => {
    await act(async () => place(photo_file(build_photo({ scan: false }))));
    await vi.waitFor(() => expect(inserted).toHaveBeenCalled());

    expect(toast.show_toast).toHaveBeenCalledWith(
      "common.metadata_not_removed:beach.jpg",
      "warning",
      5000,
    );
  });

  it("stays quiet when it is cleaned", async () => {
    await act(async () =>
      place(photo_file(build_photo({ before_scan: exif_segment(6) }))),
    );
    await vi.waitFor(() => expect(inserted).toHaveBeenCalled());

    expect(toast.show_toast).not.toHaveBeenCalled();
  });
});
