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
import type { Session } from "@/services/api/sessions";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, params?: Record<string, unknown>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: ({
    is_open,
    message,
  }: {
    is_open: boolean;
    message: string;
  }) => (is_open ? <p data-testid="confirm">{message}</p> : null),
}));

import { SessionSection } from "./session_section";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("SessionSection", () => {
  it("names the device it signs out", () => {
    const session = {
      id: "session-2",
      browser: "Firefox",
      os: "Windows",
      city: null,
      country: null,
      created_at: "2026-03-04T09:00:00.000Z",
      last_active: "2026-03-04T09:00:00.000Z",
      is_current: false,
    } as unknown as Session;

    act(() =>
      root.render(
        <SessionSection
          logout_others_loading={false}
          logout_others_result={null}
          on_revoke_all_sessions={vi.fn()}
          on_revoke_session={vi.fn()}
          sessions={[session]}
          sessions_error={null}
          sessions_loading={false}
        />,
      ),
    );

    for (const button of Array.from(container.querySelectorAll("button"))) {
      if (container.querySelector('[data-testid="confirm"]')) break;
      act(() => button.click());
    }

    const message = container.querySelector(
      '[data-testid="confirm"]',
    )?.textContent;

    expect(message).toContain("settings.sign_out_device_confirm");
    expect(message).toContain("Firefox");
    expect(message).toContain("Windows");
  });
});
