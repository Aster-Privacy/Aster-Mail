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
import { describe, it, expect, afterEach } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

import { use_mobile_experience } from "./use_mobile_experience";
import { use_platform } from "./use_platform";

const ANDROID_UA =
  "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Mobile Safari/537.36";

function set_viewport(width: number, height: number) {
  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: width,
  });
  Object.defineProperty(window, "innerHeight", {
    writable: true,
    configurable: true,
    value: height,
  });
  Object.defineProperty(navigator, "userAgent", {
    writable: true,
    configurable: true,
    value: ANDROID_UA,
  });
}

function rotate(width: number, height: number) {
  act(() => {
    set_viewport(width, height);
    window.dispatchEvent(new Event("resize"));
    window.dispatchEvent(new Event("orientationchange"));
  });
}

function ModalWithDraft() {
  const [draft, set_draft] = useState("");

  return (
    <input value={draft} onChange={(e) => set_draft(e.target.value)} />
  );
}

function Shell() {
  const is_mobile = use_mobile_experience();

  return is_mobile ? (
    <div data-shell="mobile">
      <ModalWithDraft />
    </div>
  ) : (
    <div data-shell="desktop">
      <ModalWithDraft />
    </div>
  );
}

function PlatformProbe({ on_value }: { on_value: (phone: boolean) => void }) {
  on_value(use_platform().is_phone);

  return null;
}

let container: HTMLDivElement | null = null;
let root: Root | null = null;

function mount(node: JSX.Element) {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(node);
  });
}

afterEach(() => {
  if (root) {
    act(() => {
      root!.unmount();
    });
  }
  container?.remove();
  root = null;
  container = null;
});

describe("orientation change on a phone", () => {
  it("keeps the mobile shell mounted when rotating to landscape", () => {
    set_viewport(390, 844);
    mount(<Shell />);

    const before = container!.querySelector("input");

    expect(container!.querySelector("[data-shell=mobile]")).not.toBeNull();

    rotate(844, 390);

    expect(container!.querySelector("[data-shell=mobile]")).not.toBeNull();
    expect(container!.querySelector("input")).toBe(before);
  });

  it("keeps typed state across a rotation and back", () => {
    set_viewport(390, 844);
    mount(<Shell />);

    const input = container!.querySelector("input")!;
    const setter = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!;

    act(() => {
      setter.call(input, "ghost");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    rotate(844, 390);
    rotate(390, 844);

    expect(container!.querySelector("input")!.value).toBe("ghost");
  });

  it("keeps reporting a phone in landscape", () => {
    set_viewport(390, 844);

    let latest = false;

    mount(<PlatformProbe on_value={(v) => (latest = v)} />);
    expect(latest).toBe(true);

    rotate(844, 390);

    expect(latest).toBe(true);
  });

  it("still uses the desktop shell on a large tablet", () => {
    set_viewport(1024, 1366);
    mount(<Shell />);

    expect(container!.querySelector("[data-shell=desktop]")).not.toBeNull();
  });
});
