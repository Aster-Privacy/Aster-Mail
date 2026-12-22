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
import { beforeEach, expect, it, vi } from "vitest";

import {
  clear_plan_limits_cache,
  get_cached_plan_code,
  use_plan_limits,
} from "./use_plan_limits";

import { act, render_hook } from "@/tests/render_hook";

const state = vi.hoisted(() => ({ id: "a", get: vi.fn(), flag: vi.fn() }));

vi.mock("@/services/api/client", () => ({
  api_client: {
    is_authenticated: () => true,
    get_expected_user_id: () => state.id,
  },
}));
vi.mock("@/services/api/billing", () => ({ get_plan_limits: state.get }));
vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => state.id,
  repair_stale_plan_flags: async () => undefined,
  set_account_plan_flag: state.flag,
}));
vi.mock("@/services/attachment_limits", () => ({
  refresh_attachment_limits: async () => undefined,
}));

beforeEach(() => {
  state.id = "a";
  localStorage.clear();
  clear_plan_limits_cache();
  state.get.mockReset();
  state.flag.mockReset().mockResolvedValue(undefined);
});

it("loads the next account before the previous request finishes", async () => {
  let finish!: (value: unknown) => void;

  state.get
    .mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve;
      }),
    )
    .mockResolvedValue({ data: { plan_code: "pro", limits: {} } });
  const first = render_hook(use_plan_limits, { initialProps: null });

  await act(async () => {
    await Promise.resolve();
  });
  expect(state.get).toHaveBeenCalledTimes(1);
  first.unmount();
  clear_plan_limits_cache();
  state.id = "b";
  const second = render_hook(use_plan_limits, { initialProps: null });

  await act(async () => {
    await Promise.resolve();
  });
  expect(second.result.current.plan_code).toBe("pro");
  await act(async () => finish({ data: { plan_code: "free", limits: {} } }));
  expect(get_cached_plan_code()).toBe("pro");
  expect(state.flag).toHaveBeenCalledTimes(1);
  second.unmount();
});

it("does not display another profile's plan while the next plan loads", async () => {
  state.get.mockResolvedValue({ data: { plan_code: "free", limits: {} } });
  const first = render_hook(use_plan_limits, { initialProps: null });

  await act(async () => {
    await Promise.resolve();
  });
  expect(first.result.current.plan_code).toBe("free");
  first.unmount();
  state.id = "b";
  expect(get_cached_plan_code()).toBeNull();
  state.get.mockReturnValue(new Promise(() => {}));
  const second = render_hook(use_plan_limits, { initialProps: null });

  expect(second.result.current.plan_code).toBeNull();
  second.unmount();
});

it("loads the plan again when another part of the app changes it", async () => {
  state.get.mockResolvedValue({ data: { plan_code: "free", limits: {} } });
  const hook = render_hook(use_plan_limits, { initialProps: null });

  await act(async () => {
    await Promise.resolve();
  });
  expect(hook.result.current.plan_code).toBe("free");

  state.get.mockResolvedValue({ data: { plan_code: "nova", limits: {} } });
  await act(async () => {
    window.dispatchEvent(new CustomEvent("aster:plan-changed"));
    await Promise.resolve();
  });
  expect(hook.result.current.plan_code).toBe("nova");
  hook.unmount();
});
