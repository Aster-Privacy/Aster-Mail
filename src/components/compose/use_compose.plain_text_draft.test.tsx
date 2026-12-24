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
  delete_draft: vi.fn(),
  queued_email_id: null as string | null,
  send_message: "",
  embed_images: null as null | (() => Promise<string>),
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
    load_context: () => "context-1",
    create_context: () => "context-1",
    set_context_owner: () => undefined,
    clear_context: vi.fn(),
    get_context: () => null,
    await_pending_save: async () => {},
    delete_draft: mocks.delete_draft,
    save_draft: mocks.save_draft,
  },
}));
vi.mock("@/components/compose/use_compose_send", () => ({
  use_compose_send: (params: { message: string }) => {
    mocks.send_message = params.message;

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
vi.mock("@/lib/quoted_inline_images", async (import_original) => {
  const actual =
    await import_original<typeof import("@/lib/quoted_inline_images")>();

  return {
    ...actual,
    embed_quoted_cid_images: (
      ...args: Parameters<typeof actual.embed_quoted_cid_images>
    ) =>
      mocks.embed_images
        ? mocks.embed_images()
        : actual.embed_quoted_cid_images(...args),
  };
});
vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ limits: {}, is_feature_locked: () => false }),
}));
vi.mock("@/services/forward_attachments", () => ({
  load_forward_attachments: async () => [],
}));
vi.mock("@/services/api/csrf", () => ({ has_csrf_token: () => true }));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

import { use_compose, type UseComposeReturn } from "./use_compose";
import {
  has_pending_send_stash,
  set_pending_send_stash,
} from "./pending_send_stash";

import { draft_from_undone_send } from "@/components/toast/undone_send_draft";
import { escape_html } from "@/hooks/editor_utils";
import type { EditDraftData } from "@/components/compose/compose_shared";

const typed_text =
  "Use <project> & \"quotes\" 'here'\n\n  indented line\ttab\nÁgua, ação";
const stored_message = escape_html(typed_text).replace(/\n/g, "<br>");

let root: Root;
let hook: UseComposeReturn;
let editor_el: HTMLDivElement | null = null;

function Probe({
  edit_draft,
  restore_undo_in_place,
  init_trigger,
  is_minimized = false,
}: {
  edit_draft: EditDraftData | null;
  restore_undo_in_place?: boolean;
  init_trigger?: unknown;
  is_minimized?: boolean;
}) {
  hook = use_compose({
    on_close: () => {},
    edit_draft,
    session_storage_key: "compose-plain-draft",
    restore_undo_in_place,
    init_trigger,
  });

  if (is_minimized) return null;

  return (
    <div
      ref={(el) => {
        editor_el = el;
        (
          hook.message_textarea_ref as { current: HTMLDivElement | null }
        ).current = el;
      }}
      contentEditable
    />
  );
}

function saved_draft(overrides: Partial<EditDraftData> = {}): EditDraftData {
  return {
    id: "draft-1",
    version: 3,
    draft_type: "new",
    to_recipients: ["alice@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "Notes",
    message: stored_message,
    updated_at: "2026-10-06T10:00:00.000Z",
    ...overrides,
  };
}

async function open(edit_draft: EditDraftData | null) {
  await act(async () => root.render(<Probe edit_draft={edit_draft} />));
  await act(async () => {
    vi.advanceTimersByTime(10);
  });
}

async function edit_subject_and_autosave() {
  await act(async () => hook.set_subject("Notes, edited"));
  await act(async () => {
    vi.advanceTimersByTime(1500);
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.useFakeTimers();
  mocks.save_draft.mockReset();
  mocks.save_draft.mockResolvedValue({ success: true, id: "draft-1" });
  mocks.delete_draft.mockReset();
  mocks.delete_draft.mockResolvedValue(true);
  mocks.queued_email_id = null;
  mocks.send_message = "";
  mocks.embed_images = null;
  mocks.preferences.compose_mode = "rich_text";
  editor_el = null;
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

describe("reopening a draft in the compose window", () => {
  it("reopens a plain text draft in plain mode with the text as typed", async () => {
    await open(saved_draft({ is_plain_text: true }));

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toBe(typed_text);
    expect(editor_el?.textContent).toContain('Use <project> & "quotes"');
    expect(editor_el?.textContent).not.toMatch(/&(amp|lt|gt|quot|#039);/);
  });

  it("saves it again as the same plain text draft", async () => {
    await open(saved_draft({ is_plain_text: true }));
    await edit_subject_and_autosave();

    expect(mocks.save_draft).toHaveBeenCalled();
    const data = mocks.save_draft.mock.calls.at(-1)?.[1];

    expect(data).toMatchObject({
      subject: "Notes, edited",
      message: stored_message,
      is_plain_text: true,
    });
  });

  it("opens a draft without the field in rich mode, as before", async () => {
    await open(saved_draft({ message: "Hello<br>there" }));

    expect(hook.is_plain_text_mode).toBe(false);
    expect(hook.message).toBe("Hello<br>there");

    await edit_subject_and_autosave();

    expect(mocks.save_draft.mock.calls.at(-1)?.[1].is_plain_text).toBe(
      undefined,
    );
  });

  it("keeps the rich editor when a marked draft holds markup plain mode never writes", async () => {
    await open(
      saved_draft({ is_plain_text: true, message: "<div>Hello</div>" }),
    );

    expect(hook.is_plain_text_mode).toBe(false);
    expect(hook.message).toBe("<div>Hello</div>");
  });

  it("saves the mode when only the mode changes", async () => {
    await open(saved_draft({ message: "Hello" }));
    editor_el!.textContent = "Hello";
    await act(async () => hook.toggle_plain_text_mode());
    await act(async () => hook.confirm_plain_text_mode());
    await act(async () => {
      vi.advanceTimersByTime(1500);
    });

    expect(mocks.save_draft.mock.calls.at(-1)?.[1]).toMatchObject({
      message: "Hello",
      is_plain_text: true,
    });
  });

  it("keeps a saved rich hyperlink draft in rich mode when plain text is the default", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await open(
      saved_draft({
        is_plain_text: undefined,
        message: '<a href="https://example.com">Example</a>',
      }),
    );

    expect(hook.is_plain_text_mode).toBe(false);
    expect(hook.message).toContain('<a href="https://example.com"');

    await act(async () => hook.handle_close());
    await act(async () => {
      await Promise.resolve();
    });

    expect(mocks.delete_draft).not.toHaveBeenCalled();
    expect(mocks.save_draft).toHaveBeenCalled();
    const data = mocks.save_draft.mock.calls.at(-1)?.[1];

    expect(data.is_plain_text).toBeUndefined();
    expect(data.message).toContain('<a href="https://example.com"');
  });

  it("keeps an image-only saved rich draft when plain text is the default", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await open(
      saved_draft({
        to_recipients: [],
        subject: "",
        is_plain_text: false,
        message: '<img src="data:image/png;base64,AAAA" alt="pic">',
      }),
    );

    expect(hook.is_plain_text_mode).toBe(false);
    expect(hook.message).toContain("<img");

    await act(async () => hook.handle_close());
    await act(async () => {
      await Promise.resolve();
    });

    expect(mocks.delete_draft).not.toHaveBeenCalled();
    expect(mocks.save_draft).toHaveBeenCalled();
    const data = mocks.save_draft.mock.calls.at(-1)?.[1];

    expect(data.is_plain_text).toBeUndefined();
    expect(data.message).toContain("<img");
  });

  it("still opens a saved plain text draft in plain mode when plain text is the default", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await open(saved_draft({ is_plain_text: true }));

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toBe(typed_text);
  });

  it("still starts a new compose in plain mode when plain text is the default", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await open(null);

    expect(hook.is_plain_text_mode).toBe(true);
  });

  it("starts an empty-ID new prefill in plain mode when plain text is the default", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await open(
      saved_draft({
        id: "",
        draft_type: "new",
        to_recipients: ["alice@example.org"],
        subject: "",
        message: "",
      }),
    );

    expect(hook.is_plain_text_mode).toBe(true);
  });

  it("resets to rich mode when reopening a rich draft after a plain draft while mounted", async () => {
    mocks.preferences.compose_mode = "plain_text";
    await act(async () =>
      root.render(
        <Probe
          edit_draft={saved_draft({ is_plain_text: true })}
          init_trigger={1}
        />,
      ),
    );
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    expect(hook.is_plain_text_mode).toBe(true);

    await act(async () =>
      root.render(
        <Probe
          edit_draft={saved_draft({
            id: "draft-2",
            is_plain_text: false,
            message: '<a href="https://example.com">Example</a>',
          })}
          init_trigger={2}
        />,
      ),
    );
    await act(async () => {
      vi.advanceTimersByTime(10);
    });

    expect(hook.is_plain_text_mode).toBe(false);
    expect(hook.message).toContain('<a href="https://example.com"');
  });
});

describe("opening a prefilled message when plain text is the default", () => {
  beforeEach(() => {
    mocks.preferences.compose_mode = "plain_text";
  });

  it("holds readable text when the window opens minimized", async () => {
    await act(async () =>
      root.render(
        <Probe
          is_minimized
          edit_draft={saved_draft({
            id: "",
            message: "First line<br>Use &lt;project&gt;",
          })}
        />,
      ),
    );
    await act(async () => {
      vi.advanceTimersByTime(10);
    });

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toBe("First line\nUse <project>");
    expect(mocks.send_message).toBe("First line<br>Use &lt;project&gt;");
  });

  it("holds readable text while quoted images are still loading", async () => {
    mocks.embed_images = () => new Promise<string>(() => {});
    await open(
      saved_draft({
        id: "",
        draft_type: "reply",
        reply_to_id: "mail-1",
        message:
          '<div dir="ltr">Quoted <b>words</b><img src="cid:logo@example.com"></div>',
      }),
    );

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toContain("Quoted words");
    expect(mocks.send_message).not.toMatch(/&lt;\/?(?:div|b|img)/);
  });
});

describe("undo send", () => {
  it("restores a plain text message in plain mode", async () => {
    const restored = draft_from_undone_send(
      {
        id: "queued-1",
        to: ["alice@example.com"],
        subject: "Notes",
        body: stored_message,
        scheduled_time: 0,
        total_seconds: 10,
      },
      {
        to: ["alice@example.com"],
        subject: "Notes",
        body: stored_message,
        is_plain_text: true,
      },
    );

    await open(restored);

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toBe(typed_text);
  });

  it("restores a plain text message into the open window in plain mode", async () => {
    mocks.queued_email_id = "queued-2";
    await open(null);
    set_pending_send_stash("compose-plain-draft", {
      to_recipients: ["alice@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Notes",
      message: stored_message,
      is_plain_text: true,
    });

    await act(async () => {
      window.dispatchEvent(
        new CustomEvent("astermail:undo-send", {
          detail: { id: "queued-2", pending: {} },
        }),
      );
    });

    expect(hook.is_plain_text_mode).toBe(true);
    expect(hook.message).toBe(typed_text);
  });

  it("leaves a closed compose empty so the reopened window holds the only draft", async () => {
    mocks.queued_email_id = "queued-3";
    await act(async () =>
      root.render(<Probe edit_draft={null} restore_undo_in_place={false} />),
    );
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    set_pending_send_stash("compose-plain-draft", {
      to_recipients: ["alice@example.com"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Notes",
      message: "<div>Hello</div>",
    });

    await act(async () => {
      window.dispatchEvent(
        new CustomEvent("astermail:undo-send", {
          detail: { id: "queued-3", pending: {} },
        }),
      );
    });
    await act(async () => {
      vi.advanceTimersByTime(5000);
    });

    expect(hook.subject).toBe("");
    expect(hook.recipients.to).toEqual([]);
    expect(has_pending_send_stash("compose-plain-draft")).toBe(false);
    expect(mocks.save_draft).not.toHaveBeenCalled();
  });
});
