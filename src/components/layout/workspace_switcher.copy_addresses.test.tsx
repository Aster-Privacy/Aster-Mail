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
import { describe, it, expect, afterEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { AccountMenuSheetView, WorkspaceSwitcherView } from "@aster/ui";

const noop = () => undefined;

let root: Root | null = null;
let host: HTMLDivElement | null = null;

afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
  root = null;
  host = null;
});

function render_switcher(
  on_copy_email: () => void,
  on_copy_sign_in?: () => void,
  copy_label?: string,
) {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);

  act(() => {
    root!.render(
      <WorkspaceSwitcherView
        is_open
        accounts={[]}
        copy_label={copy_label}
        display_name="Jordan Lee"
        email="hello@jordanlee.studio"
        header_avatar={<span />}
        labels={{
          official_sender: "",
          manage_account: "",
          storage_used: "",
          resubscribe: "",
          add_account: "",
          sign_out: "",
          sign_out_all: "",
        }}
        sign_in_text="Aster address: jordan@aster.cx"
        on_add_account={noop}
        on_copy_email={on_copy_email}
        on_copy_sign_in={on_copy_sign_in}
        on_manage_account={noop}
        on_open_change={noop}
        on_sign_out={noop}
        on_switch_account={noop}
        storage_percent={0}
        trigger={<button type="button">open</button>}
      />,
    );
  });
}

function render_sheet(
  on_copy_email?: () => void,
  on_copy_sign_in?: () => void,
  copy_label?: string,
) {
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);

  act(() => {
    root!.render(
      <AccountMenuSheetView
        copy_label={copy_label}
        email="hello@jordanlee.studio"
        logo_src=""
        name="Jordan Lee"
        settings_label=""
        sign_in_text="Aster address: jordan@aster.cx"
        sign_out_label=""
        storage_detail=""
        storage_label=""
        storage_pct={0}
        upgrade_label=""
        on_copy_email={on_copy_email}
        on_copy_sign_in={on_copy_sign_in}
        on_settings={noop}
        on_sign_out={noop}
        on_upgrade={noop}
      />,
    );
  });
}

function button_with_text(text: string): HTMLButtonElement | undefined {
  return Array.from(
    document.body.querySelectorAll<HTMLButtonElement>("button"),
  ).find((el) => el.textContent === text);
}

describe("account menu address copy", () => {
  it("copies whichever address line is clicked", () => {
    const copy_display = vi.fn();
    const copy_aster = vi.fn();

    render_switcher(copy_display, copy_aster);

    act(() => button_with_text("Aster address: jordan@aster.cx")!.click());
    expect(copy_aster).toHaveBeenCalledTimes(1);
    expect(copy_display).not.toHaveBeenCalled();

    act(() => button_with_text("hello@jordanlee.studio")!.click());
    expect(copy_display).toHaveBeenCalledTimes(1);
    expect(copy_aster).toHaveBeenCalledTimes(1);
  });

  it("names each copy button with its address and the copy label", () => {
    render_switcher(noop, noop, "Copy");

    expect(
      button_with_text("hello@jordanlee.studio")!.getAttribute("aria-label"),
    ).toBe("hello@jordanlee.studio, Copy");
    expect(
      button_with_text("Aster address: jordan@aster.cx")!.getAttribute(
        "aria-label",
      ),
    ).toBe("Aster address: jordan@aster.cx, Copy");
    expect(
      button_with_text("hello@jordanlee.studio")!.getAttribute("title"),
    ).toBe("hello@jordanlee.studio");
  });

  it("keeps the Aster address line as plain text without a handler", () => {
    render_switcher(noop);

    expect(button_with_text("Aster address: jordan@aster.cx")).toBeUndefined();
    expect(document.body.textContent).toContain(
      "Aster address: jordan@aster.cx",
    );
  });
});

describe("mobile account sheet address copy", () => {
  it("copies whichever address line is tapped", () => {
    const copy_display = vi.fn();
    const copy_aster = vi.fn();

    render_sheet(copy_display, copy_aster);

    act(() => button_with_text("Aster address: jordan@aster.cx")!.click());
    expect(copy_aster).toHaveBeenCalledTimes(1);
    expect(copy_display).not.toHaveBeenCalled();

    act(() => button_with_text("hello@jordanlee.studio")!.click());
    expect(copy_display).toHaveBeenCalledTimes(1);
    expect(copy_aster).toHaveBeenCalledTimes(1);
  });

  it("names each copy button with its address and the copy label", () => {
    render_sheet(noop, noop, "Copy");

    expect(
      button_with_text("hello@jordanlee.studio")!.getAttribute("aria-label"),
    ).toBe("hello@jordanlee.studio, Copy");
    expect(
      button_with_text("Aster address: jordan@aster.cx")!.getAttribute(
        "aria-label",
      ),
    ).toBe("Aster address: jordan@aster.cx, Copy");
    expect(
      button_with_text("hello@jordanlee.studio")!.getAttribute("title"),
    ).toBe("hello@jordanlee.studio");
  });

  it("keeps both lines as plain text without handlers", () => {
    render_sheet();

    expect(button_with_text("hello@jordanlee.studio")).toBeUndefined();
    expect(button_with_text("Aster address: jordan@aster.cx")).toBeUndefined();
    expect(document.body.textContent).toContain(
      "Aster address: jordan@aster.cx",
    );
  });
});
