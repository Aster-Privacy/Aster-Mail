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

vi.mock("@/services/crypto/secure_storage", () => ({
  secure_encrypt: async (s: string) => s,
  secure_decrypt: async (s: string) => s,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_vault_in_memory: () => true,
  on_vault_cleared: () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct1",
  accounts_storage_unreadable: () => false,
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: vi.fn(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
  update_item_metadata: async () => ({ success: true }),
}));

vi.mock("@/services/mail_categorizer", () => ({
  CLASSIFIER_VERSION: 2,
  classify: () => "primary",
  CATEGORY_TABS: ["primary"],
}));

vi.mock("@/hooks/email_list_helpers", () => ({
  decrypt_envelope: async () => ({
    subject: "Your parcel",
    body_text: "On its way.",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    raw_headers: [
      {
        name: "X-AnonAddy-Original-From-Header",
        value: "Example Shop <order-news@shop.example>",
      },
    ],
  }),
}));

import { get_entry_preview, index_arrival } from "@/services/category_index";
import { list_mail_items } from "@/services/api/mail";

describe("category index previews of forwarded mail", () => {
  it("names the original sender", async () => {
    vi.mocked(list_mail_items).mockResolvedValue({
      data: {
        items: [
          {
            id: "fwd-1",
            encrypted_envelope: "envelope",
            envelope_nonce: "nonce",
            item_type: "received",
            message_ts: "2026-07-01T00:00:00Z",
            created_at: "2026-07-01T00:00:00Z",
            is_read: false,
            dmarc_result: "pass",
            sender_aligned: true,
          },
        ],
        has_more: false,
      },
    } as never);

    await index_arrival("fwd-1");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(get_entry_preview("fwd-1")?.sender).toBe("Example Shop");
  });
});
