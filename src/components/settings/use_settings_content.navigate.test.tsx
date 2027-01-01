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
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { en } from "@/lib/i18n/translations/en";

const stable = vi.hoisted(() => ({ t: (key: string) => key }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: stable.t, language: "en", translations: en }),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ current_account_id: "user-1" }),
}));

vi.mock("@/hooks/use_mail_stats", () => ({
  use_mail_stats: () => ({
    stats: { storage_total_bytes: 0, storage_used_bytes: 0 },
    has_initialized: true,
  }),
  invalidate_mail_stats: () => {},
}));

vi.mock("@/services/api/preferences", async (original) => ({
  ...(await original<object>()),
  get_dev_mode: async () => ({ data: null }),
}));

vi.mock("@/services/api/devices", async (original) => ({
  ...(await original<object>()),
  list_devices: async () => ({ data: { devices: [] } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));

vi.mock("@/components/settings/hooks/use_settings_prefetch", () => ({
  use_settings_prefetch: () => {},
}));

const { use_settings_content } = await import("./use_settings_content");
const { use_settings_tabs } = await import("./use_settings_tabs");
const { consume_settings_tab, request_settings_tab } =
  await import("./settings_content_helpers");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const TABS = ["security", "trusted_devices", "encryption"] as const;

let root: Root | null = null;
let active_tab = "";

function open_security(variant: "page" | "popup") {
  function Probe() {
    use_settings_content({
      section: "security",
      on_section_change: () => {},
      on_close: () => {},
      variant,
    });

    active_tab = use_settings_tabs(TABS, "security").active_tab;

    return null;
  }

  root = createRoot(document.createElement("div"));
  act(() =>
    root!.render(
      <MemoryRouter initialEntries={["/settings/security"]}>
        <Probe />
      </MemoryRouter>,
    ),
  );
}

function navigate_settings(detail: unknown) {
  act(() => {
    window.dispatchEvent(new CustomEvent("navigate-settings", { detail }));
  });
}

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  consume_settings_tab();
});

describe.each(["page", "popup"] as const)(
  "links inside settings shown as a %s",
  (variant) => {
    it("returns to the first tab when the link names no tab", () => {
      open_security(variant);
      act(() => request_settings_tab("encryption"));
      expect(active_tab).toBe("encryption");

      navigate_settings({ section: "security", anchor: "sec-password" });
      expect(active_tab).toBe("security");
    });

    it("opens the tab that the link names", () => {
      open_security(variant);
      navigate_settings("encryption");

      expect(active_tab).toBe("encryption");
    });
  },
);
