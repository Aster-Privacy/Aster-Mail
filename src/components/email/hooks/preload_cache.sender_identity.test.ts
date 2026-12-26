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
  try_decrypt_ratchet_body: vi.fn(),
}));

vi.mock("@/utils/email_crypto", async (import_original) => ({
  ...(await import_original<typeof import("@/utils/email_crypto")>()),
  try_decrypt_ratchet_body: mocks.try_decrypt_ratchet_body,
}));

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

import { settle_envelope_binding } from "@/components/email/shared/sender_identity_carry";
import {
  clear_ratchet_verification_status,
  mark_unconfirmed_sender_plaintext,
  record_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import { envelope_source_id } from "@/services/crypto/envelope_source";

function envelope() {
  return {
    subject: "Digest",
    body_html: "<p>Weekly digest</p>",
    body_text: "",
    from: { name: "Sam Sender", email: "sam@example.com" },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-12-02T10:00:00Z",
  };
}

const RATCHET_BODY = JSON.stringify({
  type: "double_ratchet_v2",
  sender_identity_key: "sender-identity",
  recipients: {},
});

function seed_server(
  opened: Record<string, unknown>,
  item: Record<string, unknown> = {},
) {
  mocks.get_mail_item.mockResolvedValue({
    data: {
      id: "msg_target",
      item_type: "received",
      thread_token: null,
      is_external: true,
      encrypted_envelope: "env",
      envelope_nonce: "nonce",
      created_at: "2026-12-02T10:00:00Z",
      message_ts: "2026-12-02T10:00:00Z",
      metadata: { is_read: false, is_starred: false, has_attachments: false },
      ...item,
    },
  });
  mocks.decrypt_mail_envelope.mockResolvedValue(opened);
}

function cached_message() {
  return get_preload_cache().get("msg_target")?.thread_messages[0];
}

function cached_identity(): string | undefined {
  return cached_message()?.sender_identity;
}

describe("preload_email_detail sender identity", () => {
  beforeEach(() => {
    clear_preload_cache();
    clear_ratchet_verification_status();
    vi.clearAllMocks();
  });

  it("keeps an unbound body unverified after the status store is evicted", async () => {
    seed_server(settle_envelope_binding(envelope(), true));

    await preload_email_detail("msg_target", undefined, true, false);
    clear_ratchet_verification_status();

    expect(cached_identity()).toBe("unverified");
  });

  it("carries a key mismatch the client recorded", async () => {
    record_message_sender_identity("msg_target", "mismatch");
    seed_server(envelope());

    await preload_email_detail("msg_target", undefined, true, false);
    clear_ratchet_verification_status();

    expect(cached_identity()).toBe("mismatch");
  });

  it("carries nothing for a bound body", async () => {
    seed_server(envelope());

    await preload_email_detail("msg_target", undefined, true, false);

    expect(cached_identity()).toBeUndefined();
  });

  it.each([
    ["Opened text"],
    ["<p>Opened text</p>"],
  ])("shows only the opened text for %s", async (opened) => {
    mocks.try_decrypt_ratchet_body.mockImplementationOnce(async () => {
      mark_unconfirmed_sender_plaintext(opened, "msg_target");

      return opened;
    });
    seed_server(
      {
        ...envelope(),
        body_text: RATCHET_BODY,
        body_html: "<p>Other text</p>",
      },
      { is_external: false },
    );

    await preload_email_detail("msg_target", "me@astermail.org", true, false);

    expect(cached_message()?.body).toBe(opened);
    expect(cached_message()?.html_content).toBeUndefined();
  });

  it("keeps the envelope the message was opened from", async () => {
    seed_server(envelope());

    await preload_email_detail("msg_target", undefined, true, false);

    expect(cached_message()?.envelope_source).toBe(
      envelope_source_id({
        encrypted_envelope: "env",
        envelope_nonce: "nonce",
      }),
    );
  });

  it("leaves internal reactions to be opened on this device", async () => {
    seed_server(envelope(), {
      reactions: [
        {
          reaction_mail_item_id: "reaction-1",
          source: "internal",
          emoji: "\u{1F44D}",
          reactor_email: "olivia@astermail.org",
          created_at: "2026-12-02T11:00:00Z",
        },
      ],
    });

    await preload_email_detail("msg_target", undefined, true, false);

    const [reaction] = cached_message()?.reactions ?? [];

    expect(reaction.reaction_mail_item_id).toBe("reaction-1");
    expect(reaction.emoji).toBeUndefined();
    expect(reaction.reactor_email).toBeUndefined();
  });
});
