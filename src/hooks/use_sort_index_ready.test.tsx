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
import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const h = vi.hoisted(() => ({
  index: null as null | { user_email: string; complete: boolean },
  refresh: new Set<() => void>(),
  user: { email: "me@example.test" } as { email: string } | null,
}));

vi.mock("@/hooks/use_search/index_cache", () => ({
  get cached_index() {
    return h.index;
  },
}));

vi.mock("@/hooks/use_search/progress", () => ({
  subscribe_index_refresh: (cb: () => void) => {
    h.refresh.add(cb);

    return () => h.refresh.delete(cb);
  },
  use_indexing_progress: () => ({
    building: false,
    current: 0,
    total: 0,
    session: 0,
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: h.user }),
}));

import { use_sort_index_ready } from "./use_sort_index_ready";

let root: Root | null = null;
const seen: boolean[] = [];

function Probe() {
  seen.push(use_sort_index_ready().ready);

  return null;
}

async function mount() {
  root = createRoot(document.createElement("div"));
  await act(async () => {
    root!.render(<Probe />);
  });
}

beforeEach(() => {
  seen.length = 0;
  h.index = null;
  h.refresh.clear();
  h.user = { email: "me@example.test" };
});

afterEach(() => {
  act(() => root?.unmount());
  root = null;
});

describe("use_sort_index_ready", () => {
  it("is not ready without an index", async () => {
    await mount();

    expect(seen.at(-1)).toBe(false);
  });

  it("is not ready while the index is partial", async () => {
    h.index = { user_email: "me@example.test", complete: false };
    await mount();

    expect(seen.at(-1)).toBe(false);
  });

  it("is not ready with another account's index", async () => {
    h.index = { user_email: "other@example.test", complete: true };
    await mount();

    expect(seen.at(-1)).toBe(false);
  });

  it("turns ready when the index finishes", async () => {
    await mount();
    h.index = { user_email: "me@example.test", complete: true };
    await act(async () => {
      h.refresh.forEach((cb) => cb());
    });

    expect(seen.at(-1)).toBe(true);
  });
});
