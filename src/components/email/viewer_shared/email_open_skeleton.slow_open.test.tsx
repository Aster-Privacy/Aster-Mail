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

import { EmailOpenSkeleton } from "./email_open_skeleton";

import { VIEWER_LOAD_DEADLINE_MS } from "@/services/load_deadline";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

describe("EmailOpenSkeleton during a long load", () => {
  let container: HTMLDivElement;
  let root: Root;
  const on_retry = vi.fn();

  const show = (open_id: string) =>
    act(() =>
      root.render(
        <EmailOpenSkeleton
          open_id={open_id}
          variant="split"
          on_retry={on_retry}
        />,
      ),
    );
  const advance = (ms: number) =>
    act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });
  const retry_button = () => container.querySelector("button");

  beforeEach(() => {
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    on_retry.mockReset();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.useRealTimers();
  });

  it("keeps the loading state and offers a retry", async () => {
    show("first");
    await advance(VIEWER_LOAD_DEADLINE_MS - 100);
    expect(retry_button()).toBeNull();

    await advance(200);
    expect(
      container.querySelector('[data-testid="email_open_skeleton"]'),
    ).not.toBeNull();
    act(() => retry_button()!.click());
    expect(on_retry).toHaveBeenCalledTimes(1);
  });

  it("starts over when another message opens", async () => {
    show("first");
    await advance(VIEWER_LOAD_DEADLINE_MS + 100);
    expect(retry_button()).not.toBeNull();

    show("second");
    await advance(1_000);
    expect(retry_button()).toBeNull();
  });
});
