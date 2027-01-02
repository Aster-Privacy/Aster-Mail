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

import type { MailItem } from "@/services/api/mail";

import { describe, expect, it, vi } from "vitest";

const { keys } = vi.hoisted(() => ({
  keys: { ready: false, pending: false, fails: false },
}));

const item = {
  id: "item-1",
  item_type: "received",
  encrypted_envelope: "sealed",
  envelope_nonce: "nonce",
  message_ts: "2026-01-01T00:00:00Z",
  created_at: "2026-01-01T00:00:00Z",
} as MailItem;

vi.mock("@/services/api/mail", () => ({
  list_encrypted_mail_items: async () => ({ data: { items: [item] } }),
  list_mail_items: async () => ({ data: { items: [item] } }),
}));
vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async () => null,
  extract_metadata_from_server: () => ({}),
}));
vi.mock("@/hooks/use_search/envelope", () => ({
  decrypt_envelope_for_search: async () => ({
    subject: "Subject",
    body_text: "stored body",
    body_html: "",
    from: { name: "Sender", email: "sender@example.com" },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-01-01T00:00:00Z",
  }),
  reset_legacy_migration_state: () => {},
}));
vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: (items: MailItem[]) => items,
}));
vi.mock("@/utils/email_crypto", async (import_original) => ({
  ...(await import_original<typeof import("@/utils/email_crypto")>()),
  decrypt_body_text_with_bundle: async () => {
    if (keys.fails) throw new Error("body_not_opened");

    return {
      body: keys.pending
        ? RATCHET_PENDING_SENTINEL
        : keys.ready
          ? "quetzal"
          : "sealed block",
      pgp_undecrypted: !keys.ready,
      sealed: false,
    };
  },
}));

import { build_generation, empty_index } from "./index_cache";
import { run_index_pipeline } from "./pipeline";

import { RATCHET_PENDING_SENTINEL } from "@/utils/undecryptable_body";

async function run(prior?: ReturnType<typeof empty_index>) {
  const hot = empty_index("user@example.com", true);

  await run_index_pipeline({
    user_email: "user@example.com",
    include_body: true,
    my_gen: build_generation,
    max_items: 1,
    prior: prior?.decrypted,
    hot,
    writer: null,
  });

  return hot;
}

describe("run_index_pipeline with a body that stayed encrypted", () => {
  it("reads it again on the next pass", async () => {
    const first = await run();

    keys.ready = true;

    const second = await run(first);

    expect(second.decrypted.get(item.id)?.search_body_text).toBe("quetzal");
  });

  it.each(["pending", "fails"] as const)(
    "keeps the sender and subject when a body read ends as %s",
    async (state) => {
      keys.ready = false;
      keys[state] = true;

      try {
        const entry = (await run()).decrypted.get(item.id);

        expect(entry?.envelope?.from?.email).toBe("sender@example.com");
        expect(entry?.envelope?.subject).toBe("Subject");
        expect(entry?.search_body_text).toBe("");
        expect(entry?.has_body).toBe(false);
      } finally {
        keys[state] = false;
        keys.ready = true;
      }
    },
  );
});
