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

const storage = vi.hoisted(() => ({ refuse_files: true }));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (key: string, value: unknown) => {
    const entries = value as { payload?: { attachments?: unknown[] } }[];

    if (
      storage.refuse_files &&
      entries.some((entry) => (entry.payload?.attachments?.length ?? 0) > 0)
    ) {
      throw new Error("quota");
    }
    localStorage.setItem(key, JSON.stringify(value));
  },
  device_retrieve: async (key: string) => {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  },
}));

function entry(id: string, attachments: unknown[]) {
  return {
    id,
    pending: {
      id,
      to: ["a@example.com"],
      subject: "s",
      body: "b",
      scheduled_time: Date.now(),
      total_seconds: 5,
      owner_account_id: "account-a",
    },
    payload: {
      to: ["a@example.com"],
      subject: "s",
      body: "b",
      attachments: attachments as never,
    },
  };
}

const file = { id: "f1", name: "report.pdf", size: 4, mime_type: "a/b" };

beforeEach(() => {
  localStorage.clear();
  storage.refuse_files = true;
  vi.resetModules();
});

describe("held composes whose attachments could not be stored", () => {
  it("marks the stored copy as missing its attachments", async () => {
    const first = await import("./held_compose_store");

    await first.keep_held_compose("account-a", entry("one", [file]));

    vi.resetModules();
    const second = await import("./held_compose_store");
    const [taken] = await second.take_held_compose("account-a");

    expect(taken?.payload?.attachments).toBeUndefined();
    expect(taken?.payload?.attachments_missing).toBe(true);
  });

  it("keeps the attachments in the tab that still has them", async () => {
    const store = await import("./held_compose_store");

    await store.keep_held_compose("account-a", entry("two", [file]));

    const [claimed] = await store.claim_held_compose("account-a");

    expect(claimed?.payload?.attachments).toHaveLength(1);
    expect(claimed?.payload?.attachments_missing).toBeUndefined();
  });

  it("does not mark an entry that had no attachments", async () => {
    const first = await import("./held_compose_store");

    await first.keep_held_compose("account-a", entry("three", []));

    vi.resetModules();
    const second = await import("./held_compose_store");
    const [taken] = await second.take_held_compose("account-a");

    expect(taken?.payload?.attachments_missing).toBeUndefined();
  });
});
