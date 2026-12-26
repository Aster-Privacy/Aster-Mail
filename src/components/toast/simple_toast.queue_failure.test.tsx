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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const show_ui_toast = vi.hoisted(() => vi.fn((..._args: unknown[]) => "id"));

vi.mock("@aster/ui", () => ({
  SimpleToast: () => null,
  show_toast: show_ui_toast,
  dismiss_toast: vi.fn(),
  set_toast_min_duration: vi.fn(),
  TOAST_DURATION_DEFAULT_MS: 4000,
  TOAST_DURATION_BILLING_MS: 8000,
}));

vi.mock("@/lib/i18n", () => ({
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/components/toast/toast_position", () => ({
  use_toast_position: () => ({ layout: {}, y_offset: 0 }),
}));

vi.mock("@/components/toast/toast_offset", () => ({
  stack_clear_of_action_toast: (layout: unknown) => layout,
  use_action_toast_box: () => null,
  use_loading_toast_box: () => null,
}));

vi.mock("@/services/iconic_sounds", () => ({ play_iconic_sound: vi.fn() }));

vi.mock("@/services/sending_state", () => ({
  announce_sending_limited: vi.fn(),
  is_sending_limited_text: (text: string) => text === "limited",
}));

import { SimpleToast } from "./simple_toast";

let root: Root;

function report(detail: Record<string, unknown>) {
  act(() => {
    window.dispatchEvent(new CustomEvent("offline-queue-failure", { detail }));
  });
}

beforeEach(() => {
  show_ui_toast.mockClear();
  root = createRoot(document.createElement("div"));
  act(() => root.render(<SimpleToast />));
});

afterEach(() => {
  act(() => root.unmount());
});

describe("offline queue failure toast", () => {
  it("shows why a message wasn't sent and offers to retry", () => {
    report({ action: { type: "send_email" }, reason: "Reason text." });

    expect(show_ui_toast).toHaveBeenCalledTimes(1);
    expect(show_ui_toast.mock.calls[0][0]).toBe(
      "common.offline_send_failed Reason text.",
    );
    expect(show_ui_toast.mock.calls[0][3]).toMatchObject({
      label: "common.retry",
    });
  });

  it("points to Drafts in one text that stays up, without a retry", () => {
    report({
      action: { type: "send_email" },
      reason: "Reason text.",
      in_drafts: true,
    });

    expect(show_ui_toast).toHaveBeenCalledTimes(1);
    expect(show_ui_toast.mock.calls[0][0]).toBe(
      "common.offline_send_failed common.offline_send_in_drafts",
    );
    expect(show_ui_toast.mock.calls[0][2]).toBe(15 * 60_000);
    expect(show_ui_toast.mock.calls[0][3]).toBeUndefined();
  });

  it("explains a passed expiration time for a message back in Drafts", () => {
    report({
      action: { type: "send_email" },
      reason: "Reason text.",
      in_drafts: true,
      code: "expiry_passed",
    });

    expect(show_ui_toast).toHaveBeenCalledTimes(1);
    expect(show_ui_toast.mock.calls[0][0]).toBe(
      "common.offline_send_failed common.offline_send_expired_in_drafts",
    );
    expect(show_ui_toast.mock.calls[0][3]).toBeUndefined();
  });

  it("keeps the general text without a reason", () => {
    report({ action: { type: "send_email" } });
    report({ action: { type: "send_email" }, reason: "limited" });
    report({ action: { type: "star" }, reason: "Reason text." });

    expect(show_ui_toast.mock.calls.map((call) => call[0])).toEqual([
      "common.offline_send_failed",
      "common.offline_send_failed",
      "common.offline_change_failed",
    ]);
  });
});
