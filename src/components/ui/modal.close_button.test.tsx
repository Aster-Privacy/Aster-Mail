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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

import { Modal } from "./modal";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  vi.useFakeTimers();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
});

const render = (show_close_button: boolean) =>
  act(() =>
    root.render(
      <Modal is_open on_close={() => {}} show_close_button={show_close_button}>
        <p>content</p>
      </Modal>,
    ),
  );
const close_button = () =>
  document.body.querySelector('[aria-label="common.close"]');

describe("Modal close button", () => {
  it("stays in place while a quick action finishes", () => {
    render(true);
    expect(close_button()).not.toBeNull();

    render(false);
    act(() => vi.advanceTimersByTime(300));
    expect(close_button()).not.toBeNull();

    render(true);
    act(() => vi.advanceTimersByTime(1000));
    expect(close_button()).not.toBeNull();
  });

  it("goes away when the action takes long", () => {
    render(true);
    render(false);
    act(() => vi.advanceTimersByTime(700));
    expect(close_button()).toBeNull();
  });

  it("is never shown in a pop-up that opens without one", () => {
    render(false);
    expect(close_button()).toBeNull();
  });
});
