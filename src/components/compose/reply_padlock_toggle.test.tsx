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
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { build_reply_subject_controls } from "./reply_subject_field";

import { InlineReplyComposer } from "@/components/email/inline_reply_composer";
import { ReplyHeader } from "@/components/modals/reply/reply_header";
import { create_recipient_lock_scope } from "@/services/recipient_lock_state";

const ASTER_ADDRESS = "team@custom-domain.example";
const OUTSIDE_ADDRESS = "bob@example.com";
const RELEASE_LABEL = "common.encryption_on_click_to_turn_off";

const state = vi.hoisted(() => ({
  recipient: "",
  sender_type: "primary" as "primary" | "external",
}));

function use_reply_state() {
  const [pgp_override, set_pgp_override] = useState<boolean | null>(true);
  const [lock_scope] = useState(create_recipient_lock_scope);

  return {
    recipients: { to: [state.recipient], cc: [], bcc: [] },
    inputs: { to: "", cc: "", bcc: "" },
    sender_options: [],
    selected_sender: {
      id: "sender_1",
      type: state.sender_type,
      email: "me@elsewhere.example",
      is_enabled: true,
    } as SenderOption,
    lock_scope,
    pgp_override,
    toggle_pgp: () => set_pgp_override((prev) => (prev ? null : true)),
    subject_value: "Re: Plans",
    is_editing_subject: false,
    set_is_editing_subject: vi.fn(),
    set_edited_subject: vi.fn(),
    reset_subject: vi.fn(),
    subject_override: null,
  };
}

vi.mock("@/components/modals/hooks/use_reply_modal", () => ({
  use_reply_modal: () => use_reply_state(),
}));

vi.mock("@/components/modals/hooks/use_forward_modal", () => ({
  use_forward_modal: () => ({
    recipients: { to: [], cc: [], bcc: [] },
    inputs: { to: "", cc: "", bcc: "" },
    visibility: { cc: false, bcc: false },
    sender_options: [],
  }),
}));

vi.mock("@/components/modals/forward/forward_body", () => ({
  ForwardBody: () => null,
}));

vi.mock("@/components/modals/reply/reply_body", () => ({
  ReplyBody: () => null,
}));

vi.mock("@/components/compose/sender_selector", () => ({
  SenderSelector: () => null,
}));

vi.mock("@/components/compose/recipient_identity_notice", () => ({
  RecipientIdentityNotice: () => null,
}));

vi.mock("@/components/compose/use_forward_as_attachment", () => ({
  use_mail_drop_attach: () => vi.fn(),
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

vi.mock("@/components/common/email_autocomplete", () => ({
  EmailAutocomplete: () => <input />,
}));

vi.mock("@/hooks/use_compose_spellcheck", () => ({
  use_compose_spellcheck: () => true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { show_encryption_indicators: false, encrypt_emails: true },
  }),
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: () => false,
  discover_external_keys_batch: vi.fn(async () => ({ data: [] })),
}));

vi.mock("@/services/recipient_classification", () => ({
  normalize_recipient_address: (email: string) => email.trim().toLowerCase(),
  is_internal_recipient: (email: string) => email === ASTER_ADDRESS,
  use_recipient_classification: () => 0,
  classify_recipients: vi.fn(async () => new Map()),
}));

let container: HTMLDivElement;
let root: Root;

function PopupHeader() {
  const reply = use_reply_state();

  return (
    <ReplyHeader
      dispatch_recipients={vi.fn()}
      handle_close={vi.fn()}
      handle_drag_start={vi.fn()}
      inputs={reply.inputs}
      is_expanded={false}
      is_minimized={false}
      is_sending={false}
      lock_scope={reply.lock_scope}
      on_toggle_pgp={reply.toggle_pgp}
      pgp_override={reply.pgp_override}
      recipients={reply.recipients}
      selected_sender={reply.selected_sender}
      sender_options={[]}
      set_inputs={vi.fn()}
      set_is_expanded={vi.fn()}
      set_is_minimized={vi.fn()}
      set_selected_sender={vi.fn()}
      set_show_bcc={vi.fn()}
      set_show_cc={vi.fn()}
      show_bcc={false}
      show_cc={false}
      subject={build_reply_subject_controls(reply, false)}
    />
  );
}

function InlineComposer() {
  return (
    <InlineReplyComposer
      inline_mode="reply"
      original_body="<p>body</p>"
      original_email_id="mail-1"
      original_subject="Plans"
      original_timestamp="2026-12-08T10:00:00Z"
      recipient_email={state.recipient}
      recipient_name="Sam"
      sender_email={state.recipient}
      sender_name="Sam"
      on_close={vi.fn()}
    />
  );
}

const release = () =>
  container.querySelector<HTMLButtonElement>(
    `button[aria-label="${RELEASE_LABEL}"]`,
  );

async function turn_off_padlock(element: React.ReactElement) {
  await act(async () => root.render(element));

  expect(release()).not.toBeNull();

  await act(async () => release()!.click());

  expect(release()).toBeNull();
}

describe("reply padlock", () => {
  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  describe.each([
    ["primary", OUTSIDE_ADDRESS],
    ["external", ASTER_ADDRESS],
  ] as const)("with the %s sender and %s", (sender_type, recipient) => {
    beforeEach(() => {
      state.sender_type = sender_type;
      state.recipient = recipient;
    });

    it("turns off through the reply header", async () => {
      await turn_off_padlock(<PopupHeader />);
    });

    it("turns off through the inline composer", async () => {
      await turn_off_padlock(<InlineComposer />);
    });
  });
});
