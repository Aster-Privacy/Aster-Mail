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

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({ compose: {} as Record<string, unknown> }));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/compose/use_compose", () => ({
  use_compose: () => mocks.compose,
}));
vi.mock("./mobile_compose_helpers", () => ({
  MobileSenderIcon: () => null,
  format_expiry_relative: () => "expiry-label",
}));
vi.mock("./use_mobile_compose_images", () => ({
  use_mobile_compose_images: () => ({
    image_input_ref: { current: null },
    handle_image_select: vi.fn(),
    handle_paste_with_images: vi.fn(),
  }),
}));
vi.mock("./mobile_compose_recipients", () => ({
  MobileRecipientRow: () => null,
}));
vi.mock("./mobile_compose_bottom_sheets", () => ({
  MobileSenderSheet: () => null,
  MobileScheduleSheet: () => null,
  MobileExpirationSheet: () => null,
  MobileGhostSheet: () => null,
}));
vi.mock("@/components/compose/compose_attachments", () => ({
  ComposeTotalSizeRow: () => null,
}));
vi.mock("@/components/compose/image_resize_overlay", () => ({
  ImageResizeOverlay: () => null,
}));
vi.mock("@/components/modals/confirmation_modal", () => ({
  ConfirmationModal: () => null,
}));
vi.mock("@/components/modals/reply_from_mismatch_modal", () => ({
  ReplyFromMismatchModal: () => null,
}));
vi.mock("@/components/mobile/mobile_header", () => ({
  MobileHeader: () => null,
}));
vi.mock("@/components/common/sending_limited_tip", () => ({
  SendingLimitedTip: () => null,
}));
vi.mock("@/components/compose/recipient_identity_notice", () => ({
  RecipientIdentityNotice: () => null,
}));
vi.mock("@/components/compose/compose_shared", () => ({
  is_valid_email: () => true,
}));
vi.mock("@/components/compose/expiry_plan_gate", () => ({
  EXPIRATION_FEATURE: "expiration",
  PASSWORD_FEATURE: "password",
  prompt_expiry_upgrade: vi.fn(),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/hooks/use_compose_spellcheck", () => ({
  use_compose_spellcheck: () => true,
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/hooks/use_compose_readable_color", () => ({
  use_compose_readable_color: vi.fn(),
}));
vi.mock("@/hooks/use_compose_image_hydration", () => ({
  use_compose_image_hydration: vi.fn(),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {},
    update_preference: vi.fn(),
    save_now: vi.fn(),
  }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/native/biometric_auth", () => ({ authenticate_biometric: vi.fn() }));
vi.mock("@/native/haptic_feedback", () => ({
  haptic_impact: vi.fn(),
  haptic_send_success: vi.fn(),
  haptic_error: vi.fn(),
}));

import MobileComposePage from "./mobile_compose_page";

let container: HTMLDivElement;
let root: Root;

async function open(options: {
  expires_at?: Date;
  expiry_password?: string;
  pgp_override?: boolean;
  draft_status?: string;
  is_loading_attachments?: boolean;
}) {
  mocks.compose = {
    recipients: { to: [], cc: [], bcc: [] },
    inputs: { to: "", cc: "", bcc: "" },
    contacts: [],
    sender_options: [],
    attachments: [],
    is_loading_attachments: options.is_loading_attachments ?? false,
    subject: "",
    message: "",
    scheduled_time: null,
    expires_at: options.expires_at ?? null,
    expiry_password: options.expiry_password ?? null,
    pgp_override: options.pgp_override ?? null,
    draft_status: options.draft_status ?? "idle",
    toggle_pgp: vi.fn(),
    set_expires_at: vi.fn(),
    set_expiry_password: vi.fn(),
    set_subject: vi.fn(),
    handle_close: vi.fn(),
    handle_editor_input: vi.fn(),
    handle_file_select: vi.fn(),
    ghost_mode: { is_ghost_enabled: false, is_creating: false },
    message_textarea_ref: { current: null },
    file_input_ref: { current: null },
  };
  await act(async () => {
    root.render(<MobileComposePage on_close={vi.fn()} />);
  });
}

function clear_button() {
  return container.querySelector<HTMLButtonElement>(
    'button[aria-label="common.clear"]',
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("files that are still being read on the mobile compose page", () => {
  it("says so until they are ready", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    try {
      await open({ is_loading_attachments: true });
      expect(container.textContent).not.toContain("common.loading");

      await act(async () => {
        vi.advanceTimersByTime(300);
      });
      expect(container.textContent).toContain("common.loading");

      await open({});
      await act(async () => {
        vi.advanceTimersByTime(500);
      });
      expect(container.textContent).not.toContain("common.loading");
    } finally {
      vi.useRealTimers();
    }
  });

  it("shows nothing for a file that is read right away", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
    try {
      await open({ is_loading_attachments: true });
      await act(async () => {
        vi.advanceTimersByTime(50);
      });
      await open({});
      await act(async () => {
        vi.advanceTimersByTime(500);
      });
      expect(container.textContent).not.toContain("common.loading");
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("the message options chip on the mobile compose page", () => {
  it("shows a password that has no expiry, and clears it", async () => {
    await open({ expiry_password: "swordfish-4821" });

    expect(container.textContent).toContain("common.password_protected");
    expect(container.textContent).not.toContain("swordfish-4821");

    await act(async () => clear_button()?.click());

    expect(mocks.compose.set_expiry_password).toHaveBeenCalledWith(null);
    expect(mocks.compose.set_expires_at).toHaveBeenCalledWith(null);
  });

  it("shows the expiry when there is one", async () => {
    await open({
      expires_at: new Date("2027-03-01T10:00:00.000Z"),
      expiry_password: "swordfish-4821",
    });

    expect(container.textContent).toContain("expiry-label");
    expect(container.textContent).not.toContain("common.password_protected");
  });

  it("shows a chosen padlock, and turns it off", async () => {
    await open({ pgp_override: true });

    expect(container.textContent).toContain("settings.encryption");
    expect(mocks.compose.toggle_pgp).not.toHaveBeenCalled();

    await act(async () => clear_button()?.click());

    expect(mocks.compose.toggle_pgp).toHaveBeenCalledTimes(1);
  });

  it("is absent without either", async () => {
    await open({});

    expect(clear_button()).toBeNull();
  });
});

describe("the draft status on the mobile compose page", () => {
  it("says when a draft didn't save", async () => {
    await open({ draft_status: "error" });

    expect(container.querySelector('[role="status"]')?.textContent).toBe(
      "common.save_failed",
    );
  });

  it("shows no failure while the draft is saved", async () => {
    await open({ draft_status: "saved" });

    expect(container.textContent).toContain("mail.saved");
    expect(container.textContent).not.toContain("common.save_failed");
  });
});
