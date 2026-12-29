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
import { describe, expect, it } from "vitest";

import { mail_to_email } from "./mapping";

import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";

const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;

function received_item(dmarc_result: string) {
  return {
    id: "row-1",
    item_type: "received",
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    created_at: "2026-11-30T10:00:00Z",
    spf_result: "pass",
    dkim_result: "pass",
    dmarc_result,
  } as never;
}

const envelope = {
  subject: "Invoice",
  body_text: "Hello",
  from: { name: "Shop", email: "news@shop.example" },
  to: [],
  cc: [],
  bcc: [],
  sent_at: "2026-11-30T10:00:00Z",
} as never;

describe("sender logo on inbox rows", () => {
  it("is withheld when the message failed DMARC", () => {
    const row = mail_to_email(received_item("fail"), envelope, null, FORMAT);

    expect(sender_logo_auth_ok(row)).toBe(false);
  });

  it("is allowed when the message passed its checks", () => {
    const row = mail_to_email(received_item("pass"), envelope, null, FORMAT);

    expect(sender_logo_auth_ok(row)).toBe(true);
  });
});
