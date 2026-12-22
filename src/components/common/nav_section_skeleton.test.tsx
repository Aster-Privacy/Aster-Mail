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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { NavSectionSkeleton } from "./nav_section_skeleton";
import { LoadingToastHost } from "@/components/common/loading_toast_host";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

describe("startup loading", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("keeps a loading sidebar section out of the page loading notice", () => {
    const host = document.createElement("div");
    const root = createRoot(host);

    act(() =>
      root.render(
        <>
          <LoadingToastHost />
          <NavSectionSkeleton rows={3} />
        </>,
      ),
    );
    act(() => {
      vi.advanceTimersByTime(10_000);
    });

    expect(document.querySelector('[data-mail-loading="page"]')).toBeNull();
    expect(host.querySelector('[aria-busy="true"]')).not.toBeNull();
    act(() => root.unmount());
  });

  it("does not preload fonts that the font loader already fetches", () => {
    const html = readFileSync(resolve(process.cwd(), "index.html"), "utf-8");
    const page = new DOMParser().parseFromString(html, "text/html");

    expect(page.querySelector('script[src="/font-loader.js"]')).not.toBeNull();
    expect(
      page.querySelectorAll('link[rel="preload"][as="font"]'),
    ).toHaveLength(0);
  });
});
