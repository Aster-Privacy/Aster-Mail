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

import type { DecryptedEnvelope } from "@/types/email";
import type { MailItem } from "@/services/api/mail";

import { describe, it, expect } from "vitest";

import { mail_to_email } from "./email_list_helpers";

import { custom_forward_via_domain } from "@/utils/forwarding_alias";

const ALIAS_FROM = "shop@relay.example";
const ENCODED_REPLY_TO = "shop+orders=shop.example@relay.example";

function make_item(overrides: Partial<MailItem> = {}): MailItem {
  return {
    id: "msg-1",
    item_type: "received",
    created_at: "2026-12-01T00:00:00.000Z",
    is_external: true,
    ...overrides,
  } as unknown as MailItem;
}

function make_envelope(reply_to: string = ENCODED_REPLY_TO): DecryptedEnvelope {
  return {
    from: { name: "", email: ALIAS_FROM },
    to: [{ name: "", email: "alice@example.com" }],
    cc: [],
    bcc: [],
    subject: "Your order",
    body_text: "Body",
    body_html: "",
    raw_headers: [
      { name: "Reply-To", value: reply_to },
      { name: "X-AnonAddy-Original-Sender", value: "orders@shop.example" },
      {
        name: "X-AnonAddy-Original-From-Header",
        value: "Example Shop <orders@shop.example>",
      },
    ],
  } as unknown as DecryptedEnvelope;
}

const FORMAT = { now: new Date("2026-12-01T01:00:00.000Z") } as never;

describe("mail_to_email forwarded sender", () => {
  it("shows the original sender for an aligned list row without a DMARC result", () => {
    const email = mail_to_email(
      make_item({ sender_aligned: true }),
      make_envelope(),
      null,
      FORMAT,
    );

    expect(email.sender_email).toBe(ALIAS_FROM);
    expect(email.display_sender_email).toBe("orders@shop.example");
    expect(email.display_sender_name).toBe("Example Shop");
    expect(custom_forward_via_domain(email)).toBe("relay.example");
  });

  it("matches the result the message header gets from full auth results", () => {
    const list_row = mail_to_email(
      make_item({ sender_aligned: true }),
      make_envelope(),
      null,
      FORMAT,
    );
    const header_row = mail_to_email(
      make_item({
        sender_aligned: true,
        dkim_result: "pass",
        dmarc_result: "pass",
      } as Partial<MailItem>),
      make_envelope(),
      null,
      FORMAT,
    );

    expect(list_row.display_sender_email).toBe(header_row.display_sender_email);
    expect(list_row.display_sender_name).toBe(header_row.display_sender_name);
  });

  it("keeps the alias as the sender when alignment is not proven", () => {
    for (const sender_aligned of [false, null, undefined]) {
      const email = mail_to_email(
        make_item({ sender_aligned } as Partial<MailItem>),
        make_envelope(),
        null,
        FORMAT,
      );

      expect(email.sender_email).toBe(ALIAS_FROM);
      expect(email.display_sender_email).toBeUndefined();
      expect(email.display_sender_name).toBeUndefined();
    }
  });

  it("keeps the alias as the sender when the encoded address does not match", () => {
    const email = mail_to_email(
      make_item({ sender_aligned: true }),
      make_envelope("shop+ceo=bank.example@relay.example"),
      null,
      FORMAT,
    );

    expect(email.display_sender_email).toBeUndefined();
  });

  it("keeps the alias as the sender when DMARC failed", () => {
    const email = mail_to_email(
      make_item({
        sender_aligned: true,
        dmarc_result: "fail",
      } as Partial<MailItem>),
      make_envelope(),
      null,
      FORMAT,
    );

    expect(email.display_sender_email).toBeUndefined();
  });
});
