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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { ConnectedAppRail, RailPanelsProvider } from "./rail_panels_context";
import { SidePanelGuard } from "./side_panel_guard";

interface RailProps {
  is_calendar_open: boolean;
  is_contacts_open: boolean;
  on_calendar_open_change: (is_open: boolean) => void;
  on_contacts_open_change: (is_open: boolean) => void;
}

const mocks = vi.hoisted(() => ({ rail: null as unknown }));

vi.mock("@/components/layout/app_rail", () => ({
  AppRail: (props: Record<string, unknown>) => {
    mocks.rail = props;

    return null;
  },
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const rail = () => mocks.rail as RailProps;
let settings_open = false;
let open_settings: () => void = () => {};

function Page() {
  const [is_open, set_is_open] = useState(false);

  settings_open = is_open;
  open_settings = () => set_is_open(true);

  return (
    <RailPanelsProvider>
      <ConnectedAppRail on_compose={() => {}} />
      <SidePanelGuard
        is_quick_settings_open={is_open}
        is_sidebar_collapsed={false}
        on_quick_settings_close={() => set_is_open(false)}
      />
    </RailPanelsProvider>
  );
}

describe("SidePanelGuard", () => {
  const original_width = window.innerWidth;
  let container: HTMLDivElement;
  let root: Root;

  const set_width = (width: number) => {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      value: width,
      writable: true,
    });
  };

  beforeEach(() => {
    localStorage.clear();
    set_width(1100);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<Page />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    set_width(original_width);
  });

  it("closes Quick settings when a rail panel opens", () => {
    act(() => open_settings());
    expect(settings_open).toBe(true);

    act(() => rail().on_calendar_open_change(true));

    expect(settings_open).toBe(false);
    expect(rail().is_calendar_open).toBe(true);
  });

  it("closes the rail panel when Quick settings opens", () => {
    localStorage.setItem("aster_rail_contacts_open", "1");
    act(() => rail().on_contacts_open_change(true));
    act(() => open_settings());

    expect(settings_open).toBe(true);
    expect(rail().is_contacts_open).toBe(false);
    expect(localStorage.getItem("aster_rail_contacts_open")).not.toBe("1");
  });
});
