//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, vi } from "vitest";

const ORIGINAL = "order-news@shop.example";

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({
    subject: "Your parcel",
    body_text: "On its way.",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    raw_headers: [
      { name: "X-AnonAddy-Original-Sender", value: ORIGINAL },
      {
        name: "X-AnonAddy-Original-From-Header",
        value: `Example Shop <${ORIGINAL}>`,
      },
    ],
  }),
}));

import { load_notification_preview } from "./notification_preview";

describe("load_notification_preview", () => {
  it("names the same sender as the list for forwarded mail", async () => {
    const preview = await load_notification_preview({
      id: "fwd-1",
      item_type: "received",
      encrypted_envelope: "env",
      envelope_nonce: "nonce",
      dmarc_result: "pass",
      sender_aligned: true,
    });

    expect(preview?.sender).toBe("Example Shop");
    expect(preview?.domain).toBe("shop.example");
  });
});
