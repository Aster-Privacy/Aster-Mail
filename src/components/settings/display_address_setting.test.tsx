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
import { act, type ReactNode } from "react";
import { createRoot, type Root } from "react-dom/client";

import { DisplayAddressSetting } from "./display_address_setting";

const state = vi.hoisted(() => ({
  display: { display_sender_id: null as string | null, entitled: false, loaded: false },
  plan_code: null as string | null,
  plan_loading: false,
  load: vi.fn(async () => true),
  upgrade: vi.fn(),
}));

vi.mock("@aster/ui", () => ({
  IslandRow: ({
    label,
    description,
    trailing,
  }: {
    label: ReactNode;
    description: string;
    trailing?: ReactNode;
  }) => (
    <div data-testid="row">
      <span>{label}</span>
      <p data-testid="description">{description}</p>
      {trailing}
    </div>
  ),
}));

vi.mock("@/components/ui/info_popover", () => ({
  InfoPopover: ({
    title,
    description,
    learn_more_url,
  }: {
    title: string;
    description: string;
    learn_more_url?: string;
  }) => (
    <span
      data-description={description}
      data-learn-more={learn_more_url}
      data-testid="info_popover"
      data-title={title}
    />
  ),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ children, disabled }: { children: ReactNode; disabled?: boolean }) => (
    <div data-disabled={disabled ? "true" : "false"} data-testid="select">
      {children}
    </div>
  ),
  SelectContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectItem: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  SelectTrigger: ({
    children,
    "aria-label": aria_label,
  }: {
    children: ReactNode;
    "aria-label"?: unknown;
  }) => (
    <div
      data-label={typeof aria_label === "string" ? aria_label : "not-text"}
      data-testid="select_trigger"
    >
      {children}
    </div>
  ),
  SelectValue: () => null,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({ children, onClick }: { children: ReactNode; onClick?: () => void }) => (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  ),
}));

vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    plan_code: state.plan_code,
    is_loading: state.plan_loading,
  }),
}));

vi.mock("@/lib/display_address_preference", () => ({
  load_display_address_from_server: state.load,
  set_display_sender_id: vi.fn(),
  use_display_address_state: () => state.display,
}));

vi.mock("@/stores/upgrade_store", () => ({
  show_plan_limit_upgrade: state.upgrade,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

let container: HTMLDivElement;

function upgrade_button(): HTMLButtonElement | undefined {
  return Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent === "common.upgrade",
  );
}
let root: Root;

function render_setting(): void {
  act(() => {
    root.render(<DisplayAddressSetting account_email="sam@astermail.org" />);
  });
}

describe("DisplayAddressSetting", () => {
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    state.display = { display_sender_id: null, entitled: false, loaded: false };
    state.plan_code = null;
    state.plan_loading = false;
    state.load.mockReset();
    state.load.mockImplementation(async () => true);
    state.upgrade.mockClear();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("shows a disabled row and no upgrade button before the server answers", () => {
    state.plan_code = "supernova";
    render_setting();

    expect(upgrade_button()).toBeUndefined();
    expect(container.querySelector("[data-testid=select]")?.getAttribute("data-disabled")).toBe("true");
    expect(state.load).toHaveBeenCalledTimes(1);
  });

  it("offers a retry instead of a stuck row when the load fails", async () => {
    state.plan_code = "supernova";
    state.load.mockImplementation(async () => false);
    render_setting();
    await act(async () => {});

    expect(container.querySelector("[data-testid=description]")?.textContent).toBe(
      "errors.load_failed",
    );
    const retry = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent === "common.retry",
    );

    expect(retry).toBeDefined();
    state.load.mockImplementation(async () => true);
    await act(async () => retry?.click());
    expect(state.load).toHaveBeenCalledTimes(2);
    expect(container.querySelector("[data-testid=description]")?.textContent).not.toBe(
      "errors.load_failed",
    );
  });

  it("does not offer an upgrade while the plan is still loading", () => {
    state.display = { display_sender_id: null, entitled: false, loaded: true };
    state.plan_code = null;
    state.plan_loading = true;
    render_setting();

    expect(upgrade_button()).toBeUndefined();
    expect(container.querySelector("[data-testid=select]")?.getAttribute("data-disabled")).toBe("true");
  });

  it("does not reload once the state is loaded", () => {
    state.display = { display_sender_id: null, entitled: true, loaded: true };
    render_setting();

    expect(state.load).not.toHaveBeenCalled();
  });

  it("tells a Family member that only the owner can choose", () => {
    state.display = { display_sender_id: null, entitled: false, loaded: true };
    state.plan_code = "family";
    render_setting();

    expect(upgrade_button()).toBeUndefined();
    expect(container.querySelector("[data-testid=description]")?.textContent).toBe(
      "settings.display_address_owner_only",
    );
  });

  it("offers an upgrade to a plan without the feature", () => {
    state.display = { display_sender_id: null, entitled: false, loaded: true };
    state.plan_code = "free";
    render_setting();

    const button = upgrade_button();

    expect(button?.textContent).toBe("common.upgrade");
    act(() => button?.click());
    expect(state.upgrade).toHaveBeenCalledWith({
      feature: "has_display_address",
      plan_code: "supernova",
    });
  });

  it("shows the address picker when entitled", () => {
    state.display = { display_sender_id: null, entitled: true, loaded: true };
    state.plan_code = "supernova";
    render_setting();

    expect(upgrade_button()).toBeUndefined();
    expect(container.textContent).toContain("sam@astermail.org");
  });

  it.each([
    ["loading", { display_sender_id: null, entitled: false, loaded: false }],
    ["entitled", { display_sender_id: null, entitled: true, loaded: true }],
  ])("names the address picker with plain text when %s", (_name, display) => {
    state.display = display;
    state.plan_code = "supernova";
    render_setting();

    expect(
      container.querySelector("[data-testid=select_trigger]")?.getAttribute("data-label"),
    ).toBe("settings.display_address_title");
  });

  it.each([
    ["loading", { display_sender_id: null, entitled: false, loaded: false }, "supernova"],
    ["family member", { display_sender_id: null, entitled: false, loaded: true }, "family"],
    ["free", { display_sender_id: null, entitled: false, loaded: true }, "free"],
    ["entitled", { display_sender_id: null, entitled: true, loaded: true }, "supernova"],
  ])("explains the setting in an info popover when %s", (_name, display, plan_code) => {
    state.display = display;
    state.plan_code = plan_code;
    render_setting();

    const popover = container.querySelector("[data-testid=info_popover]");

    expect(popover?.getAttribute("data-title")).toBe("settings.display_address_title");
    expect(popover?.getAttribute("data-description")).toBe(
      "settings.display_address_info",
    );
    expect(popover?.getAttribute("data-learn-more")).toBe(
      "https://astermail.org/support/articles/settings/display-address",
    );
    expect(container.querySelector("[data-testid=description]")?.textContent).not.toBe(
      "settings.display_address_info",
    );
  });
});
