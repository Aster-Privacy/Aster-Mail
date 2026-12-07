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
import { describe, it, expect, vi, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const recovery = vi.hoisted(() => ({
  recovery_email_set: true,
}));

const prefs = vi.hoisted(() => ({
  hide_recovery_email_reminder: false,
}));

const plan = vi.hoisted(() => ({
  plan_code: "free" as string | null,
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: plan.plan_code === null ? null : { plan_code: plan.plan_code },
  }),
}));

vi.mock("@/services/api/recovery", () => ({
  get_recovery_methods: async () => ({
    data: {
      has_phrase: false,
      has_codes: true,
      codes_remaining: 10,
      recovery_email_set: recovery.recovery_email_set,
      recovery_email_verified: recovery.recovery_email_set,
      inactive_key_sets: 0,
    },
  }),
  get_codes_status: async () => ({
    data: {
      created_at: "2026-09-01T00:00:00Z",
      total: 10,
      remaining: 10,
      used: [],
    },
  }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      hide_recovery_email_reminder: prefs.hide_recovery_email_reminder,
    },
    has_loaded_from_server: true,
  }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({ children }: { children?: unknown }) => children,
}));

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const { PlanPrompt } = await import("@/components/onboarding/plan_prompt");
const {
  clear_first_run_tour,
  FIRST_RUN_AT_KEY,
  FIRST_RUN_PLAN_KEY,
  FIRST_RUN_TOUR_KEY,
} = await import("@/lib/first_run");

const DAY_MS = 24 * 60 * 60 * 1000;

function age_account(ms: number) {
  localStorage.setItem(FIRST_RUN_AT_KEY, String(Date.now() - ms));
}

function mount(checklist_complete: boolean, checklist_visible = false) {
  const container = document.createElement("div");
  let root: Root | null = null;

  act(() => {
    root = createRoot(container);
    root.render(
      <PlanPrompt
        checklist_complete={checklist_complete}
        checklist_visible={checklist_visible}
        on_open_plans={() => {}}
      />,
    );
  });

  return { container, unmount: () => act(() => root?.unmount()) };
}

describe("PlanPrompt", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    localStorage.clear();
    localStorage.setItem(FIRST_RUN_PLAN_KEY, "pending");
    localStorage.setItem(FIRST_RUN_AT_KEY, String(Date.now()));
    localStorage.setItem(FIRST_RUN_TOUR_KEY, "pending");
    recovery.recovery_email_set = true;
    prefs.hide_recovery_email_reminder = false;
    plan.plan_code = "free";
  });

  it("stays hidden on signup day when the checklist is unfinished", async () => {
    const view = mount(false);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("stays hidden while the checklist is on screen, even after the tour", async () => {
    age_account(DAY_MS + 1000);

    const view = mount(false, true);

    await act(async () => {
      clear_first_run_tour();
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("stays hidden on signup day even after the tour finishes", async () => {
    const view = mount(false);

    await act(async () => {
      clear_first_run_tour();
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("stays hidden on signup day even once the checklist is finished", async () => {
    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("appears a moment after the tour finishes once the account is a day old", async () => {
    age_account(DAY_MS + 1000);

    const view = mount(false);

    await act(async () => {
      clear_first_run_tour();
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(view.container.textContent).toBe("");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(45000);
    });

    expect(view.container.textContent).toContain("common.plan_prompt_title");
    view.unmount();
  });

  it("appears once the checklist is finished on a day-old account", async () => {
    age_account(DAY_MS + 1000);

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(view.container.textContent).toContain("common.plan_prompt_title");
    view.unmount();
  });

  it("never appears on a paid plan and clears the pending flag", async () => {
    age_account(DAY_MS + 1000);
    plan.plan_code = "supernova";

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    expect(localStorage.getItem(FIRST_RUN_PLAN_KEY)).toBeNull();
    view.unmount();
  });

  it("waits for the plan to load before appearing", async () => {
    age_account(DAY_MS + 1000);
    plan.plan_code = null;

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    expect(localStorage.getItem(FIRST_RUN_PLAN_KEY)).toBe("pending");
    view.unmount();
  });

  it("stays hidden after the user dismissed it once", async () => {
    age_account(DAY_MS + 1000);
    localStorage.removeItem(FIRST_RUN_PLAN_KEY);

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("waits while the recovery email reminder is still due", async () => {
    age_account(DAY_MS + 1000);
    recovery.recovery_email_set = false;

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(120000);
    });

    expect(view.container.textContent).toBe("");
    view.unmount();
  });

  it("appears when the recovery email reminder is turned off", async () => {
    age_account(DAY_MS + 1000);
    recovery.recovery_email_set = false;
    prefs.hide_recovery_email_reminder = true;

    const view = mount(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(view.container.textContent).toContain("common.plan_prompt_title");
    view.unmount();
  });
});
