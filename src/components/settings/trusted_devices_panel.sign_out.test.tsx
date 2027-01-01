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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TrustedDevicesPanel } from "./trusted_devices_panel";

const h = vi.hoisted(() => ({
  t: (key: string, values?: Record<string, unknown>) =>
    [key, ...Object.values(values ?? {})].join(" "),
  revoke_session: vi.fn(),
  revoke_all_sessions: vi.fn(),
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({
    limits: { plan_code: "star" },
    is_loading: false,
    load_failed: false,
    refresh: vi.fn(),
  }),
}));

vi.mock("@/components/settings/hooks/use_settings_prefetch", () => ({
  use_settings_panel_data: () => ({
    data: { data: { devices: [] } },
    error: null,
    is_loading: false,
    revalidate: vi.fn(),
  }),
}));

vi.mock("@/services/api/devices", () => ({ revoke_device: vi.fn() }));

vi.mock("@/services/api/sessions", () => ({
  list_sessions: async () => ({
    data: {
      sessions: ["s1", "s2"].map((id) => ({
        id,
        device_type: "desktop",
        browser: `Browser ${id}`,
        os: "Linux",
        last_active: new Date().toISOString(),
        created_at: new Date().toISOString(),
        is_current: id === "s1",
      })),
      current_session_id: "s1",
    },
  }),
  revoke_session: h.revoke_session,
  revoke_all_sessions: h.revoke_all_sessions,
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
  dismiss_toast: vi.fn(),
}));

vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    on_confirm,
  }: {
    is_open: boolean;
    on_confirm: () => void;
  }) =>
    is_open ? (
      <button data-testid="confirm" onClick={on_confirm}>
        confirm
      </button>
    ) : null,
}));

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

async function press(button: HTMLButtonElement | null | undefined) {
  expect(button).toBeTruthy();
  await act(async () => button!.click());
}

async function confirm() {
  await press(
    container.querySelector<HTMLButtonElement>('[data-testid="confirm"]'),
  );
}

describe("signing out sessions", () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    container = document.createElement("div");
    document.body.append(container);
    root = createRoot(container);
    await act(async () => root.render(<TrustedDevicesPanel />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("keeps the reason on screen when one session stays signed in", async () => {
    h.revoke_session.mockResolvedValue({ error: "Sign-out failed." });
    await press(
      container.querySelector<HTMLButtonElement>(
        'button[aria-label="settings.sign_out"]',
      ),
    );
    await confirm();

    expect(h.revoke_session).toHaveBeenCalled();
    expect(container.textContent).toContain("Sign-out failed.");
    expect(container.textContent).toContain("Browser s2");
  });

  it("keeps the reason on screen when the other sessions stay signed in", async () => {
    h.revoke_all_sessions.mockResolvedValue({ error: "Sign-out failed." });
    await press(
      Array.from(container.querySelectorAll("button")).find((node) =>
        node.textContent?.includes("settings.sign_out_all_other"),
      ),
    );
    await confirm();

    expect(h.revoke_all_sessions).toHaveBeenCalled();
    expect(container.textContent).toContain("Sign-out failed.");
  });
});
