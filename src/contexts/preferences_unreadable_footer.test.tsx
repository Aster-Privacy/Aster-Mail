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

import { PreferencesProvider, use_preferences } from "./preferences_context";

import { type UserPreferences } from "@/services/api/preferences";

const server_writes: UserPreferences[] = [];
const state: {
  locked: boolean;
  cached: Partial<UserPreferences> | null;
} = { locked: true, cached: null };

vi.mock("@/services/api/preferences", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/api/preferences")>();

  return {
    ...actual,
    get_preferences: vi.fn(async () =>
      state.locked
        ? {
            data: actual.DEFAULT_PREFERENCES,
            loaded_from_server: false,
            preferences_locked: true,
          }
        : { data: actual.DEFAULT_PREFERENCES, loaded_from_server: true },
    ),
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
    get_cached_preferences: vi.fn(() =>
      state.cached
        ? { ...actual.DEFAULT_PREFERENCES, ...state.cached }
        : null,
    ),
    cache_sidebar_state: vi.fn(),
    get_cached_sidebar_state: vi.fn(() => false),
    sync_quiet_hours_to_server: vi.fn(),
    save_dev_mode: vi.fn(),
  };
});

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    vault: { identity_key: "identity-key" },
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

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "identity-key" }),
  on_vault_cleared: () => () => {},
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

type Captured = ReturnType<typeof use_preferences>;

function Capture({ on_render }: { on_render: (c: Captured) => void }) {
  on_render(use_preferences());

  return null;
}

describe("the branding footer when the settings blob cannot be read", () => {
  let container: HTMLDivElement;
  let root: Root;
  let captured: Captured;

  beforeEach(() => {
    vi.useFakeTimers();
    server_writes.length = 0;
    state.locked = true;
    state.cached = null;
    container = document.createElement("div");
    document.body.appendChild(container);
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({ ok: true }) as Response),
    );
  });

  afterEach(() => {
    act(() => root?.unmount());
    container.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  const mount = async () => {
    root = createRoot(container);
    await act(async () => {
      root.render(
        <PreferencesProvider>
          <Capture on_render={(c) => (captured = c)} />
        </PreferencesProvider>,
      );
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(30000);
    });
  };

  it("turns the footer off when nothing readable is available", async () => {
    await mount();

    expect(captured.preferences_locked).toBe(true);
    expect(captured.preferences.show_aster_branding).toBe(false);
  });

  it("never saves the forced footer choice to the server", async () => {
    await mount();

    await act(async () => {
      captured.update_preference("undo_send_seconds", 20, true);
      await vi.advanceTimersByTimeAsync(5000);
    });

    expect(server_writes.length).toBe(0);
  });

  it("keeps the last readable copy when one is cached", async () => {
    state.cached = { show_aster_branding: true };
    await mount();

    expect(captured.preferences.show_aster_branding).toBe(true);
  });

  it("keeps the footer default when the blob is readable", async () => {
    state.locked = false;
    await mount();

    expect(captured.preferences_locked).toBe(false);
    expect(captured.preferences.show_aster_branding).toBe(true);
  });
});
