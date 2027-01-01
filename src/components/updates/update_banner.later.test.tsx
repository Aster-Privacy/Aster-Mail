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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { reset_update_installer } from "./use_update_installer";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { FIRST_CHECK_DELAY_MS, UpdateBanner } from "./update_banner";

const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

vi.mock("@tauri-apps/plugin-updater", () => ({
  check: async () => ({
    version: "1.5.0",
    currentVersion: "1.4.63",
    download: async () => {},
    install: async () => {},
  }),
}));

vi.mock("@tauri-apps/plugin-process", () => ({ relaunch: async () => {} }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children?: React.ReactNode }) => (
    <>{children}</>
  ),
  motion: new Proxy(
    {},
    {
      get:
        () =>
        ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
    },
  ),
}));

vi.mock("@/components/updates/update_card", () => ({
  UpdateCard: ({
    version,
    on_dismiss,
  }: {
    version: string;
    on_dismiss: () => void;
  }) => (
    <button data-testid="later" onClick={on_dismiss}>
      {version}
    </button>
  ),
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

const later = () =>
  container.querySelector<HTMLButtonElement>('[data-testid="later"]');

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function open_app() {
  root = createRoot(container);
  await act(async () => root.render(<UpdateBanner />));
  await advance(FIRST_CHECK_DELAY_MS);
}

beforeEach(() => {
  reset_update_installer();
  vi.useFakeTimers();
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  localStorage.clear();
  (window as unknown as { __TAURI_INTERNALS__?: unknown }).__TAURI_INTERNALS__ =
    {};
  container = document.createElement("div");
  document.body.appendChild(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  delete (window as unknown as { __TAURI_INTERNALS__?: unknown })
    .__TAURI_INTERNALS__;
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("brings the card back the next time the app starts", async () => {
  await open_app();
  await vi.dynamicImportSettled();
  await advance(0);
  expect(later()?.textContent).toBe("1.5.0");

  await act(async () => later()!.click());
  expect(later()).toBeNull();

  await advance(SIX_HOURS_MS);
  expect(later()).toBeNull();

  act(() => root.unmount());
  await open_app();
  expect(later()?.textContent).toBe("1.5.0");
});

it("stays under dialogs, toasts, and the lock screen", async () => {
  await open_app();
  await vi.dynamicImportSettled();
  await advance(0);

  expect(container.querySelector(".fixed")!.className).toContain("z-[58]");
});
