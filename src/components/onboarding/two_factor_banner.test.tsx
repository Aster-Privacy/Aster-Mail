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

const state = vi.hoisted(() => ({
  user_id: "user-1" as string | null,
  prefs_loaded: true,
  snoozed_until: 0,
  two_factor: {
    created_at_ms: 0 as number | null,
    totp_enabled: false as boolean | null,
    hardware_key_count: 0 as number | null,
  } as {
    created_at_ms: number | null;
    totp_enabled: boolean | null;
    hardware_key_count: number | null;
  } | null,
  updates: [] as [string, unknown, boolean | undefined][],
  opened: [] as unknown[],
  loads: 0,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({ user: state.user_id ? { id: state.user_id } : null }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { two_factor_prompt_snoozed_until: state.snoozed_until },
    update_preference: (key: string, value: unknown, immediate?: boolean) => {
      state.updates.push([key, value, immediate]);
    },
    has_loaded_from_server: state.prefs_loaded,
  }),
}));

vi.mock("@/lib/settings_links", () => ({
  SETTINGS_ANCHORS: { two_factor: "sec-2fa" },
  open_settings_target: (target: unknown) => {
    state.opened.push(target);
  },
}));

vi.mock("@/lib/two_factor_prompt", async (original) => {
  const actual = await original<typeof import("@/lib/two_factor_prompt")>();

  return {
    ...actual,
    load_two_factor_prompt_state: async () => {
      state.loads += 1;

      return state.two_factor;
    },
  };
});

import { TwoFactorBanner } from "./two_factor_banner";

import {
  TWO_FACTOR_PROMPT_NEVER,
  TWO_FACTOR_PROMPT_SNOOZE_MS,
} from "@/lib/two_factor_prompt";

const DAY = 24 * 60 * 60 * 1000;

let container: HTMLDivElement;
let root: Root;
let visibility: boolean[];

async function mount(is_suppressed = false): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root.render(
      <TwoFactorBanner
        is_suppressed={is_suppressed}
        on_visibility_change={(value) => visibility.push(value)}
      />,
    );
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
  });
}

function banner(): Element | null {
  return container.querySelector('[data-testid="two-factor-banner"]');
}

function button(label: string): HTMLButtonElement {
  const found = Array.from(container.querySelectorAll("button")).find(
    (node) => node.textContent === label,
  );

  if (!found) throw new Error(`no button ${label}`);

  return found;
}

describe("two-factor banner", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-02T12:00:00Z"));
    state.user_id = "user-1";
    state.prefs_loaded = true;
    state.snoozed_until = 0;
    state.two_factor = {
      created_at_ms: Date.now() - 2 * DAY,
      totp_enabled: false,
      hardware_key_count: 0,
    };
    state.updates = [];
    state.opened = [];
    state.loads = 0;
    visibility = [];
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
    vi.useRealTimers();
  });

  it("shows for a settled account without a second factor", async () => {
    await mount();

    expect(banner()?.textContent).toContain("common.two_factor_prompt_banner");
    expect(banner()?.textContent).toContain("common.two_factor_prompt_action");
    expect(banner()?.textContent).toContain("common.two_factor_prompt_later");
    expect(visibility.at(-1)).toBe(true);
  });

  it("stays away from a new account", async () => {
    state.two_factor = {
      created_at_ms: Date.now() - DAY + 60_000,
      totp_enabled: false,
      hardware_key_count: 0,
    };

    await mount();

    expect(banner()).toBeNull();
  });

  it("stays away when two-factor authentication is already on", async () => {
    state.two_factor = {
      created_at_ms: Date.now() - 2 * DAY,
      totp_enabled: true,
      hardware_key_count: 0,
    };

    await mount();

    expect(banner()).toBeNull();
  });

  it("stays away when a security key is registered", async () => {
    state.two_factor = {
      created_at_ms: Date.now() - 2 * DAY,
      totp_enabled: false,
      hardware_key_count: 1,
    };

    await mount();

    expect(banner()).toBeNull();
  });

  it("stays away when the status cannot be loaded", async () => {
    state.two_factor = null;

    await mount();

    expect(banner()).toBeNull();
  });

  it("stays away while snoozed", async () => {
    state.snoozed_until = Date.now() + DAY;

    await mount();

    expect(banner()).toBeNull();
  });

  it("waits for synced preferences before checking", async () => {
    state.prefs_loaded = false;

    await mount();

    expect(state.loads).toBe(0);
    expect(banner()).toBeNull();
  });

  it("stays signed-out quiet", async () => {
    state.user_id = null;

    await mount();

    expect(state.loads).toBe(0);
    expect(banner()).toBeNull();
  });

  it("gives way to another banner", async () => {
    await mount(true);

    expect(banner()).toBeNull();
    expect(visibility).not.toContain(true);
  });

  it("snoozes for two weeks on Not now", async () => {
    await mount();

    await act(async () => {
      button("common.two_factor_prompt_later").click();
    });

    expect(state.updates).toEqual([
      [
        "two_factor_prompt_snoozed_until",
        Date.now() + TWO_FACTOR_PROMPT_SNOOZE_MS,
        true,
      ],
    ]);
    expect(state.opened).toEqual([]);
    expect(banner()).toBeNull();
  });

  it("stops asking after the second dismissal", async () => {
    state.snoozed_until = Date.now() - 1;

    await mount();

    await act(async () => {
      button("common.two_factor_prompt_later").click();
    });

    expect(state.updates).toEqual([
      ["two_factor_prompt_snoozed_until", TWO_FACTOR_PROMPT_NEVER, true],
    ]);
  });

  it("opens two-factor settings on Turn on", async () => {
    await mount();

    await act(async () => {
      button("common.two_factor_prompt_action").click();
    });

    expect(state.opened).toEqual([{ section: "security", anchor: "sec-2fa" }]);
    expect(state.updates).toHaveLength(1);
    expect(banner()).toBeNull();
  });
});
