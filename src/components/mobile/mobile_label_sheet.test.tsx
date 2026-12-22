//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedTag } from "@/hooks/use_tags";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/mobile/mobile_bottom_sheet", () => ({
  MobileBottomSheet: ({
    children,
    is_open,
  }: {
    children: React.ReactNode;
    is_open: boolean;
  }) => (is_open ? <div>{children}</div> : null),
}));

import { MobileLabelSheet } from "./mobile_label_sheet";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const tags = [
  { id: "1", tag_token: "t-1", name: "Alpha" },
  { id: "2", tag_token: "t-2", name: "Beta" },
  { id: "3", tag_token: "t-3", name: "Gamma" },
] as DecryptedTag[];
const on_toggle = vi.fn();
const on_close = vi.fn();
const on_create = vi.fn();
let host: HTMLDivElement;
let root: Root;

function mount(shown: DecryptedTag[]) {
  act(() =>
    root.render(
      <MobileLabelSheet
        is_open
        assigned_tokens={["t-1"]}
        partial_tokens={["t-2"]}
        tags={shown}
        on_close={on_close}
        on_create={on_create}
        on_toggle={on_toggle}
      />,
    ),
  );
}

function option(id: string): HTMLElement {
  return host.querySelector(`[data-testid="mobile-label-option-${id}"]`)!;
}

beforeEach(() => {
  vi.clearAllMocks();
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => root.unmount());
  host.remove();
});

describe("MobileLabelSheet", () => {
  it("shows applied, partly applied, and unapplied labels", () => {
    mount(tags);

    expect(
      ["1", "2", "3"].map((id) => option(id).getAttribute("aria-checked")),
    ).toEqual(["true", "mixed", "false"]);
  });

  it("stays open while you pick several labels", () => {
    mount(tags);
    act(() => option("1").click());
    act(() => option("2").click());
    act(() => option("3").click());

    expect(on_toggle.mock.calls).toEqual([
      ["t-1", false],
      ["t-2", true],
      ["t-3", true],
    ]);
    expect(on_close).not.toHaveBeenCalled();
  });

  it("offers to create a label when there are none", () => {
    mount([]);
    expect(host.textContent).toContain("common.no_labels_yet");
    act(() => host.querySelector("button")!.click());

    expect(on_create).toHaveBeenCalledTimes(1);
  });
});
