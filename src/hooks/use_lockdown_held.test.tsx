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
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import {
  use_lockdown_held,
  use_signed_out_lockdown_release,
} from "@/hooks/use_lockdown_held";
import {
  is_lockdown_held,
  release_lockdown_hold,
  start_lockdown_hold,
} from "@/services/lockdown_pending";

let root: Root;
let seen_held = false;

function Probe({
  is_loading,
  is_authenticated,
}: {
  is_loading: boolean;
  is_authenticated: boolean;
}) {
  seen_held = use_lockdown_held();
  use_signed_out_lockdown_release(is_loading, is_authenticated);

  return null;
}

function render(is_loading: boolean, is_authenticated: boolean) {
  act(() =>
    root.render(
      <Probe is_authenticated={is_authenticated} is_loading={is_loading} />,
    ),
  );
}

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  root = createRoot(document.createElement("div"));
});

afterEach(() => {
  act(() => {
    release_lockdown_hold();
    root.unmount();
  });
});

describe("account setting hold and the session", () => {
  it("keeps the hold while loading and signed in, and ends it on sign-out", () => {
    start_lockdown_hold("account-a");
    render(true, false);
    expect(seen_held).toBe(true);

    render(false, true);
    expect(seen_held).toBe(true);

    render(false, false);
    expect(is_lockdown_held()).toBe(false);
    expect(seen_held).toBe(false);
  });
});
