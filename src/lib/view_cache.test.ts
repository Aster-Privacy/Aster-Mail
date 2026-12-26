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
import { afterEach, describe, expect, it } from "vitest";

import {
  peek_view_cache,
  set_view_cache_owner,
  use_cached_view,
  use_remember_view,
} from "./view_cache";

import { clear_account_memory_stores } from "@/contexts/auth/account_memory_stores";
import { render_hook } from "@/tests/render_hook";

function mount(value: string[], ready = true) {
  return render_hook(
    (props: { value: string[]; ready: boolean }) => {
      const cached = use_cached_view<string[]>("list");

      use_remember_view("list", props.value, props.ready);

      return cached;
    },
    { initialProps: { value, ready } },
  );
}

afterEach(() => set_view_cache_owner(null));

describe("view cache", () => {
  it("returns the last loaded value when a view opens again", () => {
    set_view_cache_owner("a");
    mount(["one"]).unmount();

    expect(mount([], false).result.current).toEqual(["one"]);
  });

  it("never stores a value that has not finished loading", () => {
    set_view_cache_owner("a");
    mount([], false).unmount();

    expect(peek_view_cache("list")).toBeUndefined();
  });

  it("drops everything when the account changes", () => {
    set_view_cache_owner("a");
    mount(["one"]).unmount();
    set_view_cache_owner("b");

    expect(peek_view_cache("list")).toBeUndefined();
  });

  it("ignores writes from a view opened before the account was cleared", () => {
    set_view_cache_owner("a");
    const view = mount(["one"]);

    clear_account_memory_stores();
    view.rerender({ value: ["late"], ready: true });

    expect(peek_view_cache("list")).toBeUndefined();
  });

  it("stores nothing without a signed in account", () => {
    mount(["one"]).unmount();

    expect(peek_view_cache("list")).toBeUndefined();
  });
});
