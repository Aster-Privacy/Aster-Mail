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

vi.mock("./crypto/ratchet_manager", () => ({
  parse_ratchet_envelope: vi.fn(() => null),
  decrypt_ratchet_message: vi.fn(),
}));

vi.mock("./crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: <T>(items: T[]) => items,
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => envelope_mocks);

const { start_reactions, attach_reactions } =
  await import("./reaction_preload");
const { clear_thread_decrypt_cache } = await import("./thread_decrypt_cache");
const { REACTION_PAINT_WAIT_MS } = await import("./load_deadline");

const OUR_EMAIL = "hello@astermail.org";
const THUMBS_UP = "\u{1F44D}";

const summary = () => [
  {
    reaction_mail_item_id: "reaction-1",
    source: "internal" as const,
    created_at: "2026-11-26T09:00:00.000Z",
  },
];

const message = () =>
  ({
    id: "message-1",
    reactions: summary(),
  }) as unknown as DecryptedThreadMessage;

async function load() {
  const opened = message();

  await attach_reactions(opened, start_reactions(summary(), OUR_EMAIL));

  return opened;
}

describe("reaction preload", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    api_mocks.get_mail_item.mockResolvedValue({
      data: {
        id: "reaction-1",
        item_type: "sent",
        encrypted_envelope: "env",
        envelope_nonce: "nonce",
        created_at: "2026-11-26T09:00:00.000Z",
      },
    });
    envelope_mocks.decrypt_mail_envelope.mockResolvedValue({
      body_text: JSON.stringify({ aster_reaction: true, emoji: THUMBS_UP }),
      from: { name: "Hello", email: OUR_EMAIL },
    });
  });

  it("has the emoji on the message before first paint", async () => {
    expect((await load()).reactions![0].emoji).toBe(THUMBS_UP);
  });

  it("reopens without fetching the reaction again", async () => {
    await load();

    expect((await load()).reactions![0].emoji).toBe(THUMBS_UP);
    expect(api_mocks.get_mail_item).toHaveBeenCalledTimes(1);
  });

  it("shares one request between a hover and an open", async () => {
    await Promise.all([load(), load()]);

    expect(api_mocks.get_mail_item).toHaveBeenCalledTimes(1);
  });

  it("fetches again after the caches are cleared", async () => {
    await load();
    clear_thread_decrypt_cache();
    await load();

    expect(api_mocks.get_mail_item).toHaveBeenCalledTimes(2);
  });

  it("does not hold the message for a slow reaction", async () => {
    vi.useFakeTimers();
    api_mocks.get_mail_item.mockReturnValue(new Promise(() => {}));

    const opened = message();
    const attached = attach_reactions(
      opened,
      start_reactions(summary(), "slow@astermail.org"),
    );

    await vi.advanceTimersByTimeAsync(REACTION_PAINT_WAIT_MS);
    await attached;

    expect(opened.reactions![0].emoji).toBeUndefined();
    vi.useRealTimers();
  });
});
