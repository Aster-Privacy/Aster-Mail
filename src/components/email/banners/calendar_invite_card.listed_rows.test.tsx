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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const {
  save_request_response,
  stored_rows,
  invite_text,
  decrypt_attachment_meta,
} = vi.hoisted(() => ({
  decrypt_attachment_meta: vi.fn(),
  save_request_response: vi.fn(async () => null),
  stored_rows: { current: [] as unknown[] },
  invite_text: { current: "" },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/contexts/auth/use_auth_hook", () => ({
  use_auth: () => ({
    user: { id: "account-1", email: "me@example.com", display_name: "Me" },
  }),
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/components/calendar/use_invite_senders", () => ({
  use_invite_senders: () => ({ all_options: [] }),
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: vi.fn(async () => ({ data: null })),
}));

vi.mock("@/services/api/attachments", () => ({
  batch_attachment_meta: async (ids: string[]) => ({
    data: {
      items: Object.fromEntries(ids.map((id) => [id, stored_rows.current])),
    },
  }),
  list_attachments: async () => ({
    data: {
      attachments: stored_rows.current,
      total: stored_rows.current.length,
    },
  }),
}));

vi.mock("@/services/crypto/attachment_crypto", () => {
  const meta = {
    filename: "invite.ics",
    content_type: "text/calendar; method=REQUEST",
    session_key: "session",
    size_bytes: 10,
  };

  return {
    DEFAULT_ATTACHMENT_CONTENT_TYPE: "application/octet-stream",
    resolve_attachment_meta: async () => ({ ...meta, is_placeholder: false }),
    decrypt_attachment_meta: decrypt_attachment_meta.mockResolvedValue(meta),
    decrypt_attachment_data: async () =>
      new TextEncoder().encode(invite_text.current).buffer,
  };
});

vi.mock("@/services/calendar/calendar_availability", () => ({
  calendar_available: async () => true,
}));

vi.mock("@/services/calendar/invite_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/calendar/invite_store")
  >()),
  find_message_event: async () => null,
  find_series_master: async () => null,
  mail_item_provenance: () => ({ trusted: true, received_at: null }),
  save_request_response,
}));

vi.mock("@/services/calendar/invite_answers", () => ({
  read_invite_answer: async () => null,
  write_invite_answer: async () => undefined,
}));

const { CalendarInviteCard } = await import("./calendar_invite_card");
const { PreferencesContext } =
  await import("@/contexts/preferences_context/helpers");
const { clear_attachment_meta_cache } =
  await import("@/services/attachment_meta_cache");
const { clear_attachment_preview_cache } =
  await import("@/services/attachment_preview_cache");
const { clear_sent_file_lists, record_sent_file_list } =
  await import("@/services/crypto/sent_file_list");
const { clear_attachment_keys, register_envelope_attachment_keys } =
  await import("@/services/crypto/inbound_attachment_keys");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const INVITE = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Example//Planner//EN",
  "METHOD:REQUEST",
  "BEGIN:VEVENT",
  "UID:uid-1",
  "DTSTAMP:20261010T140000Z",
  "DTSTART:20261012T130000Z",
  "DTEND:20261012T140000Z",
  "SUMMARY:Planning review",
  "SEQUENCE:0",
  "ORGANIZER;CN=Olivia:mailto:olivia@example.com",
  "ATTENDEE;CN=Me;PARTSTAT=NEEDS-ACTION;RSVP=TRUE:mailto:me@example.com",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");

const ICS_HINT = {
  attachments: [{ name: "invite.ics", mime_type: "text/calendar" }],
  has_attachment: true,
};

function invite_row(mail_item_id: string) {
  return {
    id: `att-${mail_item_id}`,
    mail_item_id,
    seq_num: 0,
    size_bytes: 10,
    encrypted_meta: "meta",
    meta_nonce: "nonce",
    encrypted_data: "data",
    data_nonce: "nonce",
  };
}

function list_first_row(mail_item_id: string): void {
  register_envelope_attachment_keys(mail_item_id, {
    attachment_keys: [
      {
        seq: 0,
        key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
      },
    ],
  });
}

const ADD_ON_OPEN = {
  preferences: { calendar_auto_add_invitations: "always" },
} as unknown as React.ContextType<typeof PreferencesContext>;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function shows_card(hint: Partial<typeof ICS_HINT>): Promise<boolean> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <PreferencesContext.Provider value={ADD_ON_OPEN}>
        <CalendarInviteCard
          {...hint}
          e2e_sender_bound
          body="See the attached invitation."
          email_id="mail-1"
          sender_email="olivia@example.com"
        />
      </PreferencesContext.Provider>,
    );
  });
  for (let turn = 0; turn < 10; turn += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }

  return (
    container.querySelector('[data-testid="calendar-invite-card"]') !== null
  );
}

beforeEach(() => {
  invite_text.current = INVITE;
  save_request_response.mockClear();
  decrypt_attachment_meta.mockClear();
  clear_attachment_keys();
  clear_sent_file_lists();
  clear_attachment_meta_cache();
  clear_attachment_preview_cache();
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe.each([
  ["a viewer hint", ICS_HINT],
  ["stored metadata", {}],
])("CalendarInviteCard finding an invite through %s", (_label, hint) => {
  it.each([
    ["lists keys", true],
    ["lists no keys", false],
  ])(
    "shows the message's own invite when the envelope %s",
    async (_case, lists_keys) => {
      if (lists_keys) list_first_row("mail-1");
      stored_rows.current = [invite_row("mail-1")];

      expect(await shows_card(hint)).toBe(true);
      expect(save_request_response).toHaveBeenCalledTimes(1);
    },
  );

  it.each([
    ["lists keys", true],
    ["lists no keys", false],
  ])(
    "ignores an invite of another message when the envelope %s",
    async (_case, lists_keys) => {
      if (lists_keys) list_first_row("mail-1");
      stored_rows.current = [invite_row("mail-other")];

      expect(await shows_card(hint)).toBe(false);
      expect(save_request_response).not.toHaveBeenCalled();
    },
  );

  it("opens a row whose message ID is in capitals as the message's own", async () => {
    list_first_row("mail-1");
    stored_rows.current = [invite_row("MAIL-1")];

    expect(await shows_card(hint)).toBe(true);
    expect(decrypt_attachment_meta).toHaveBeenCalled();
    for (const [, , mail_item_id] of decrypt_attachment_meta.mock.calls)
      expect(mail_item_id).toBe("mail-1");
  });

  it.each([
    ["the file that was sent", "session", true],
    ["a file that is not the one sent", "sent_key", false],
  ])("handles %s on a sent message", async (_case, key, is_shown) => {
    record_sent_file_list("mail-1", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [{ seq: 0, key }],
    });
    stored_rows.current = [invite_row("mail-1")];

    expect(await shows_card(hint)).toBe(is_shown);
  });

  it.each([
    ["the message's own", "mail-1", true],
    ["another message's", "mail-other", false],
  ])("handles %s cancellation", async (_case, mail_item_id, is_shown) => {
    invite_text.current = INVITE.replace("METHOD:REQUEST", "METHOD:CANCEL");
    stored_rows.current = [invite_row(mail_item_id)];

    expect(await shows_card(hint)).toBe(is_shown);
    expect(save_request_response).not.toHaveBeenCalled();
  });
});
