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
import type { DecryptedEnvelope } from "@/types/email";

import { describe, expect, it } from "vitest";

import { mail_to_email } from "./mapping";

import { envelope_has_attachments } from "@/hooks/use_search/matching";

const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;
const PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

function resealed_sent_item(id: string) {
  return {
    id,
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    metadata_version: 1,
    message_ts: "2026-11-30T10:00:00Z",
    created_at: "2026-11-30T10:00:00Z",
    item_type: "sent",
    is_read: true,
    has_attachments: false,
    attachment_count: 0,
  } as never;
}

function sent_envelope(body_html: string): DecryptedEnvelope {
  return {
    subject: "Photos",
    body_text: "Here you go",
    body_html,
    from: { name: "", email: "me@example.test" },
    to: [{ name: "", email: "friend@example.test" }],
    cc: [],
    bcc: [],
    sent_at: "2026-11-30T10:00:00Z",
  } as DecryptedEnvelope;
}

const no_attachment_metadata = {
  is_read: true,
  is_starred: false,
  is_pinned: false,
  is_trashed: false,
  is_archived: false,
  is_spam: false,
  size_bytes: 100,
  has_attachments: false,
  attachment_count: 0,
  message_ts: "2026-11-30T10:00:00Z",
  item_type: "sent",
} as never;

describe("inline images count as attachments", () => {
  it("shows the paperclip on both resealed sent messages with the same inline image", () => {
    const reply = sent_envelope(
      `<p>Here you go</p><img src="${PNG}"><div class="aster_quote"><blockquote>earlier</blockquote></div>`,
    );
    const first = sent_envelope(`<p>Here you go</p><img src="${PNG}">`);

    for (const [id, envelope] of [
      ["first", first],
      ["reply", reply],
    ] as const) {
      expect(
        mail_to_email(
          resealed_sent_item(id),
          envelope,
          no_attachment_metadata,
          FORMAT,
        ).has_attachment,
      ).toBe(true);
      expect(envelope_has_attachments(envelope, no_attachment_metadata)).toBe(
        true,
      );
    }
  });

  it("counts a cid image from an outside client", () => {
    const envelope = sent_envelope('<p>Logo</p><img src="cid:logo@example">');

    expect(
      mail_to_email(
        resealed_sent_item("cid"),
        envelope,
        null,
        FORMAT,
      ).has_attachment,
    ).toBe(true);
  });

  it("keeps the paperclip off text-only and remote-image mail", () => {
    const envelope = sent_envelope(
      '<p>Look at https://example.test/a.png</p><img src="https://example.test/a.png">',
    );

    expect(
      mail_to_email(
        resealed_sent_item("plain"),
        envelope,
        no_attachment_metadata,
        FORMAT,
      ).has_attachment,
    ).toBe(false);
    expect(envelope_has_attachments(envelope, no_attachment_metadata)).toBe(
      false,
    );
  });
});

describe("mail_to_email sender sort text", () => {
  it("carries the display name the sender sort uses", () => {
    const envelope = {
      ...sent_envelope("<p>hi</p>"),
      from: { name: "Ana Silva", email: "ana@example.test" },
    };

    expect(
      mail_to_email(resealed_sent_item("a"), envelope, null, FORMAT)
        .sender_sort_text,
    ).toBe("Ana Silva");
  });

  it("falls back to the full address like the sort, not the username", () => {
    const row = mail_to_email(
      resealed_sent_item("b"),
      sent_envelope("<p>hi</p>"),
      null,
      FORMAT,
    );

    expect(row.sender_name).toBe("me");
    expect(row.sender_sort_text).toBe("me@example.test");
  });

  it("leaves a row it cannot decrypt without sender text", () => {
    expect(
      mail_to_email(resealed_sent_item("c"), null, null, FORMAT)
        .sender_sort_text,
    ).toBe("");
  });
});
