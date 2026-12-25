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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  waiting: false,
  listener: () => undefined as void,
  open: vi.fn(),
  cancel: vi.fn(),
}));

vi.mock("@/services/api/passkey_window", () => ({
  is_passkey_window_waiting: () => mocks.waiting,
  subscribe_passkey_window: (listener: () => void) => {
    mocks.listener = listener;

    return () => undefined;
  },
  open_passkey_window: mocks.open,
  cancel_passkey_window: mocks.cancel,
}));

import { PasskeyWindowHost } from "./passkey_window_host";

import { I18nProvider } from "@/lib/i18n/context";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function buttons(): HTMLButtonElement[] {
  return [
    ...document.querySelectorAll<HTMLButtonElement>(
      "[role=alertdialog] button",
    ),
  ];
}

beforeEach(async () => {
  mocks.waiting = false;
  mocks.open.mockReset();
  mocks.cancel.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(
      <I18nProvider>
        <PasskeyWindowHost />
      </I18nProvider>,
    );
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

it("shows the prompt only while a passkey is waiting", async () => {
  expect(buttons()).toHaveLength(0);

  await act(async () => {
    mocks.waiting = true;
    mocks.listener();
  });

  expect(buttons()).toHaveLength(2);
  await act(async () => buttons()[1].click());
  expect(mocks.open).toHaveBeenCalledTimes(1);
  await act(async () => buttons()[0].click());
  expect(mocks.cancel).toHaveBeenCalled();
});
