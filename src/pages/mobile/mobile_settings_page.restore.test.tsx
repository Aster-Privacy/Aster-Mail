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
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const devices = vi.hoisted(() => ({ list_devices: vi.fn() }));
const anchors = vi.hoisted(() => ({
  consume_pending_settings_anchor: vi.fn(),
  scroll_to_settings_anchor: vi.fn(),
  show_settings_element: vi.fn(),
}));
const errors = vi.hoisted(() => ({ ignore_error: vi.fn() }));

vi.mock("@/services/api/devices", () => devices);
vi.mock("@/lib/settings_anchor", () => anchors);
vi.mock("@/lib/ignore_error", () => errors);
vi.mock("@/services/api/preferences", () => ({
  get_dev_mode: vi.fn(async () => ({ data: null })),
}));
vi.mock("@/services/api/family", () => ({
  refresh_family_plan_flag: vi.fn(),
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => null,
}));
vi.mock("@/stores/screener_store", () => {
  const state = { availability: "unavailable" };

  return {
    load_screener: vi.fn(async () => undefined),
    screener_subscription: [() => () => undefined, () => state, () => state],
  };
});
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/lib/primary_identity", () => ({
  use_primary_identity: () => ({ email: "sam@aster.me", name: "Sam" }),
}));
vi.mock("@/hooks/use_referral_summary", () => ({
  use_referral_summary: () => ({ referral_info: null }),
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: null }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({
    user: { email: "sam@aster.me" },
    logout: vi.fn(),
    current_account_id: "a1",
  }),
}));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));
vi.mock("@/components/settings/settings_save_indicator", () => ({
  SettingsSaveIndicatorInline: () => null,
}));
vi.mock("./settings/about_section", () => ({
  AboutSection: () => <div data-testid="about_page" />,
}));
vi.mock("./settings/phone_pages", () => ({
  PHONE_SETTINGS_PAGES: {
    aliases: { title: "aliases", render: () => null },
    domains: { title: "domains", render: () => null },
  },
}));
vi.mock("./settings/phone_page", () => ({
  PhoneSettingsPage: ({ section }: { section: string }) => (
    <div data-section={section} />
  ),
}));
vi.mock("./settings/settings_page_rows", async () => {
  const { createContext } = await import("react");

  return {
    OpenSettingsSectionContext: createContext(() => undefined),
    SettingsListPageSection: () => null,
    SettingsPageRows: () => null,
  };
});
vi.mock("./settings/mobile_settings_search", () => ({
  MobileSettingsSearch: () => null,
  is_settings_search_active: () => false,
}));

import MobileSettingsPage from "./mobile_settings_page";

let container: HTMLDivElement;
let root: Root;

const render_page = async (path = "/settings") => {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<MobileSettingsPage />} path="/settings/:section?" />
        </Routes>
      </MemoryRouter>,
    );
  });
};

const about_page = () => container.querySelector('[data-testid="about_page"]');

beforeEach(() => {
  devices.list_devices.mockReset().mockResolvedValue({ data: { devices: [] } });
  anchors.consume_pending_settings_anchor.mockReset().mockReturnValue(null);
  anchors.scroll_to_settings_anchor.mockReset();
  errors.ignore_error.mockReset();
  window.history.replaceState(null, "");
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  window.history.replaceState(null, "");
});

describe("phone settings page", () => {
  it("reopens the same page after a refresh without a new history entry", async () => {
    window.history.replaceState({ settings_section: "about" }, "");
    const entries = window.history.length;

    await render_page();

    expect(about_page()).not.toBeNull();
    expect(window.history.length).toBe(entries);
  });

  it("starts on the settings list when nothing was open", async () => {
    await render_page();

    expect(about_page()).toBeNull();
    expect(anchors.scroll_to_settings_anchor).not.toHaveBeenCalled();
  });

  it("scrolls to the requested place once the page is open", async () => {
    window.history.replaceState({ settings_section: "about" }, "");
    anchors.consume_pending_settings_anchor.mockReturnValueOnce("sec-2fa");

    await render_page();

    expect(anchors.scroll_to_settings_anchor).toHaveBeenCalledWith(
      "sec-2fa",
      true,
    );
  });

  it.each([
    ["/settings/aliases?domain_order=abc", "domains"],
    ["/settings/aliases?domain_order=abc&cancelled=1", "domains"],
    ["/settings/aliases", "aliases"],
  ])("opens the right page for %s", async (path, section) => {
    await render_page(path);

    expect(
      container.querySelector<HTMLElement>("[data-section]")?.dataset.section,
    ).toBe(section);
  });

  it("handles a failed device check", async () => {
    devices.list_devices.mockRejectedValue(new Error("offline"));

    await render_page();

    expect(errors.ignore_error).toHaveBeenCalledWith(
      "pages/mobile/mobile_settings_page:load_devices",
      expect.any(Error),
    );
  });
});
