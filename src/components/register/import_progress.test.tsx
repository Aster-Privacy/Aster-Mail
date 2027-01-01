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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

import { ImportProgressBar, type ImportProgress } from "./import_progress";

let container: HTMLDivElement;
let root: Root;

const progress = (status: ImportProgress["status"]): ImportProgress => ({
  status,
  provider_name: "Example",
  done: 0,
  total: 0,
  size_bytes: 0,
});

const render = (status: ImportProgress["status"], is_quiet_start = false) =>
  act(() =>
    root.render(
      <ImportProgressBar
        is_quiet_start={is_quiet_start}
        progress={progress(status)}
      />,
    ),
  );

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  root = createRoot(container);
});

afterEach(() => act(() => root.unmount()));

it("says that a failed import stopped", () => {
  render("failed", true);

  expect(container.querySelector('[role="status"]')?.textContent).toBe(
    "auth.setup_import_failed",
  );
});

it("starts quietly without a progress bar", () => {
  render("starting", true);

  expect(container.textContent).toBe("auth.setup_bring_started");
  expect(container.querySelector('[role="progressbar"]')).toBeNull();
});

it("shows a progress bar while starting on the import page", () => {
  render("starting");

  expect(container.querySelector('[role="progressbar"]')).not.toBeNull();
});

it("leaves the number format to the app language", () => {
  act(() =>
    root.render(
      <ImportProgressBar
        progress={{ ...progress("running"), done: 1200, total: 3400 }}
      />,
    ),
  );

  expect(container.textContent).toContain(
    'auth.setup_import_progress:{"done":1200,"total":3400}',
  );
});

it("shows the progress once the import runs", () => {
  render("running", true);

  expect(container.querySelector('[role="progressbar"]')).not.toBeNull();
});
