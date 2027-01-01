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

const save_mock = vi.fn();
const derive_mock = vi.fn();

const stable = vi.hoisted(() => ({
  i18n: { t: (key: string) => key },
  auth: {
    user: { email: "robin@aster.cx", username: "robin" },
    update_user: async () => undefined,
    vault: { identity_key: "identity" },
  },
  preferences: {
    preferences: { profile_color: "#123456" },
    update_preference: () => undefined,
    reset_to_defaults: () => undefined,
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => stable.i18n,
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => stable.auth,
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => stable.preferences,
}));

vi.mock("@/services/api/user", () => ({
  update_display_name: vi.fn(),
  update_profile_color: vi.fn(),
  fetch_my_badges: vi.fn(async () => ({ data: [] })),
  fetch_badge_preferences: vi.fn(async () => ({
    data: {
      active_badge_slug: null,
      show_badge_profile: false,
      show_badge_signature: false,
      show_badge_ring: false,
    },
  })),
  update_badge_preferences: vi.fn(),
}));

vi.mock("@/services/api/auth", () => ({
  get_inactivity_settings: vi.fn(async () => ({
    data: { inactivity_window_months: 24 },
  })),
  set_inactivity_settings: vi.fn(),
}));

vi.mock("@/services/api/primary_address", () => ({
  load_primary_address_eligibility: vi.fn(async () => ({
    data: { current_address: "robin@aster.cx", eligible: true },
  })),
  primary_address_eligibility_failed: () => false,
  can_open_address_change: vi.fn(() => true),
  has_free_address_move: () => true,
  PRIMARY_ADDRESS_FEATURE_KEY: "primary_address",
}));

vi.mock("@/components/settings/display_address_setting", () => ({
  DisplayAddressSetting: () => null,
}));
vi.mock("@/components/settings/change_primary_address_modal", () => ({
  ChangePrimaryAddressModal: ({
    is_open,
    eligibility,
  }: {
    is_open: boolean;
    eligibility: { current_address: string };
  }) => {
    const address = eligibility.current_address.toLowerCase();

    return is_open ? (
      <div data-address={address} data-testid="address-change-modal" />
    ) : null;
  },
}));

vi.mock("@/services/api/recovery_email", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/recovery_email")>()),
  get_recovery_email: vi.fn(async () => ({
    data: {
      email: null,
      verified: false,
      exists: false,
      step_up_required: false,
    },
  })),
  save_recovery_email: (...args: unknown[]) => save_mock(...args),
  resend_recovery_verification: vi.fn(),
  remove_recovery_email: vi.fn(),
}));

vi.mock("@/services/api/step_up", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/step_up")>()),
  derive_step_up_credentials: (password: string, code?: string) =>
    derive_mock(password, code),
  fetch_step_up_requirements: vi.fn(async () => ({ totp_required: false })),
}));

vi.mock("@/services/api/webauthn", () => ({
  list_hardware_keys: vi.fn(async () => ({ data: { keys: [] } })),
  perform_step_up_webauthn_assertion: vi.fn(),
}));

vi.mock("@/services/guard/sign_action", () => ({
  build_step_up_proof: vi.fn(),
  passkey_step_up_proof: vi.fn(),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null, is_feature_locked: () => true }),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/components/ui/modal", () => ({
  Modal: ({ is_open, children }: { is_open: boolean; children?: unknown }) =>
    is_open ? <div data-testid="modal">{children as never}</div> : null,
  ModalHeader: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalTitle: ({ children }: { children?: unknown }) => (
    <h2>{children as never}</h2>
  ),
  ModalDescription: ({ children }: { children?: unknown }) => (
    <p>{children as never}</p>
  ),
  ModalBody: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
  ModalFooter: ({ children }: { children?: unknown }) => (
    <div>{children as never}</div>
  ),
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    disabled,
    onClick,
  }: {
    children?: unknown;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button disabled={disabled} onClick={onClick}>
      {children as never}
    </button>
  ),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({
    children,
    disabled,
    onClick,
  }: {
    children?: unknown;
    disabled?: boolean;
    onClick?: () => void;
  }) => (
    <button disabled={disabled} onClick={onClick}>
      {children as never}
    </button>
  ),
}));

import { AccountSection } from "./account_section";
import {
  can_open_address_change,
  load_primary_address_eligibility,
} from "@/services/api/primary_address";
import { save_pending_address_change } from "@/lib/pending_address_change";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

async function wait_until(predicate: () => boolean, timeout = 5000) {
  const start = Date.now();

  while (!predicate()) {
    if (Date.now() - start > timeout) {
      throw new Error(`timed out waiting; content: ${container.textContent}`);
    }

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25));
    });
  }
}

function modal_open(): boolean {
  return (
    container.querySelector('[data-testid="address-change-modal"]') !== null
  );
}

async function settle() {
  for (let i = 0; i < 8; i++) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25));
    });
  }
}

describe("AccountSection reopens an address change waiting for its code", () => {
  beforeEach(() => {
    sessionStorage.clear();
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    sessionStorage.clear();
  });

  it("opens the address change when a code was sent in this tab", async () => {
    await save_pending_address_change({
      current_address: "robin@aster.cx",
      local_part: "robin",
      domain: "aster.me",
      expires_at: new Date(Date.now() + 10 * 60_000).toISOString(),
    });

    await act(async () => {
      root.render(<AccountSection />);
    });

    await wait_until(() => modal_open());
  });

  it("stays closed when no code is waiting", async () => {
    await act(async () => {
      root.render(<AccountSection />);
    });
    await settle();

    expect(modal_open()).toBe(false);
  });

  it("stays closed when the waiting code belongs to another address", async () => {
    await save_pending_address_change({
      current_address: "someone@aster.cx",
      local_part: "robin",
      domain: "aster.me",
      expires_at: new Date(Date.now() + 10 * 60_000).toISOString(),
    });

    await act(async () => {
      root.render(<AccountSection />);
    });
    await settle();

    expect(modal_open()).toBe(false);
  });

  it("shows the page when the server leaves out the current address", async () => {
    vi.mocked(load_primary_address_eligibility).mockResolvedValueOnce({
      data: {},
    } as never);

    await act(async () => {
      root.render(<AccountSection />);
    });
    await settle();

    expect(container.textContent).toContain("settings.display_name");
    expect(modal_open()).toBe(false);
  });

  it("offers the change behind an upgrade when the check fails", async () => {
    vi.mocked(load_primary_address_eligibility).mockResolvedValueOnce({
      data: undefined,
      code: "NETWORK_ERROR",
    } as never);
    vi.mocked(can_open_address_change).mockReturnValue(false);

    await act(async () => {
      root.render(<AccountSection />);
    });
    await settle();

    const trigger = container.querySelector<HTMLButtonElement>(
      'button[aria-haspopup="menu"]',
    );

    trigger?.focus();
    await act(async () => {
      trigger?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
      );
    });
    await settle();

    const option = Array.from(
      document.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    ).find((item) => item.textContent?.includes("settings.change_address"));

    expect(option).toBeTruthy();
    expect(option?.hasAttribute("data-disabled")).toBe(false);
    expect(document.body.textContent).toContain(
      "settings.address_change_locked_plan",
    );
    vi.mocked(can_open_address_change).mockReturnValue(true);
  });
});
