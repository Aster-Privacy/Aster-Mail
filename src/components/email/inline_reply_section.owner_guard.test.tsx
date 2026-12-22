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

import { InlineReplySection } from "./inline_reply_section";

import { create_draft, delete_draft } from "@/services/api/multi_drafts";
import { send_reply } from "@/services/mail_actions";
import { show_toast } from "@/components/toast/simple_toast";
import { api_client } from "@/services/api/client";
import {
  begin_account_transition,
  register_account_count_source,
} from "@/services/compose_owner";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";
import { get_translations_async } from "@/lib/i18n/translations";

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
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

vi.mock("@heroicons/react/24/outline", () => ({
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
  use_auth: () => ({
    user: { id: "account-a", email: "me@astermail.org", display_name: "Me" },
  }),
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

const mocked_delete = vi.mocked(delete_draft);
const mocked_create = vi.mocked(create_draft);
const mocked_send = vi.mocked(send_reply);

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function notice(key: "send_now_other_account" | "send_kept_as_draft") {
  return (await get_translations_async("en")).common[key];
}

describe("inline replies stay with the account that opened them", () => {
  let container: HTMLDivElement;
  let root: Root;
  let live: string | null = "account-a";
  let end_transition: (() => void) | null = null;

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

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers({ shouldAdvanceTime: true });
    live = "account-a";
    vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
      () => live as string,
    );
    register_account_count_source(() => 2);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    mocked_send.mockResolvedValue({ success: true, queued_id: "queued_1" });
    mocked_delete.mockResolvedValue({ data: { success: true } });
    mocked_create.mockResolvedValue({ data: null } as never);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    container.remove();
    end_transition?.();
    end_transition = null;
    register_account_count_source(() => 0);
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("refuses an inline reply once another account is live", async () => {
    const on_close = vi.fn();

    await render_section(on_close);
    await type_text("a quick reply");
    live = "account-b";
    await click_send();

    expect(mocked_send).not.toHaveBeenCalled();
    expect(on_close).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      await notice("send_now_other_account"),
      "info",
    );
    expect(
      (container.querySelector("textarea") as HTMLTextAreaElement).value,
    ).toBe("a quick reply");
  });

  it("refuses an inline reply while the account is switching", async () => {
    await render_section();
    await type_text("a quick reply");
    end_transition = begin_account_transition();
    await click_send();

    expect(mocked_send).not.toHaveBeenCalled();
    expect(show_toast).toHaveBeenCalledWith(
      await notice("send_kept_as_draft"),
      "info",
    );
  });

  it("hands the opening account to the reply send", async () => {
    await render_section();
    await type_text("a quick reply");
    await click_send();

    expect(mocked_send.mock.calls[0][0].owner_account_id).toBe("account-a");
  });

  it("skips the autosave once another account is live", async () => {
    await render_section();
    await type_text("a draft reply");
    live = "account-b";

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocked_create).not.toHaveBeenCalled();
  });

  it("skips the autosave while the account is switching", async () => {
    await render_section();
    await type_text("a draft reply");
    end_transition = begin_account_transition();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocked_create).not.toHaveBeenCalled();
  });

  it("binds the autosave to the opening account", async () => {
    await render_section();
    await type_text("a draft reply");

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2000);
    });

    expect(mocked_create).toHaveBeenCalledTimes(1);
    expect(mocked_create.mock.calls[0][6]).toBe("account-a");
  });

  it("keeps an inline reply open while sending is limited", async () => {
    const on_close = vi.fn();

    vi.spyOn(api_client, "get").mockResolvedValue({ error: "offline" });
    await render_section(on_close);
    await type_text("a quick reply");
    apply_sending_status({ sending_limited: true });
    await click_send();

    expect(mocked_send).not.toHaveBeenCalled();
    expect(on_close).not.toHaveBeenCalled();
    expect(
      (container.querySelector("textarea") as HTMLTextAreaElement).value,
    ).toBe("a quick reply");

    reset_sending_state();
    await click_send();

    expect(mocked_send).toHaveBeenCalledTimes(1);
  });
});
