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

import { MobileSettingsSearch } from "./mobile_settings_search";

import { load_screener, reset_screener_store } from "@/stores/screener_store";
import { I18nProvider } from "@/lib/i18n/context";

let container: HTMLDivElement;
let root: Root;

async function render(query: string) {
  await act(async () => {
    root.render(
      <I18nProvider>
        <MobileSettingsSearch
          dev_mode_enabled={false}
          has_devices={false}
          is_family_plan={false}
          on_query_change={() => {}}
          on_select={() => {}}
          query={query}
        />
      </I18nProvider>,
    );
  });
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

describe("MobileSettingsSearch screener results", () => {
  it("hides screener settings when the server has no screener", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });
    await act(async () => {
      await load_screener();
    });

    await render("new senders");

    expect(container.textContent).not.toContain("Hold mail from new senders");
  });

  it("finds screener settings when the server supports it", async () => {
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
    await act(async () => {
      await load_screener();
    });

    await render("new senders");

    expect(container.textContent).toContain("Hold mail from new senders");
  });
});
