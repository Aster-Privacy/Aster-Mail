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
vi.mock("./shared", () => ({
  SettingsHeader: () => null,
  chip_selected_style: {},
}));
vi.mock("./blocked_senders_tab", () => ({
  BlockedSendersTab: () => <p>blocked-content</p>,
}));
vi.mock("./allowlist_tab", () => ({ AllowlistTab: () => null }));
vi.mock("./auto_forward_tab", () => ({ AutoForwardTab: () => null }));
vi.mock("./vacation_reply_tab", () => ({ VacationReplyTab: () => null }));
vi.mock("@/components/settings/export_section", () => ({
  ExportSection: () => null,
}));
vi.mock("@/components/settings/screener_section", () => ({
  ScreenerSection: () => <p>screener-content</p>,
}));

import { SenderFiltersSection } from "./sender_filters_section";

import { reset_screener_store } from "@/stores/screener_store";

const SETTINGS = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

let container: HTMLDivElement;
let root: Root;

async function render(initial_tab: "screener" | null = null) {
  await act(async () => {
    root.render(
      <SenderFiltersSection
        initial_tab={initial_tab}
        on_back={() => {}}
        on_close={() => {}}
      />,
    );
  });
  await act(async () => {
    for (let i = 0; i < 6; i++) await Promise.resolve();
  });
}

function tab_names(): string[] {
  return Array.from(container.querySelectorAll("button")).map(
    (button) => button.textContent ?? "",
  );
}

beforeEach(() => {
  reset_screener_store();
  api.list_held_senders.mockResolvedValue({ status: "ok", data: [] });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.clearAllMocks();
});

describe("SenderFiltersSection screener tab", () => {
  it("shows the tab only when the server supports it", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });
    await render();
    expect(tab_names()).not.toContain("Screener");

    act(() => root.unmount());
    reset_screener_store();
    root = createRoot(container);
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: SETTINGS,
    });
    await render();
    expect(tab_names()).toContain("Screener");
  });

  it("opens the screener from a deep link", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: SETTINGS,
    });

    await render("screener");

    expect(container.textContent).toContain("screener-content");
  });

  it("stays on the screener when only the sender list fails", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: SETTINGS,
    });
    api.list_held_senders.mockResolvedValue({ status: "error", message: "x" });

    await render("screener");

    expect(container.textContent).toContain("screener-content");
  });

  it("falls back to Blocked when the deep-linked screener is missing", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });

    await render("screener");

    expect(container.textContent).toContain("blocked-content");
  });
});
