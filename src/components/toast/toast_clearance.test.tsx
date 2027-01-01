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
import { resolve_toast_layout } from "@aster/ui";

import {
  clear_inset,
  resolve_clear_edge,
  UPDATE_CARD_RANK,
  use_clear_placement,
} from "./toast_clearance";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let toast_position = "bottom";

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
  use_translation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { toast_position } }),
  use_preferences_optional: () => ({ preferences: { toast_position } }),
}));

vi.mock("@/services/iconic_sounds", () => ({
  play_iconic_sound: () => undefined,
}));

const { ActionToast, show_action_toast, hide_action_toast } =
  await import("./action_toast");

const DESKTOP = { width: 1000, height: 800 };
const TOAST = { width: 300, height: 48 };

let root: Root;
let host: HTMLDivElement;

function add_obstacle(
  attributes: Record<string, string>,
  box: [left: number, top: number, width: number, height: number],
  parent: HTMLElement = document.body,
): HTMLElement {
  const node = document.createElement("button");
  const [left, top, width, height] = box;

  Object.entries(attributes).forEach(([name, value]) =>
    node.setAttribute(name, value),
  );
  node.getBoundingClientRect = () =>
    new DOMRect(left, top, width, height) as DOMRect;
  parent.appendChild(node);

  return node;
}

function show() {
  act(() => root.render(<ActionToast />));
  act(() =>
    show_action_toast({
      message: "saved",
      action_type: "archive",
      email_ids: [],
      duration_ms: 60000,
    }),
  );

  return host.querySelector<HTMLElement>("div.fixed")!.style;
}

beforeEach(() => {
  vi.stubGlobal("innerWidth", DESKTOP.width);
  vi.stubGlobal("innerHeight", DESKTOP.height);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(() => {
  act(() => hide_action_toast());
  act(() => root.unmount());
  document.body.innerHTML = "";
  toast_position = "bottom";
  vi.unstubAllGlobals();
});

describe("toast clearance", () => {
  it.each([
    ["a floating create button", { class: "calendar_fab" }],
    ["a send bar", { "data-toast-clear": "bar" }],
    ["dialog buttons", { class: "aster_modal_actions" }],
  ])("lifts the toast above %s", (_, attributes) => {
    add_obstacle(attributes, [400, 720, 200, 60]);

    expect(show().bottom).toBe("88px");
  });

  it("stays put when the bar is off to the side", () => {
    add_obstacle({ "data-toast-clear": "bar" }, [900, 720, 80, 60]);

    expect(show().bottom).toBe("24px");
  });

  it("moves to the top when a tall card fills the bottom", () => {
    add_obstacle({ class: "aster_popup_card" }, [350, 200, 300, 590]);
    const style = show();

    expect(style.bottom).toBe("");
    expect(style.top).toContain("12px");
  });

  it("uses the free edge instead of covering a field in a dialog", () => {
    const dialog = document.createElement("div");

    dialog.setAttribute("role", "dialog");
    document.body.appendChild(dialog);
    for (let top = 300; top < 780; top += 50) {
      add_obstacle({}, [300, top, 400, 40], dialog);
    }
    const style = show();

    expect(style.bottom).toBe("");
    expect(style.top).toContain("12px");
  });

  it("moves when a card opens under a toast that is already showing", async () => {
    vi.useFakeTimers();
    try {
      const style = show();

      expect(style.bottom).toBe("24px");
      await act(async () => {
        add_obstacle({ "data-toast-clear": "bar" }, [400, 720, 200, 60]);
      });
      await act(async () => {
        await vi.advanceTimersByTimeAsync(200);
      });
      expect(host.querySelector<HTMLElement>("div.fixed")!.style.bottom).toBe(
        "88px",
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it("clears only the controls of a top bar", () => {
    toast_position = "top";
    const bar = document.createElement("header");

    bar.setAttribute("data-toast-clear", "controls");
    bar.getBoundingClientRect = () => new DOMRect(0, 0, 1000, 56);
    document.body.appendChild(bar);
    expect(show().top).toContain("12px");

    act(() => hide_action_toast());
    add_obstacle({}, [300, 8, 400, 40], bar);
    expect(show().top).toBe("56px");
  });

  it("sits above the compose send bar when compose fills the window", () => {
    add_obstacle({ "data-compose-root": "" }, [16, 16, 968, 768]);
    add_obstacle({ "data-toast-clear": "bar" }, [16, 730, 968, 54]);

    expect(show().bottom).toBe("78px");
  });

  it("stacks above the update card and not the other way round", () => {
    add_obstacle(
      { "data-toast-clear": "card", "data-toast-rank": "4" },
      [350, 700, 300, 76],
    );

    expect(show().bottom).toBe("108px");
    act(() => hide_action_toast());

    let bottom: string | number | undefined;

    function Card() {
      const { layout } = use_clear_placement(
        resolve_toast_layout("bottom"),
        true,
        UPDATE_CARD_RANK,
      );

      bottom = (layout.style as { bottom?: string }).bottom;

      return null;
    }

    act(() => root.render(<Card />));
    expect(bottom).toBe("24px");
  });
});

describe("clear_inset", () => {
  it("climbs over every obstacle in the column", () => {
    const rects = [
      { left: 400, right: 600, top: 740, bottom: 800 },
      { left: 400, right: 600, top: 680, bottom: 730 },
    ];

    expect(clear_inset(false, TOAST, rects, DESKTOP)).toBe(128);
  });

  it("gives up past the middle of the screen", () => {
    const wall = { left: 0, right: 1000, top: 100, bottom: 800 };

    expect(clear_inset(false, TOAST, [wall], DESKTOP)).toBeNull();
  });

  it("keeps the asked edge when nothing is free", () => {
    const wall = {
      left: 0,
      right: 1000,
      top: 0,
      bottom: 800,
      kind: "bar" as const,
    };

    expect(resolve_clear_edge(false, TOAST, [wall], DESKTOP)).toEqual({
      is_top: false,
      inset: 24,
    });
  });
});
