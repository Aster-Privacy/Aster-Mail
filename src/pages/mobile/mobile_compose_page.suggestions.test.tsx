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
import type { DecryptedContact } from "@/types/contacts";

import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const probe = vi.hoisted(() => ({
  recipients: [] as string[],
  added: [] as string[],
  contacts: [] as unknown[],
  recent_recipients: [] as unknown[],
  message_textarea_ref: { current: null },
  file_input_ref: { current: null },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/components/compose/use_compose", () => ({
  use_compose: () => {
    const [recipients, set_recipients] = useState({
      to: [] as string[],
      cc: [] as string[],
      bcc: [] as string[],
    });
    const [inputs, set_inputs] = useState({ to: "", cc: "", bcc: "" });

    probe.recipients = recipients.to;

    return {
      recipients,
      inputs,
      contacts: probe.contacts,
      recent_recipients: probe.recent_recipients,
      add_recipient: (field: "to" | "cc" | "bcc", email: string) => {
        probe.added.push(email);
        set_recipients((prev) =>
          prev[field].includes(email)
            ? prev
            : { ...prev, [field]: [...prev[field], email] },
        );
        set_inputs((prev) => ({ ...prev, [field]: "" }));
      },
      update_input: (field: "to" | "cc" | "bcc", value: string) =>
        set_inputs((prev) => ({ ...prev, [field]: value })),
      remove_recipient: vi.fn(),
      sender_options: [],
      attachments: [],
      subject: "",
      message: "",
      scheduled_time: null,
      expires_at: null,
      expiry_password: null,
      pgp_override: null,
      set_subject: vi.fn(),
      handle_close: vi.fn(),
      handle_editor_input: vi.fn(),
      handle_file_select: vi.fn(),
      ghost_mode: { is_ghost_enabled: false, is_creating: false },
      message_textarea_ref: probe.message_textarea_ref,
      file_input_ref: probe.file_input_ref,
    };
  },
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
vi.mock("@/hooks/use_peer_profile", () => ({ use_peer_profile: () => null }));
vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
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
  is_valid_email: (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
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

const BRIAN: DecryptedContact = {
  id: "c1",
  first_name: "Brian",
  last_name: "Stone",
  emails: ["brian@example.test"],
  is_favorite: false,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

let container: HTMLDivElement;
let root: Root;

function to_input() {
  return container.querySelector<HTMLInputElement>(
    'input[data-compose-tab="to"]',
  )!;
}

async function type_to(value: string) {
  await act(async () => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(to_input(), value);
    to_input().dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function suggestions() {
  return Array.from(
    document.body.querySelectorAll<HTMLButtonElement>('[role="dialog"] button'),
  );
}

beforeEach(async () => {
  probe.added = [];
  probe.contacts = [BRIAN];
  probe.recent_recipients = [
    {
      id: "r1",
      email: "zoe@example.test",
      send_count: 1,
      last_sent_at: "2026-01-01T00:00:00Z",
    },
  ];
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<MobileComposePage on_close={vi.fn()} />);
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("the To field on the mobile compose page", () => {
  it("suggests a contact and adds it once when tapped", async () => {
    await type_to("bri");

    expect(suggestions()).toHaveLength(1);
    expect(suggestions()[0].textContent).toContain("brian@example.test");

    await act(async () => suggestions()[0].click());

    expect(probe.added).toEqual(["brian@example.test"]);
    expect(probe.recipients).toEqual(["brian@example.test"]);
    expect(to_input().value).toBe("");
  });

  it("suggests someone written to recently", async () => {
    await type_to("zo");

    expect(suggestions()).toHaveLength(1);
    expect(suggestions()[0].textContent).toContain("zoe@example.test");
  });

  it("keeps a typed address once when the field loses focus", async () => {
    await type_to("Ana <ana@example.test>");
    await act(async () => {
      to_input().dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      await new Promise((resolve) => setTimeout(resolve, 5));
    });

    expect(probe.recipients).toEqual(["ana@example.test"]);

    await type_to("leo@example.test");
    await act(async () => {
      to_input().dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      await new Promise((resolve) => setTimeout(resolve, 5));
    });

    expect(probe.recipients).toEqual(["ana@example.test", "leo@example.test"]);
  });
});
