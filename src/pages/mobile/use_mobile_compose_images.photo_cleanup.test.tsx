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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  build_photo,
  exif_segment,
  to_base64,
} from "@/lib/__fixtures__/jpeg_photo";

const native = vi.hoisted(() => ({ is_native: false }));

vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => native.is_native },
}));

vi.mock("@/native/clipboard_image", () => ({
  read_clipboard_image: vi.fn(() => Promise.resolve(null)),
  read_clipboard_uri: vi.fn(() => Promise.resolve(null)),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { strip_exif_on_compose: true } }),
}));

vi.mock("@/lib/canvas_readback", () => ({
  canvas_readback_trusted: () => false,
}));

const toast = vi.hoisted(() => ({ show_toast: vi.fn() }));

vi.mock("@/components/toast/simple_toast", () => toast);

const { use_mobile_compose_images } =
  await import("./use_mobile_compose_images");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let paste: ReturnType<typeof use_mobile_compose_images> | null = null;

const compose = {
  message_textarea_ref: { current: null as HTMLDivElement | null },
  handle_editor_input: vi.fn(),
  handle_editor_paste: vi.fn(),
  handle_file_select: vi.fn(),
  handle_files_drop: vi.fn(() => Promise.resolve()),
};

function Harness() {
  paste = use_mobile_compose_images(compose);

  return (
    <div
      ref={compose.message_textarea_ref}
      contentEditable
      suppressContentEditableWarning
    />
  );
}

function paste_event(bytes: Uint8Array) {
  const file = new File([bytes], "beach.jpg", { type: "image/jpeg" });

  return {
    clipboardData: { getData: () => "", files: [file], items: [] },
    preventDefault: vi.fn(),
  } as unknown as React.ClipboardEvent<HTMLDivElement>;
}

function inserted_image(): string | undefined {
  return container?.querySelector("img")?.src;
}

beforeEach(async () => {
  native.is_native = false;
  compose.handle_editor_input.mockClear();
  toast.show_toast.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root!.render(<Harness />));
});

afterEach(async () => {
  await act(async () => root?.unmount());
  container?.remove();
  root = null;
  container = null;
  paste = null;
});

describe("photos placed in the mobile message body", () => {
  it("inserts a clean photo without a warning", async () => {
    const source = build_photo({ before_scan: exif_segment(1) });

    await act(async () => paste!.handle_paste_with_images(paste_event(source)));
    await vi.waitFor(() => expect(inserted_image()).toBeDefined());

    expect(inserted_image()).toBe(
      `data:image/jpeg;base64,${to_base64(build_photo({}))}`,
    );
    expect(toast.show_toast).not.toHaveBeenCalled();
  });

  it("warns when a photo keeps its metadata", async () => {
    const source = build_photo({ scan: false });

    await act(async () => paste!.handle_paste_with_images(paste_event(source)));
    await vi.waitFor(() => expect(inserted_image()).toBeDefined());

    expect(toast.show_toast).toHaveBeenCalledWith(
      "common.metadata_not_removed",
      "warning",
      5000,
    );
  });

  it("cleans a photo the browser pasted as a local reference", async () => {
    const source = build_photo({ before_scan: exif_segment(1) });
    const blob = new Blob([source], { type: "image/jpeg" });

    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ blob: () => Promise.resolve(blob) })),
    );

    const img = document.createElement("img");

    img.src = "blob:pasted";
    await act(async () => {
      compose.message_textarea_ref.current!.appendChild(img);
    });
    await vi.waitFor(() => expect(img.src.startsWith("data:")).toBe(true));
    vi.unstubAllGlobals();

    expect(img.src).toBe(
      `data:image/jpeg;base64,${to_base64(build_photo({}))}`,
    );
  });
});
