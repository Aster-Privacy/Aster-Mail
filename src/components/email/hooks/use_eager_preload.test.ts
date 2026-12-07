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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const mocks = vi.hoisted(() => ({
  preload_email_detail: vi.fn(async (_id: string) => undefined),
  stale: new Set<string>(),
}));

vi.mock("@/components/email/hooks/preload_cache", () => ({
  preload_email_detail: mocks.preload_email_detail,
  peek_preloaded_email: (id: string) =>
    mocks.stale.has(id) ? { is_stale: true } : null,
}));

import {
  EAGER_PRELOAD_COUNT,
  EAGER_PRELOAD_DELAY_MS,
  use_eager_preload,
} from "./use_eager_preload";

const IDS = Array.from({ length: EAGER_PRELOAD_COUNT + 5 }, (_, i) => `m${i}`);

let root: Root;

function Probe({ ids, enabled }: { ids: string[]; enabled: boolean }) {
  use_eager_preload({
    email_ids: ids,
    enabled,
    user_email: "me@astermail.org",
    conversation_grouping: true,
  });

  return null;
}

async function render(ids: string[], enabled = true) {
  await act(async () => {
    root.render(createElement(Probe, { ids, enabled }));
  });
}

async function settle() {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(EAGER_PRELOAD_DELAY_MS + 1000);
  });
}

function requested(): string[] {
  return mocks.preload_email_detail.mock.calls.map((call) => call[0]);
}

describe("eager conversation preload", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    mocks.stale.clear();
    root = createRoot(document.createElement("div"));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    vi.useRealTimers();
  });

  it("loads the top rows in order before any click", async () => {
    await render(IDS);
    await settle();

    expect(requested()).toEqual(IDS.slice(0, EAGER_PRELOAD_COUNT));
  });

  it("does nothing when turned off", async () => {
    await render(IDS, false);
    await settle();

    expect(requested()).toEqual([]);
  });

  it("refreshes a row whose cached copy went stale", async () => {
    mocks.stale.add("m0");
    await render(["m0"]);
    await settle();

    expect(mocks.preload_email_detail.mock.calls[0]).toEqual([
      "m0",
      "me@astermail.org",
      true,
      true,
      expect.objectContaining({ skip_previews: true }),
    ]);
  });
});
