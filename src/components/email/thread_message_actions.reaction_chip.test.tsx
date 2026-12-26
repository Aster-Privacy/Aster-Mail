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
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/held_reactions", () => ({ hold_reaction: vi.fn() }));
vi.mock("@/services/reaction_actions", () => ({
  is_own_reaction_address: () => false,
}));
vi.mock("@/services/reaction_restrictions", () => ({
  max_own_reactions: 20,
  reaction_restriction: () => null,
  reaction_restriction_keys: {},
}));
vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: {} }),
}));
vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ user: { email: "me@example.com" } }),
}));
vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));
vi.mock("@/components/toast/action_toast", () => ({
  show_action_toast: vi.fn(),
}));
vi.mock("@/components/compose/lazy_emoji_picker", () => ({
  LazyEmojiPicker: () => null,
  preload_emoji_picker: vi.fn(),
}));
vi.mock("@/services/api/client", () => ({
  api_client: { get: vi.fn(async () => ({ error: "offline" })) },
}));

import { ThreadMessageActions } from "./thread_message_actions";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const message = {
  id: "m1",
  item_type: "received",
  sender_name: "Dana",
  sender_email: "dana@example.com",
  subject: "Hi",
  body: "Hello",
  reactions: [
    {
      emoji: "\u{1F44D}",
      sender_email: "dana@example.com",
      sender_name: "Dana",
      mail_item_id: "r1",
    },
  ],
};

let root: Root;
let container: HTMLDivElement;

beforeEach(async () => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root.render(<ThreadMessageActions message={message as never} />);
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
});

const TAILWIND_SPACING_PX = 4;

function emoji_scale() {
  const css = readFileSync(resolve("src/styles/fonts.css"), "utf8");
  const scales = Array.from(css.matchAll(/size-adjust:\s*([\d.]+)%/g)).map(
    (match) => Number(match[1]) / 100,
  );

  return Math.max(1, ...scales);
}

const EMOJI_ART_TOP_EM = 448 / 512;
const EMOJI_ART_BOTTOM_EM = -64 / 512;

function innermost_span(text: string) {
  return Array.from(container.querySelectorAll("button span"))
    .filter((item) => item.textContent === text)
    .pop();
}

function strut_em(item: Element | undefined) {
  return Number(item?.className.match(/before:h-\[([\d.]+)em\]/)?.[1]);
}

describe("reaction chip", () => {
  it("centers the emoji artwork whatever the text font metrics are", () => {
    const glyph = innermost_span("\u{1F44D}");
    const centered_strut_em =
      (EMOJI_ART_TOP_EM + EMOJI_ART_BOTTOM_EM) * emoji_scale();

    expect(glyph?.className).toContain("leading-[0]");
    expect(glyph?.className).toContain("before:inline-block");
    expect(Math.abs(strut_em(glyph) - centered_strut_em)).toBeLessThan(0.03);
  });

  it("centers the count whatever the text font metrics are", () => {
    const count = innermost_span("1");

    expect(count?.className).toContain("leading-[0]");
    expect(count?.className).toContain("before:inline-block");
    expect(count?.className).toContain("lining-nums");
    expect(strut_em(count)).toBeCloseTo(0.75, 2);
  });

  it("draws the emoji inside its box so it lines up with the count", () => {
    const emoji = Array.from(container.querySelectorAll("button span")).find(
      (item) => item.textContent === "\u{1F44D}",
    );
    const font_px = Number(emoji?.className.match(/text-\[(\d+)px\]/)?.[1]);
    const box_px =
      Number(emoji?.className.match(/(?:^|\s)h-(\d+)/)?.[1]) *
      TAILWIND_SPACING_PX;

    expect(font_px).toBeGreaterThan(0);
    expect(font_px * emoji_scale()).toBeLessThanOrEqual(box_px);
    expect(emoji?.className).toContain("shrink-0");
  });
});
