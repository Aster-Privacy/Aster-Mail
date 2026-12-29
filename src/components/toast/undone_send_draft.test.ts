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
import type { PendingSend, PendingSendPayload } from "@/hooks/use_undo_send";

import { describe, it, expect } from "vitest";

import {
  draft_from_mobile_undo,
  draft_from_undone_send,
  undone_send_fields,
  undone_send_has_content,
} from "./undone_send_draft";

import { is_unconfirmed_draft } from "@/services/draft_origin";

const pending: PendingSend = {
  id: "queued-1",
  to: ["pending@example.com"],
  subject: "Pending subject",
  body: "<p>pending body</p>",
  scheduled_time: 0,
  total_seconds: 10,
  thread_token: "pending-thread",
};

describe("draft_from_undone_send", () => {
  it("restores a reply with its thread and quoted body", () => {
    const payload: PendingSendPayload = {
      to: ["friend@example.com"],
      cc: ["cc@example.com"],
      subject: "Re: Plans",
      body: '<p>Sounds good</p><div class="aster_quote">quoted</div>',
      sender_email: "me@example.com",
      thread_token: "reply-thread",
      draft_type: "reply",
      reply_to_id: "original-id",
      rfc_message_id: "<original@example.com>",
      restore_verbatim: true,
    };

    const draft = draft_from_undone_send(pending, payload);

    expect(draft.draft_type).toBe("reply");
    expect(draft.thread_token).toBe("reply-thread");
    expect(draft.reply_to_id).toBe("original-id");
    expect(draft.rfc_message_id).toBe("<original@example.com>");
    expect(draft.to_recipients).toEqual(["friend@example.com"]);
    expect(draft.cc_recipients).toEqual(["cc@example.com"]);
    expect(draft.message).toContain("aster_quote");
    expect(draft.from_email).toBe("me@example.com");
    expect(draft.is_restored_send).toBe(true);
  });

  it("falls back to the pending thread token", () => {
    const payload: PendingSendPayload = {
      to: ["friend@example.com"],
      subject: "Re: Plans",
      body: "<p>Hi</p>",
      draft_type: "reply",
    };

    expect(draft_from_undone_send(pending, payload).thread_token).toBe(
      "pending-thread",
    );
  });

  it("holds a restored send whose files were not stored", () => {
    const payload: PendingSendPayload = {
      to: ["friend@example.com"],
      subject: "Plans",
      body: "<p>Hi</p>",
      draft_options: { force_pgp: true, unresolved: ["newer_entry"] },
      attachments_missing: true,
    };
    const held = {
      force_pgp: true,
      unresolved: ["newer_entry", "attachments_missing"],
    };

    expect(undone_send_fields(payload).draft_options).toEqual(held);
    expect(draft_from_undone_send(pending, payload).draft_options).toEqual(
      held,
    );
    expect(
      undone_send_fields({ ...payload, attachments_missing: undefined })
        .draft_options?.unresolved,
    ).toEqual(["newer_entry"]);
  });

  it("treats a restored send without a payload as empty", () => {
    expect(undone_send_has_content({ ...pending, is_restored: true })).toBe(
      false,
    );
    expect(undone_send_has_content(pending)).toBe(true);
  });
});

describe("draft_from_mobile_undo", () => {
  const payload: PendingSendPayload = {
    to: ["friend@example.com"],
    subject: "Re: Plans",
    body: "<p>Hi</p><blockquote>quoted</blockquote>",
    draft_type: "reply",
    thread_token: "thread-1",
  };

  it("restores a reply into its thread when the payload exists", () => {
    const draft = draft_from_mobile_undo(pending, payload, "{}");

    expect(draft?.draft_type).toBe("reply");
    expect(draft?.thread_token).toBe("thread-1");
    expect(draft?.message).toContain("quoted");
  });

  const restored_a: PendingSend = {
    ...pending,
    is_restored: true,
    owner_account_id: "account-a",
  };

  it("falls back to a compose stash from the same account", () => {
    const draft = draft_from_mobile_undo(
      restored_a,
      undefined,
      JSON.stringify({
        owner_account_id: "account-a",
        to_recipients: ["a@example.com"],
        subject: "Hello",
      }),
    );

    expect(draft?.draft_type).toBe("new");
    expect(draft?.to_recipients).toEqual(["a@example.com"]);
    expect(draft?.subject).toBe("Hello");
    expect(draft?.message).toBe("");
  });

  it("keeps the password, expiry and draft fields of a compose stash", () => {
    const carried = {
      expires_at: "2099-01-02T03:04:05.000Z",
      expiry_password: "swordfish",
      draft_options: {
        force_pgp: true as const,
        scheduled_at: "2099-01-01T09:00:00.000Z",
        unresolved: ["newer_entry"],
      },
      unknown_fields: { other_field: "kept" },
    };
    const draft = draft_from_mobile_undo(
      restored_a,
      undefined,
      JSON.stringify({
        owner_account_id: "account-a",
        to_recipients: ["a@example.com"],
        ...carried,
      }),
    );

    expect(draft).toMatchObject(carried);
  });

  it("ignores a stash from another account or with no account", () => {
    const stash = (owner?: string) =>
      JSON.stringify({
        owner_account_id: owner,
        to_recipients: ["b@example.com"],
        subject: "Other",
      });

    expect(
      draft_from_mobile_undo(restored_a, undefined, stash("account-b")),
    ).toBeNull();
    expect(draft_from_mobile_undo(restored_a, undefined, stash())).toBeNull();
    expect(
      draft_from_mobile_undo(undefined, undefined, stash("account-a")),
    ).toBeNull();
  });

  it("prefers the held send's own content over a stash", () => {
    const draft = draft_from_mobile_undo(
      { ...pending, owner_account_id: "account-a" },
      undefined,
      JSON.stringify({
        owner_account_id: "account-a",
        to_recipients: ["b@example.com"],
        subject: "Stash",
      }),
    );

    expect(draft?.subject).toBe("Pending subject");
  });

  it("returns null without a payload or stash", () => {
    expect(draft_from_mobile_undo(restored_a, undefined, null)).toBeNull();
  });

  it("returns null for a corrupt stash", () => {
    expect(
      draft_from_mobile_undo(undefined, undefined, "{not json"),
    ).toBeNull();
  });
});

describe("a restored send of a draft that is not confirmed as yours", () => {
  const payload: PendingSendPayload = {
    to: ["friend@example.com"],
    subject: "Plans",
    body: "<p>Hi</p>",
    unknown_fields: { legacy_unverified: true },
  };

  it("stays held after Undo", () => {
    expect(
      is_unconfirmed_draft(draft_from_undone_send(pending, payload)),
    ).toBe(true);
  });

  it("stays held after Undo on mobile web", () => {
    const draft = draft_from_mobile_undo(pending, payload, null);

    expect(is_unconfirmed_draft(draft)).toBe(true);
  });
});
