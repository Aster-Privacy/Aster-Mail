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
import { describe, it, expect, beforeEach, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  get_mail_item: vi.fn(),
  decrypt_mail_envelope: vi.fn(),
  fetch_and_decrypt_thread_messages: vi.fn(),
  resolve_inbound_pgp_body: vi.fn(),
}));

vi.mock("@/utils/email_crypto", async (import_original) => {
  const actual = await import_original<typeof import("@/utils/email_crypto")>();

  return {
    ...actual,
    resolve_inbound_pgp_body: mocks.resolve_inbound_pgp_body,
  };
});

vi.mock("@/services/api/mail", () => ({
  get_mail_item: mocks.get_mail_item,
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: mocks.decrypt_mail_envelope,
}));

vi.mock("@/services/thread_service", () => ({
  fetch_and_decrypt_thread_messages: mocks.fetch_and_decrypt_thread_messages,
  resolve_reaction_emojis: vi.fn(async () => undefined),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  get_vault_from_memory: () => null,
  wait_for_keys_ready: vi.fn(async () => undefined),
  are_keys_ready: () => true,
  get_vault_account_epoch: () => 0,
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: vi.fn(async () => null),
}));

vi.mock("@/services/attachment_meta_cache", () => ({
  prefetch_attachment_meta: vi.fn(async () => undefined),
  clear_attachment_meta_cache: vi.fn(),
}));

vi.mock("@/services/attachment_preview_cache", () => ({
  prefetch_attachment_previews: vi.fn(async () => undefined),
  clear_attachment_preview_cache: vi.fn(),
}));

import {
  clear_preload_cache,
  get_preload_cache,
  preload_email_detail,
} from "./preload_cache";

const PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

function seed_server(body_html: string) {
  mocks.get_mail_item.mockResolvedValue({
    data: {
      id: "msg_inline",
      item_type: "received",
      thread_token: null,
      is_external: true,
      encrypted_envelope: "env",
      envelope_nonce: "nonce",
      created_at: "2026-01-02T10:00:00Z",
      message_ts: "2026-01-02T10:00:00Z",
      metadata: { is_read: false, is_starred: false, has_attachments: false },
    },
  });
  mocks.decrypt_mail_envelope.mockResolvedValue({
    subject: "Photos",
    body_text: "See below.",
    body_html,
    from: { name: "Sender", email: "sender@example.com" },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-01-02T10:00:00Z",
  });
  mocks.resolve_inbound_pgp_body.mockResolvedValue({
    body: "See below.",
    decrypted: false,
    verified: false,
  });
}

describe("preload_email_detail with embedded images", () => {
  beforeEach(() => {
    clear_preload_cache();
    vi.clearAllMocks();
  });

  it("flags a message whose body embeds an inline image", async () => {
    seed_server(`<p>See below.</p><img src="${PNG}" alt="photo">`);

    await preload_email_detail("msg_inline", undefined, true, false);

    expect(get_preload_cache().get("msg_inline")?.email.has_attachment).toBe(
      true,
    );
  });

  it("flags a message whose body references a cid image", async () => {
    seed_server('<p>Logo</p><img src="cid:logo@example.com">');

    await preload_email_detail("msg_inline", undefined, true, false);

    expect(get_preload_cache().get("msg_inline")?.email.has_attachment).toBe(
      true,
    );
  });

  it("leaves a message with only remote images unflagged", async () => {
    seed_server('<p>Hi</p><img src="https://example.com/a.png">');

    await preload_email_detail("msg_inline", undefined, true, false);

    expect(get_preload_cache().get("msg_inline")?.email.has_attachment).toBe(
      false,
    );
  });
});
