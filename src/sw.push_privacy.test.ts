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

type Listener = (event: unknown) => void;

let listeners: Map<string, Listener>;
let shown: { title: string; options: Record<string, unknown> }[];

async function push(payload: unknown): Promise<void> {
  const pending: Promise<unknown>[] = [];
  const listener = listeners.get("push");

  expect(listener).toBeDefined();
  listener!({
    data: { json: () => payload, text: () => JSON.stringify(payload) },
    waitUntil: (promise: Promise<unknown>) => pending.push(promise),
  });
  await Promise.all(pending);
}

beforeEach(async () => {
  listeners = new Map();
  shown = [];

  vi.stubGlobal("caches", {
    open: vi.fn(async () => ({ match: vi.fn(async () => undefined) })),
  });
  vi.stubGlobal("self", {
    addEventListener: (type: string, listener: Listener) => {
      listeners.set(type, listener);
    },
    skipWaiting: vi.fn(),
    clients: {
      claim: vi.fn(async () => undefined),
      matchAll: vi.fn(async () => []),
    },
    registration: {
      getNotifications: vi.fn(async () => []),
      showNotification: vi.fn(
        async (title: string, options: Record<string, unknown>) => {
          shown.push({ title, options });
        },
      ),
    },
    navigator: { language: "en-US" },
    location: { origin: "https://app.astermail.org" },
  });

  vi.resetModules();
  await import("./sw");
});

describe("service worker push content", () => {
  it("never shows a sender or subject from the push payload", async () => {
    await push({
      type: "new_mail",
      title: "Ada Lovelace",
      body: "Quarterly numbers",
      sender: "ada@analytical.engine",
      subject: "Quarterly numbers",
      icon: "https://analytical.engine/avatar.png",
      url: "/email/4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
      item_id: "4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
    });

    expect(shown).toHaveLength(1);

    const text = JSON.stringify(shown[0]);

    expect(shown[0].title).toBe("Aster Mail");
    expect(shown[0].options.body).toBe("You have a new message");
    expect(shown[0].options.icon).toBe("/pwa-192x192.png");
    expect(text).not.toContain("Ada");
    expect(text).not.toContain("Quarterly");
    expect(text).not.toContain("analytical");
  });

  it("tags new mail the same way the open page does", async () => {
    await push({
      type: "new_mail",
      title: "Ada Lovelace",
      body: "Quarterly numbers",
      item_id: "4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
    });

    expect(shown[0].options.tag).toBe(
      "email-4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
    );
  });

  it("still shows a silent notification during quiet hours", async () => {
    const quiet_hours = { enabled: true, start: "0:00", end: "0:00" };

    vi.stubGlobal("caches", {
      open: vi.fn(async () => ({
        match: vi.fn(async (url: string) =>
          url === "/__aster_push_mutes"
            ? new Response(
                JSON.stringify({ has_muted_categories: false, quiet_hours }),
              )
            : undefined,
        ),
      })),
    });

    await push({
      type: "new_mail",
      item_id: "4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
    });
    expect(shown).toHaveLength(1);
    expect(shown[0].options.silent).toBe(true);
    expect(shown[0].options.renotify).toBe(false);
    expect(shown[0].options.tag).toBe(
      "email-4f0c2a8e-91b3-4c4e-9a52-0d3f1e2b7c11",
    );

    await push({ type: "test" });
    expect(shown).toHaveLength(2);
    expect(shown[1].options.silent).toBeUndefined();
  });

  it("ignores an item id that carries text", async () => {
    await push({ type: "new_mail", item_id: "Quarterly numbers from Ada" });

    expect(shown[0].options.tag).toBe("new_mail");
  });

  it("keeps reaction pushes generic", async () => {
    await push({ type: "reaction", title: "Ada Lovelace", body: "Liked it" });

    expect(shown[0].title).toBe("Aster Mail");
    expect(shown[0].options.body).toBe("You have a new reaction");
  });
});
