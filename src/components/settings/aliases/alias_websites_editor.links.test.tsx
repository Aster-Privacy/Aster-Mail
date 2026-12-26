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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));
vi.mock("@/components/toast/simple_toast", () => ({ show_toast: vi.fn() }));
vi.mock("@/services/api/aliases", () => ({
  MAX_ALIAS_WEBSITES: 5,
  MAX_WEBSITE_URL_LENGTH: 2048,
  validate_website_input: vi.fn(),
}));

const { AliasWebsitesEditor } = await import("./alias_websites_editor");

const SITE_URL = "https://shop.example/account";

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  (
    globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("alias website links", () => {
  it.each([
    ["click", 0],
    ["auxclick", 1],
  ] as const)("asks the link check on %s", (type, button) => {
    const requested: string[] = [];
    const listen = (event: Event) => {
      requested.push((event as CustomEvent<{ url: string }>).detail.url);
    };

    window.addEventListener("aster-external-link", listen);
    act(() =>
      root.render(
        <AliasWebsitesEditor
          alias_address="shop@astermail.org"
          on_save={vi.fn()}
          on_saved={vi.fn()}
          websites={[SITE_URL]}
        />,
      ),
    );
    const link = container.querySelector<HTMLElement>('[role="link"]');

    expect(container.querySelector("a[href]")).toBeNull();
    expect(link?.textContent).toBe("shop.example/account");
    expect(link?.title).toBe(SITE_URL);
    act(() => {
      link!.dispatchEvent(
        new MouseEvent(type, { bubbles: true, cancelable: true, button }),
      );
    });
    window.removeEventListener("aster-external-link", listen);

    expect(requested).toEqual([SITE_URL]);
  });
});
