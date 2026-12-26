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

import type { KeyFingerprintChange } from "@/services/key_trust_consent";

type PromptHandler = (changes: KeyFingerprintChange[]) => Promise<boolean>;

const env = vi.hoisted(() => ({
  prefs: { biometric_app_lock_enabled: false } as Record<string, unknown>,
  loaded: true,
  app_state: null as ((is_active: boolean) => void) | null,
  finish_unlock: null as ((success: boolean) => void) | null,
  handler: null as unknown,
  replay_queue: vi.fn(async (): Promise<void> => undefined),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: env.prefs,
    has_loaded_from_server: env.loaded,
  }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ current_account_id: "acct-1", is_authenticated: true }),
}));

vi.mock("@/native/capacitor_bridge", () => ({
  is_native_platform: () => true,
  add_app_state_listener: (listener: (is_active: boolean) => void) => {
    env.app_state = listener;

    return () => {
      if (env.app_state === listener) env.app_state = null;
    };
  },
}));

vi.mock("@/native/biometric_auth", () => ({
  authenticate_biometric: () =>
    new Promise<boolean>((resolve) => {
      env.finish_unlock = resolve;
    }),
  check_biometric_availability: async () => ({
    is_available: true,
    biometry_type: "fingerprint",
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

vi.mock("@/services/key_trust_consent", () => ({
  set_key_trust_prompt_handler: (handler: unknown) => {
    env.handler = handler;
  },
}));

const { AppLock } = await import("./app_lock");
const { KeyTrustChangePrompt } =
  await import("@/components/compose/key_trust_change_prompt");
const { save_native_lock_hint, clear_native_lock_hint } =
  await import("@/services/app_lock_store");
const { is_app_network_locked } =
  await import("@/services/app_lock_network_gate");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const LOCK_AFTER_MS = 5 * 60 * 1000;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function render() {
  await act(async () => {
    root!.render(
      <AppLock>
        <KeyTrustChangePrompt />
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

async function unlock() {
  await act(async () => env.finish_unlock?.(true));
}

async function return_after_timeout() {
  const left_at = Date.now();

  await act(async () => env.app_state?.(false));

  const clock = vi
    .spyOn(Date, "now")
    .mockReturnValue(left_at + LOCK_AFTER_MS + 1000);

  await act(async () => env.app_state?.(true));
  clock.mockRestore();
}

async function ask(email: string) {
  const asked = { answer: null as boolean | null };
  const change = {
    email,
    prior_fingerprint: "",
    new_fingerprint: `key-${email}`,
    source: "",
    observed_at: "2026-12-25T00:00:00.000Z",
    unconfirmed: true,
  } as KeyFingerprintChange;

  await act(async () => {
    void (env.handler as PromptHandler)([change]).then((trusted) => {
      asked.answer = trusted;
    });
  });

  return asked;
}

const dialog = () => document.querySelector('[role="alertdialog"]');
const is_lock_shown = () =>
  Boolean(container?.textContent?.includes("common.aster_mail_locked"));

async function expect_prompt_works() {
  const asked = await ask("dana@astermail.org");

  expect(asked.answer).toBeNull();

  const confirm = [...(dialog()?.querySelectorAll("button") ?? [])].find(
    (button) =>
      button.textContent === "common.key_trust_unconfirmed_confirm",
  );

  await act(async () => confirm?.click());

  expect(asked.answer).toBe(true);
}

beforeEach(() => {
  env.prefs = { biometric_app_lock_enabled: false };
  env.loaded = true;
  env.app_state = null;
  env.finish_unlock = null;
  env.handler = null;
  env.replay_queue.mockClear();
  clear_native_lock_hint("acct-1");
});

afterEach(() => {
  unmount();
  clear_native_lock_hint("acct-1");
});

describe("key prompts while the app is locked", () => {
  it("answers waiting prompts with no when the app locks", async () => {
    env.prefs = { biometric_app_lock_enabled: true };
    await mount();
    await unlock();

    const first = await ask("dana@astermail.org");
    const second = await ask("erin@astermail.org");

    expect(dialog()).not.toBeNull();
    expect(first.answer).toBeNull();

    await return_after_timeout();

    expect(is_lock_shown()).toBe(true);
    expect(first.answer).toBe(false);
    expect(second.answer).toBe(false);
    expect(dialog()).toBeNull();

    const while_locked = await ask("frank@astermail.org");

    expect(while_locked.answer).toBe(false);
    expect(dialog()).toBeNull();

    await unlock();
    await expect_prompt_works();
  });

  it("answers no on a locked start, then works after unlock", async () => {
    env.loaded = false;
    save_native_lock_hint("acct-1");
    await mount();

    expect(is_lock_shown()).toBe(true);
    expect((await ask("dana@astermail.org")).answer).toBe(false);
    expect(dialog()).toBeNull();

    await unlock();
    await expect_prompt_works();
  });

  it("works again when the lock is turned off while locked", async () => {
    env.loaded = false;
    save_native_lock_hint("acct-1");
    await mount();
    expect((await ask("dana@astermail.org")).answer).toBe(false);

    env.loaded = true;
    await render();

    await expect_prompt_works();
  });

  it("works in a new screen after the old one closed while locked", async () => {
    env.prefs = { biometric_app_lock_enabled: true };
    await mount();
    expect((await ask("dana@astermail.org")).answer).toBe(false);
    unmount();

    env.prefs = { biometric_app_lock_enabled: false };
    clear_native_lock_hint("acct-1");
    await mount();

    await expect_prompt_works();
  });

  it("replays the offline queue on every unlock and not while locked", async () => {
    const locked_at_replay: boolean[] = [];

    env.replay_queue.mockImplementation(async () => {
      locked_at_replay.push(is_app_network_locked());
    });
    env.prefs = { biometric_app_lock_enabled: true };
    await mount();
    expect(is_lock_shown()).toBe(true);
    expect(env.replay_queue).not.toHaveBeenCalled();

    await unlock();
    expect(env.replay_queue).toHaveBeenCalledTimes(1);

    await return_after_timeout();
    expect(is_lock_shown()).toBe(true);
    expect(env.replay_queue).toHaveBeenCalledTimes(1);

    await unlock();
    expect(env.replay_queue).toHaveBeenCalledTimes(2);
    expect(locked_at_replay).toEqual([false, false]);
  });

  it("locks the network before the resume listener returns", async () => {
    env.prefs = { biometric_app_lock_enabled: true };
    await mount();
    await unlock();
    await act(async () => env.app_state?.(false));

    const clock = vi
      .spyOn(Date, "now")
      .mockReturnValue(Date.now() + LOCK_AFTER_MS + 1000);
    let locked_on_return = false;

    await act(async () => {
      env.app_state?.(true);
      locked_on_return = is_app_network_locked();
    });
    clock.mockRestore();

    expect(locked_on_return).toBe(true);
    expect(is_lock_shown()).toBe(true);

    await unlock();
    expect(is_app_network_locked()).toBe(false);
  });

  it("works as usual when app lock is off", async () => {
    await mount();
    expect(env.replay_queue).not.toHaveBeenCalled();

    await expect_prompt_works();
  });
});
