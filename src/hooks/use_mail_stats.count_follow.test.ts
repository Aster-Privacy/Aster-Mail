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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const mock_get_mail_stats = vi.fn();

vi.mock("@/contexts/auth_context", () => ({
  use_auth: () => ({ user: { id: "user_a" }, has_keys: true }),
}));
vi.mock("@/services/api/mail", () => ({
  get_mail_stats: (...args: unknown[]) => mock_get_mail_stats(...args),
}));
vi.mock("@/services/api/contacts", () => ({
  get_contacts_count: () => Promise.resolve({ data: { count: 0 } }),
}));
vi.mock("@/services/api/snooze", () => ({
  list_snoozed_emails: () => Promise.resolve({ data: [] }),
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: () => true,
  on_keys_ready: () => () => {},
}));
vi.mock("@/native/widget_bridge", () => ({ sync_widget_data: () => {} }));
vi.mock("@/native/pwa_badge", () => ({ update_pwa_badge: () => {} }));
vi.mock("@/native/tauri_tray", () => ({ update_tray_badge: () => {} }));
vi.mock("@/services/low_network_state", () => ({
  is_low_network: () => false,
}));

import { MAIL_EVENTS } from "./mail_events";
import {
  clear_mail_stats,
  inbox_count_grew,
  invalidate_mail_stats,
} from "./use_mail_stats";

function server_stats(inbox: number, unread: number) {
  return {
    data: {
      total_items: 100,
      inbox,
      sent: 0,
      drafts: 0,
      scheduled: 0,
      starred: 0,
      archived: 0,
      spam: 0,
      trash: 0,
      unread,
      storage_used_bytes: 0,
      storage_total_bytes: 1073741824,
    },
    error: undefined,
  };
}

async function settle(): Promise<void> {
  for (let i = 0; i < 6; i += 1) await Promise.resolve();
  await new Promise((r) => setTimeout(r, 0));
}

describe("use_mail_stats inbox count follow", () => {
  let grew: { inbox: number; unread: number }[] = [];
  const on_grew = (event: Event) => {
    grew.push((event as CustomEvent<{ inbox: number; unread: number }>).detail);
  };

  beforeEach(() => {
    localStorage.clear();
    clear_mail_stats();
    mock_get_mail_stats.mockReset();
    grew = [];
    window.addEventListener(MAIL_EVENTS.INBOX_COUNT_GREW, on_grew);
  });

  afterEach(() => {
    window.removeEventListener(MAIL_EVENTS.INBOX_COUNT_GREW, on_grew);
    clear_mail_stats();
    localStorage.clear();
  });

  it("announces new mail when the server inbox count grows", async () => {
    mock_get_mail_stats.mockResolvedValueOnce(server_stats(50, 3));
    invalidate_mail_stats();
    await settle();

    expect(grew).toEqual([]);

    mock_get_mail_stats.mockResolvedValueOnce(server_stats(51, 4));
    invalidate_mail_stats();
    await settle();

    expect(grew).toEqual([{ inbox: 51, unread: 4 }]);
  });

  it("stays quiet when the server counts hold or drop", async () => {
    mock_get_mail_stats.mockResolvedValueOnce(server_stats(50, 3));
    invalidate_mail_stats();
    await settle();
    mock_get_mail_stats.mockResolvedValueOnce(server_stats(50, 3));
    invalidate_mail_stats();
    await settle();
    mock_get_mail_stats.mockResolvedValueOnce(server_stats(49, 2));
    invalidate_mail_stats();
    await settle();

    expect(grew).toEqual([]);
  });

  it("starts over after the account changes", async () => {
    mock_get_mail_stats.mockResolvedValueOnce(server_stats(10, 1));
    invalidate_mail_stats();
    await settle();

    clear_mail_stats();

    mock_get_mail_stats.mockResolvedValueOnce(server_stats(80, 9));
    invalidate_mail_stats();
    await settle();

    expect(grew).toEqual([]);
  });

  it("compares inbox and unread against a prior server reading", () => {
    expect(inbox_count_grew(null, { inbox: 5, unread: 5 })).toBe(false);
    expect(
      inbox_count_grew({ inbox: 2, unread: 1 }, { inbox: 3, unread: 1 }),
    ).toBe(true);
    expect(
      inbox_count_grew({ inbox: 2, unread: 1 }, { inbox: 2, unread: 2 }),
    ).toBe(true);
    expect(
      inbox_count_grew({ inbox: 2, unread: 1 }, { inbox: 2, unread: 1 }),
    ).toBe(false);
  });
});
