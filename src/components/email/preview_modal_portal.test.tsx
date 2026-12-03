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
// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ImagePreviewModal } from "@/components/email/attachment_list/preview_modal";
import { PdfPreviewModal } from "@/components/email/pdf_preview_modal";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/pdf_utils", () => ({
  load_pdf_document: () => new Promise(() => {}),
  is_pdf_password_error: () => false,
  cleanup_pdf_text_layers: () => {},
}));

describe("attachment previews", () => {
  let pane: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    pane = document.createElement("div");
    document.body.append(pane);
    root = createRoot(pane);
  });

  afterEach(() => {
    act(() => root.unmount());
    pane.remove();
  });

  it("mounts the PDF preview on the body, outside the message pane", () => {
    act(() => {
      root.render(
        <PdfPreviewModal
          reduce_motion
          filename="report.pdf"
          local_data={new ArrayBuffer(8)}
          on_close={() => {}}
        />,
      );
    });

    const dialog = document.querySelector('[role="dialog"]');

    expect(dialog?.parentElement).toBe(document.body);
    expect(pane.contains(dialog)).toBe(false);
  });

  it("mounts the image preview on the body, outside the message pane", () => {
    act(() => {
      root.render(
        <ImagePreviewModal
          reduce_motion
          filename="photo.png"
          on_close={() => {}}
          on_download={() => {}}
          src="blob:photo"
          t={(key) => key}
        />,
      );
    });

    const dialog = document.querySelector('[role="dialog"]');

    expect(dialog?.parentElement).toBe(document.body);
    expect(pane.contains(dialog)).toBe(false);
  });
});
