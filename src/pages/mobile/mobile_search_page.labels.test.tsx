//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { InboxEmail } from "@/types/email";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  search_state: {
    results: [
      {
        id: "m1",
        subject: "Invoice",
        is_starred: true,
        folders: [],
        tag_tokens: ["receipts-token"],
      },
    ],
    is_searching: false,
    index_building: false,
    error: null,
  },
  tags_state: {
    tags: [{ tag_token: "receipts-token", name: "Receipts", color: "#111111" }],
  },
  folders_state: { folders: [] },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, update_preference: vi.fn() }),
}));
vi.mock("@/hooks/use_folders", () => ({
  get_cached_folders: () => [],
  use_folders: () => ({ state: h.folders_state }),
}));
vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ state: h.tags_state }),
}));
vi.mock("@/hooks/use_email_actions", () => ({
  use_email_actions: () => ({ toggle_star: vi.fn() }),
}));
vi.mock("@/components/mobile/mobile_header", () => ({
  MobileHeader: () => null,
}));
vi.mock("@/components/mobile/mobile_email_row", () => ({
  MobileEmailRow: ({ email }: { email: InboxEmail }) => (
    <div data-row={email.id} data-starred={String(email.is_starred)}>
      {(email.tags ?? []).map((tag) => tag.name).join(",")}
    </div>
  ),
}));
vi.mock("@/hooks/use_search", () => ({
  use_search: () => ({
    state: h.search_state,
    search: vi.fn(),
    clear_results: vi.fn(),
  }),
}));

import MobileSearchPage from "./mobile_search_page";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;

afterEach(() => {
  act(() => root?.unmount());
  root = null;
  document.body.innerHTML = "";
});

describe("MobileSearchPage labels", () => {
  it("passes each result its labels and keeps its star", () => {
    const host = document.createElement("div");

    document.body.appendChild(host);
    root = createRoot(host);
    act(() =>
      root!.render(
        <MemoryRouter initialEntries={["/search"]}>
          <MobileSearchPage />
        </MemoryRouter>,
      ),
    );

    const row = host.querySelector('[data-row="m1"]')!;

    expect(row.textContent).toBe("Receipts");
    expect(row.getAttribute("data-starred")).toBe("true");
  });
});
