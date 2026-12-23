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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  PreferencesProvider,
  use_preferences,
  use_preferences_save_status,
} from "./preferences_context";

import {
  DEFAULT_PREFERENCES,
  save_preferences,
  sync_quiet_hours_to_server,
  type UserPreferences,
} from "@/services/api/preferences";

const server_writes: UserPreferences[] = [];

let auth_vault = { identity_key: "identity-key" };

vi.mock("@/services/api/preferences", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/api/preferences")>();

  return {
    ...actual,
    get_preferences: vi.fn(async () => ({
      data: actual.DEFAULT_PREFERENCES,
      loaded_from_server: true,
    })),
    save_preferences: vi.fn(async (prefs: UserPreferences) => {
      server_writes.push({ ...prefs });

      return { data: { success: true } };
    }),
    prepare_preferences_payload: vi.fn(async (prefs: UserPreferences) => ({
      encrypted: JSON.stringify(prefs),
      nonce: "nonce",
    })),
    cache_preferences_locally: vi.fn(),
    clear_preferences_cache: vi.fn(),
    get_cached_preferences: vi.fn(() => null),
    cache_sidebar_state: vi.fn(),
    get_cached_sidebar_state: vi.fn(() => false),
    sync_quiet_hours_to_server: vi.fn(async () => true),
    save_dev_mode: vi.fn(),
  };
});

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    vault: auth_vault,
    is_completing_registration: false,
  }),
}));

vi.mock("@/contexts/theme_context", () => ({
  useTheme: () => ({ set_theme_preference: vi.fn() }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ set_language: vi.fn() }),
}));

vi.mock("@/lib/i18n/languages", () => ({
  get_supported_languages: () => [{ code: "en" }],
  get_display_name: () => "English",
}));

vi.mock("@/services/api/csrf", () => ({
  get_csrf_token_from_cookie: () => "csrf-token",
}));

vi.mock("@/services/routing/routing_provider", () => ({
  get_effective_base_url: () => "/api",
}));

vi.mock("@/services/routing/connection_store", () => ({
  connection_store: { get_method: () => "direct", subscribe: () => () => {} },
}));

vi.mock("@/native/haptic_feedback", () => ({ sync_haptic_state: vi.fn() }));

vi.mock("@/services/notification_service", () => ({
  load_notification_preferences: vi.fn(async () => {}),
  request_notification_permission: vi.fn(),
}));

vi.mock("@/services/session_timeout_service", () => ({
  configure_session_timeout: vi.fn(),
}));

vi.mock("@/services/low_network_state", () => ({
  set_low_network_mode: vi.fn(),
}));

vi.mock("@/lib/version_check", () => ({ stop_version_check: vi.fn() }));

vi.mock("@/components/email/hooks/preload_cache_store", () => ({
  set_preload_email_font_px: vi.fn(),
  set_preload_email_font_stack: vi.fn(),
}));

let live_vault: { identity_key: string } | null = {
  identity_key: "identity-key",
};

const vault_cleared_callbacks = new Set<
  (event: { same_owner: boolean }) => void
>();

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => live_vault,
  on_vault_cleared: (callback: (event: { same_owner: boolean }) => void) => {
    vault_cleared_callbacks.add(callback);

    return () => {
      vault_cleared_callbacks.delete(callback);
    };
  },
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Captured = ReturnType<typeof use_preferences>;

let captured: Captured;

function Capture() {
  const { save_status } = use_preferences_save_status();

  captured = use_preferences();

  return <i data-status={save_status} />;
}

const save_mock = vi.mocked(save_preferences);
const quiet_hours_mock = vi.mocked(sync_quiet_hours_to_server);

describe("the save status always settles", () => {
  let container: HTMLDivElement;
  let root: Root;
  let page_hide_responses: Array<{ ok: boolean }>;

  const settle = async (ms = 0) => {
    await act(async () => {
      await vi.advanceTimersByTimeAsync(ms);
    });
  };

  const render = async () => {
    await act(async () => {
      root.render(
        <PreferencesProvider>
          <Capture />
        </PreferencesProvider>,
      );
    });
    await settle();
  };

  const status = () =>
    container.querySelector("i")?.getAttribute("data-status") ?? null;

  const clear_vault = async (same_owner: boolean) => {
    await act(async () => {
      for (const callback of vault_cleared_callbacks) callback({ same_owner });
    });
  };

  const fail_next_saves = (count: number) => {
    for (let index = 0; index < count; index += 1) {
      save_mock.mockImplementationOnce(async () => ({
        data: { success: false },
      }));
    }
  };

  const change_and_fail = async () => {
    fail_next_saves(1);
    await act(async () => {
      captured.update_preference("undo_send_seconds", 20, true);
    });
    await settle();
    expect(status()).toBe("error");
  };

  beforeEach(async () => {
    vi.useFakeTimers();
    server_writes.length = 0;
    save_mock.mockClear();
    quiet_hours_mock.mockReset();
    quiet_hours_mock.mockResolvedValue(true);
    vault_cleared_callbacks.clear();
    auth_vault = { identity_key: "identity-key" };
    live_vault = { identity_key: "identity-key" };
    page_hide_responses = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => page_hide_responses.shift() ?? { ok: true }),
    );
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await render();
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("keeps a failed change retryable when the same account reloads its keys", async () => {
    await change_and_fail();
    await clear_vault(true);

    await act(async () => {
      await captured.save_now();
    });

    expect(server_writes.at(-1)?.undo_send_seconds).toBe(20);
    expect(status()).toBe("saved");
  });

  it("clears the error when the page-hide request saves the change", async () => {
    await change_and_fail();

    await act(async () => {
      window.dispatchEvent(new Event("pagehide"));
    });
    await settle();

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(status()).toBe("idle");
  });

  it("sends a change on page hide after a slow save fails", async () => {
    let fail: (() => void) | undefined;

    save_mock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          fail = () => resolve({ data: { success: false } });
        }),
    );
    await act(async () => {
      captured.update_preference("undo_send_seconds", 20, true);
    });
    await settle();
    await act(async () => {
      fail?.();
    });
    await settle();
    expect(status()).toBe("error");

    await act(async () => {
      window.dispatchEvent(new Event("pagehide"));
    });
    await settle();

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(status()).toBe("idle");
  });

  it("saves again when the page-hide request is refused", async () => {
    page_hide_responses.push({ ok: false });

    await act(async () => {
      captured.update_preference("undo_send_seconds", 25);
    });
    await settle();
    await act(async () => {
      window.dispatchEvent(new Event("pagehide"));
    });
    await settle(10000);

    expect(server_writes.at(-1)?.undo_send_seconds).toBe(25);
    expect(status()).toBe("idle");
  });

  it("drops the error when another account takes over", async () => {
    await change_and_fail();

    live_vault = { identity_key: "second-key" };
    auth_vault = { identity_key: "second-key" };
    await clear_vault(false);
    await render();

    expect(status()).toBe("idle");
  });

  it("never carries a change from an interrupted save into another account", async () => {
    let finish: (() => void) | undefined;

    save_mock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () => resolve({ data: { success: false } });
        }),
    );
    await act(async () => {
      captured.update_preference("undo_send_seconds", 20, true);
    });
    await settle();

    live_vault = { identity_key: "second-key" };
    auth_vault = { identity_key: "second-key" };
    await clear_vault(false);
    await render();
    await act(async () => finish?.());
    await settle(120000);

    expect(server_writes).toHaveLength(0);
    expect(status()).toBe("idle");
  });

  it("recovers by itself after the timed retries run out", async () => {
    fail_next_saves(7);
    await act(async () => {
      captured.update_preference("undo_send_seconds", 20, true);
    });
    await settle(600000);

    expect(server_writes.at(-1)?.undo_send_seconds).toBe(20);
    expect(status()).toBe("idle");
  });

  it("sends quiet hours again on retry and then clears the error", async () => {
    quiet_hours_mock.mockResolvedValueOnce(false);
    await act(async () => {
      captured.update_preference(
        "quiet_hours_enabled",
        !DEFAULT_PREFERENCES.quiet_hours_enabled,
        true,
      );
    });
    await settle(5000);
    expect(status()).toBe("error");

    await act(async () => {
      await captured.save_now();
    });
    await settle(5000);

    expect(quiet_hours_mock).toHaveBeenCalledTimes(2);
    expect(status()).toBe("idle");
  });
});
