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
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

const search_mock = vi.fn();
const RESULTS = vi.hoisted(() =>
  ["m1", "m2"].map((id) => ({
    id,
    subject: `Report ${id}`,
    sender_name: "Sam Rivera",
    sender_email: "sam@example.com",
    timestamp: "2026-11-02T09:00:00Z",
    matches: [],
    score: 1,
  })),
);

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: { search_encrypted_content: false },
    update_preference: vi.fn(),
  }),
}));

vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => ({
    state: {
      folders: [
        { folder_token: "bills-token", name: "Tax Bills", is_system: false },
        { folder_token: "quoted-token", name: 'My "Odd" Folder' },
      ],
    },
  }),
}));

vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({
    state: { tags: [{ tag_token: "receipts-token", name: "Receipts" }] },
  }),
}));

vi.mock("@/components/search/advanced_filter_modal", () => ({
  AdvancedFilterModal: () => null,
}));

vi.mock("@/components/search/search_content_banner", () => ({
  SearchContentBanner: () => null,
}));

vi.mock("@/hooks/use_search", () => ({
  use_search: () => ({
    state: {
      results: RESULTS,
      results_query: "report",
      is_searching: false,
      index_building: false,
      correction: null,
      error: null,
    },
    search: search_mock,
    dismiss_correction: vi.fn(),
    clear_results: vi.fn(),
    clear_index: vi.fn(),
    start_index_build: vi.fn(),
  }),
  apply_highlights: (text: string) => [{ text, is_match: false }],
  compute_highlight_ranges: () => [],
  extract_query_terms: () => [],
}));

const { SearchBar, next_preview_index } = await import("./search_bar");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root | null = null;
let container: HTMLDivElement | null = null;

beforeEach(() => {
  search_mock.mockReset();
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  document.body.innerHTML = "";
  root = null;
  container = null;
});

function open_bar(path: string, value: string) {
  const on_search_submit = vi.fn();
  const on_result_click = vi.fn();

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <SearchBar
          on_result_click={on_result_click}
          on_search_submit={on_search_submit}
        />
      </MemoryRouter>,
    );
  });

  const input = container.querySelector("input") as HTMLInputElement;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    input.focus();
  });
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  return { input, on_result_click, on_search_submit };
}

describe("SearchBar keyboard results", () => {
  it("moves through results with the arrow keys and opens one with Enter", () => {
    vi.useFakeTimers();
    const { input, on_result_click } = open_bar("/", "report");

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    const press = (key: string) =>
      act(() => {
        input.dispatchEvent(
          new KeyboardEvent("keydown", { bubbles: true, key }),
        );
      });
    const selected = () =>
      document.querySelector('[role="option"][aria-selected="true"]');

    expect(document.querySelectorAll('[role="option"]')).toHaveLength(2);
    expect(selected()).toBeNull();
    press("ArrowDown");
    expect(input.getAttribute("aria-activedescendant")).toBe(selected()!.id);
    press("ArrowDown");
    expect(selected()!.textContent).toContain("Report m2");
    press("Enter");
    vi.useRealTimers();

    expect(on_result_click).toHaveBeenCalledWith("m2");
  });

  it("goes back to the search box past either end", () => {
    expect(next_preview_index(1, 1, 2)).toBe(-1);
    expect(next_preview_index(-1, -1, 2)).toBe(1);
  });
});
