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
import type { ApiResponse } from "@/services/api/client";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { InlineReplySection } from "./inline_reply_section";

import {
  create_draft,
  update_draft,
  delete_draft,
  type Draft,
} from "@/services/api/multi_drafts";
import { cancel_mail_action, send_reply } from "@/services/mail_actions";
import { show_toast } from "@/components/toast/simple_toast";

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
  get_draft: vi.fn(),
  delete_draft: vi.fn(() => Promise.resolve({ data: true })),
}));

vi.mock("@/services/mail_actions", () => ({
  send_reply: vi.fn(),
  cancel_mail_action: vi.fn(),
  send_mail_now: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ key: "vault" }),
}));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children?: unknown }) => children as never,
  motion: new Proxy(
    {},
    {
      get:
        () =>
        ({ children, ...rest }: { children?: unknown }) => (
          <div {...(rest as object)}>{children as never}</div>
        ),
    },
  ),
}));

vi.mock("@aster/ui", async (import_original) => ({
  ...(await import_original<typeof import("@aster/ui")>()),
  Button: ({ children, ...rest }: { children?: unknown }) => (
    <button {...(rest as object)}>{children as never}</button>
  ),
}));

vi.mock("@heroicons/react/20/solid", () => ({
  XMarkIcon: () => <span />,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/compose/emoji_picker", () => ({
  default: () => <span />,
}));

vi.mock("@/components/ui/spinner", () => ({ Spinner: () => <span /> }));

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org", display_name: "Me" } }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { signature_mode: "off" } }),
}));

vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
  }),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<typeof import("@/hooks/mail_events")>()),
  emit_thread_reply_sent: vi.fn(),
}));

vi.mock("@/components/compose/send_lock", () => ({
  build_send_fingerprint: () => "fingerprint",
  forget_send: vi.fn(),
  is_duplicate_send: () => false,
  record_send: vi.fn(),
}));

vi.mock("@/components/compose/compose_shared", () => ({
  get_aster_footer: () => "",
}));

vi.mock("@/components/compose/compose_draft_helpers", () => ({
  build_badge_html: () => "",
  draft_data_to_attachments: () => [],
}));

vi.mock("@/services/api/user", () => ({
  fetch_my_badges: vi.fn(() => Promise.resolve({ data: [] })),
}));

vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => ({ inline_reply_badge_id: null }),
}));

vi.mock("@/lib/reply_subject", () => ({
  build_reply_subject: (subject: string) => subject,
}));

vi.mock("@/lib/ignore_error", () => ({ ignore_error: vi.fn() }));

vi.mock("@/utils/ime", () => ({ is_composing: () => false }));

const mocked_create = vi.mocked(create_draft);
const mocked_delete = vi.mocked(delete_draft);
const mocked_send = vi.mocked(send_reply);
const mocked_cancel = vi.mocked(cancel_mail_action);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("InlineReplySection draft race on send", () => {
  let container: HTMLDivElement;
  let root: Root;

  const type_text = async (text: string) => {
    const textarea = container.querySelector("textarea") as HTMLTextAreaElement;
    const setter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype,
      "value",
    )?.set;

    await act(async () => {
      setter?.call(textarea, text);
      textarea.dispatchEvent(new Event("input", { bubbles: true }));
    });
  };

  const click_send = async () => {
    const send = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "mail.send",
    );

    if (!send) throw new Error("send button not found");

    await act(async () => {
      send.click();
    });
  };

  const click_button = async (label: string) => {
    const target = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === label,
    );

    if (!target) throw new Error(`${label} button not found`);

    await act(async () => {
      target.click();
    });
  };

  const render_section = async (on_close: () => void = vi.fn()) => {
    await act(async () => {
      root.render(
        <InlineReplySection
          body="original body"
          email_id="email_1"
          is_visible={true}
          on_close={on_close}
          on_reply_sent={vi.fn()}
          sender_email="them@example.com"
          sender_name="Them"
          subject="Subject"
          thread_token="thread_1"
          timestamp={new Date().toISOString()}
        />,
      );
    });
  };

  const make_draft = (id: string): Draft => ({
    id,
    draft_type: "reply",
    version: 1,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    expires_at: "2026-02-01T00:00:00Z",
  });

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_send.mockResolvedValue({ success: true, queued_id: "queued_1" });
    mocked_delete.mockResolvedValue({ data: { success: true } });
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    vi.useRealTimers();
  });

  it("does not save a draft when the reply is sent before autosave fires", async () => {
    mocked_create.mockResolvedValue({ data: make_draft("draft_late") });

    await render_section();
    await type_text("a quick reply");
    await click_send();

    await act(async () => {
      vi.advanceTimersByTime(5000);
    });

    expect(mocked_create).not.toHaveBeenCalled();
  });

  it("deletes a draft that is created after the reply was sent", async () => {
    let resolve_create: (value: ApiResponse<Draft>) => void = () => {};

    mocked_create.mockReturnValue(
      new Promise((resolve) => {
        resolve_create = resolve;
      }),
    );

    await render_section();
    await type_text("a slower reply");

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    expect(mocked_create).toHaveBeenCalledTimes(1);

    await click_send();

    expect(mocked_send).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolve_create({ data: make_draft("draft_inflight") });
    });

    expect(mocked_delete).toHaveBeenCalledWith("draft_inflight");
  });

  it("saves a new draft when the stored one changed elsewhere", async () => {
    vi.mocked(update_draft).mockResolvedValue({
      error: "conflict",
      code: "CONFLICT",
    });
    mocked_create.mockResolvedValue({ data: make_draft("draft_copy") });

    await act(async () => {
      root.render(
        <InlineReplySection
          body="original body"
          email_id="email_1"
          existing_draft={{
            id: "draft_shared",
            version: 1,
            content: {
              to_recipients: ["them@example.com"],
              cc_recipients: [],
              bcc_recipients: [],
              subject: "Subject",
              message: "shared text",
            },
          }}
          is_visible={true}
          on_close={vi.fn()}
          on_reply_sent={vi.fn()}
          sender_email="them@example.com"
          sender_name="Them"
          subject="Subject"
          thread_token="thread_1"
          timestamp={new Date().toISOString()}
        />,
      );
    });
    await type_text("text from this device");

    await act(async () => {
      vi.advanceTimersByTime(2000);
    });

    expect(mocked_create.mock.calls[0][0].message).toBe(
      "text from this device",
    );

    await click_send();

    expect(mocked_delete.mock.calls.flat()).toContain("draft_copy");
    expect(mocked_delete.mock.calls.flat()).not.toContain("draft_shared");
  });

  it("closes the reply when the cancel request fails", async () => {
    const on_close = vi.fn();

    mocked_cancel.mockResolvedValue("failed");
    await render_section(on_close);
    await type_text("a reply");
    await click_send();
    await click_button("common.cancel");

    expect(show_toast).toHaveBeenCalledWith(
      "common.something_went_wrong_try_again",
      "error",
    );
    expect(on_close).toHaveBeenCalledTimes(1);
    expect(container.querySelector("textarea")?.value).toBe("a reply");
  });

  it("closes the reply and says it was sent when undo is too late", async () => {
    const on_close = vi.fn();

    mocked_cancel.mockResolvedValue("expired");
    await render_section(on_close);
    await type_text("a reply");
    await click_send();
    await click_button("common.cancel");

    expect(show_toast).toHaveBeenCalledWith(
      "common.undo_send_too_late",
      "error",
    );
    expect(on_close).toHaveBeenCalledTimes(1);
    expect(container.querySelector("textarea")?.value).toBe("");
  });

  it("shows the sent state when undo is too late, then lets the reply close", async () => {
    const on_close = vi.fn();

    mocked_cancel.mockResolvedValue("expired");
    await render_section(on_close);
    await type_text("a reply");
    await click_send();
    await click_button("common.undo");

    expect(container.textContent).toContain("mail.reply_sent_successfully");
    expect(container.textContent).not.toContain("common.undo");

    await click_button("common.cancel");

    expect(mocked_cancel).toHaveBeenCalledTimes(1);
    expect(on_close).toHaveBeenCalledTimes(1);
  });

  it("keeps the queued send visible when undo fails, and cancel still closes", async () => {
    const on_close = vi.fn();

    mocked_cancel.mockResolvedValue("failed");
    await render_section(on_close);
    await type_text("a reply");
    await click_send();
    await click_button("common.undo");

    expect(container.textContent).toContain("common.undo");
    expect(on_close).not.toHaveBeenCalled();

    await click_button("common.cancel");

    expect(on_close).toHaveBeenCalledTimes(1);
  });
});
