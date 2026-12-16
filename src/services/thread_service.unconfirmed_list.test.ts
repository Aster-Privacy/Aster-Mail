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
import { beforeEach, describe, expect, it, vi } from "vitest";

const api_mocks = vi.hoisted(() => ({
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
  get_mail_item: vi.fn(),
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

const { fetch_and_decrypt_thread_messages, fetch_and_decrypt_virtual_group } =
  await import("./thread_service");
const { clear_thread_decrypt_cache } = await import("./thread_decrypt_cache");
const { clear_ratchet_verification_status, mark_unconfirmed_sender_plaintext } =
  await import("./crypto/ratchet_verification_status");

const RATCHET_BODY = JSON.stringify({
  type: "double_ratchet_v2",
  sender_identity_key: "sender-identity",
  recipients: {},
});

function received(id: string) {
  return {
    id,
    item_type: "received",
    encrypted_envelope: "env",
    envelope_nonce: "nonce",
    created_at: "2026-11-26T09:00:00.000Z",
    is_external: false,
    is_trashed: false,
  };
}

function ratchet_envelope() {
  return {
    subject: "Hello!",
    body_text: RATCHET_BODY,
    from: { name: "Findley", email: "findley@aster.cx" },
    to: [{ name: "Hello", email: "hello@astermail.org" }],
    cc: [],
    bcc: [],
    sent_at: "2026-11-26T09:00:00.000Z",
  };
}

async function thread_message(id: string) {
  api_mocks.get_thread_messages.mockResolvedValue({
    data: { thread_token: `thread-${id}`, messages: [received(id)] },
  });

  const result = await fetch_and_decrypt_thread_messages(
    `thread-${id}`,
    "hello@astermail.org",
  );

  return result.messages[0];
}

async function group_message(id: string) {
  api_mocks.list_mail_items.mockResolvedValue({
    data: { items: [received(id)] },
  });

  const [message] = await fetch_and_decrypt_virtual_group(
    [id],
    "hello@astermail.org",
  );

  return message;
}

const {
  clear_attachment_keys,
  has_sealed_attachment_manifest,
  is_attachment_row_listed,
} = await import("./crypto/inbound_attachment_keys");
const { ASTER_SUBJECT_BUNDLE_PREFIX } = await import("@/utils/email_crypto");

const LISTED_KEY = "a2V5LWZvci10aGUtbGlzdGVkLWZpbGUtb25seS0xMjM=";

function sealed_plaintext(manifest?: unknown[]): string {
  return (
    ASTER_SUBJECT_BUNDLE_PREFIX +
    JSON.stringify({
      s: "Sealed subject",
      b: "<p>see attached</p>",
      details: {
        v: 1,
        from_name: "Sealed Name",
        to: [{ name: "", email: "sealed@astermail.org" }],
        cc: [],
        sent_at: "2026-12-14T10:00:00.000Z",
      },
      ...(manifest ? { attachment_manifest: manifest } : {}),
    })
  );
}

function listed_entry(seq: number) {
  return {
    seq,
    key: LISTED_KEY,
    filename: "report.pdf",
    content_type: "application/pdf",
    size: 10,
    sha256: "a".repeat(64),
  };
}

function serve_body(body_text: string) {
  envelope_mocks.decrypt_mail_envelope.mockResolvedValue({
    ...ratchet_envelope(),
    body_text,
  });
}

function open_unconfirmed(id: string, plaintext: string) {
  ratchet_mocks.decrypt_ratchet_message.mockImplementation(async () => {
    mark_unconfirmed_sender_plaintext(plaintext, id);

    return plaintext;
  });
}

describe("sealed attachment list in a thread from a sender that is not confirmed", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    clear_ratchet_verification_status();
    clear_attachment_keys();
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(ratchet_envelope());
    ratchet_mocks.parse_ratchet_envelope.mockReturnValue({
      version: "double_ratchet_v2",
    });
  });

  it("registers the list and hides a row it does not name", async () => {
    open_unconfirmed("first", sealed_plaintext([listed_entry(0)]));

    const message = await thread_message("first");

    expect(message.e2e_sender_bound).toBe(false);
    expect(has_sealed_attachment_manifest("first")).toBe(true);
    expect(is_attachment_row_listed("first", 0)).toBe(true);
    expect(is_attachment_row_listed("first", 7)).toBe(false);
  });

  it("follows the same rule in a grouped conversation", async () => {
    open_unconfirmed("grouped", sealed_plaintext([listed_entry(0)]));

    await group_message("grouped");

    expect(has_sealed_attachment_manifest("grouped")).toBe(true);
    expect(is_attachment_row_listed("grouped", 7)).toBe(false);
  });

  it("keeps the list when the message is reopened from the thread cache", async () => {
    open_unconfirmed("cached", sealed_plaintext([listed_entry(0)]));

    await thread_message("cached");
    clear_attachment_keys();
    await thread_message("cached");

    expect(has_sealed_attachment_manifest("cached")).toBe(true);
    expect(is_attachment_row_listed("cached", 7)).toBe(false);
  });

  it("keeps the served subject and details", async () => {
    open_unconfirmed("details", sealed_plaintext([listed_entry(0)]));

    const message = await thread_message("details");

    expect(message.subject).toBe("Hello!");
    expect(message.e2e_details_sealed).toBeFalsy();
    expect(message.to_recipients).toEqual([
      { name: "Hello", email: "hello@astermail.org" },
    ]);
  });

  it("still shows server rows when the body carries no list", async () => {
    open_unconfirmed("legacy", sealed_plaintext());

    await thread_message("legacy");

    expect(has_sealed_attachment_manifest("legacy")).toBe(false);
    expect(is_attachment_row_listed("legacy", 7)).toBe(true);
  });
});

describe("one message id across thread, group, and cache", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    clear_ratchet_verification_status();
    clear_attachment_keys();
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(ratchet_envelope());
    ratchet_mocks.parse_ratchet_envelope.mockReturnValue({
      version: "double_ratchet_v2",
    });
  });

  it("keeps the list when the group shows the same body as the thread", async () => {
    open_unconfirmed("same", sealed_plaintext([listed_entry(0)]));

    await thread_message("same");
    await group_message("same");

    expect(is_attachment_row_listed("same", 0)).toBe(true);
    expect(is_attachment_row_listed("same", 7)).toBe(false);
  });

  it("hides every row when the group serves another body under the same id", async () => {
    open_unconfirmed("swap", sealed_plaintext([listed_entry(0)]));
    await thread_message("swap");

    serve_body(
      JSON.stringify({
        type: "double_ratchet_v2",
        sender_identity_key: "sender-identity",
        header: "other",
        recipients: {},
      }),
    );
    open_unconfirmed("swap", sealed_plaintext([listed_entry(7)]));
    await group_message("swap");

    expect(has_sealed_attachment_manifest("swap")).toBe(true);
    expect(is_attachment_row_listed("swap", 0)).toBe(false);
    expect(is_attachment_row_listed("swap", 7)).toBe(false);
  });
});
