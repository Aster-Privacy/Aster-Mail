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

import { ErrorBoundary } from "./error_boundary";

const hard_flush_and_reload = vi.hoisted(() => vi.fn());

vi.mock("@/lib/version_check", () => ({ hard_flush_and_reload }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/common/full_page_loader", () => ({
  FullPageLoader: () => <div role="progressbar" />,
}));

const Broken = (): never => {
  throw new Error("render failed");
};

let container: HTMLDivElement;
let root: Root;

const try_again = () =>
  Array.from(container.querySelectorAll("button")).find((button) =>
    button.textContent?.includes("common.try_again"),
  );

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  hard_flush_and_reload.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() =>
    root.render(
      <ErrorBoundary>
        <Broken />
      </ErrorBoundary>,
    ),
  );
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("shows a spinner and loads a fresh copy when you try again", () => {
  expect(container.querySelector('[role="progressbar"]')).toBeNull();

  act(() => try_again()!.click());

  expect(container.querySelector('[role="progressbar"]')).not.toBeNull();
  expect(try_again()).toBeUndefined();
  expect(hard_flush_and_reload).toHaveBeenCalledTimes(1);
});
