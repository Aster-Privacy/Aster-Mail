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

const THREAD_SIZE = 12;
const SLOW_ID = "m01";

function sent_at(index: number): string {
  return new Date(Date.UTC(2026, 11, 1, 9, index)).toISOString();
}

function thread_items() {
  return Array.from({ length: THREAD_SIZE }, (_, index) => {
    const id = `m${String(index + 1).padStart(2, "0")}`;

    return {
      id,
      item_type: "received",
      encrypted_envelope: `cipher-${id}`,
      envelope_nonce: `nonce-${id}`,
      created_at: sent_at(index),
      is_external: false,
    };
  });
}

function envelope_for(id: string) {
  const index = Number(id.slice(1)) - 1;

  return {
    subject: "Re: Having Issues",
    body_text: `Body of ${id}`,
    from: { name: "Support", email: "support@example.com" },
    to: [],
    sent_at: sent_at(index),
  };
}

describe("opening a long thread with one slow message", () => {
  let release_slow: () => void = () => {};

  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    api_mocks.get_thread_messages.mockResolvedValue({
      data: { thread_token: "thread-1", messages: thread_items() },
    });
    envelope_mocks.decrypt_mail_envelope.mockImplementation(
      async (_cipher: string, _nonce: string, id: string) => {
        if (id === SLOW_ID) {
          await new Promise<void>((resolve) => {
            release_slow = resolve;
          });
        }

        return envelope_for(id);
      },
    );
  });

  it("shows every other message before the slow one finishes", async () => {
    const partials: { ids: string[]; pending: number }[] = [];

    const opening = fetch_and_decrypt_thread_messages(
      "thread-1",
      "me@example.com",
      {
        on_partial: ({ messages, pending }) =>
          partials.push({ ids: messages.map((m) => m.id), pending }),
      },
    );

    await vi.waitFor(() => {
      expect(partials.at(-1)?.ids.length).toBe(THREAD_SIZE - 1);
    });

    const before_release = partials.at(-1)!;

    expect(before_release.pending).toBe(1);
    expect(before_release.ids).not.toContain(SLOW_ID);
    expect(before_release.ids).toEqual([...before_release.ids].sort());

    release_slow();
    const result = await opening;

    expect(result.messages.map((m) => m.id)).toEqual(
      thread_items().map((m) => m.id),
    );
    expect(result.messages[0].body).toContain("Body of m01");
    expect(
      result.messages.every((m) => m.sender_name === "Support"),
    ).toBe(true);
  });

  it("still waits for every message before returning", async () => {
    let settled = false;
    const opening = fetch_and_decrypt_thread_messages(
      "thread-1",
      "me@example.com",
      { on_partial: () => {} },
    ).then((result) => {
      settled = true;

      return result;
    });

    await vi.waitFor(() => {
      expect(envelope_mocks.decrypt_mail_envelope).toHaveBeenCalledTimes(
        THREAD_SIZE,
      );
    });
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(settled).toBe(false);

    release_slow();
    const result = await opening;

    expect(result.messages).toHaveLength(THREAD_SIZE);
  });
});

describe("opening a long thread whose messages decrypt one after another", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    api_mocks.get_thread_messages.mockResolvedValue({
      data: { thread_token: "thread-1", messages: thread_items() },
    });
    envelope_mocks.decrypt_mail_envelope.mockImplementation(
      async (_cipher: string, _nonce: string, id: string) => {
        const wait_ms = ((Number(id.slice(1)) * 7) % THREAD_SIZE) * 5;

        await new Promise((resolve) => setTimeout(resolve, wait_ms));

        return envelope_for(id);
      },
    );
  });

  it("does not redraw the thread for each message that arrives", async () => {
    const on_partial = vi.fn();

    const result = await fetch_and_decrypt_thread_messages(
      "thread-1",
      "me@example.com",
      { on_partial },
    );

    expect(result.messages).toHaveLength(THREAD_SIZE);
    expect(on_partial).not.toHaveBeenCalled();
  });
});
