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
import type {
  InputsState,
  RecipientsState,
  VisibilityState,
} from "@/components/compose/compose_shared";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, useReducer, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

import { InlineReplyComposer } from "./inline_reply_composer";
import { should_arm_outside_close } from "./hooks/use_popup_outside_close";

import { recipients_reducer } from "@/components/compose/compose_shared_core";
import { merge_pending_recipients } from "@/components/modals/hooks/use_forward_modal/helpers";

const h = vi.hoisted(() => ({
  sent: [] as RecipientsState[],
}));

vi.mock("@/components/modals/hooks/use_reply_modal", () => ({
  use_reply_modal: () => ({
    recipients: { to: [], cc: [], bcc: [] },
  }),
}));

vi.mock("@/components/modals/hooks/use_forward_modal", () => ({
  use_forward_modal: () => {
    const [recipients, dispatch_recipients] = useReducer(recipients_reducer, {
      to: [],
      cc: [],
      bcc: [],
    } as RecipientsState);
    const [inputs, set_inputs] = useState<InputsState>({
      to: "",
      cc: "",
      bcc: "",
    });
    const [visibility, set_visibility] = useState<VisibilityState>({
      cc: false,
      bcc: false,
    });

    return {
      recipients,
      dispatch_recipients,
      inputs,
      set_inputs,
      visibility,
      set_visibility,
      contacts: [],
      lock_scope: undefined,
      sender_options: [],
      selected_sender: null,
      set_selected_sender: vi.fn(),
      handle_set_preferred: vi.fn(),
      preferred_sender_id: null,
      handle_files_drop: vi.fn(),
      handle_forward: () => {
        h.sent.push(merge_pending_recipients(recipients, inputs));
      },
    };
  },
}));

vi.mock("@/components/modals/forward/forward_body", () => ({
  ForwardBody: ({ handle_forward }: { handle_forward: () => void }) => (
    <button data-testid="send" type="button" onClick={handle_forward} />
  ),
}));

vi.mock("@/components/modals/reply/reply_body", () => ({
  ReplyBody: () => null,
}));

vi.mock("@/components/compose/compose_shared", () => ({
  RecipientField: ({
    label,
    recipients,
    show_cc_bcc_buttons,
    show_cc,
    show_bcc,
    on_show_cc,
    on_show_bcc,
    on_add_recipient,
    on_close,
  }: {
    label: string;
    recipients: string[];
    show_cc_bcc_buttons?: boolean;
    show_cc?: boolean;
    show_bcc?: boolean;
    on_show_cc?: () => void;
    on_show_bcc?: () => void;
    on_add_recipient: (email: string) => void;
    on_close?: () => void;
  }) => (
    <div data-field={label} data-recipients={recipients.join(",")}>
      {show_cc_bcc_buttons && !show_cc && (
        <button data-testid="show-cc" type="button" onClick={on_show_cc} />
      )}
      {show_cc_bcc_buttons && !show_bcc && (
        <button data-testid="show-bcc" type="button" onClick={on_show_bcc} />
      )}
      <button
        data-testid={`add-${label}`}
        type="button"
        onClick={() => on_add_recipient(`${label}@example.com`)}
      />
      {on_close && (
        <button
          data-testid={`close-${label}`}
          type="button"
          onClick={on_close}
        />
      )}
    </div>
  ),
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

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

let container: HTMLDivElement;
let root: Root;

const click = (test_id: string) => {
  const el = container.querySelector<HTMLButtonElement>(
    `[data-testid="${test_id}"]`,
  );

  if (!el) throw new Error(`missing ${test_id}`);
  act(() => {
    el.click();
  });
};

const render_forward = () => {
  act(() => {
    root.render(
      <InlineReplyComposer
        inline_mode="forward"
        original_body="<p>body</p>"
        original_email_id="mail-1"
        original_subject="Subject"
        original_timestamp="2026-12-08T10:00:00Z"
        recipient_email="sender@example.com"
        recipient_name="Sender"
        sender_email="sender@example.com"
        sender_name="Sender"
        on_close={vi.fn()}
      />,
    );
  });
};

describe("inline forward composer cc and bcc", () => {
  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    h.sent = [];
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("moves the full-screen composer outside the split pane and returns it on exit", () => {
    render_forward();
    const toggle = (title: string) => {
      const button = document.querySelector<HTMLButtonElement>(
        `[title="mail.${title}_fullscreen"]`,
      );
      expect(button).not.toBeNull();
      act(() => button!.click());
    };

    toggle("enter");
    const composer = document.querySelector("[data-inline-reply-composer]");
    expect(composer?.parentElement).toBe(document.body);
    const press = new MouseEvent("pointerdown", { bubbles: true });
    let should_close = true;
    document.addEventListener(
      "pointerdown",
      (event) => {
        should_close = should_arm_outside_close(event, container);
      },
      { once: true },
    );
    composer!.querySelector('[data-testid="send"]')!.dispatchEvent(press);
    expect(should_close).toBe(false);
    expect(container.querySelector("[data-compose-root]")).toBeNull();

    toggle("exit");
    expect(container.querySelector("[data-compose-root]")).not.toBeNull();
  });

  it("offers cc and bcc toggles on the to field", () => {
    render_forward();

    expect(container.querySelector('[data-testid="show-cc"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="show-bcc"]')).not.toBeNull();
    expect(container.querySelector('[data-field="mail.cc"]')).toBeNull();
    expect(container.querySelector('[data-field="mail.bcc"]')).toBeNull();
  });

  it("sends the cc and bcc addresses entered in the forward", () => {
    render_forward();

    click("show-cc");
    click("show-bcc");

    expect(container.querySelector('[data-field="mail.cc"]')).not.toBeNull();
    expect(container.querySelector('[data-field="mail.bcc"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="show-cc"]')).toBeNull();

    click("add-mail.to");
    click("add-mail.cc");
    click("add-mail.bcc");
    click("send");

    expect(h.sent).toEqual([
      {
        to: ["mail.to@example.com"],
        cc: ["mail.cc@example.com"],
        bcc: ["mail.bcc@example.com"],
      },
    ]);
  });

  it("drops cc addresses when the cc field is closed", () => {
    render_forward();

    click("show-cc");
    click("add-mail.to");
    click("add-mail.cc");
    click("close-mail.cc");
    click("send");

    expect(container.querySelector('[data-field="mail.cc"]')).toBeNull();
    expect(h.sent[0].cc).toEqual([]);
  });
});
