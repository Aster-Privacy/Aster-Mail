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
import { HashRouter, useLocation } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { resolve_account_basename } from "@/lib/account_index_url";
import { get_safe_next_path } from "@/pages/sign_in_helpers";

const env = vi.hoisted(() => ({
  auth: {
    current_account_id: "acct-1",
    is_authenticated: true,
    is_loading: false,
  },
  erase: vi.fn(async () => true),
  try_pin: vi.fn(async (_account_id: string, pin: string) => ({
    outcome: pin === "1234" ? "unlocked" : "wrong",
  })),
  child_renders: 0,
}));

vi.mock("@/lib/tauri_runtime", () => ({ has_tauri_runtime: () => true }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, has_loaded_from_server: true }),
}));
vi.mock("@/contexts/auth_context", () => ({ use_auth_safe: () => env.auth }));
vi.mock("@/native/capacitor_bridge", () => ({
  is_native_platform: () => false,
  add_app_state_listener: () => () => undefined,
}));
vi.mock("@/native/biometric_auth", () => ({
  authenticate_biometric: async () => true,
  check_biometric_availability: async () => ({
    is_available: false,
    biometry_type: "none",
  }),
  get_biometry_type_name: () => "Biometrics",
}));
vi.mock("@/native/offline_queue", () => ({
  process_offline_queue: async () => undefined,
}));
vi.mock("@/native/screen_privacy", () => ({
  set_screen_capture_blocked: async () => true,
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/services/sync_client", () => ({
  sync_client: { connect: async () => undefined, disconnect: () => undefined },
}));
vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: () => undefined,
}));
vi.mock("@/hooks/use_protected_folder", () => ({
  lock_all_folders: () => undefined,
}));
vi.mock("@/contexts/auth/purge_local_data", () => ({
  erase_device_with_retry: env.erase,
  purge_all_local_data: async () => undefined,
}));
vi.mock("@/services/app_lock_store", async (import_original) => ({
  ...(await import_original<typeof import("@/services/app_lock_store")>()),
  get_app_lock_config: () => ({
    enabled: true,
    digits: 4,
    pin_type: "numeric",
  }),
  has_pending_lock_hint: () => true,
}));
vi.mock("@/services/app_lock_unlock", async (import_original) => ({
  ...(await import_original<typeof import("@/services/app_lock_unlock")>()),
  attempt_app_unlock: env.try_pin,
  flush_pending_app_lock_deletes: async () => 0,
  is_app_lock_server_wrapped: () => false,
}));

const { AppLock } = await import("./app_lock");

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function Page() {
  const { pathname, search } = useLocation();

  env.child_renders += 1;

  return <output>{`route:${pathname}${search}`}</output>;
}

let root: Root;
let container: HTMLDivElement;

async function start_at(url: string) {
  window.history.replaceState(null, "", url);
  resolve_account_basename();
  await act(async () => {
    root.render(
      <HashRouter>
        <AppLock>
          <Page />
        </AppLock>
      </HashRouter>,
    );
  });
}

async function type_pin(pin: string) {
  for (const key of pin) {
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key }));
      await new Promise((resolve) => setTimeout(resolve, 5));
    });
  }
}

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
  env.child_renders = 0;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  window.history.replaceState(null, "", "/");
});

describe("the page shown after the app is unlocked", () => {
  it.each([
    ["/domains/manage?add=1", "/domains/manage?add=1"],
    ["/settings/security", "/settings/security"],
    ["/u/1/domains", "/domains"],
    ["/#/domains/manage?add=1", "/domains/manage?add=1"],
    ["/", "/"],
  ])("opens %s on its own page", async (url, route) => {
    await start_at(url);

    expect(container.textContent).not.toContain("route:");
    expect(env.child_renders).toBe(0);

    await type_pin("1234");

    expect(container.textContent).toContain(`route:${route}`);
  });

  it("shows nothing of the page after a wrong pin", async () => {
    await start_at("/domains/manage?add=1");
    await type_pin("9999");

    expect(env.try_pin).toHaveBeenLastCalledWith("acct-1", "9999");
    expect(env.child_renders).toBe(0);
  });

  it("keeps the requested page out of browser storage", async () => {
    await start_at("/domains/manage?add=1");

    const stored = [sessionStorage, localStorage].flatMap((storage) =>
      Object.entries({ ...storage }).flat(),
    );

    expect(stored.join(" ")).not.toContain("domains");
  });

  it("does not hand the requested page to the next sign-in", async () => {
    await start_at("/domains/manage?add=1");
    window.location.hash = "#/sign-in?next=%2Fdomains%2Fmanage%3Fadd%3D1";

    expect(window.location.search).toBe("");
    expect(get_safe_next_path()).toBe("/");
  });

  it("still erases the device for the duress pin", async () => {
    env.try_pin.mockResolvedValueOnce({ outcome: "duress" });
    await start_at("/domains/manage?add=1");
    await type_pin("0000");

    expect(env.erase).toHaveBeenCalledOnce();
    expect(env.child_renders).toBe(0);
  });

  it.each(["//elsewhere.test/domains", "/u/1//elsewhere.test/domains"])(
    "never turns %s into a route",
    (path) => {
      const replace_state = vi
        .spyOn(window.history, "replaceState")
        .mockImplementation(() => undefined);
      const original = window.location;

      Object.defineProperty(window, "location", {
        configurable: true,
        value: { pathname: path, search: "", hash: "" },
      });
      resolve_account_basename();
      Object.defineProperty(window, "location", {
        configurable: true,
        value: original,
      });

      expect(replace_state).not.toHaveBeenCalled();
      replace_state.mockRestore();
    },
  );
});
