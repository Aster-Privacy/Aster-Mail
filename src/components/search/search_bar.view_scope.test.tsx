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
      results: [],
      results_query: "",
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
  apply_highlights: (text: string) => text,
  compute_highlight_ranges: () => [],
  extract_query_terms: () => [],
}));

const { SearchBar } = await import("./search_bar");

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
  vi.useRealTimers();
});

function render_bar(path: string, search_context?: string) {
  const on_search_submit = vi.fn();

  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <SearchBar
          on_search_submit={on_search_submit}
          search_context={search_context}
        />
      </MemoryRouter>,
    );
  });

  const input = container.querySelector("input") as HTMLInputElement;

  return { input, on_search_submit };
}

function type_text(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function submit(path: string, value: string, search_context?: string) {
  const { input, on_search_submit } = render_bar(path, search_context);

  type_text(input, value);
  act(() => {
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
  });

  return on_search_submit.mock.calls.at(-1)?.[0];
}

function rerender_bar(path: string, search_context?: string) {
  act(() => {
    root!.render(
      <MemoryRouter initialEntries={[path]}>
        <SearchBar on_search_submit={vi.fn()} search_context={search_context} />
      </MemoryRouter>,
    );
  });
}

describe("SearchBar after the results close", () => {
  it("empties the box when the search ends on the same page", () => {
    const { input } = render_bar("/", "janedoe");

    expect(input.value).toBe("janedoe");
    rerender_bar("/");

    expect(input.value).toBe("");
  });

  it("keeps text being typed when no search was open", () => {
    const { input } = render_bar("/");

    type_text(input, "jane");
    rerender_bar("/");

    expect(input.value).toBe("jane");
  });
});

describe("SearchBar folder scope", () => {
  it("scopes a search from Trash to Trash", () => {
    expect(submit("/trash", "janedoe")).toBe("janedoe in:trash");
  });

  it("scopes a search from Spam to Spam", () => {
    expect(submit("/spam", "janedoe")).toBe("janedoe in:spam");
  });

  it.each([
    "/",
    "/all",
    "/starred",
    "/sent",
    "/drafts",
    "/scheduled",
    "/snoozed",
    "/archive",
    "/folder/abc",
    "/tag/abc",
  ])("searches all mail from %s", (path) => {
    expect(submit(path, "janedoe")).toBe("janedoe");
  });

  it("lets an explicit in: operator override Trash", () => {
    expect(submit("/trash", "janedoe in:all")).toBe("janedoe in:all");
    expect(submit("/trash", "janedoe in:sent")).toBe("janedoe in:sent");
  });

  it("does not rescope a query edited on the results page", () => {
    expect(submit("/trash", "janedoe", "janedoe in:trash")).toBe("janedoe");
  });

  it("previews Trash results from Trash", () => {
    vi.useFakeTimers();
    const { input } = render_bar("/trash");

    act(() => {
      input.focus();
    });
    type_text(input, "janedoe");
    act(() => {
      vi.advanceTimersByTime(500);
    });

    expect(search_mock).toHaveBeenLastCalledWith("janedoe in:trash", {
      search_body: false,
      label_name_to_tokens: expect.any(Map),
    });
  });

  it("searches inside the open folder", () => {
    expect(submit("/folder/bills-token", "janedoe")).toBe(
      'janedoe folder:"Tax Bills"',
    );
  });

  it("searches inside the open label", () => {
    expect(submit("/tag/receipts-token", "janedoe")).toBe(
      'janedoe label:"Receipts"',
    );
  });

  it("lets an explicit operator override the open folder", () => {
    expect(submit("/folder/bills-token", "janedoe in:all")).toBe(
      "janedoe in:all",
    );
    expect(submit("/folder/bills-token", "janedoe folder:work")).toBe(
      "janedoe folder:work",
    );
    expect(submit("/folder/bills-token", "janedoe label:work")).toBe(
      "janedoe label:work",
    );
  });

  it("searches all mail when the folder name cannot be written as a filter", () => {
    expect(submit("/folder/quoted-token", "janedoe")).toBe("janedoe");
  });

  it("previews results from the open folder with its token", () => {
    vi.useFakeTimers();
    const { input } = render_bar("/folder/bills-token");

    act(() => {
      input.focus();
    });
    type_text(input, "janedoe");
    act(() => {
      vi.advanceTimersByTime(500);
    });

    const [query, options] = search_mock.mock.calls.at(-1)!;

    expect(query).toBe('janedoe folder:"Tax Bills"');
    expect(options.label_name_to_tokens.get("tax bills")).toEqual([
      "bills-token",
    ]);
  });

  it("names the open folder in the placeholder", () => {
    expect(render_bar("/folder/bills-token").input.placeholder).toBe(
      "mail.search_in Tax Bills",
    );
    expect(render_bar("/tag/receipts-token").input.placeholder).toBe(
      "mail.search_in Receipts",
    );
  });

  it("names Trash in the placeholder", () => {
    expect(render_bar("/trash").input.placeholder).toBe(
      "mail.search_in mail.trash",
    );
  });

  it.each(["/", "/sent", "/folder/abc"])(
    "promises all mail in the placeholder on %s",
    (path) => {
      expect(render_bar(path).input.placeholder).toBe(
        "mail.search_in mail.all_mail",
      );
    },
  );

  it.each([
    [390, { left: "8px", width: "374px" }],
    [1280, { left: "56px", width: "202px" }],
  ])("sizes the open panel for a %i px wide window", (window_width, span) => {
    vi.stubGlobal("innerWidth", window_width);
    const bounds = vi
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockReturnValue(new DOMRect(56, 8, 202, 40));

    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(
        <MemoryRouter initialEntries={["/"]}>
          <SearchBar is_pill />
        </MemoryRouter>,
      );
    });
    act(() => container!.querySelector("input")!.focus());

    const panel = document.querySelector<HTMLElement>(".search_panel_top");

    bounds.mockRestore();
    vi.unstubAllGlobals();

    expect(panel?.style.left).toBe(span.left);
    expect(panel?.style.width).toBe(span.width);
  });

  it("leaves room for the typed text on phones", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => {
      root!.render(
        <MemoryRouter initialEntries={["/"]}>
          <SearchBar is_pill />
        </MemoryRouter>,
      );
    });
    const input = container.querySelector("input")!;
    const icon_class = () =>
      input.previousElementSibling!.getAttribute("class");
    const advanced_class = () =>
      container!.querySelector('button[aria-label="mail.advanced_search"]')!
        .className;

    expect(icon_class()).not.toContain("max-[359px]:hidden");
    expect(advanced_class()).not.toContain("max-sm:!hidden");

    act(() => input.focus());

    expect(icon_class()).toContain("max-[359px]:hidden");
    expect(advanced_class()).toContain("max-sm:!hidden");
  });
});
