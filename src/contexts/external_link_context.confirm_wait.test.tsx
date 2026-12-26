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
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";

const h = vi.hoisted(() => ({
  open_external: vi.fn(),
}));

vi.mock("@/services/api/client", () => ({ api_client: {} }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({
    preferences: {
      external_link_warning_dismissed: false,
      unsubscribe_confirm_dismissed: false,
    },
    update_preference: vi.fn(),
  }),
}));

vi.mock("@/lib/trusted_link_domains", () => ({
  is_trusted_link: () => false,
}));

vi.mock("@/utils/open_link", () => ({
  open_external: (url: string) => h.open_external(url),
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));

vi.mock("@/utils/copy_text", () => ({ copy_text: async () => true }));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));

vi.mock("@/hooks/use_favicon_src", () => ({
  use_favicon_src: () => "data:,",
}));

vi.mock("@/contexts/sender_logo_context", () => ({
  use_sender_logos_allowed: () => false,
}));

const { ExternalLinkProvider, use_external_link } =
  await import("./external_link_context");
const { release_lockdown_hold, start_lockdown_hold } =
  await import("@/services/lockdown_pending");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const LINK_URL = "https://sender.example/page";
const CLOSE_MS = 150;
const WAIT_MS = 600;

type HandleExternalLink = ReturnType<
  typeof use_external_link
>["handle_external_link"];

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let handle_external_link: HandleExternalLink | null = null;

function Capture() {
  handle_external_link = use_external_link().handle_external_link;

  return null;
}

function open_button() {
  return document.body.querySelector<HTMLButtonElement>('[data-action="open"]');
}

function click(button: HTMLButtonElement) {
  act(() => button.click());
}

async function advance(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
  localStorage.clear();
  h.open_external.mockClear();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => {
    root!.render(
      <MemoryRouter initialEntries={["/inbox"]}>
        <ExternalLinkProvider>
          <Capture />
        </ExternalLinkProvider>
      </MemoryRouter>,
    );
  });
  act(() => start_lockdown_hold("account-a"));
});

afterEach(() => {
  act(() => {
    release_lockdown_hold();
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  handle_external_link = null;
  vi.useRealTimers();
});

it("opens a confirmed link once, even with more clicks during the wait", async () => {
  const on_result = vi.fn();

  act(() => handle_external_link!(LINK_URL, on_result));

  const button = open_button();

  expect(button).not.toBeNull();
  click(button!);
  click(button!);
  expect(h.open_external).not.toHaveBeenCalled();

  await advance(CLOSE_MS + 50);
  expect(open_button()).toBeNull();
  click(button!);
  expect(h.open_external).not.toHaveBeenCalled();

  await advance(WAIT_MS);
  expect(h.open_external).toHaveBeenCalledTimes(1);
  expect(h.open_external).toHaveBeenCalledWith(LINK_URL);
  expect(on_result).toHaveBeenCalledTimes(1);
  expect(on_result).toHaveBeenCalledWith(true);

  await advance(WAIT_MS * 2);
  expect(h.open_external).toHaveBeenCalledTimes(1);
  expect(open_button()).toBeNull();
});
