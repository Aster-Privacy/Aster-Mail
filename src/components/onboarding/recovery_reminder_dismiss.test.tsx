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
import type { RecoveryStatusValues } from "@/hooks/use_recovery_status";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { reset_unasked_window } from "@/lib/unasked_window";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const state = vi.hoisted(() => ({
  values: {} as Partial<RecoveryStatusValues>,
  hide_email: false,
  loaded: true,
  updates: [] as Array<[string, unknown]>,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_vault_from_memory: () => null,
  get_vault_owner_id: () => "owner",
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { hide_recovery_email_reminder: state.hide_email },
    has_loaded_from_server: state.loaded,
    update_preference: (key: string, value: unknown) => {
      state.updates.push([key, value]);
    },
  }),
}));

vi.mock("@/services/api/recovery", () => ({
  get_recovery_methods: async () => ({
    data: {
      has_phrase: false,
      has_codes: state.values.has_codes ?? true,
      codes_remaining: 10,
      recovery_email_set: state.values.recovery_email_set ?? false,
      recovery_email_verified: false,
      inactive_key_sets: 0,
    },
  }),
  get_codes_status: async () => ({
    data: {
      created_at: "2026-09-01T00:00:00Z",
      total: 10,
      remaining: state.values.has_codes === false ? 0 : 10,
      used: [],
    },
  }),
}));

vi.mock("@/components/settings/security/recovery_codes_modal", () => ({
  RecoveryCodesModal: () => null,
}));

vi.mock("@/lib/settings_links", () => ({
  SETTINGS_ANCHORS: {
    account_recovery: "account_recovery",
    recovery_email: "recovery_email",
  },
  open_settings_target: () => {},
}));

import { RecoveryReminder } from "./recovery_reminder";

import { FIRST_RUN_AT_KEY } from "@/lib/first_run";

const DAY_MS = 24 * 60 * 60 * 1000;

let container: HTMLDivElement;
let root: Root;

async function mount(): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root.render(<RecoveryReminder />);
  });
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function rerender(): void {
  act(() => {
    root.render(<RecoveryReminder />);
  });
}

function find_button(label: string): HTMLButtonElement | undefined {
  return Array.from(document.body.querySelectorAll("button")).find(
    (node) => node.textContent === label,
  );
}

describe("recovery email reminder opt out", () => {
  beforeEach(() => {
    reset_unasked_window();
    localStorage.clear();
    localStorage.setItem(FIRST_RUN_AT_KEY, String(Date.now() - DAY_MS - 1000));
    state.values = { has_codes: true, recovery_email_set: false };
    state.hide_email = false;
    state.loaded = true;
    state.updates = [];
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("offers a way to stop the recovery email reminder", async () => {
    await mount();

    expect(document.body.textContent).toContain(
      "common.recovery_reminder_title",
    );
    expect(
      find_button("common.recovery_reminder_dont_show_again"),
    ).toBeDefined();
  });

  it("saves the choice to synced preferences and closes", async () => {
    await mount();

    await act(async () => {
      find_button("common.recovery_reminder_dont_show_again")?.click();
    });

    expect(state.updates).toEqual([["hide_recovery_email_reminder", true]]);
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
  });

  it("stays away once the reminder is turned off", async () => {
    state.hide_email = true;

    await mount();

    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
  });

  it("waits for synced preferences before showing the reminder", async () => {
    state.loaded = false;

    await mount();

    expect(document.body.querySelector('[role="dialog"]')).toBeNull();

    state.loaded = true;
    rerender();

    expect(document.body.textContent).toContain(
      "common.recovery_reminder_title",
    );
  });

  it("keeps the recovery code reminder without the opt out", async () => {
    state.values = { has_codes: false, recovery_email_set: false };
    state.hide_email = true;

    await mount();

    expect(document.body.textContent).toContain(
      "common.recovery_codes_reminder_title",
    );
    expect(
      find_button("common.recovery_reminder_dont_show_again"),
    ).toBeUndefined();
  });
});
