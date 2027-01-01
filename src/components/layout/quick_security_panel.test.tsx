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

import { QuickSecurityPanel } from "./quick_security_panel";

import { get_panel_inset } from "@/hooks/use_panel_inset";
import { format_key_fingerprint } from "@/hooks/use_security_overview";

const totp_status = vi.fn();
const hardware_keys = vi.fn();
const login_alerts = vi.fn();
const recovery_email = vi.fn();
const recovery_methods = vi.fn();
const codes_status = vi.fn();
const identity_key_status = vi.fn();
const guard_status = vi.fn();
const request_guard_setup = vi.fn();
const update_preference = vi.fn();

let preferences = {
  block_tracking_pixels: false,
  block_remote_images: false,
  strip_exif_on_compose: false,
};

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences, update_preference }),
}));

vi.mock("@/lib/overlay_layer_stack", () => ({
  use_escape_layer: () => {},
}));

vi.mock("@/services/api/totp", () => ({
  get_totp_status: () => totp_status(),
}));

vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: () => hardware_keys(),
}));

vi.mock("@/services/api/auth", () => ({
  get_login_alerts_status: () => login_alerts(),
}));

vi.mock("@/services/api/recovery", () => ({
  get_recovery_methods: () => recovery_methods(),
  get_codes_status: () => codes_status(),
}));

vi.mock("@/services/api/recovery_email", () => ({
  get_recovery_email: () => recovery_email(),
}));

vi.mock("@/services/api/sessions", () => ({
  list_sessions: () => Promise.resolve({ data: { sessions: [{ id: "a" }] } }),
}));

vi.mock("@/services/api/trusted_devices", () => ({
  list_trusted_devices: () => Promise.resolve({ data: { devices: [] } }),
}));

vi.mock("@/services/api/vanguard", () => ({
  get_vanguard_status: () => Promise.resolve({ data: { enabled: true } }),
}));

vi.mock("@/services/api/lockdown", () => ({
  get_lockdown_status: () => Promise.resolve({ data: { enabled: false } }),
}));

vi.mock("@/services/api/key_rotation", () => ({
  get_identity_key_status: () => identity_key_status(),
}));

let alias_counts = { count: 3, max: 10 };

vi.mock("@/services/api/aliases", () => ({
  get_alias_counts: () => Promise.resolve({ data: alias_counts }),
}));

let alias_cache: {
  id: string;
  full_address: string;
  is_enabled: boolean;
}[] = [];

vi.mock("@/services/api/guard", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/guard")>()),
  get_guard_status: () => guard_status(),
}));

vi.mock("@/services/guard/guard_setup_request", () => ({
  request_guard_setup: () => request_guard_setup(),
}));

vi.mock("@/hooks/use_sidebar_aliases", () => ({
  subscribe_aliases: () => () => {},
  get_cached_aliases: () => alias_cache,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ id: "vault" }),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function guard_body(switches: number, held_off: boolean) {
  return {
    switches,
    hold_scopes: 0,
    version: 1,
    enrolled_at: "2026-11-01T10:00:00Z",
    recovery_wait_effective: false,
    paused_until: null,
    has_rescue_code: true,
    this_device: null,
    devices: [],
    pending_changes: held_off
      ? [
          {
            id: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
            kind: "guard_switches_off",
            apply_after: "2026-11-18T10:00:00Z",
            created_at: "2026-11-15T10:00:00Z",
          },
        ]
      : [],
  };
}

describe("quick security panel", () => {
  let container: HTMLDivElement;
  let root: Root;

  const render_panel = async (is_open = true) => {
    await act(async () => {
      root.render(<QuickSecurityPanel is_open={is_open} on_close={() => {}} />);
    });
  };

  beforeEach(() => {
    preferences = {
      block_tracking_pixels: false,
      block_remote_images: false,
      strip_exif_on_compose: false,
    };
    totp_status.mockResolvedValue({ data: { enabled: false } });
    hardware_keys.mockResolvedValue({ data: { keys: [] } });
    login_alerts.mockResolvedValue({ data: { enabled: false } });
    recovery_email.mockResolvedValue({ data: { verified: false } });
    recovery_methods.mockResolvedValue({
      data: {
        has_phrase: false,
        has_codes: false,
        codes_remaining: 0,
        recovery_email_set: false,
        recovery_email_verified: false,
        inactive_key_sets: 0,
      },
    });
    codes_status.mockResolvedValue({ data: null });
    identity_key_status.mockResolvedValue({
      data: { key_fingerprint: "ab:cd:ef:12:34:56:78:9a" },
    });
    guard_status.mockResolvedValue({ error: "not found", status: 404 });
    alias_cache = [];
    alias_counts = { count: 3, max: 10 };
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.clearAllMocks();
  });

  it("fetches nothing while it stays closed", async () => {
    await render_panel(false);

    expect(totp_status).not.toHaveBeenCalled();
    expect(container.querySelector("aside")?.className).toContain("hidden");
  });

  it("lists every unmet criterion as a recommended action", async () => {
    await render_panel();

    const pending = container.querySelectorAll(
      "ul:first-of-type > li > button",
    );

    expect(pending).toHaveLength(8);
    expect(container.textContent).toContain(
      "settings.security_center_recommended",
    );
    expect(container.textContent).toContain(
      "settings.security_center_protection_score",
    );
  });

  it("turns on a one-tap protection without leaving the panel", async () => {
    await render_panel();

    const row = Array.from(container.querySelectorAll("ul button")).find(
      (button) => button.textContent?.includes("settings.block_spy_pixels"),
    ) as HTMLButtonElement;

    expect(row.textContent).toContain("auth.turn_on");
    act(() => row.click());
    expect(update_preference).toHaveBeenCalledWith(
      "block_tracking_pixels",
      true,
      true,
    );
  });

  it("moves a met criterion into the protected list", async () => {
    totp_status.mockResolvedValue({ data: { enabled: true } });
    preferences = {
      block_tracking_pixels: true,
      block_remote_images: true,
      strip_exif_on_compose: true,
    };
    await render_panel();

    const lists = container.querySelectorAll("ul");

    expect(lists).toHaveLength(2);
    expect(lists[0].querySelectorAll("li")).toHaveLength(4);
    expect(lists[1].querySelectorAll("li")).toHaveLength(4);
  });

  it("counts a security key as the second factor without an authenticator app", async () => {
    hardware_keys.mockResolvedValue({
      data: { keys: [{ id: "key-1", is_passkey: false }] },
    });
    await render_panel();

    const lists = container.querySelectorAll("ul");
    const pending = Array.from(lists[0].querySelectorAll("li")).map(
      (item) => item.textContent,
    );
    const protected_items = Array.from(lists[1].querySelectorAll("li")).map(
      (item) => item.textContent,
    );

    expect(pending.join(" ")).not.toContain("settings.two_factor_auth");
    expect(protected_items.join(" ")).toContain(
      "settings.criterion_two_factor",
    );
    expect(protected_items.join(" ")).toContain("settings.criterion_passkey");
    expect(container.textContent).toContain("25%");
  });

  it("adds an Aster Guard item that opens setup when it is off", async () => {
    guard_status.mockResolvedValue({ data: guard_body(0, false) });
    await render_panel();

    const pending = container.querySelectorAll("ul")[0];
    const row = Array.from(pending.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("guard.criterion_guard"),
    );

    expect(pending.querySelectorAll("li")).toHaveLength(9);
    expect(row).toBeTruthy();
    act(() => row!.click());
    expect(request_guard_setup).toHaveBeenCalledTimes(1);
  });

  it("counts Aster Guard as protected with the second factor weight", async () => {
    guard_status.mockResolvedValue({ data: guard_body(1, false) });
    await render_panel();

    const protected_items = container.querySelectorAll("ul")[1];

    expect(protected_items.textContent).toContain("guard.criterion_guard");
    expect(container.textContent).toContain("11%");
  });

  it("shows a held switch-off as turning off and still protected", async () => {
    guard_status.mockResolvedValue({ data: guard_body(1, true) });
    await render_panel();

    const protected_items = container.querySelectorAll("ul")[1];

    expect(protected_items.textContent).toContain(
      "guard.criterion_guard_turning_off",
    );
    expect(container.textContent).toContain("11%");
  });

  it("previews enabled aliases first and counts the remainder", async () => {
    alias_cache = [
      { id: "1", full_address: "archive@aster.cx", is_enabled: false },
      { id: "2", full_address: "shop@aster.cx", is_enabled: true },
      { id: "3", full_address: "news@aster.cx", is_enabled: true },
      { id: "4", full_address: "games@aster.cx", is_enabled: true },
      { id: "5", full_address: "travel@aster.cx", is_enabled: true },
      { id: "6", full_address: "work@aster.cx", is_enabled: true },
    ];
    await render_panel();

    const rows = Array.from(container.querySelectorAll("ul")).find((list) =>
      list.textContent?.includes("@aster.cx"),
    );

    expect(rows).toBeTruthy();
    expect(
      Array.from(rows!.querySelectorAll("li")).map((li) => li.textContent),
    ).toEqual([
      "games@aster.cx",
      "news@aster.cx",
      "shop@aster.cx",
      "travel@aster.cx",
    ]);
    expect(container.textContent).toContain("common.n_more");
  });

  it("hides the alias preview when there are no aliases", async () => {
    await render_panel();

    expect(container.textContent).not.toContain("@aster.cx");
    expect(container.textContent).not.toContain("common.n_more");
  });

  it("reports a fully protected account with no recommendations", async () => {
    totp_status.mockResolvedValue({ data: { enabled: true } });
    hardware_keys.mockResolvedValue({ data: { keys: [{ id: "key" }] } });
    login_alerts.mockResolvedValue({ data: { enabled: true } });
    recovery_email.mockResolvedValue({ data: { verified: true } });
    recovery_methods.mockResolvedValue({
      data: {
        has_phrase: false,
        has_codes: true,
        codes_remaining: 10,
        recovery_email_set: true,
        recovery_email_verified: true,
        inactive_key_sets: 0,
      },
    });
    codes_status.mockResolvedValue({
      data: {
        created_at: "2026-09-01T00:00:00Z",
        total: 10,
        remaining: 10,
        used: [],
      },
    });
    preferences = {
      block_tracking_pixels: true,
      block_remote_images: true,
      strip_exif_on_compose: true,
    };
    await render_panel();

    expect(container.textContent).toContain(
      "settings.security_center_all_clear",
    );
    expect(container.textContent).toContain(
      "settings.account_protection_strong",
    );
  });

  it("deep-links a criterion into its settings section", async () => {
    const events: unknown[] = [];
    const listener = (event: Event) => {
      events.push((event as CustomEvent).detail);
    };

    window.addEventListener("navigate-settings", listener);
    await render_panel();

    const first = container.querySelector<HTMLButtonElement>(
      "ul:first-of-type > li > button",
    );

    await act(async () => {
      first?.click();
    });
    window.removeEventListener("navigate-settings", listener);

    expect(events).toEqual([{ section: "security", anchor: "sec-2fa" }]);
  });

  it("opens the trusted devices panel inside security settings", async () => {
    const events: unknown[] = [];
    const listener = (event: Event) => {
      events.push((event as CustomEvent).detail);
    };

    window.addEventListener("navigate-settings", listener);
    await render_panel();

    const row = Array.from(
      container.querySelectorAll<HTMLButtonElement>("button"),
    ).find((button) =>
      button.textContent?.includes("settings.trusted_devices"),
    );

    await act(async () => {
      row?.click();
    });
    window.removeEventListener("navigate-settings", listener);

    expect(events).toEqual([{ section: "security", anchor: "sec-devices" }]);
  });

  it("shows our own protection signals alongside the criteria", async () => {
    await render_panel();

    expect(container.textContent).toContain("settings.vanguard_title");
    expect(container.textContent).toContain("settings.lockdown_title");
    expect(container.textContent).toContain("settings_search.active_sessions");
    expect(container.textContent).toContain("settings.trusted_devices");
    expect(container.textContent).toContain("3/10");
    expect(container.textContent).toContain(
      "settings.security_center_encryption_title",
    );
    expect(container.textContent).toContain("3456 789A");
  });

  it("shows the alias count alone on a plan with unlimited aliases", async () => {
    alias_counts = { count: 4, max: -1 };
    await render_panel();

    const aliases_row = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.includes("common.aliases"),
    );

    expect(aliases_row?.textContent).toContain("4");
    expect(container.textContent).not.toContain("-1");
    expect(container.textContent).not.toContain("4/");
  });

  it("hides the encryption section without an identity key fingerprint", async () => {
    identity_key_status.mockResolvedValue({ data: { key_fingerprint: null } });
    await render_panel();

    expect(container.textContent).toContain("settings.vanguard_title");
    expect(container.textContent).not.toContain(
      "settings.security_center_encryption_title",
    );
    expect(container.textContent).not.toContain(
      "settings.security_center_identity_key",
    );
  });

  it("carries no refresh control in the header", async () => {
    await render_panel();

    const header_buttons = container.querySelectorAll(
      "aside > div:first-child > button",
    );

    expect(header_buttons).toHaveLength(1);
    expect(header_buttons[0].getAttribute("aria-label")).toBe("common.close");
  });

  it("writes the panel inset while it is open", async () => {
    await render_panel();

    expect(get_panel_inset()).toBe(0);
  });

  it("offers a retry when a status request returns an error", async () => {
    totp_status.mockResolvedValue({ error: "Internal server error" });
    await render_panel();

    expect(container.textContent).toContain(
      "settings.failed_load_security_status",
    );
  });

  it("offers a retry when a status request fails", async () => {
    totp_status.mockRejectedValue(new Error("offline"));
    await render_panel();

    expect(container.textContent).toContain(
      "settings.failed_load_security_status",
    );
    expect(container.textContent).toContain(
      "settings.security_center_recommended",
    );

    const retry = Array.from(container.querySelectorAll("button")).find(
      (button) =>
        button.textContent?.includes("settings.failed_load_security_status"),
    );

    expect(retry).toBeDefined();

    totp_status.mockResolvedValue({ data: { enabled: true } });
    await act(async () => {
      retry?.click();
    });

    expect(container.textContent).not.toContain(
      "settings.failed_load_security_status",
    );
  });
});

describe("format_key_fingerprint", () => {
  it("returns nothing without a fingerprint", () => {
    expect(format_key_fingerprint(null)).toBe("");
  });

  it("groups the last eight characters of a fingerprint", () => {
    expect(format_key_fingerprint("ab:cd:ef:12:34:56:78:9a")).toBe("3456 789A");
  });

  it("returns a short fingerprint unchanged", () => {
    expect(format_key_fingerprint("ab-cd")).toBe("ABCD");
  });
});
