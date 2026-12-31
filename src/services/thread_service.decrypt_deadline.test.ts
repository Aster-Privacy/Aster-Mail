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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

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
const { THREAD_MESSAGE_DECRYPT_DEADLINE_MS } = await import(
  "./load_deadline"
);

const THREAD_SIZE = 14;
const STUCK_ID = "m07";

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

describe("a thread with one message whose decrypt never finishes", () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    api_mocks.get_thread_messages.mockResolvedValue({
      data: { thread_token: "thread-1", messages: thread_items() },
    });
    envelope_mocks.decrypt_mail_envelope.mockImplementation(
      async (_cipher: string, _nonce: string, id: string) => {
        if (id === STUCK_ID) await new Promise<never>(() => {});

        return {
          subject: "Re: Having Issues",
          body_text: `Body of ${id}`,
          from: { name: "Support", email: "support@example.com" },
          to: [],
          sent_at: sent_at(Number(id.slice(1)) - 1),
        };
      },
    );
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("still returns every message once the deadline passes", async () => {
    let result: Awaited<
      ReturnType<typeof fetch_and_decrypt_thread_messages>
    > | null = null;

    void fetch_and_decrypt_thread_messages("thread-1", "me@example.com").then(
      (value) => {
        result = value;
      },
    );

    await vi.advanceTimersByTimeAsync(THREAD_MESSAGE_DECRYPT_DEADLINE_MS + 50);

    expect(result).not.toBeNull();
    const settled = result!;

    expect(settled.messages.map((m) => m.id)).toEqual(
      thread_items().map((m) => m.id),
    );

    const stuck = settled.messages.find((m) => m.id === STUCK_ID)!;

    expect(stuck.payload_unavailable).toBe(true);
    expect(stuck.body).toBe("");
    expect(stuck.e2e_verified).toBeUndefined();
    expect(settled.signature).toBeUndefined();
    expect(
      settled.messages
        .filter((m) => m.id !== STUCK_ID)
        .every((m) => m.body.includes(`Body of ${m.id}`)),
    ).toBe(true);
  });

  it("keeps waiting for a slow message while the page is busy", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] });
    const fake_now = performance.now.bind(performance);
    const busy_clock = vi
      .spyOn(performance, "now")
      .mockImplementation(() => fake_now() * 3);
    let finish_slow = (): void => undefined;
    const slow = new Promise<void>((resolve) => {
      finish_slow = resolve;
    });

    envelope_mocks.decrypt_mail_envelope.mockImplementation(
      async (_cipher: string, _nonce: string, id: string) => {
        if (id === STUCK_ID) await slow;

        return {
          subject: "Re: Having Issues",
          body_text: `Body of ${id}`,
          from: { name: "Support", email: "support@example.com" },
          to: [],
          sent_at: sent_at(Number(id.slice(1)) - 1),
        };
      },
    );

    try {
      const pending = fetch_and_decrypt_thread_messages(
        "thread-1",
        "me@example.com",
      );

      await vi.advanceTimersByTimeAsync(
        THREAD_MESSAGE_DECRYPT_DEADLINE_MS + 1_000,
      );
      finish_slow();
      await vi.advanceTimersByTimeAsync(1_000);

      const settled = await pending;
      const late = settled.messages.find((m) => m.id === STUCK_ID)!;

      expect(late.payload_unavailable).not.toBe(true);
      expect(late.body).toContain(`Body of ${STUCK_ID}`);
    } finally {
      busy_clock.mockRestore();
    }
  });
});
