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

import { LoginAlertsSessionsGroup } from "./two_factor_section";

import { en } from "@/lib/i18n/translations/en";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string) => {
      const [namespace, name] = key.split(".");
      const source = en as unknown as Record<string, Record<string, string>>;

      return source[namespace]?.[name] ?? key;
    },
  }),
}));
vi.mock("@/components/settings/security/totp_inline_setup", () => ({
  TotpInlineSetup: () => null,
}));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("recent sign-ins", () => {
  it.each([
    ["desktop", "OFFICE", "Desktop - OFFICE"],
    ["bridge", "OFFICE (CLI)", "Bridge - OFFICE (CLI)"],
    ["mobile", "Pixel", "Mobile - Pixel"],
    ["Windows PC", "Firefox", "Windows PC - Firefox"],
    ["iPhone", "Safari", "iPhone - Safari"],
    ["", "Firefox", "Unknown - Firefox"],
  ])("shows %s with %s as %s", async (device_type, browser, expected) => {
    await act(async () => {
      root.render(
        <LoginAlertsSessionsGroup
          login_alerts_enabled
          login_alerts_loaded
          login_alerts_failed={false}
          login_events={[
            {
              id: "1",
              device_type,
              browser,
              location: null,
              created_at: "2026-12-01T00:00:00Z",
            },
          ]}
          login_events_failed={false}
          login_events_loading={false}
          on_login_alerts_toggle={() => {}}
          on_reload_login_alerts={() => {}}
          on_reload_login_events={() => {}}
          on_timeout_change={() => {}}
          on_timeout_toggle={() => {}}
          session_timeout_enabled={false}
          session_timeout_minutes={30}
          timeout_description=""
        />,
      );
    });

    expect(container.textContent).toContain(expected);
  });
});
