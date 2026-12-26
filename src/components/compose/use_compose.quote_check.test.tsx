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
import { beforeEach, afterEach, describe, it, expect, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  preferences: {
    auto_save_drafts: true,
    compose_mode: "rich_text",
    signature_mode: "off",
    show_badges_in_signature: false,
    show_aster_branding: false,
    low_network_mode: false,
  } as Record<string, unknown>,
  save_draft: vi.fn(),
  clear_context: vi.fn(),
  load_context: vi.fn((..._args: unknown[]) => "context-1"),
  queued_email_id: null as string | null,
  live: "account-a" as string | null,
  open_stored_message: vi.fn(),
  toast: vi.fn(),
  send_options: null as null | {
    message: string;
    quote_send_block?: () => string | null;
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: mocks.preferences }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { email: "me@astermail.org" }, vault: {} }),
}));
vi.mock("@/contexts/signatures_context", () => ({
  use_signatures: () => ({
    default_signature: null,
    get_formatted_signature: () => "",
    resolve_signature: () => null,
  }),
}));
vi.mock("@/stores/my_badge_prefs_store", () => ({
  use_my_badge_prefs: () => null,
}));
vi.mock("@/services/api/user", () => ({
  fetch_my_badges: async () => ({ data: [] }),
}));
vi.mock("@/hooks/use_suggestion_contacts", () => ({
  use_suggestion_contacts: () => [],
}));
vi.mock("@/services/api/recent_recipients", () => ({
  list_recent_recipients: async () => ({ data: null }),
  decrypt_recent_recipients: async () => [],
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => ({ sender_options: [], loading: false }),
  is_signature_bindable_sender_type: () => false,
}));
vi.mock("@/hooks/use_preferred_sender_ready", () => ({
  use_preferred_sender_ready: () => true,
}));
vi.mock("@/hooks/use_ghost_mode", () => ({
  use_ghost_mode: () => ({ is_ghost_enabled: false }),
}));
vi.mock("@/hooks/use_ghost_sender_binding", () => ({
  use_ghost_sender_binding: () => vi.fn(),
}));
vi.mock("@/services/recipient_classification", () => ({
  begin_recipient_classification_session: vi.fn(),
  is_internal_recipient: () => true,
  use_recipient_classification: vi.fn(),
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    load_context: mocks.load_context,
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: mocks.clear_context,
    get_context: () => null,
    await_pending_save: async () => {},
    delete_draft: async () => {},
    save_draft: mocks.save_draft,
  },
}));
vi.mock("@/components/compose/use_compose_send", () => ({
  use_compose_send: (options: typeof mocks.send_options) => {
    mocks.send_options = options;

    return {
      handle_send: vi.fn(),
      handle_scheduled_send: vi.fn(),
      is_sending: false,
      pgp_enabled: false,
      pgp_override: null,
      toggle_pgp: vi.fn(),
      queued_email_id: mocks.queued_email_id,
      set_queued_email_id: vi.fn(),
    };
  },
}));
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/services/forward_attachments", () => ({
  load_forward_attachments: async () => [],
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: mocks.toast }));
vi.mock("@/services/forward_as_attachment", () => ({
  open_stored_message: mocks.open_stored_message,
}));

import { ComposeQuoteCheck } from "./compose_quote_check";
import { use_compose } from "./use_compose";

import { draft_from_undone_send } from "@/components/toast/undone_send_draft";
import { api_client } from "@/services/api/client";
import { set_reply_include_quoted } from "@/lib/reply_defaults";
import {
  clear_quote_basis,
  record_plain_quote_basis,
  record_quote_basis,
} from "@/services/quote_basis_store";
import { RATCHET_PENDING_SENTINEL } from "@/utils/email_crypto";
import type { EditDraftData } from "@/components/compose/compose_shared";

let root: Root;
let container: HTMLDivElement;
let latest: ReturnType<typeof use_compose>;

const quote =
  '<div class="aster_quote"><div class="aster_quote_attr">Sam wrote</div><blockquote class="aster_quote_body"><p>Earlier words of the message</p></blockquote></div>';

const envelope = {
  subject: "Plans",
  body_text: "Earlier words of the message",
  html_body: "<p>Earlier words of the message</p>",
  from: { name: "Sam", email: "sam@example.com" },
  sent_at: "2026-12-15T10:00:00.000Z",
};

function Probe({ edit_draft }: { edit_draft: EditDraftData }) {
  latest = use_compose({
    on_close: vi.fn(),
    edit_draft,
    session_storage_key: "compose-quote-check",
  });

  return (
    <>
      <div ref={latest.message_textarea_ref} contentEditable />
      <ComposeQuoteCheck compose={latest} />
    </>
  );
}

function reopened(overrides: Partial<EditDraftData> = {}): EditDraftData {
  return {
    id: "",
    version: 0,
    draft_type: "reply",
    reply_to_id: "mail_1",
    to_recipients: ["sam@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Re: Plans",
    message: `<p>My reply</p>${quote}`,
    updated_at: "2026-12-16T10:00:00.000Z",
    is_restored_send: true,
    ...overrides,
  };
}

async function settle() {
  await act(async () => {
    await vi.dynamicImportSettled();
  });
}

async function open(edit_draft: EditDraftData) {
  await act(async () => root.render(<Probe edit_draft={edit_draft} />));
  await settle();
}

function send_block() {
  return mocks.send_options?.quote_send_block?.() ?? null;
}

async function press(label: string) {
  const button = Array.from(container.querySelectorAll("button")).find(
    (node) => node.textContent === label,
  );

  expect(button).toBeDefined();
  await act(async () => button?.click());
  await settle();
}

async function add_recipient(field: "to" | "cc", email: string) {
  await act(async () => latest.add_recipient(field, email));
  expect(latest.recipients[field]).toContain(email);
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  clear_quote_basis();
  set_reply_include_quoted(true);
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.toast.mockReset();
  mocks.send_options = null;
  mocks.open_stored_message.mockReset();
  mocks.open_stored_message.mockResolvedValue(null);
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => mocks.live,
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  vi.restoreAllMocks();
});

describe("a reopened message that quotes another one", () => {
  it("asks before it sends and asks again for a new recipient", async () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    await open(reopened());
    expect(send_block()).toBe("confirm");

    await press("mail.confirm_quote_recipients");
    expect(send_block()).toBeNull();

    await add_recipient("cc", "lee@example.com");
    expect(send_block()).toBe("confirm");
  });

  it.each(["reply", "forward"] as const)(
    "asks about plain quoted lines in a %s that names no message",
    async (draft_type) => {
      await open(
        reopened({
          draft_type,
          reply_to_id: undefined,
          message: "My reply<br>&gt; Earlier words",
        }),
      );
      expect(send_block()).toBe("confirm");

      await press("mail.confirm_quote_recipients");
      expect(send_block()).toBeNull();

      await add_recipient("cc", "lee@example.com");
      expect(send_block()).toBe("confirm");
    },
  );

  it("does not ask about typed lines in a new message", async () => {
    await open(
      reopened({
        draft_type: "new",
        reply_to_id: undefined,
        message: "Notes<br>&gt; A line I typed",
      }),
    );

    expect(send_block()).toBeNull();
  });

  it("asks again when the next message opens", async () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    await open(reopened());
    await press("mail.confirm_quote_recipients");
    await open(reopened({ updated_at: "2026-12-16T11:00:00.000Z" }));

    expect(send_block()).toBe("confirm");
  });

  it("asks when the original cannot be opened", async () => {
    await open(reopened());

    expect(mocks.open_stored_message).toHaveBeenCalledWith("mail_1");
    expect(send_block()).toBe("confirm");
  });

  it("checks a message again that was not confirmed before", async () => {
    record_plain_quote_basis("mail_1", "unread");
    mocks.open_stored_message.mockImplementation(async () => {
      record_plain_quote_basis("mail_1", "open");

      return { item: {}, envelope };
    });
    await open(reopened());

    expect(mocks.open_stored_message).toHaveBeenCalledWith("mail_1");
    expect(send_block()).toBeNull();
  });

  it("stops asking once the message is confirmed", async () => {
    record_plain_quote_basis("mail_1", "unauthenticated");
    mocks.open_stored_message.mockResolvedValue({ item: {}, envelope });
    await open(reopened());
    expect(send_block()).toBe("confirm");

    await act(async () => record_plain_quote_basis("mail_1", "open"));
    expect(send_block()).toBeNull();
  });

  it("asks for a forward", async () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    await open(
      reopened({
        draft_type: "forward",
        reply_to_id: undefined,
        forward_from_id: "mail_1",
        message:
          "---------- Forwarded message ---------<br>common.from_label Sam<br><br><p>Earlier words of the message</p>",
      }),
    );

    expect(send_block()).toBe("confirm");
  });

  it("asks for a forward that holds only files, until they are removed", async () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    await open(
      reopened({
        draft_type: "forward",
        reply_to_id: undefined,
        forward_from_id: "mail_1",
        message: "<p>See the file</p>",
        attachments: [
          {
            id: "file_1",
            name: "plan.txt",
            size: "3 B",
            size_bytes: 3,
            mime_type: "text/plain",
            data_base64: "YWJj",
          },
        ],
      }),
    );
    expect(latest.attachments).toHaveLength(1);
    expect(send_block()).toBe("confirm");

    await press("mail.confirm_quote_recipients");
    expect(send_block()).toBeNull();
    await add_recipient("cc", "lee@example.com");
    expect(send_block()).toBe("confirm");

    await act(async () => latest.remove_attachment(latest.attachments[0].id));
    expect(send_block()).toBeNull();
  });

  it.each([
    [
      "text",
      "---------- Forwarded message ---------<br>common.from_label Sam<br><br><p>Earlier words of the message</p>",
      undefined,
    ],
    [
      "files",
      "<p>See the file</p>",
      [
        {
          id: "file_1",
          name: "plan.txt",
          size: "3 B",
          size_bytes: 3,
          mime_type: "text/plain",
          data: new ArrayBuffer(3),
        },
      ],
    ],
  ])(
    "asks again when a sent forward with original %s is undone",
    async (_label, body, attachments) => {
      record_quote_basis("mail_1", { kind: "unproven" });
      await open(
        draft_from_undone_send(
          {
            id: "queued_1",
            to: ["sam@example.com"],
            subject: "Fwd: Plans",
            body: "",
            scheduled_time: 0,
            total_seconds: 10,
          },
          {
            to: ["sam@example.com"],
            subject: "Fwd: Plans",
            body,
            draft_type: "forward",
            forward_from_id: "mail_1",
            attachments,
            restore_verbatim: true,
          },
        ),
      );

      expect(send_block()).toBe("confirm");
    },
  );

  it("does not ask for ordinary mail", async () => {
    mocks.open_stored_message.mockImplementation(async () => {
      record_quote_basis("mail_1", { kind: "open" });

      return { item: {}, envelope };
    });
    await open(reopened());

    expect(mocks.open_stored_message).toHaveBeenCalledTimes(1);
    expect(send_block()).toBeNull();
    expect(container.textContent).not.toContain("mail.");
  });

  it("asks when the quote is not from the message it is saved under", async () => {
    record_quote_basis("mail_1", { kind: "open" });
    mocks.open_stored_message.mockResolvedValue({
      item: {},
      envelope: {
        ...envelope,
        body_text: "Something else entirely",
        html_body: "<p>Something else entirely</p>",
      },
    });
    await open(reopened());
    expect(send_block()).toBe("confirm");

    await press("mail.confirm_quote_recipients");
    expect(send_block()).toBeNull();
    await add_recipient("cc", "lee@example.com");
    expect(send_block()).toBe("confirm");
  });

  it("asks when the message it is saved under cannot be read", async () => {
    record_quote_basis("mail_1", { kind: "open" });
    await open(reopened());

    expect(send_block()).toBe("confirm");
  });

  it("holds the message until its original is compared", async () => {
    let finish: (value: unknown) => void = () => undefined;

    record_quote_basis("mail_1", { kind: "open" });
    mocks.open_stored_message.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    await open(reopened());
    expect(send_block()).toBe("loading");

    await act(async () => finish({ item: {}, envelope }));
    await settle();
    expect(send_block()).toBeNull();
  });

  it("does not ask twice right after the choice", async () => {
    record_quote_basis("mail_1", { kind: "unproven" });
    await open(
      reopened({ is_restored_send: undefined, is_quote_choice_made: true }),
    );
    expect(send_block()).toBeNull();

    await add_recipient("to", "lee@example.com");
    expect(send_block()).toBe("confirm");
  });
});

describe("a reopened reply without its quote", () => {
  beforeEach(() => {
    record_quote_basis("mail_1", { kind: "unproven" });
    mocks.open_stored_message.mockResolvedValue({ item: {}, envelope });
  });

  it("says so and adds the text for the current recipients", async () => {
    await open(reopened({ message: "<p>My reply</p>" }));
    expect(container.textContent).toContain("mail.reply_without_quote");
    expect(send_block()).toBeNull();

    await press("mail.include_quoted_text");
    await vi.waitFor(() =>
      expect(mocks.send_options?.message).toContain(
        "Earlier words of the message",
      ),
    );
    expect(mocks.send_options?.message).toContain("My reply");
    expect(container.textContent).not.toContain("mail.reply_without_quote");
    expect(send_block()).toBeNull();

    await add_recipient("cc", "lee@example.com");
    expect(send_block()).toBe("confirm");
  });

  it("asks for a recipient added while the text loads", async () => {
    let finish: (value: unknown) => void = () => undefined;

    mocks.open_stored_message.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve;
      }),
    );
    await open(reopened({ message: "<p>My reply</p>" }));
    await press("mail.include_quoted_text");
    await vi.waitFor(() =>
      expect(mocks.open_stored_message).toHaveBeenCalled(),
    );
    await add_recipient("cc", "lee@example.com");
    await act(async () => finish({ item: {}, envelope }));
    await settle();
    await vi.waitFor(() =>
      expect(mocks.send_options?.message).toContain(
        "Earlier words of the message",
      ),
    );

    expect(send_block()).toBe("confirm");
  });

  it("keeps the notice when the text cannot be added", async () => {
    await open(reopened({ message: "<p>My reply</p>" }));
    Object.assign(latest.message_textarea_ref, { current: null });
    await press("mail.include_quoted_text");
    await vi.waitFor(() =>
      expect(mocks.toast).toHaveBeenCalledWith(
        "common.something_went_wrong",
        "error",
      ),
    );

    expect(container.textContent).toContain("mail.reply_without_quote");
  });

  it("does not add a placeholder", async () => {
    mocks.open_stored_message.mockResolvedValue({
      item: {},
      envelope: { ...envelope, body_text: RATCHET_PENDING_SENTINEL },
    });
    await open(reopened({ message: "<p>My reply</p>" }));
    await press("mail.include_quoted_text");

    await vi.waitFor(() =>
      expect(mocks.toast).toHaveBeenCalledWith(
        "common.something_went_wrong",
        "error",
      ),
    );

    expect(container.innerHTML).not.toContain("ASTER_RATCHET_PENDING");
    expect(container.textContent).toContain("mail.reply_without_quote");
  });

  it("keeps the notice when the original cannot be opened", async () => {
    mocks.open_stored_message.mockResolvedValue(null);
    await open(reopened({ message: "<p>My reply</p>" }));
    await press("mail.include_quoted_text");
    await vi.waitFor(() =>
      expect(mocks.toast).toHaveBeenCalledWith(
        "common.something_went_wrong",
        "error",
      ),
    );

    expect(container.textContent).toContain("mail.reply_without_quote");
  });

  it("stays quiet when replies leave the text out", async () => {
    set_reply_include_quoted(false);
    await open(reopened({ message: "<p>My reply</p>" }));

    expect(container.textContent).not.toContain("mail.reply_without_quote");
  });
});
