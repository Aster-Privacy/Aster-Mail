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
import type { ReactNode } from "react";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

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
vi.mock("@/components/settings/settings_tab_bar", () => ({
  SettingsTabBar: ({
    active,
    tabs,
  }: {
    active: string;
    tabs: { key: string; label: ReactNode }[];
  }) => (
    <div role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          aria-selected={tab.key === active}
          role="tab"
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </div>
  ),
}));
vi.mock("@/components/settings/mail_rules_section", () => ({
  MailRulesSection: () => <p>rules-content</p>,
}));
vi.mock("@/components/settings/blocked_section", () => ({
  BlockedSection: () => null,
}));
vi.mock("@/components/settings/allowlist_section", () => ({
  AllowlistSection: () => null,
}));
vi.mock("@/components/settings/auto_forward_section", () => ({
  AutoForwardSection: () => null,
}));
vi.mock("@/components/settings/vacation_reply_section", () => ({
  VacationReplySection: () => null,
}));
vi.mock("@/components/settings/screener_section", () => ({
  ScreenerSection: () => <p>screener-content</p>,
}));

import { RulesGroupSection } from "./rules_group_section";

import { reset_screener_store } from "@/stores/screener_store";
import { request_settings_tab } from "@/components/settings/settings_content_helpers";

let container: HTMLDivElement;
let root: Root;

async function render() {
  await act(async () => {
    root.render(
      <MemoryRouter>
        <RulesGroupSection />
      </MemoryRouter>,
    );
  });
  await act(async () => {
    for (let i = 0; i < 12; i++) await Promise.resolve();
  });
}

function selected_tab(): string {
  return (
    container.querySelector("[role='tab'][aria-selected='true']")
      ?.textContent ?? ""
  );
}

function tab_names(): string[] {
  return Array.from(container.querySelectorAll("[role='tab']")).map(
    (tab) => tab.textContent ?? "",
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

describe("RulesGroupSection screener tab", () => {
  it("is absent when the server has no screener", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });

    await render();

    expect(tab_names()).not.toContain("Screener");
    expect(tab_names()).toContain("Allowlist");
  });

  it("is absent while the server cannot be reached", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "error",
      message: "x",
    });

    await render();

    expect(tab_names()).not.toContain("Screener");
  });

  it("appears after Allowlist when the server supports it", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: {
        enabled: false,
        screen_all_addresses: true,
        address_ids: [],
        undecided: "keep",
        notify: false,
        bypass: {
          contacts: true,
          sent_to: true,
          replies: true,
          allowlist: true,
        },
      },
    });

    await render();

    const names = tab_names();

    expect(names.indexOf("Screener")).toBe(names.indexOf("Allowlist") + 1);
  });

  it("falls back to Rules when a deep link asks for an unsupported screener", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });
    request_settings_tab("screener");

    await render();

    expect(selected_tab()).toBe("Mail rules");
    expect(container.textContent).not.toContain("screener-content");
  });

  it("falls back to Rules when the screener cannot be loaded", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "error",
      message: "x",
    });
    request_settings_tab("screener");

    await render();

    expect(selected_tab()).toBe("Mail rules");
  });

  it("stays on the screener tab when only the sender list fails", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: {
        enabled: true,
        screen_all_addresses: true,
        address_ids: [],
        undecided: "keep",
        notify: false,
        bypass: {
          contacts: true,
          sent_to: true,
          replies: true,
          allowlist: true,
        },
      },
    });
    api.list_held_senders.mockResolvedValue({ status: "error", message: "x" });
    request_settings_tab("screener");

    await render();

    expect(selected_tab()).toBe("Screener");
  });

  it("opens the screener tab from a deep link when supported", async () => {
    api.get_screener_settings.mockResolvedValue({
      status: "ok",
      data: {
        enabled: true,
        screen_all_addresses: true,
        address_ids: [],
        undecided: "keep",
        notify: false,
        bypass: {
          contacts: true,
          sent_to: true,
          replies: true,
          allowlist: true,
        },
      },
    });
    request_settings_tab("screener");

    await render();

    expect(container.textContent).toContain("screener-content");
  });
});
