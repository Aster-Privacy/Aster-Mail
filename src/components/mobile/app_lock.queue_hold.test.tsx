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

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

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
  wrapped: true,
  real_lock: false,
  clear_lists: vi.fn<(account_id: string) => Promise<void>>(
    async () => undefined,
  ),
  try_pin: vi.fn<
    (account_id: string, pin: string) => Promise<{ outcome: string }>
  >(async () => ({ outcome: "unlocked" })),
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

vi.mock("@/services/app_lock_unlock", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/app_lock_unlock")>();

  return {
    ...actual,
    attempt_app_unlock: env.try_pin,
    flush_pending_app_lock_deletes: async () => 0,
    is_app_lock_server_wrapped: () => env.wrapped,
    lock_server_wrapped_session: (account_id: string) =>
      env.real_lock
        ? actual.lock_server_wrapped_session(account_id)
        : new Promise<boolean>((resolve, reject) => {
            env.finish_lock = resolve;
            env.fail_lock = reject;
          }),
  };
});

vi.mock("@/services/offline_email_cache", async (import_original) => ({
  ...(await import_original<typeof import("@/services/offline_email_cache")>()),
  clear_account_list_cache: env.clear_lists,
}));

vi.mock("@/lib/remote_image_cache", async (import_original) => ({
  ...(await import_original<typeof import("@/lib/remote_image_cache")>()),
  clear_remote_image_cache: async () => undefined,
}));

vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: { await_all_pending_saves: async () => undefined },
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
const { clear_account_list_cache } = await vi.importActual<
  typeof import("@/services/offline_email_cache")
>("@/services/offline_email_cache");

await Promise.all([
  import("@/services/offline_email_cache"),
  import("@/lib/remote_image_cache"),
  import("@/services/crypto/encrypted_drafts"),
]);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const LOCK_AFTER_MS = 5 * 60 * 1000;
const WRAPPED_CONFIG = {
  enabled: true,
  digits: 4,
  pin_type: "numeric",
  kdf_version: 3,
  wrap: { device_lock_id: "lock-1", salt: "c2FsdA==" },
};
const real_set_timeout = globalThis.setTimeout;
const original_indexed_db = globalThis.indexedDB;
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

function use_indexed_db(factory: IDBFactory) {
  (globalThis as unknown as { indexedDB: IDBFactory }).indexedDB = factory;
}

const settle = () =>
  act(async () => {
    await new Promise((resolve) => real_set_timeout(resolve, 5));
  });

async function pass_time(steps: number, step_ms: number) {
  let held_throughout = true;

  for (let i = 0; i < steps; i++) {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(step_ms);
    });
    await settle();
    held_throughout = held_throughout && is_offline_queue_held();
  }

  return held_throughout;
}

async function type_pin(pin: string) {
  for (const key of pin) {
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key }));
    });
    await settle();
  }
}

beforeEach(() => {
  env.auth = {
    current_account_id: "acct-1",
    is_authenticated: true,
    is_loading: false,
  };
  env.config = { enabled: true, digits: 4, pin_type: "numeric" };
  env.unlocked = true;
  env.wrapped = true;
  env.real_lock = false;
  env.clear_lists.mockReset();
  env.clear_lists.mockImplementation(async () => undefined);
  env.try_pin.mockClear();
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
  use_indexed_db(original_indexed_db);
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

  it("reloads with the queue held when saved lists never clear", async () => {
    env.real_lock = true;
    env.config = WRAPPED_CONFIG;
    env.clear_lists.mockImplementation(() => new Promise<void>(() => {}));
    await mount();
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    await return_after(LOCK_AFTER_MS + 1000);

    const held_throughout = await pass_time(40, 1000);

    expect(env.clear_lists).toHaveBeenCalledWith("acct-1");
    expect(reload).toHaveBeenCalledTimes(1);
    expect(held_throughout).toBe(true);
    expect(sent).toEqual([]);
  });

  it("reloads without waiting when clearing saved lists is aborted", async () => {
    const disk = create_transactional_indexed_db();

    use_indexed_db(disk.factory);
    env.real_lock = true;
    env.config = WRAPPED_CONFIG;
    env.clear_lists.mockImplementation((account_id) => {
      disk.abort_next_write();

      return clear_account_list_cache(account_id);
    });
    await mount();
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    await return_after(LOCK_AFTER_MS + 1000);

    const held_throughout = await pass_time(50, 20);

    expect(env.clear_lists).toHaveBeenCalledWith("acct-1");
    expect(reload).toHaveBeenCalledTimes(1);
    expect(held_throughout).toBe(true);
    expect(sent).toEqual([]);
  });

  it("clears saved lists on a locked start before trying a PIN", async () => {
    let finish_clear: () => void = () => undefined;

    env.unlocked = false;
    env.clear_lists.mockImplementation(
      () =>
        new Promise<void>((resolve) => {
          finish_clear = resolve;
        }),
    );
    await mount();
    await type_pin("1234");

    expect(env.try_pin).not.toHaveBeenCalled();
    await vi.waitFor(() =>
      expect(env.clear_lists).toHaveBeenCalledWith("acct-1"),
    );

    await act(async () => finish_clear());
    await settle();
    expect(env.try_pin).toHaveBeenCalledWith("acct-1", "1234");
    expect(is_app_network_locked()).toBe(false);
  });

  it.each(["a PIN", "sign-out"])(
    "holds the queue before the lock screen shows until %s",
    async (way_out) => {
      env.wrapped = false;
      await mount();

      const left_at = Date.now();

      await show("hidden");
      visibility = "visible";

      const clock = vi
        .spyOn(Date, "now")
        .mockReturnValue(left_at + LOCK_AFTER_MS + 1000);
      let held_on_return = false;

      await act(async () => {
        document.dispatchEvent(new Event("visibilitychange"));
        held_on_return = is_offline_queue_held();
      });
      clock.mockRestore();

      expect(held_on_return).toBe(true);
      expect(is_app_network_locked()).toBe(true);
      expect(sent).toEqual([]);

      if (way_out === "a PIN") {
        await type_pin("1234");
      } else {
        env.auth = {
          ...env.auth,
          current_account_id: "",
          is_authenticated: false,
        };
        await render();
      }

      expect(is_app_network_locked()).toBe(false);
      expect(is_offline_queue_held()).toBe(false);
      expect(sent).toEqual(["g1"]);
    },
  );
});
