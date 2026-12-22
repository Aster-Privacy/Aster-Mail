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

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import {
  ReplySubjectRow,
  build_reply_subject_controls,
} from "./reply_subject_field";

import { InlineReplyComposer } from "@/components/email/inline_reply_composer";
import { ReplyHeader } from "@/components/modals/reply/reply_header";
import { resolve_subject_override } from "@/lib/reply_subject";

const DEFAULT_SUBJECT = "Re: Plans";

function use_subject_state() {
  const [edited, set_edited_subject] = useState<string | null>(null);
  const [is_editing_subject, set_is_editing_subject] = useState(false);

  return {
    subject_value: edited ?? DEFAULT_SUBJECT,
    subject_override: resolve_subject_override(edited, DEFAULT_SUBJECT),
    is_editing_subject,
    set_is_editing_subject,
    set_edited_subject,
    reset_subject: () => set_edited_subject(null),
  };
}

vi.mock("@/components/modals/hooks/use_reply_modal", () => ({
  use_reply_modal: () => ({
    ...use_subject_state(),
    recipients: { to: ["sam@example.com"], cc: [], bcc: [] },
    inputs: { to: "", cc: "", bcc: "" },
    sender_options: [],
  }),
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

vi.mock("@/components/compose/compose_shared", () => ({
  RecipientField: () => null,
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

vi.mock("@/hooks/use_compose_spellcheck", () => ({
  use_compose_spellcheck: () => true,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

let container: HTMLDivElement;
let root: Root;

function PopupRow({ is_sending = false }: { is_sending?: boolean }) {
  return (
    <ReplySubjectRow
      subject={build_reply_subject_controls(use_subject_state(), is_sending)}
    />
  );
}

function PopupHeader() {
  return (
    <ReplyHeader
      dispatch_recipients={vi.fn()}
      handle_close={vi.fn()}
      handle_drag_start={vi.fn()}
      inputs={{ to: "", cc: "", bcc: "" }}
      is_expanded={false}
      is_minimized={false}
      is_sending={false}
      recipients={{ to: [], cc: [], bcc: [] }}
      selected_sender={null}
      sender_options={[]}
      set_inputs={vi.fn()}
      set_is_expanded={vi.fn()}
      set_is_minimized={vi.fn()}
      set_selected_sender={vi.fn()}
      set_show_bcc={vi.fn()}
      set_show_cc={vi.fn()}
      show_bcc={false}
      show_cc={false}
      subject={build_reply_subject_controls(use_subject_state(), false)}
    />
  );
}

function InlineComposer({ mode }: { mode: "reply" | "reply_all" | "forward" }) {
  return (
    <InlineReplyComposer
      inline_mode={mode}
      original_body="<p>body</p>"
      original_email_id="mail-1"
      original_subject="Plans"
      original_timestamp="2026-12-08T10:00:00Z"
      recipient_email="sam@example.com"
      recipient_name="Sam"
      sender_email="sam@example.com"
      sender_name="Sam"
      on_close={vi.fn()}
    />
  );
}

const button = (label: string) =>
  [...container.querySelectorAll("button")].find(
    (el) => (el.getAttribute("aria-label") ?? el.textContent) === label,
  );

const field = () =>
  container.querySelector<HTMLInputElement>('input[type="text"]');

const click = (label: string) => {
  const el = button(label);

  if (!el) throw new Error(`missing ${label}`);
  act(() => el.click());
};

const type_subject = (value: string) => {
  const input = field()!;

  act(() => {
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value",
    )!.set!.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
};

describe("reply subject", () => {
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

  it.each([
    ["popup", <PopupHeader key="popup" />],
    ["inline reply", <InlineComposer key="reply" mode="reply" />],
    ["inline reply all", <InlineComposer key="all" mode="reply_all" />],
  ])("edits and resets the subject in the %s composer", (_name, element) => {
    act(() => root.render(element));

    expect(field()).toBeNull();
    expect(button("mail.reset_subject")).toBeUndefined();

    click("mail.edit_subject");

    expect(field()!.value).toBe(DEFAULT_SUBJECT);
    expect(document.activeElement).toBe(field());
    expect(field()!.labels![0].textContent).toBe("mail.subject");
    expect(field()!.maxLength).toBe(998);
    expect(button("mail.edit_subject")).toBeUndefined();
    expect(button("mail.reset_subject")).toBeUndefined();

    type_subject("Plans");

    expect(field()!.value).toBe("Plans");

    click("mail.reset_subject");

    expect(field()!.value).toBe(DEFAULT_SUBJECT);
    expect(document.activeElement).toBe(field());
    expect(button("mail.reset_subject")).toBeUndefined();
  });

  it("shows the subject as text until it is edited", () => {
    act(() => root.render(<PopupRow />));

    expect(container.textContent).toContain(DEFAULT_SUBJECT);
  });

  it("does not open the field while the reply is sending", () => {
    act(() => root.render(<PopupRow is_sending />));

    expect(button("mail.edit_subject")!.disabled).toBe(true);
  });

  it("leaves forwards without the action", () => {
    act(() => root.render(<InlineComposer mode="forward" />));

    expect(button("mail.edit_subject")).toBeUndefined();
    expect(container.textContent).toContain("mail.forward: Plans");
  });
});
