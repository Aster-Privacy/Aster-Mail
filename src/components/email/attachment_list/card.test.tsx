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
import type { DecryptedAttachmentInfo } from "./types";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AttachmentCard } from "./card";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const file = {
  id: "a1",
  filename: "notes.txt",
  content_type: "text/plain",
  size_bytes: 12,
} as unknown as DecryptedAttachmentInfo;

describe("AttachmentCard", () => {
  let container: HTMLDivElement;
  let root: Root;
  const on_click = vi.fn();
  const on_download = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    act(() =>
      root.render(
        <AttachmentCard
          att={file}
          is_downloading={false}
          on_click={on_click}
          on_download={on_download}
        />,
      ),
    );
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("opens the file from a button that the keyboard can reach", () => {
    const open = Array.from(container.querySelectorAll("button")).find((node) =>
      node.textContent?.includes("notes.txt"),
    );

    expect(open).toBeTruthy();
    expect(open!.querySelector("button")).toBeNull();
    act(() => open!.click());

    expect(on_click).toHaveBeenCalledTimes(1);
    expect(on_download).not.toHaveBeenCalled();
  });

  it("shows a spinner and ignores more clicks while the file is opening", () => {
    const download = () =>
      container.querySelector<HTMLButtonElement>(
        ".message_attachment_download",
      )!;

    expect(download().disabled).toBe(false);
    expect(download().querySelector(".animate-spin")).toBeNull();

    act(() =>
      root.render(
        <AttachmentCard
          is_downloading
          att={file}
          on_click={on_click}
          on_download={on_download}
        />,
      ),
    );

    expect(download().disabled).toBe(true);
    expect(download().querySelector(".animate-spin")).not.toBeNull();

    act(() =>
      container
        .querySelector<HTMLDivElement>(".message_attachment_card")!
        .click(),
    );

    expect(on_click).not.toHaveBeenCalled();
  });
});
