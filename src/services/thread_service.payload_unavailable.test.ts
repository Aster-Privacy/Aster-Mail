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
import { beforeEach, describe, expect, it, vi } from "vitest";

const api_mocks = vi.hoisted(() => ({
  get_thread_messages: vi.fn(),
}));

const envelope_mocks = vi.hoisted(() => ({
  decrypt_mail_envelope: vi.fn(),
}));

vi.mock("./api/mail", () => ({
  get_mail_item: vi.fn(),
  create_thread: vi.fn(),
  link_mail_to_thread: vi.fn(),
  list_mail_items: vi.fn(),
  ...api_mocks,
}));

vi.mock("./crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  get_passphrase_bytes: vi.fn(),
  get_vault_from_memory: vi.fn(() => null),
  wait_for_keys_ready: vi.fn(async () => undefined),
  on_vault_cleared: vi.fn(() => () => {}),
}));

vi.mock("./crypto/ratchet_manager", () => ({
  parse_ratchet_envelope: vi.fn(() => null),
  decrypt_ratchet_message: vi.fn(),
}));

vi.mock("./crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => envelope_mocks);

const { fetch_and_decrypt_thread_messages } = await import("./thread_service");
const { clear_thread_decrypt_cache } = await import("./thread_decrypt_cache");
const { get_active_translations } = await import("@/lib/i18n/translations");

function message(id: string, extra: Record<string, unknown>) {
  return {
    id,
    item_type: "received",
    encrypted_envelope: "",
    envelope_nonce: "",
    created_at: "2026-11-20T09:00:00.000Z",
    is_external: true,
    ...extra,
  };
}

async function open_thread(messages: ReturnType<typeof message>[]) {
  api_mocks.get_thread_messages.mockResolvedValue({
    data: { thread_token: "thread-1", messages },
  });

  const result = await fetch_and_decrypt_thread_messages(
    "thread-1",
    "me@example.com",
  );

  return result.messages;
}

describe("thread messages whose body could not be fetched", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue(null);
  });

  it("marks a flagged message as temporarily unavailable without decrypting it", async () => {
    const [flagged] = await open_thread([
      message("m1", { payload_unavailable: true }),
    ]);

    expect(flagged.payload_unavailable).toBe(true);
    expect(flagged.body).toBe("");
    expect(flagged.subject).toBe(
      get_active_translations().common.message_temporarily_unavailable,
    );
    expect(envelope_mocks.decrypt_mail_envelope).not.toHaveBeenCalled();
  });

  it("keeps the decrypt failure placeholder for an unflagged empty envelope", async () => {
    const [plain] = await open_thread([message("m2", {})]);

    expect(plain.payload_unavailable).toBeUndefined();
    expect(plain.subject).toBe(
      get_active_translations().common.unable_to_decrypt,
    );
  });

  it("keeps the decrypted copy when a later fetch cannot load the body", async () => {
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue({
      subject: "Start minimized",
      body_text: "Hello there",
      from: { name: "Nikola", email: "nikola@example.com" },
      to: [],
      sent_at: "2026-11-20T09:00:00.000Z",
    });

    const stored = { encrypted_envelope: "cipher", envelope_nonce: "nonce" };
    const [first] = await open_thread([message("m3", stored)]);
    const [second] = await open_thread([
      message("m3", {
        encrypted_envelope: "",
        envelope_nonce: "",
        payload_unavailable: true,
      }),
    ]);

    expect(first.sender_name).toBe("Nikola");
    expect(second.sender_name).toBe("Nikola");
    expect(second.body).toBe(first.body);
    expect(second.payload_unavailable).toBeUndefined();
  });
});
