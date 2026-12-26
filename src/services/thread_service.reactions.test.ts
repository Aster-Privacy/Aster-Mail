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
import type { DecryptedThreadMessage } from "@/types/thread";

import { beforeEach, describe, expect, it, vi } from "vitest";

const api_mocks = vi.hoisted(() => ({
  get_mail_item: vi.fn(),
  get_thread_messages: vi.fn(),
  list_mail_items: vi.fn(),
}));

const envelope_mocks = vi.hoisted(() => ({
  decrypt_mail_envelope: vi.fn(),
}));

const ratchet_mocks = vi.hoisted(() => ({
  parse_ratchet_envelope: vi.fn(),
  decrypt_ratchet_message: vi.fn(),
}));

vi.mock("./api/mail", () => ({
  create_thread: vi.fn(),
  link_mail_to_thread: vi.fn(),
  ...api_mocks,
}));

vi.mock("./crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  get_passphrase_bytes: vi.fn(),
  get_vault_from_memory: vi.fn(() => ({ identity_key: "identity" })),
  get_passphrase_from_memory: vi.fn(() => null),
  wait_for_keys_ready: vi.fn(async () => undefined),
  on_vault_cleared: vi.fn(() => () => {}),
}));

vi.mock("./crypto/ratchet_manager", () => ratchet_mocks);

vi.mock("./crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: <T>(items: T[]) => items,
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => envelope_mocks);

const { fetch_and_decrypt_thread_messages, resolve_reaction_emojis } =
  await import("./thread_service");
const { clear_thread_decrypt_cache } = await import("./thread_decrypt_cache");
const { clear_ratchet_verification_status, mark_unconfirmed_sender_plaintext } =
  await import("./crypto/ratchet_verification_status");
const { settle_envelope_binding } =
  await import("@/components/email/shared/sender_identity_carry");

const OUR_EMAIL = "hello@astermail.org";
const SENDER = "findley@aster.cx";
const THUMBS_UP = "\u{1F44D}";
const PAYLOAD = JSON.stringify({ aster_reaction: true, emoji: THUMBS_UP });
const RATCHET_BODY = JSON.stringify({
  type: "double_ratchet_v2",
  sender_identity_key: "sender-identity",
  recipients: {},
});

function reaction_envelope(body_text: string) {
  return {
    subject: "",
    body_text,
    from: { name: "Findley", email: SENDER },
    to: [{ name: "Hello", email: OUR_EMAIL }],
    cc: [],
    bcc: [],
    sent_at: "2026-11-26T09:00:00.000Z",
  };
}

async function resolved_reaction(id: string, item_type = "received") {
  api_mocks.get_mail_item.mockResolvedValue({
    data: {
      id,
      item_type,
      encrypted_envelope: `env-${id}`,
      envelope_nonce: "nonce",
      created_at: "2026-11-26T09:00:00.000Z",
    },
  });

  const message = {
    id: `message-${id}`,
    reactions: [
      {
        reaction_mail_item_id: id,
        source: "internal",
        created_at: "2026-11-26T09:00:00.000Z",
      },
    ],
  } as DecryptedThreadMessage;

  await resolve_reaction_emojis([message], OUR_EMAIL);

  return message.reactions![0];
}

describe("reactions on internal mail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    clear_ratchet_verification_status();
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(
      reaction_envelope(RATCHET_BODY),
    );
    ratchet_mocks.parse_ratchet_envelope.mockImplementation((body: string) =>
      body.includes("double_ratchet") ? { version: "double_ratchet_v2" } : null,
    );
    ratchet_mocks.decrypt_ratchet_message.mockResolvedValue(PAYLOAD);
  });

  it("names a confirmed sender", async () => {
    const reaction = await resolved_reaction("confirmed");

    expect(reaction.emoji).toBe(THUMBS_UP);
    expect(reaction.reactor_email).toBe(SENDER);
  });

  it("shows the emoji without a name until the sender is confirmed", async () => {
    ratchet_mocks.decrypt_ratchet_message.mockImplementationOnce(async () => {
      mark_unconfirmed_sender_plaintext(PAYLOAD, "unconfirmed");

      return PAYLOAD;
    });

    const reaction = await resolved_reaction("unconfirmed");

    expect(reaction.emoji).toBe(THUMBS_UP);
    expect(reaction.reactor_email).toBeUndefined();
  });

  it("names the sender once they are confirmed", async () => {
    ratchet_mocks.decrypt_ratchet_message.mockImplementationOnce(async () => {
      mark_unconfirmed_sender_plaintext(PAYLOAD, "later");

      return PAYLOAD;
    });

    await resolved_reaction("later");
    clear_ratchet_verification_status();

    expect((await resolved_reaction("later")).reactor_email).toBe(SENDER);
  });

  it("gives no name to a reaction that was not sealed", async () => {
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(
      reaction_envelope(PAYLOAD),
    );

    const reaction = await resolved_reaction("plain");

    expect(reaction.emoji).toBe(THUMBS_UP);
    expect(reaction.reactor_email).toBeUndefined();
  });

  it("gives no name when the envelope is not bound to its message", async () => {
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(
      settle_envelope_binding(reaction_envelope(RATCHET_BODY), true),
    );

    expect((await resolved_reaction("unbound")).reactor_email).toBeUndefined();
  });

  it("names you on your own sent copy", async () => {
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(
      reaction_envelope(PAYLOAD),
    );

    expect((await resolved_reaction("own", "sent")).reactor_email).toBe(
      OUR_EMAIL,
    );
  });

  it("ignores an emoji and name listed next to an internal message", async () => {
    api_mocks.get_mail_item.mockResolvedValue({ error: "not found" });
    api_mocks.get_thread_messages.mockResolvedValue({
      data: {
        thread_token: "thread-listed",
        messages: [
          {
            id: "listed",
            item_type: "received",
            encrypted_envelope: "env",
            envelope_nonce: "nonce",
            created_at: "2026-11-26T09:00:00.000Z",
            is_external: false,
            is_trashed: false,
            reactions: [
              {
                reaction_mail_item_id: "listed-reaction",
                source: "internal",
                emoji: THUMBS_UP,
                reactor_email: SENDER,
                created_at: "2026-11-26T09:00:00.000Z",
              },
            ],
          },
        ],
      },
    });
    ratchet_mocks.decrypt_ratchet_message.mockResolvedValue("Plain reply");

    const { messages } = await fetch_and_decrypt_thread_messages(
      "thread-listed",
      OUR_EMAIL,
    );
    const [reaction] = messages[0].reactions!;

    expect(reaction.emoji).toBeUndefined();
    expect(reaction.reactor_email).toBeUndefined();
  });
});

describe("reaction requests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue({
      ...reaction_envelope(PAYLOAD),
      from: { name: "Hello", email: OUR_EMAIL },
    });
  });

  it("does not fetch a reaction again when the message is reopened", async () => {
    await resolved_reaction("reopened", "sent");
    const second = await resolved_reaction("reopened", "sent");

    expect(second.emoji).toBe(THUMBS_UP);
    expect(api_mocks.get_mail_item).toHaveBeenCalledTimes(1);
  });

  it("shares one request between overlapping loads", async () => {
    await Promise.all([
      resolved_reaction("shared", "sent"),
      resolved_reaction("shared", "sent"),
    ]);

    expect(api_mocks.get_mail_item).toHaveBeenCalledTimes(1);
  });
});
