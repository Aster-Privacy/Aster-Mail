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
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import {
  SettingsCacheProvider,
  use_settings_cache,
} from "./settings_cache_context";

import { set_view_cache_owner } from "@/lib/view_cache";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let cache: ReturnType<typeof use_settings_cache>;

function Probe() {
  cache = use_settings_cache();

  return null;
}

function mount() {
  const root = createRoot(document.createElement("div"));

  act(() =>
    root.render(
      <SettingsCacheProvider>
        <Probe />
      </SettingsCacheProvider>,
    ),
  );

  return root;
}

afterEach(() => set_view_cache_owner(null));

describe("SettingsCacheProvider reopening", () => {
  it("keeps panel data when settings closes and opens again", () => {
    set_view_cache_owner("account");
    const first = mount();

    act(() =>
      cache.set_entry("passkey_list", {
        data: ["key"],
        error: null,
        fetched_at: Date.now(),
        is_loading: false,
      }),
    );
    act(() => first.unmount());
    const second = mount();

    expect(cache.get_entry("passkey_list")?.data).toEqual(["key"]);
    act(() => second.unmount());
  });

  it("drops panel data for another account", () => {
    set_view_cache_owner("account");
    const first = mount();

    act(() =>
      cache.set_entry("passkey_list", {
        data: ["key"],
        error: null,
        fetched_at: Date.now(),
        is_loading: false,
      }),
    );
    act(() => first.unmount());
    set_view_cache_owner("other");
    const second = mount();

    expect(cache.get_entry("passkey_list")).toBeUndefined();
    act(() => second.unmount());
  });
});
