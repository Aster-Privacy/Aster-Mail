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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DomainDeleteModal } from "./domain_delete_modal";

import { I18nProvider } from "@/lib/i18n/context";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

async function settle(ms = 250) {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, ms));
  });
}

function click_button(name: string) {
  const button = Array.from(document.body.querySelectorAll("button")).find(
    (item) => item.textContent?.trim() === name,
  );

  act(() => button!.click());
}

describe("domain delete modal", () => {
  let container: HTMLDivElement;
  let root: Root;
  const on_cancel = vi.fn();
  const on_confirm = vi.fn();

  beforeEach(async () => {
    on_cancel.mockClear();
    on_confirm.mockClear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(
        <I18nProvider default_language="en">
          <DomainDeleteModal
            is_open
            domain_name="harborlight.com"
            on_cancel={on_cancel}
            on_confirm={on_confirm}
          />
        </I18nProvider>,
      );
    });
    await settle();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("names the domain and shows both warnings in the shared dialog", () => {
    const dialog = document.querySelector('[role="alertdialog"]')!;

    expect(dialog.textContent).toContain("Delete harborlight.com?");
    expect(dialog.textContent).toContain("stops receiving mail");
    expect(dialog.textContent).toContain("30 days");
    expect(dialog.querySelector(".bg-red-600.rounded-lg")).toBeNull();
    expect(dialog.querySelector(".border-edge-secondary.p-3")).toBeNull();
  });

  it("deletes only after confirmation", async () => {
    expect(on_confirm).not.toHaveBeenCalled();
    click_button("Delete domain");
    await settle();
    expect(on_confirm).toHaveBeenCalledTimes(1);
    expect(on_cancel).not.toHaveBeenCalled();
  });

  it("keeps the domain on cancel", async () => {
    click_button("Cancel");
    await settle();
    expect(on_cancel).toHaveBeenCalledTimes(1);
    expect(on_confirm).not.toHaveBeenCalled();
  });
});
