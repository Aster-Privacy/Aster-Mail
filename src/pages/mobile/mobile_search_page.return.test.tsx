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
import { MemoryRouter, Route, Routes, useNavigate } from "react-router-dom";

const search_mock = vi.fn();
const result = { id: "mail-1", subject: "Invoice", is_starred: false };

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {}, update_preference: vi.fn() }),
}));

vi.mock("@/hooks/use_folders", () => ({
  use_folders: () => ({ state: { folders: [] } }),
}));

vi.mock("@/hooks/use_tags", () => ({
  use_tags: () => ({ state: { tags: [] } }),
}));

vi.mock("@/hooks/use_email_actions", () => ({
  use_email_actions: () => ({ toggle_star: vi.fn() }),
}));

vi.mock("@/services/locked_folders", () => ({
  filter_locked_folder_emails: (emails: unknown[]) => emails,
}));

vi.mock("@/components/mobile/mobile_header", () => ({
  MobileHeader: () => null,
}));

vi.mock("@/components/mobile/mobile_email_row", () => ({
  MobileEmailRow: ({ on_press }: { on_press: (id: string) => void }) => (
    <button
      data-testid="result"
      type="button"
      onClick={() => on_press("mail-1")}
    />
  ),
}));

vi.mock("@/hooks/use_search", () => ({
  use_search: () => ({
    state: {
      results: [result],
      is_searching: false,
      index_building: false,
      error: null,
    },
    search: (query: string) => search_mock(query),
    clear_results: vi.fn(),
  }),
}));

const { default: MobileSearchPage } = await import("./mobile_search_page");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function EmailProbe() {
  const navigate = useNavigate();

  return (
    <button data-testid="back" type="button" onClick={() => navigate(-1)} />
  );
}

function click(test_id: string) {
  const button = container.querySelector<HTMLButtonElement>(
    `[data-testid="${test_id}"]`,
  );

  expect(button).not.toBeNull();
  act(() => button!.click());
}

function submit(value: string) {
  const input = container.querySelector("input")!;
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    "value",
  )!.set!;

  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  act(() => {
    input.form!.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );
  });
}

beforeEach(() => {
  search_mock.mockReset();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("MobileSearchPage after reading a result", () => {
  it.each([
    [undefined, "invoice"],
    ["trash", "invoice in:trash"],
  ])("keeps the search opened from %s", (search_view, expected) => {
    act(() => {
      root.render(
        <MemoryRouter
          initialEntries={[{ pathname: "/search", state: { search_view } }]}
        >
          <Routes>
            <Route element={<MobileSearchPage />} path="/search" />
            <Route element={<EmailProbe />} path="/email/:email_id" />
          </Routes>
        </MemoryRouter>,
      );
    });

    submit("invoice");
    expect(search_mock).toHaveBeenLastCalledWith(expected);

    click("result");
    expect(container.querySelector("input")).toBeNull();
    search_mock.mockClear();

    click("back");
    expect(container.querySelector("input")?.value).toBe(expected);
    expect(search_mock).toHaveBeenCalledExactlyOnceWith(expected);
  });
});
