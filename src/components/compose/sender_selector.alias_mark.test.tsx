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
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/components/ui/profile_avatar", () => ({
  ProfileAvatar: () => null,
}));

const MOTION_ONLY_PROPS = vi.hoisted(
  () =>
    new Set([
      "initial",
      "animate",
      "exit",
      "transition",
      "variants",
      "layout",
      "layoutId",
      "whileHover",
      "whileTap",
      "whileFocus",
      "whileDrag",
      "whileInView",
      "viewport",
      "drag",
      "dragConstraints",
      "onAnimationStart",
      "onAnimationComplete",
    ]),
);

vi.mock("framer-motion", async () => {
  const { forwardRef } = await import("react");
  const cache = new Map<string, unknown>();

  return {
    motion: new Proxy(
      {},
      {
        get: (_target, key: string) => {
          if (!cache.has(key)) {
            cache.set(
              key,
              forwardRef<HTMLDivElement, { children?: React.ReactNode }>(
                ({ children, ...rest }, ref) => (
                  <div
                    ref={ref}
                    {...Object.fromEntries(
                      Object.entries(rest).filter(
                        ([prop]) => !MOTION_ONLY_PROPS.has(prop),
                      ),
                    )}
                  >
                    {children}
                  </div>
                ),
              ),
            );
          }

          return cache.get(key);
        },
      },
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => (
      <>{children}</>
    ),
  };
});

import { SenderSelector } from "@/components/compose/sender_selector";

Element.prototype.scrollIntoView = () => {};

const BOXED_MARK = /(^|\s)(ring-\S+|border\S*|bg-\S+|rounded-full)(\s|$)/;

const PRIMARY: SenderOption = {
  id: "primary",
  email: "user@astermail.org",
  type: "primary",
  is_enabled: true,
};
const ALIAS: SenderOption = {
  id: "alias-1",
  email: "shop@astermail.org",
  type: "alias",
  is_enabled: true,
};
const GHOST: SenderOption = {
  id: "ghost-1",
  email: "rfm020943@astermail.org",
  type: "ghost",
  is_enabled: true,
};
const PICTURED: SenderOption = {
  id: "alias-pic",
  email: "photo@astermail.org",
  type: "alias",
  is_enabled: true,
  profile_picture: "data:image/png;base64,iVBORw0KGgo=",
};
const OPTIONS = [PRIMARY, ALIAS, GHOST, PICTURED];

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function render_with(selected: SenderOption) {
  act(() => {
    root.render(
      <SenderSelector on_select={vi.fn()} options={OPTIONS} selected={selected} />,
    );
  });

  return container.querySelector<HTMLButtonElement>(
    'button[aria-haspopup="listbox"]',
  )!;
}

function open(trigger: HTMLButtonElement) {
  act(() => {
    trigger.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

function row_for(email: string): HTMLElement {
  return Array.from(
    document.body.querySelectorAll<HTMLElement>(".aster_menu_row"),
  ).find((row) => row.textContent?.includes(email))!;
}

function expect_plain_mark(scope: Element) {
  const glyph = scope.querySelector("svg")!;

  expect(glyph).not.toBeNull();
  expect(glyph.parentElement!.getAttribute("class") ?? "").not.toMatch(
    BOXED_MARK,
  );
}

describe("sender alias mark", () => {
  it("shows a plain mark with no circle for a selected alias", () => {
    expect_plain_mark(render_with(ALIAS));
  });

  it("shows a plain mark with no circle for a selected ghost alias", () => {
    expect_plain_mark(render_with(GHOST));
  });

  it("uses the same plain mark in the dropdown rows", () => {
    open(render_with(PRIMARY));

    expect_plain_mark(row_for(ALIAS.email));
    expect_plain_mark(row_for(GHOST.email));
  });

  it("shows the profile picture for an alias that has one", () => {
    const trigger = render_with(PICTURED);

    expect(trigger.querySelector("img")?.getAttribute("src")).toBe(
      PICTURED.profile_picture,
    );
    open(trigger);
    expect(
      row_for(PICTURED.email).querySelector("img")?.getAttribute("src"),
    ).toBe(PICTURED.profile_picture);
  });
});
