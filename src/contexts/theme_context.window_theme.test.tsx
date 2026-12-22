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

const native = vi.hoisted(() => ({
  invoke: vi.fn(async (_command: string, _args?: unknown) => undefined),
  running: true,
}));

vi.mock("@tauri-apps/api/core", () => ({ invoke: native.invoke }));
vi.mock("@tauri-apps/api/window", () => ({
  getCurrentWindow: () => ({ setTheme: async () => undefined }),
}));
vi.mock("@/lib/tauri_runtime", () => ({
  has_tauri_runtime: () => native.running,
}));
vi.mock("@/native/capacitor_bridge", () => ({
  update_status_bar_theme: vi.fn(),
}));

const { ThemeProvider, useTheme } = await import("./theme_context");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;
let system_is_dark: boolean;
let system_listeners: Set<() => void>;
let theme_api: ReturnType<typeof useTheme>;

function Probe() {
  theme_api = useTheme();

  return null;
}

async function settle(): Promise<void> {
  for (let i = 0; i < 5; i += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

async function launch(stored: string): Promise<void> {
  localStorage.setItem("astermail_theme", stored);
  act(() => {
    root.render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
  });
  await settle();
}

const last_call = () => native.invoke.mock.calls.at(-1);

beforeEach(() => {
  system_is_dark = false;
  system_listeners = new Set();
  native.running = true;
  native.invoke.mockReset();
  native.invoke.mockResolvedValue(undefined);
  vi.stubGlobal("matchMedia", () => ({
    get matches() {
      return system_is_dark;
    },
    addEventListener: (_name: string, listener: () => void) =>
      system_listeners.add(listener),
    removeEventListener: (_name: string, listener: () => void) =>
      system_listeners.delete(listener),
  }));
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("desktop window theme", () => {
  it.each([
    ["light", false],
    ["dark", true],
    ["system", false],
  ])("hands the %s choice to the window at launch", async (stored, dark) => {
    await launch(stored);

    expect(last_call()).toEqual([
      "set_window_theme",
      { preference: stored, dark },
    ]);
  });

  it("follows a switch", async () => {
    await launch("dark");
    act(() => theme_api.set_theme_preference("light"));
    await settle();

    expect(last_call()).toEqual([
      "set_window_theme",
      { preference: "light", dark: false },
    ]);
  });

  it("follows the system while the app is open", async () => {
    await launch("system");
    system_is_dark = true;
    act(() => system_listeners.forEach((listener) => listener()));
    await settle();

    expect(theme_api.theme).toBe("dark");
    expect(last_call()).toEqual([
      "set_window_theme",
      { preference: "system", dark: true },
    ]);
  });

  it("reports a rejected call", async () => {
    const report = vi.spyOn(console, "error").mockImplementation(() => {});

    native.invoke.mockRejectedValue(new Error("not allowed"));
    await launch("light");

    expect(report).toHaveBeenCalledWith(
      "Window theme was not applied",
      expect.objectContaining({ message: "not allowed" }),
    );
  });

  it("makes no native call in a browser", async () => {
    native.running = false;
    await launch("light");

    expect(native.invoke).not.toHaveBeenCalled();
  });
});
