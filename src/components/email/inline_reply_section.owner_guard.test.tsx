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
import type { ComponentProps } from "react";
import type { DraftOptionsBlock } from "@/services/draft_send_options";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { InlineReplySection } from "./inline_reply_section";

import {
  create_draft,
  delete_draft,
  update_draft,
} from "@/services/api/multi_drafts";
import { set_draft_options_prompt_handler } from "@/services/draft_options_consent";
import { set_draft_origin_prompt_handler } from "@/services/draft_origin";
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

const { find_missing, recall, open_options, clear_options } = vi.hoisted(
  () => ({
    find_missing: vi.fn(),
    recall: vi.fn(),
    open_options: vi.fn(),
    clear_options: vi.fn(),
  }),
);

vi.mock("@/services/draft_options_record", () => ({
  find_missing_draft_options: find_missing,
  open_draft_options: open_options,
  recall_draft_options: recall,
  clear_draft_options: clear_options,
  settle_saved_draft_options: vi.fn(),
  note_draft_options_saved: vi.fn(),
  forget_draft_options: vi.fn(),
}));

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

vi.mock("@heroicons/react/20/solid", () => ({
  XMarkIcon: () => <span />,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => <span />,
}));

vi.mock("@/components/compose/emoji_picker", () => ({
  default: () => <span />,
}));

vi.mock("@/components/ui/spinner", () => ({
  Spinner: () => <span />,
  ButtonSpinner: () => <span />,
}));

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

vi.mock("@/lib/i18n/context", () => {
  const t = (key: string) => key;

  return { use_i18n: () => ({ t }) };
});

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

vi.mock(
  "@/components/compose/compose_draft_helpers",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/components/compose/compose_draft_helpers")
    >()),
    build_badge_html: () => "",
  }),
);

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
const mocked_update = vi.mocked(update_draft);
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

  const render_section = async (
    on_close: () => void = vi.fn(),
    existing_draft?: ComponentProps<
      typeof InlineReplySection
    >["existing_draft"],
    is_visible = true,
  ) => {
    await act(async () => {
      root.render(
        <InlineReplySection
          body="original body"
          email_id="email_1"
          existing_draft={existing_draft}
          is_visible={is_visible}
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
    mocked_update.mockResolvedValue({
      data: { id: "draft_1", version: 2 },
    } as never);
    vi.useFakeTimers({ shouldAdvanceTime: true });
    live = "account-a";
    find_missing.mockResolvedValue({ expiry: false, password: false });
    recall.mockReturnValue({
      missing: { expiry: false, password: false },
      is_complete: false,
    });
    open_options.mockResolvedValue({ expiry: false, password: false });
    set_draft_options_prompt_handler(null);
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

  it.each([
    ["an expiry", { message_expires_at: "2099-03-01T10:00:00.000Z" }],
    ["a password", { message_password: "swordfish-4821" }],
  ])("does not send a draft that has %s", async (_label, draft_options) => {
    await render_section(vi.fn(), {
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
        ...draft_options,
      },
    });
    await type_text("a quick reply");
    await click_send();

    expect(mocked_send).not.toHaveBeenCalled();
    expect(container.textContent).toContain(
      "common.quick_reply_options_unsupported",
    );
  });

  it.each([
    ["without options", {}, {}],
    [
      "with a password",
      { message_password: "swordfish-4821" },
      { expiry_password: "swordfish-4821" },
    ],
  ])("checks a draft %s once when it opens", async (_label, saved, present) => {
    const draft = {
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
        ...saved,
      },
    };

    await render_section(vi.fn(), draft);
    await render_section(vi.fn(), { ...draft });

    expect(open_options).toHaveBeenCalledTimes(1);
    expect(open_options).toHaveBeenCalledWith("draft_1", present, "account-a");
  });

  it("holds a quick reply from a draft that is not confirmed as yours", async () => {
    const origin_prompt = vi.fn(async () => false);

    set_draft_origin_prompt_handler(origin_prompt);
    await render_section(vi.fn(), {
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
        unknown_fields: { legacy_unverified: true },
      },
    });
    await type_text("a quick reply");
    await click_send();

    expect(origin_prompt).toHaveBeenCalledTimes(1);
    expect(mocked_send).not.toHaveBeenCalled();

    origin_prompt.mockResolvedValue(true);
    await click_send();

    expect(mocked_send).toHaveBeenCalledTimes(1);
    set_draft_origin_prompt_handler(null);
  });

  it("asks before a quick reply is sent without its recorded options", async () => {
    const missing = { expiry: true, password: true };
    const prompt = vi.fn(async () => false);

    set_draft_options_prompt_handler(prompt);
    find_missing.mockResolvedValue(missing);
    await render_section(vi.fn(), {
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
      },
    });
    await type_text("a quick reply");
    await click_send();

    expect(prompt).toHaveBeenCalledWith(missing);
    expect(mocked_send).not.toHaveBeenCalled();
    expect(clear_options).not.toHaveBeenCalled();

    prompt.mockResolvedValue(true);
    await click_send();

    expect(mocked_send).toHaveBeenCalledTimes(1);
    expect(clear_options).not.toHaveBeenCalled();
    expect(mocked_delete).toHaveBeenCalledWith("draft_1");
  });

  describe("with fields that travel with the draft", () => {
    const carried_draft = (draft_options: DraftOptionsBlock) => ({
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
        draft_options,
        unknown_fields: { other_field: "kept" },
      },
    });
    const file = {
      id: "file_1",
      name: "report.pdf",
      size: "5 B",
      size_bytes: 5,
      mime_type: "application/pdf",
      data_base64: "aGVsbG8=",
    };
    const with_file = (draft: ReturnType<typeof carried_draft>) => ({
      ...draft,
      content: { ...draft.content, attachments: [file] },
    });

    it("holds a quick reply until the person confirms", async () => {
      const prompt = vi.fn(async () => false);

      set_draft_options_prompt_handler(prompt);
      await render_section(
        vi.fn(),
        carried_draft({ unresolved: ["options_unavailable"] }),
      );
      await type_text("a quick reply");
      await click_send();

      expect(prompt).toHaveBeenCalledWith({ expiry: true, password: true });
      expect(mocked_send).not.toHaveBeenCalled();

      prompt.mockResolvedValue(true);
      await click_send();

      expect(mocked_send).toHaveBeenCalledTimes(1);
    });

    it("holds a quick reply with missing files", async () => {
      const prompt = vi.fn(async () => false);

      set_draft_options_prompt_handler(prompt);
      await render_section(
        vi.fn(),
        carried_draft({ unresolved: ["attachments_missing"] }),
      );
      await type_text("a quick reply");
      await click_send();

      expect(prompt.mock.calls).toEqual([
        [{ expiry: false, password: false, attachments: true }],
      ]);
      expect(mocked_send).not.toHaveBeenCalled();

      prompt.mockResolvedValue(true);
      await click_send();

      expect(prompt).toHaveBeenCalledTimes(2);
      expect(mocked_send).toHaveBeenCalledTimes(1);
    });

    it("saves every field again", async () => {
      const draft_options: DraftOptionsBlock = {
        other_option: 1,
        force_pgp: true,
        scheduled_at: "2099-04-01T09:00:00.000Z",
        unresolved: ["newer_entry"],
      };

      mocked_update.mockResolvedValue({
        data: { id: "draft_1", version: 2 },
      } as never);
      await render_section(vi.fn(), carried_draft(draft_options));
      await type_text("a quick reply");
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(mocked_update.mock.calls[0][1]).toMatchObject({
        message: "a quick reply",
        draft_options,
        unknown_fields: { other_field: "kept" },
      });
    });

    it("keeps the files of the draft in the saved reply and in the send", async () => {
      mocked_update.mockResolvedValue({
        data: { id: "draft_1", version: 2 },
      } as never);
      await render_section(
        vi.fn(),
        with_file(carried_draft({ force_pgp: true })),
      );
      await type_text("a quick reply");
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(mocked_update.mock.calls[0][1].attachments).toEqual([file]);

      await click_send();

      const sent = mocked_send.mock.calls[0][0].attachments;

      expect(sent).toHaveLength(1);
      expect(sent?.[0]).toMatchObject({ name: "report.pdf", size_bytes: 5 });
      expect(new TextDecoder().decode(sent?.[0].data)).toBe("hello");
    });

    it("takes nothing from a draft that arrives after typing", async () => {
      const late = with_file(
        carried_draft({ force_pgp: true, unresolved: ["newer_entry"] }),
      );

      await render_section();
      await type_text("a quick reply");
      await render_section(vi.fn(), {
        ...late,
        content: { ...late.content, message_password: "swordfish-4821" },
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(mocked_update).not.toHaveBeenCalled();
      expect(mocked_create).toHaveBeenCalledTimes(1);

      const saved = mocked_create.mock.calls[0][0];

      expect(saved.message).toBe("a quick reply");
      expect(saved.attachments).toBeUndefined();
      expect(saved.draft_options).toBeUndefined();
      expect(saved.message_password).toBeUndefined();

      await click_send();

      expect(mocked_send).toHaveBeenCalledTimes(1);
      expect(mocked_send.mock.calls[0][0].attachments).toBeUndefined();
      expect(mocked_send.mock.calls[0][0].force_pgp).toBeUndefined();
    });

    it("keeps its own fields when another draft arrives", async () => {
      mocked_update.mockResolvedValue({
        data: { id: "draft_1", version: 2 },
      } as never);
      await render_section(
        vi.fn(),
        with_file(carried_draft({ force_pgp: true })),
      );
      await type_text("a quick reply");
      await render_section(vi.fn(), {
        ...carried_draft({ unresolved: ["newer_entry"] }),
        id: "draft_2",
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(mocked_update.mock.calls[0][0]).toBe("draft_1");
      expect(mocked_update.mock.calls[0][1]).toMatchObject({
        attachments: [file],
        draft_options: { force_pgp: true },
      });

      await click_send();

      expect(mocked_send).toHaveBeenCalledTimes(1);
      expect(mocked_send.mock.calls[0][0].attachments).toHaveLength(1);
      expect(mocked_send.mock.calls[0][0].force_pgp).toBe(true);
    });

    it("keeps its fields when the saved draft is gone", async () => {
      mocked_update.mockResolvedValue({ code: "NOT_FOUND" } as never);
      await render_section(
        vi.fn(),
        with_file(carried_draft({ force_pgp: true })),
      );
      await type_text("a quick reply");
      await act(async () => {
        await vi.advanceTimersByTimeAsync(2000);
      });

      expect(mocked_create.mock.calls[0][0]).toMatchObject({
        attachments: [file],
        draft_options: { force_pgp: true },
      });

      await click_send();

      expect(mocked_send.mock.calls[0][0].attachments).toHaveLength(1);
      expect(mocked_send.mock.calls[0][0].force_pgp).toBe(true);
    });

    it("hands the padlock to the send", async () => {
      await render_section(vi.fn(), carried_draft({ force_pgp: true }));
      await type_text("a quick reply");
      await click_send();

      expect(mocked_send.mock.calls[0][0].force_pgp).toBe(true);
    });

    it("does not send a quick reply that has a schedule time", async () => {
      await render_section(
        vi.fn(),
        carried_draft({ scheduled_at: "2099-04-01T09:00:00.000Z" }),
      );
      await type_text("a quick reply");
      await click_send();

      expect(mocked_send).not.toHaveBeenCalled();
      expect(container.textContent).toContain(
        "common.quick_reply_schedule_unsupported",
      );
    });

    it("sends a quick reply whose schedule time passed", async () => {
      await render_section(
        vi.fn(),
        carried_draft({ scheduled_at: "2020-04-01T09:00:00.000Z" }),
      );
      await type_text("a quick reply");
      await click_send();

      expect(mocked_send).toHaveBeenCalledTimes(1);
    });
  });

  describe("while the recorded options are looked up", () => {
    const nothing = { expiry: false, password: false };
    const draft = {
      id: "draft_1",
      version: 1,
      reply_to_id: "email_1",
      content: {
        to_recipients: ["them@example.com"],
        cc_recipients: [],
        bcc_recipients: [],
        subject: "Subject",
        message: "saved reply",
      },
    };
    let finish_lookup: (missing: typeof nothing) => void = () => undefined;

    beforeEach(() => {
      find_missing.mockImplementation(
        () =>
          new Promise<typeof nothing>((resolve) => {
            finish_lookup = resolve;
          }),
      );
    });

    const finish = () =>
      act(async () => {
        finish_lookup(nothing);
        await vi.advanceTimersByTimeAsync(0);
      });

    const autosave_during_lookup = async () => {
      await act(async () => {
        await vi.advanceTimersByTimeAsync(1000);
      });
      await click_send();
      await act(async () => {
        await vi.advanceTimersByTimeAsync(700);
      });
    };

    it("locks the reply, then sends it once", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();

      expect(container.querySelector("textarea")?.disabled).toBe(true);
      expect(mocked_send).not.toHaveBeenCalled();

      await finish();

      expect(find_missing).toHaveBeenCalledTimes(1);
      expect(mocked_send).toHaveBeenCalledTimes(1);
    });

    it("sends once when Send is pressed twice at once", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");

      const send = Array.from(container.querySelectorAll("button")).find(
        (button) => button.textContent?.trim() === "mail.send",
      )!;

      await act(async () => {
        send.click();
        send.click();
      });
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(1);
      expect(mocked_send).toHaveBeenCalledTimes(1);
    });

    it("checks and sends the newest text when it changes meanwhile", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();
      await type_text("a newer reply");
      await finish();

      expect(find_missing).toHaveBeenCalledTimes(2);
      expect(mocked_send).not.toHaveBeenCalled();

      await finish();

      expect(mocked_send).toHaveBeenCalledTimes(1);
      expect(mocked_send.mock.calls[0][0].message).toContain("a newer reply");
    });

    it("stops and says so when the text changes twice", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();
      await type_text("a newer reply");
      await finish();
      await type_text("the newest reply");
      await finish();

      expect(mocked_send).not.toHaveBeenCalled();
      expect(show_toast).toHaveBeenLastCalledWith(
        "common.message_changed_before_send",
        "info",
      );
    });

    it("deletes the draft that an autosave created meanwhile", async () => {
      mocked_update.mockResolvedValue({ code: "NOT_FOUND" } as never);
      mocked_create.mockResolvedValue({
        data: { id: "draft_2", version: 1 },
      } as never);
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await autosave_during_lookup();

      expect(mocked_create).toHaveBeenCalledTimes(1);
      expect(mocked_send).not.toHaveBeenCalled();

      await finish();

      expect(mocked_send).toHaveBeenCalledTimes(1);
      expect(mocked_delete).toHaveBeenCalledTimes(1);
      expect(mocked_delete).toHaveBeenCalledWith("draft_2");
    });

    it("keeps the autosaved draft when the send stops", async () => {
      mocked_update.mockResolvedValue({
        data: { id: "draft_1", version: 2 },
      } as never);
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await autosave_during_lookup();
      live = "account-b";
      await finish();

      expect(mocked_update).toHaveBeenCalledTimes(1);
      expect(mocked_send).not.toHaveBeenCalled();
      expect(mocked_delete).not.toHaveBeenCalled();
    });

    it("does not send once the reply closed", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();
      await render_section(vi.fn(), draft, false);
      await finish();

      expect(mocked_send).not.toHaveBeenCalled();
    });

    it("does not send once another account is live", async () => {
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();
      live = "account-b";
      await finish();

      expect(mocked_send).not.toHaveBeenCalled();
      expect(show_toast).toHaveBeenCalledWith(
        await notice("send_now_other_account"),
        "info",
      );
    });

    it("skips the lookup when this session knows the options", async () => {
      recall.mockReturnValue({ missing: nothing, is_complete: true });
      await render_section(vi.fn(), draft);
      await type_text("a quick reply");
      await click_send();

      expect(find_missing).not.toHaveBeenCalled();
      expect(mocked_send).toHaveBeenCalledTimes(1);
    });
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
