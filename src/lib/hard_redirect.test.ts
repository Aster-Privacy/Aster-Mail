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
import { afterEach, describe, expect, it, vi } from "vitest";

import { hard_redirect } from "./hard_redirect";

const runtime = vi.hoisted(() => ({ desktop: true }));

vi.mock("@/lib/tauri_runtime", () => ({
  has_tauri_runtime: () => runtime.desktop,
}));

const original_location = window.location;

function stub_location(href: string) {
  const replace = vi.fn();
  const reload = vi.fn();

  Object.defineProperty(window, "location", {
    configurable: true,
    value: { href, origin: new URL(href).origin, replace, reload },
  });

  return { replace, reload };
}

afterEach(() => {
  runtime.desktop = true;
  Object.defineProperty(window, "location", {
    configurable: true,
    value: original_location,
  });
});

describe("hard_redirect in the desktop app", () => {
  it("keeps the query of the requested route", () => {
    const { replace, reload } = stub_location("http://app.test/#/settings");

    hard_redirect("/domains/manage?add=1");

    expect(replace).toHaveBeenCalledWith(
      "http://app.test/#/domains/manage?add=1",
    );
    expect(reload).toHaveBeenCalledOnce();
  });

  it("falls back to the inbox for another origin", () => {
    const { replace } = stub_location("http://app.test/#/settings");

    hard_redirect("//elsewhere.test/domains?add=1");

    expect(replace).toHaveBeenCalledWith("http://app.test/#/");
  });
});
