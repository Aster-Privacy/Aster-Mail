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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const env = vi.hoisted(() => ({
  auth: {
    current_account_id: "acct-1",
    is_authenticated: true,
    is_loading: false,
  },
  config: null as Record<string, unknown> | null,
  unlocked: true,
  finish_lock: null as ((wiped: boolean) => void) | null,
  fail_lock: null as ((reason: Error) => void) | null,
  vault_stored: new Set<() => void>(),
  replay_queue: vi.fn(async (): Promise<void> => undefined),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, has_loaded_from_server: true }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => env.auth,
}));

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
  process_offline_queue: env.replay_queue,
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
  erase_device_with_retry: vi.fn(async () => true),
  purge_all_local_data: async () => undefined,
}));

vi.mock("@/services/app_lock_store", async (import_original) => ({
  ...(await import_original<typeof import("@/services/app_lock_store")>()),
  get_app_lock_config: () => env.config,
  has_pending_lock_hint: () => false,
  is_session_unlocked: () => env.unlocked,
}));

vi.mock("@/services/app_lock_unlock", async (import_original) => ({
  ...(await import_original<typeof import("@/services/app_lock_unlock")>()),
  flush_pending_app_lock_deletes: async () => 0,
  is_app_lock_server_wrapped: () => true,
  lock_server_wrapped_session: () =>
    new Promise<boolean>((resolve, reject) => {
      env.finish_lock = resolve;
      env.fail_lock = reject;
    }),
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  on_vault_stored: (callback: () => void) => {
    env.vault_stored.add(callback);

    return () => env.vault_stored.delete(callback);
  },
}));

const { AppLock } = await import("./app_lock");
const { is_app_network_locked, is_offline_queue_held } =
  await import("@/services/app_lock_network_gate");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const LOCK_AFTER_MS = 5 * 60 * 1000;
const HOLD_LIMIT_MS = 30 * 1000;
const original_location = window.location;
const reload = vi.fn();

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let visibility = "visible";
let queued: string[] = [];
let sent: string[] = [];

async function render() {
  await act(async () => {
    root!.render(
      <AppLock>
        <span>inbox</span>
      </AppLock>,
    );
  });
}

async function mount() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await render();
}

function unmount() {
  if (root) act(() => root!.unmount());
  container?.remove();
  root = null;
  container = null;
}

async function show(state: string) {
  visibility = state;
  await act(async () => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
}

const replay_on_return = () => {
  if (visibility === "visible") void env.replay_queue();
};

async function return_after(away_ms: number) {
  const left_at = Date.now();

  await show("hidden");

  const clock = vi.spyOn(Date, "now").mockReturnValue(left_at + away_ms);

  await show("visible");
  clock.mockRestore();
}

beforeEach(() => {
  env.auth = {
    current_account_id: "acct-1",
    is_authenticated: true,
    is_loading: false,
  };
  env.config = { enabled: true, digits: 4, pin_type: "numeric" };
  env.unlocked = true;
  env.finish_lock = null;
  env.fail_lock = null;
  env.vault_stored.clear();
  queued = ["g1"];
  sent = [];
  env.replay_queue.mockReset();
  env.replay_queue.mockImplementation(async () => {
    await Promise.resolve();
    if (is_offline_queue_held()) return;
    sent.push(...queued);
    queued = [];
  });
  reload.mockClear();
  visibility = "visible";
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => visibility,
  });
  Object.defineProperty(window, "location", {
    configurable: true,
    value: { ...original_location, reload },
  });
  document.addEventListener("visibilitychange", replay_on_return);
});

afterEach(() => {
  unmount();
  vi.useRealTimers();
  document.removeEventListener("visibilitychange", replay_on_return);
  Reflect.deleteProperty(document, "visibilityState");
  Object.defineProperty(window, "location", {
    configurable: true,
    value: original_location,
  });
});

describe("queued mail while a session locks", () => {
  it("sends nothing while drafts are saved and keeps the network open", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);

    expect(env.finish_lock).not.toBeNull();
    expect(env.replay_queue).toHaveBeenCalled();
    expect(sent).toEqual([]);
    expect(is_offline_queue_held()).toBe(true);
    expect(is_app_network_locked()).toBe(false);
  });

  it("sends right away after a short absence", async () => {
    await mount();
    await return_after(1000);

    expect(env.finish_lock).toBeNull();
    expect(sent).toEqual(["g1"]);
  });

  it("sends once when the session did not need a lock", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    await act(async () => env.finish_lock?.(false));

    expect(reload).not.toHaveBeenCalled();
    expect(is_offline_queue_held()).toBe(false);
    expect(sent).toEqual(["g1"]);
  });

  it("sends once when locking fails", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    await act(async () => env.fail_lock?.(new Error("storage")));

    expect(reload).not.toHaveBeenCalled();
    expect(is_offline_queue_held()).toBe(false);
    expect(sent).toEqual(["g1"]);
  });

  it("stays held after the lock until the keys are back", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    await act(async () => env.finish_lock?.(true));

    expect(reload).toHaveBeenCalledTimes(1);
    expect(is_offline_queue_held()).toBe(true);
    expect(sent).toEqual([]);

    await act(async () => {
      [...env.vault_stored].forEach((callback) => callback());
    });

    expect(is_offline_queue_held()).toBe(false);
    expect(env.vault_stored.size).toBe(0);
    expect(sent).toEqual(["g1"]);
  });

  it("sends once after unlock", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    await act(async () => env.finish_lock?.(true));

    env.unlocked = false;
    env.auth = { ...env.auth, is_loading: true };
    await render();
    expect(is_app_network_locked()).toBe(true);
    expect(sent).toEqual([]);

    env.config = null;
    env.auth = { ...env.auth, is_loading: false };
    await render();

    expect(is_app_network_locked()).toBe(false);
    expect(is_offline_queue_held()).toBe(false);
    expect(sent).toEqual(["g1"]);
  });

  it.each([
    ["sign-out", { current_account_id: "", is_authenticated: false }],
    ["an account switch", { current_account_id: "acct-2" }],
  ])("ends the hold on %s", async (_kind, change) => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    expect(is_offline_queue_held()).toBe(true);

    env.auth = { ...env.auth, ...change };
    await render();
    expect(is_offline_queue_held()).toBe(false);

    await act(async () => env.finish_lock?.(true));
    expect(is_offline_queue_held()).toBe(false);
    expect(env.vault_stored.size).toBe(0);
  });

  it("ends the hold when the screen closes", async () => {
    await mount();
    await return_after(LOCK_AFTER_MS + 1000);
    unmount();

    expect(is_offline_queue_held()).toBe(false);
  });

  it("ends the hold when locking never finishes", async () => {
    await mount();
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    await return_after(LOCK_AFTER_MS + 1000);
    expect(is_offline_queue_held()).toBe(true);

    await act(async () => {
      vi.advanceTimersByTime(HOLD_LIMIT_MS);
    });

    expect(is_offline_queue_held()).toBe(false);
    expect(sent).toEqual(["g1"]);
  });
});
