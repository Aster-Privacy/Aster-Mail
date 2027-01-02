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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/lib/i18n", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/hooks/use_platform", () => ({
  use_platform: () => ({
    safe_area_insets: { top: 0, bottom: 0, left: 0, right: 0 },
  }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

const { KeyserverPublishGroup } = await import("./keyserver_publish_group");

describe("KeyserverPublishGroup", () => {
  let host: HTMLDivElement;
  let root: Root;
  const on_publish = vi.fn(() => Promise.resolve());
  const on_toggle_address = vi.fn();

  beforeEach(() => {
    on_publish.mockClear();
    on_toggle_address.mockClear();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(() => {
    act(() => root.unmount());
    host.remove();
  });

  const render = (can_publish = true) =>
    act(() =>
      root.render(
        <KeyserverPublishGroup
          address_rows={[
            {
              email: "me@astermail.org",
              selected: true,
              disabled: false,
              state: null,
            },
            {
              email: "alias@astermail.org",
              selected: false,
              disabled: false,
              state: null,
            },
          ]}
          can_publish={can_publish}
          error={null}
          is_publishing={false}
          on_publish={on_publish}
          on_toggle_address={on_toggle_address}
          published={false}
          state={null}
        />,
      ),
    );

  const publish_button = () =>
    Array.from(host.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("settings.keyserver_publish_btn"),
    )!;

  it("shows the addresses and the warning before anything is published", () => {
    render();

    expect(host.textContent).toContain("me@astermail.org");
    expect(host.textContent).toContain("alias@astermail.org");
    expect(host.textContent).toContain("settings.keyserver_permanent_warning");
    expect(on_publish).not.toHaveBeenCalled();
  });

  it("changes the selection without publishing", () => {
    render();

    const toggles = host.querySelectorAll<HTMLInputElement>(
      "input.aster_switch_input, [role='switch'], .aster_switch input",
    );

    expect(toggles).toHaveLength(2);
    act(() => toggles[1].click());

    expect(on_toggle_address).toHaveBeenCalledWith("alias@astermail.org");
    expect(on_publish).not.toHaveBeenCalled();
  });

  it("publishes only from the button", () => {
    render();
    act(() => publish_button().click());

    expect(on_publish).toHaveBeenCalledTimes(1);
  });

  it("keeps the button off while no address is selected", () => {
    render(false);

    expect(publish_button().disabled).toBe(true);
  });
});
