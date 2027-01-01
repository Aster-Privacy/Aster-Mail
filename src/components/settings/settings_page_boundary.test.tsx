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

import { SettingsPageBoundary } from "./settings_page_boundary";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/services/error_reporter", () => ({
  error_kind: () => "TypeError",
  report_client_error: vi.fn(),
}));

let container: HTMLDivElement;
let root: Root;
let is_broken = true;

function Page() {
  if (is_broken) throw new TypeError("missing list");

  return <p>page is ready</p>;
}

async function render(page: string, children = <Page />) {
  await act(async () => {
    root.render(
      <>
        <nav>settings list</nav>
        <SettingsPageBoundary page={page}>{children}</SettingsPageBoundary>
      </>,
    );
  });
}

describe("SettingsPageBoundary", () => {
  beforeEach(() => {
    is_broken = true;
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
  });

  it("keeps the rest of settings on screen when a page fails", async () => {
    await render("security");

    expect(container.textContent).toContain("settings list");
    expect(container.textContent).toContain("common.something_went_wrong");
  });

  it("shows the page after Try again works", async () => {
    await render("security");
    is_broken = false;
    await act(async () => {
      container.querySelector("button")?.click();
    });

    expect(container.textContent).toContain("page is ready");
  });

  it("recovers when another page opens", async () => {
    await render("security");
    await render("billing", <p>plan page</p>);

    expect(container.textContent).toContain("plan page");
  });
});
