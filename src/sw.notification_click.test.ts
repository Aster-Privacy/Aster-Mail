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

type Listener = (event: unknown) => void;

let listeners: Map<string, Listener>;
let open_window: ReturnType<typeof vi.fn>;

async function click(url: string): Promise<void> {
  const pending: Promise<unknown>[] = [];

  listeners.get("notificationclick")!({
    notification: { close: vi.fn(), data: { url } },
    waitUntil: (promise: Promise<unknown>) => pending.push(promise),
  });
  await Promise.all(pending);
}

beforeEach(async () => {
  listeners = new Map();
  open_window = vi.fn(async () => null);
  vi.stubGlobal("caches", {
    keys: vi.fn(async () => []),
    delete: vi.fn(async () => true),
    open: vi.fn(async () => ({ match: async () => undefined })),
  });
  vi.stubGlobal("self", {
    addEventListener: (type: string, listener: Listener) => {
      listeners.set(type, listener);
    },
    skipWaiting: vi.fn(),
    clients: {
      claim: vi.fn(async () => undefined),
      matchAll: vi.fn(async () => []),
      openWindow: open_window,
    },
    registration: { showNotification: vi.fn(), getNotifications: vi.fn() },
    location: { origin: "https://app.astermail.org" },
    navigator: { language: "en" },
  });
  vi.resetModules();
  await import("./sw");
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("service worker notification click", () => {
  it("opens the New senders page", async () => {
    await click("/new-senders");

    expect(open_window).toHaveBeenCalledWith("/new-senders");
  });

  it("sends unknown paths to the inbox root", async () => {
    await click("/admin");

    expect(open_window).toHaveBeenCalledWith("/");
  });
});
