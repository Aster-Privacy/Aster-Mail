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
import { createRoot, type Root } from "react-dom/client";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const store = vi.hoisted(() => ({
  waiting: false,
  offer: true,
  address: null as string | null,
  listeners: new Set<() => void>(),
  watch: vi.fn(),
  unwatch: vi.fn(),
  keep: vi.fn(),
  start_over: vi.fn(async () => true),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({
    t: (key: string, values?: Record<string, string>) =>
      values ? `${key}:${Object.values(values).join(",")}` : key,
  }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/services/crypto/kept_contact_keys", () => ({
  are_kept_contact_keys_waiting: () => store.waiting,
  kept_contact_keys_offer_start_over: () => store.waiting && store.offer,
  kept_contact_keys_owner_address: () => (store.waiting ? store.address : null),
  subscribe_kept_contact_keys: (listener: () => void) => {
    store.listeners.add(listener);

    return () => store.listeners.delete(listener);
  },
  watch_kept_contact_keys: () => {
    store.watch();

    return store.unwatch;
  },
  keep_saved_contact_keys: store.keep,
  start_over_contact_keys: store.start_over,
}));

import { KeptContactKeysPrompt } from "./kept_contact_keys_prompt";

let container: HTMLDivElement;
let root: Root;

async function set_waiting(waiting: boolean): Promise<void> {
  await act(async () => {
    store.waiting = waiting;
    store.listeners.forEach((listener) => listener());
  });
}

function button(label: string): HTMLButtonElement {
  const found = [...document.querySelectorAll("button")].find(
    (candidate) => candidate.textContent === label,
  );

  expect(found, label).toBeDefined();

  return found as HTMLButtonElement;
}

async function click(label: string): Promise<void> {
  await act(async () => {
    button(label).click();
  });
}

beforeEach(async () => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.clearAllMocks();
  store.waiting = false;
  store.offer = true;
  store.address = null;
  store.listeners.clear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => root.render(<KeptContactKeysPrompt />));
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

describe("KeptContactKeysPrompt", () => {
  it("stays hidden until saved keys need an answer", async () => {
    expect(store.watch).toHaveBeenCalledTimes(1);
    expect(document.body.textContent).not.toContain(
      "common.saved_contact_keys_title",
    );

    await set_waiting(true);

    expect(document.body.textContent).toContain(
      "common.saved_contact_keys_title",
    );
    expect(document.body.textContent).toContain(
      "common.saved_contact_keys_start_over_note",
    );
  });

  it("puts the focus on keeping the saved keys", async () => {
    await set_waiting(true);

    await vi.waitFor(() =>
      expect(document.activeElement).toBe(
        button("common.saved_contact_keys_keep"),
      ),
    );
    await click("common.saved_contact_keys_keep");

    expect(store.keep).toHaveBeenCalledTimes(1);
    expect(store.start_over).not.toHaveBeenCalled();
  });

  it("keeps the saved keys on Escape", async () => {
    await set_waiting(true);
    await act(async () => {
      (document.activeElement ?? document.body).dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
      );
    });

    expect(store.keep).toHaveBeenCalledTimes(1);
    expect(store.start_over).not.toHaveBeenCalled();
  });

  it("starts over only from its own button and reports a failure", async () => {
    store.start_over.mockResolvedValueOnce(false);
    await set_waiting(true);
    await click("common.saved_contact_keys_start_over");

    expect(store.start_over).toHaveBeenCalledTimes(1);
    expect(store.keep).not.toHaveBeenCalled();
    expect(document.body.textContent).toContain("common.something_went_wrong");
  });

  it("names the account the saved keys belong to", async () => {
    store.address = "owner@astermail.org";
    await set_waiting(true);

    expect(document.body.textContent).toContain(
      "common.saved_contact_keys_account:owner@astermail.org",
    );
    expect(document.body.textContent).toContain(
      "common.saved_contact_keys_not_you_note",
    );
    expect(document.body.textContent).not.toContain(
      "common.saved_contact_keys_keep_note",
    );
  });

  it("offers only keeping the keys when starting over is not allowed", async () => {
    store.offer = false;
    await set_waiting(true);

    const labels = [...document.querySelectorAll("button")].map(
      (candidate) => candidate.textContent,
    );

    expect(labels).toContain("common.saved_contact_keys_keep");
    expect(labels).not.toContain("common.saved_contact_keys_start_over");
    expect(document.body.textContent).toContain(
      "common.saved_contact_keys_remove_note",
    );
    expect(document.body.textContent).not.toContain(
      "common.saved_contact_keys_start_over_note",
    );
  });

  it("stops watching when it unmounts", async () => {
    await act(async () => root.render(<></>));

    expect(store.unwatch).toHaveBeenCalledTimes(1);
  });
});
