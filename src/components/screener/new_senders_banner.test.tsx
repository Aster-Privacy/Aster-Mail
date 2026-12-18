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
import type { HeldSenderWire } from "@/services/api/screener";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const api = vi.hoisted(() => ({
  get_screener_settings: vi.fn(),
  list_held_senders: vi.fn(),
}));

vi.mock("@/services/api/screener", () => api);
vi.mock("@/services/api/blocked_senders", () => ({}));
vi.mock("@/components/screener/held_items", () => ({
  load_held_items: vi.fn(async () => []),
}));
vi.mock("@/components/screener/release_contacts", () => ({
  release_contact_senders: vi.fn(async () => []),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/lib/i18n/context", async () => {
  const { en_translate } = await import("@/tests/en_translate");

  return { use_i18n: () => ({ t: en_translate }) };
});

import {
  NewSendersBanner,
  should_show_screener_banner,
} from "./new_senders_banner";

import {
  get_screener_snapshot,
  reset_screener_store,
} from "@/stores/screener_store";

const SETTINGS = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

function held(id: string, first_held_at: string): HeldSenderWire {
  return {
    id,
    address: `${id}@northwind.example`,
    item_ids: [],
    count: 1,
    first_held_at,
    latest_at: first_held_at,
    delivered_to: null,
  };
}

let container: HTMLDivElement;
let root: Root;

async function render(on_review = vi.fn()) {
  await act(async () => {
    root.render(<NewSendersBanner on_review={on_review} />);
  });
  await act(async () => {
    await Promise.resolve();
  });

  return on_review;
}

beforeEach(() => {
  vi.useFakeTimers({ now: new Date("2026-12-17T10:00:00Z"), toFake: ["Date"] });
  reset_screener_store();
  api.get_screener_settings.mockResolvedValue({
    status: "ok",
    data: SETTINGS,
  });
  api.list_held_senders.mockResolvedValue({
    status: "ok",
    data: [
      held("a", "2026-12-11T09:00:00Z"),
      held("b", "2026-12-15T09:00:00Z"),
      held("c", "2026-12-16T09:00:00Z"),
    ],
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe("NewSendersBanner", () => {
  it("renders nothing while unsupported", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });

    await render();

    expect(container.textContent).toBe("");
  });

  it("renders nothing while screening is off", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: { ...SETTINGS, enabled: false },
    });

    await render();

    expect(container.textContent).toBe("");
  });

  it("renders nothing with no waiting senders", async () => {
    api.list_held_senders.mockResolvedValue({ status: "ok", data: [] });

    await render();

    expect(container.textContent).toBe("");
  });

  it("renders nothing when loading failed", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "error",
      message: "offline",
    });

    await render();

    expect(container.textContent).toBe("");
  });

  it("shows the count and oldest wait", async () => {
    await render();

    expect(container.textContent).toContain("3 new senders are waiting");
    expect(container.textContent).toContain(
      "Their mail is held until you decide. The oldest has waited 6 days.",
    );
  });

  it("uses singular copy for one sender and one day", async () => {
    api.list_held_senders.mockResolvedValue({
      status: "ok",
      data: [held("a", "2026-12-16T09:00:00Z")],
    });

    await render();

    expect(container.textContent).toContain("1 new sender is waiting");
    expect(container.textContent).toContain("The oldest has waited 1 day.");
  });

  it("says today for mail held today", async () => {
    api.list_held_senders.mockResolvedValue({
      status: "ok",
      data: [held("a", "2026-12-17T08:00:00Z")],
    });

    await render();

    expect(container.textContent).toContain("The oldest arrived today.");
  });

  it("has no dismiss button", async () => {
    await render();

    const buttons = Array.from(container.querySelectorAll("button"));

    expect(buttons.map((b) => b.textContent)).toEqual(["Review senders"]);
  });

  it("calls on_review", async () => {
    const on_review = await render();

    act(() => {
      container.querySelector("button")?.click();
    });

    expect(on_review).toHaveBeenCalledTimes(1);
  });

  it("refreshes when the window regains focus after a while", async () => {
    await render();
    expect(api.get_screener_settings).toHaveBeenCalledTimes(1);

    vi.setSystemTime(new Date("2026-12-17T10:05:00Z"));
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
      await Promise.resolve();
    });

    expect(api.get_screener_settings).toHaveBeenCalledTimes(2);
  });

  it("announces politely", async () => {
    await render();

    expect(container.querySelector("[role='status']")).not.toBeNull();
    expect(get_screener_snapshot().senders).toHaveLength(3);
  });
});

describe("should_show_screener_banner", () => {
  const base = {
    view: "inbox",
    categories_enabled: true,
    active_category: "primary",
    full_viewer_open: false,
    selection_mode: false,
  };

  it("shows on the Primary tab of the inbox", () => {
    expect(should_show_screener_banner(base)).toBe(true);
  });

  it("shows in the inbox when categories are off", () => {
    expect(
      should_show_screener_banner({
        ...base,
        categories_enabled: false,
        active_category: "promotions",
      }),
    ).toBe(true);
  });

  it("hides on other category tabs", () => {
    expect(
      should_show_screener_banner({ ...base, active_category: "updates" }),
    ).toBe(false);
  });

  it("hides outside the inbox", () => {
    expect(should_show_screener_banner({ ...base, view: "all" })).toBe(false);
    expect(should_show_screener_banner({ ...base, view: "folder-x" })).toBe(
      false,
    );
  });

  it("hides behind the full email viewer and while selecting", () => {
    expect(
      should_show_screener_banner({ ...base, full_viewer_open: true }),
    ).toBe(false);
    expect(should_show_screener_banner({ ...base, selection_mode: true })).toBe(
      false,
    );
  });
});
