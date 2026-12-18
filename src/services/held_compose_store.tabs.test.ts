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

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (key: string, value: unknown) => {
    await Promise.resolve();
    localStorage.setItem(key, JSON.stringify(value));
  },
  device_retrieve: async (key: string) => {
    await Promise.resolve();
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  },
}));

type StoreModule = typeof import("./held_compose_store");

const held_names = new Set<string>();
const queues = new Map<string, Promise<unknown>>();

const fake_locks = {
  request: (name: string, task: () => Promise<unknown>) => {
    if (name.startsWith("astermail_held_compose_tab_")) {
      held_names.add(name);

      return task();
    }

    const run = (queues.get(name) ?? Promise.resolve()).then(task, task);

    queues.set(
      name,
      run.catch(() => undefined),
    );

    return run;
  },
  query: async () => ({
    held: Array.from(held_names, (name) => ({ name })),
    pending: [],
  }),
};

async function load_tab(): Promise<{ store: StoreModule; tab: string }> {
  const before = new Set(held_names);

  vi.resetModules();
  const store = await import("./held_compose_store");
  const tab = Array.from(held_names).find((name) => !before.has(name)) ?? "";

  return { store, tab };
}

function entry(id: string, body: string) {
  return {
    id,
    pending: {
      id,
      to: ["a@example.com"],
      subject: "s",
      body,
      scheduled_time: Date.now(),
      total_seconds: 5,
      owner_account_id: "account-a",
    },
    payload: { to: ["a@example.com"], subject: "s", body },
  };
}

beforeEach(() => {
  localStorage.clear();
  held_names.clear();
  queues.clear();
  Object.defineProperty(navigator, "locks", {
    configurable: true,
    value: fake_locks,
  });
});

afterEach(() => {
  Reflect.deleteProperty(navigator, "locks");
});

describe("held composes across tabs", () => {
  it("keeps both entries when two tabs write at once", async () => {
    const first = await load_tab();
    const second = await load_tab();

    await Promise.all([
      first.store.keep_held_compose("account-a", entry("one", "from first")),
      second.store.keep_held_compose("account-a", entry("two", "from second")),
    ]);

    const stored = JSON.parse(
      localStorage.getItem("astermail_held_compose_account-a") ?? "[]",
    ) as { id: string }[];

    expect(stored.map((item) => item.id).sort()).toEqual(["one", "two"]);
  });

  it("leaves an entry to the open tab that holds it", async () => {
    const first = await load_tab();

    await first.store.keep_held_compose("account-a", entry("one", "held"));

    const second = await load_tab();

    expect(await second.store.take_held_compose("account-a")).toEqual([]);

    held_names.delete(first.tab);

    const taken = await second.store.take_held_compose("account-a");

    expect(taken.map((item) => item.id)).toEqual(["one"]);
    expect(await second.store.take_held_compose("account-a")).toEqual([]);
  });
});
