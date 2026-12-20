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

import {
  PRESS_ATTRIBUTE,
  PRESS_MIN_HOLD_MS,
  PRESS_RELEASE_MS,
  PRESS_SLOP_PX,
  find_press_target,
  ripple_geometry,
  ripple_motion,
  start_press_feedback,
} from "./press_feedback";

function pointer(
  type: string,
  target: Element,
  pointer_type = "mouse",
  x = 0,
  y = 0,
) {
  const event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    button: 0,
    pointerId: 1,
    pointerType: pointer_type,
    clientX: x,
    clientY: y,
  });

  target.dispatchEvent(event);

  return event;
}

function set_rect(
  el: Element,
  left: number,
  top: number,
  w: number,
  h: number,
) {
  el.getBoundingClientRect = () =>
    ({
      left,
      top,
      right: left + w,
      bottom: top + h,
      width: w,
      height: h,
      x: left,
      y: top,
      toJSON: () => ({}),
    }) as DOMRect;
}

function mouse_down(target: Element, detail: number) {
  const event = new MouseEvent("mousedown", {
    bubbles: true,
    cancelable: true,
    button: 0,
    detail,
  });

  target.dispatchEvent(event);

  return event;
}

describe("press_feedback", () => {
  let stop: () => void;
  let button: HTMLButtonElement;
  let clicks: number;

  beforeEach(() => {
    vi.useFakeTimers({
      toFake: [
        "setTimeout",
        "clearTimeout",
        "performance",
        "requestAnimationFrame",
        "cancelAnimationFrame",
      ],
    });
    document.body.innerHTML = `
      <button id="menu" data-ripple><span id="icon">i</span></button>
      <button id="other" data-ripple>o</button>
      <button id="off" data-ripple disabled>x</button>
      <button id="logo_button" data-no-press type="button"><img id="logo_image" alt="" /></button>
      <div id="body"><p id="text">hello world</p></div>
      <div contenteditable="true"><button id="inside_editor">b</button></div>
      <textarea id="area"></textarea>
      <div role="switch" id="toggle" tabindex="0"></div>
      <button id="icon_button" aria-haspopup="menu">q</button>
      <div role="menu"><div role="menuitem" id="menu_item" tabindex="-1">m</div></div>
      <div role="tab" id="tab" tabindex="0">t</div>
      <a href="/inbox" id="nav_link" style="display: block">n</a>
      <button id="send" class="aster_btn aster_btn_depth">s</button>
      <button id="confirm" class="aster_btn aster_btn_primary">c</button>
      <div role="button" id="row" data-ripple tabindex="0"><span id="row_subject">r</span><div role="button" id="row_select" tabindex="0">x</div></div>
      <button id="code_button"><span id="code" class="select-text">123456</span></button>
      <div role="button" id="strip" data-ripple data-press-skip tabindex="0"><span id="strip_gap">g</span><button id="strip_action" data-ripple>a</button></div>
      <div style="opacity: 0"><button id="hidden_action" data-ripple>h</button></div>
      <div id="sender" style="cursor: pointer">sender@example.com</div>
      <button id="grad" data-ripple>g</button>
      <div id="menu_row" class="aster_menu_row" data-ripple-row><button id="menu_row_main" data-row-primary type="button"><span id="menu_row_label">a@example.com</span></button><button id="menu_row_pin" class="aster_menu_row_action" type="button">p</button></div>
      <label id="option_row" class="flex w-fit cursor-pointer" for="option_input"><label class="aster_checkbox"><input id="option_input" class="aster_checkbox_input" type="checkbox" /><span id="option_box" class="aster_checkbox_box"></span></label><span id="option_text">Remember</span></label>
      <label id="switch_row" class="aster_switch" style="cursor: pointer"><input id="switch_input" class="aster_switch_input" type="checkbox" /><span id="switch_track" class="aster_switch_track"></span></label>
      <div id="menu_row_off" class="aster_menu_row" data-ripple-row data-disabled><button id="menu_row_off_main" data-row-primary aria-disabled="true" type="button">b</button></div>
    `;
    button = document.getElementById("menu") as HTMLButtonElement;
    clicks = 0;
    button.addEventListener("click", () => {
      clicks += 1;
    });
    stop = start_press_feedback();
  });

  afterEach(() => {
    stop();
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("keeps Help and all account menu buttons free of press effects", () => {
    const menu = document.createElement("div");
    menu.className = "account_menu_surface";
    menu.innerHTML =
      '<a href="/help" style="display:block" data-ripple>Help</a><button data-ripple>Manage plan</button>';
    document.body.appendChild(menu);
    for (const action of Array.from(menu.children)) {
      expect(find_press_target(action)).toBeNull();
    }
  });

  it("never presses a no-press logo button or its image", () => {
    expect(
      find_press_target(document.getElementById("logo_button")),
    ).toBeNull();
    expect(find_press_target(document.getElementById("logo_image"))).toBeNull();
    pointer("pointerdown", document.getElementById("logo_image")!);
    expect(
      document.getElementById("logo_button")!.hasAttribute(PRESS_ATTRIBUTE),
    ).toBe(false);
  });

  it("clears the ripple when its element stops being a ripple target", () => {
    const row = document.getElementById("row") as HTMLElement;

    pointer("pointerdown", row);
    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(true);
    row.removeAttribute("data-ripple");
    vi.advanceTimersByTime(16);

    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
    expect(row.style.getPropertyValue("--aster-ripple-to-r")).toBe("");
    pointer("pointerup", row);
    vi.advanceTimersByTime(PRESS_MIN_HOLD_MS + PRESS_RELEASE_MS);
    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("clears the ripple when its element leaves the document", () => {
    const row = document.getElementById("row") as HTMLElement;

    pointer("pointerdown", row);
    row.remove();
    vi.advanceTimersByTime(16);

    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("ripples the whole menu row when its main area is pressed", () => {
    const row = document.getElementById("menu_row")!;
    const main = document.getElementById("menu_row_main")!;

    expect(find_press_target(document.getElementById("menu_row_label"))).toBe(
      row,
    );
    pointer("pointerdown", document.getElementById("menu_row_label")!);
    expect(row.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    expect(main.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("never paints a press inside a menu row's trailing action", () => {
    const row = document.getElementById("menu_row")!;
    const pin = document.getElementById("menu_row_pin")!;

    expect(find_press_target(pin)).toBeNull();
    pointer("pointerdown", pin);
    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
    expect(pin.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("gives a disabled menu row no press", () => {
    const row = document.getElementById("menu_row_off")!;

    expect(
      find_press_target(document.getElementById("menu_row_off_main")),
    ).toBeNull();
    pointer("pointerdown", document.getElementById("menu_row_off_main")!);
    expect(row.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("ripples the menu row from the keyboard on its main area", () => {
    const row = document.getElementById("menu_row")!;
    const main = document.getElementById("menu_row_main") as HTMLElement;

    main.focus();
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    expect(row.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    document.dispatchEvent(
      new KeyboardEvent("keyup", { key: "Enter", bubbles: true }),
    );
  });

  it("marks the innermost control on pointer down", () => {
    pointer("pointerdown", document.getElementById("icon")!);

    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
  });

  it("holds a quick press for the minimum duration", () => {
    pointer("pointerdown", button);
    pointer("pointerup", button);

    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    vi.advanceTimersByTime(PRESS_MIN_HOLD_MS - 1);
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    vi.advanceTimersByTime(1);
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("release");
    vi.advanceTimersByTime(PRESS_RELEASE_MS);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("restarts cleanly on rapid clicks and never sticks", () => {
    for (let i = 0; i < 5; i += 1) {
      pointer("pointerdown", button);
      expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
      pointer("pointerup", button);
      button.click();
      vi.advanceTimersByTime(100);
    }

    expect(clicks).toBe(5);
    vi.advanceTimersByTime(PRESS_MIN_HOLD_MS + PRESS_RELEASE_MS);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("moves the press to a new control", () => {
    const other = document.getElementById("other")!;

    pointer("pointerdown", button);
    pointer("pointerup", button);
    pointer("pointerdown", other);

    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
    expect(other.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
  });

  it("clears the press on pointer cancel", () => {
    pointer("pointerdown", button);
    pointer("pointercancel", button);

    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("never cancels pointer events", () => {
    const event = pointer("pointerdown", button);

    expect(event.defaultPrevented).toBe(false);
  });

  it("ignores disabled controls and editable areas", () => {
    expect(find_press_target(document.getElementById("off"))).toBeNull();
    expect(
      find_press_target(document.getElementById("inside_editor")),
    ).toBeNull();
    expect(find_press_target(document.getElementById("area"))).toBeNull();
    expect(find_press_target(document.getElementById("text"))).toBeNull();
  });

  it("blocks multi-click selection on controls only", () => {
    expect(mouse_down(button, 1).defaultPrevented).toBe(false);
    expect(mouse_down(button, 2).defaultPrevented).toBe(true);
    expect(mouse_down(button, 3).defaultPrevented).toBe(true);
    expect(
      mouse_down(document.getElementById("icon_button")!, 2).defaultPrevented,
    ).toBe(true);
    expect(
      mouse_down(document.getElementById("text")!, 2).defaultPrevented,
    ).toBe(false);
    expect(
      mouse_down(document.getElementById("area")!, 3).defaultPrevented,
    ).toBe(false);
  });

  it("presses on keyboard activation", () => {
    button.focus();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    document.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter" }));
    vi.advanceTimersByTime(PRESS_MIN_HOLD_MS + PRESS_RELEASE_MS);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("delays the touch press so scrolls do not flash", () => {
    pointer("pointerdown", button, "touch");
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
    pointer("pointercancel", button, "touch");
    vi.advanceTimersByTime(200);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("shows a quick tap immediately", () => {
    pointer("pointerdown", button, "touch");
    pointer("pointerup", button, "touch");
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
  });

  it("cancels a touch press when the finger moves past the slop", () => {
    pointer("pointerdown", button, "touch", 10, 10);
    vi.advanceTimersByTime(200);
    pointer("pointermove", button, "touch", 13, 12);
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    pointer("pointermove", button, "touch", 10 + PRESS_SLOP_PX + 1, 10);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("keeps a mouse press through a wiggle until it leaves the control", () => {
    set_rect(button, 0, 0, 100, 40);
    pointer("pointerdown", button, "mouse", 10, 10);
    pointer("pointermove", button, "mouse", 10 + PRESS_SLOP_PX * 3, 20);
    expect(button.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
    pointer("pointermove", button, "pen", 150, 20);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("leaves text selection alone on pointer cursor hosts", () => {
    const sender = document.getElementById("sender")!;

    expect(mouse_down(sender, 2).defaultPrevented).toBe(false);
    pointer("pointerdown", sender);
    const select = new Event("selectstart", {
      bubbles: true,
      cancelable: true,
    });

    sender.firstChild!.dispatchEvent(select);
    expect(select.defaultPrevented).toBe(false);
  });

  it("hides the gradient overlay when its owner goes away", () => {
    const grad = document.getElementById("grad")!;

    grad.style.backgroundImage = "url(a.png)";
    set_rect(grad, 0, 0, 100, 40);
    pointer("pointerdown", grad, "mouse", 10, 10);
    const overlay = document.querySelector(".aster_press_overlay")!;

    expect(overlay.hasAttribute(PRESS_ATTRIBUTE)).toBe(true);
    grad.remove();
    pointer("pointerup", document.body, "mouse", 10, 10);
    expect(overlay.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("hides the gradient overlay when its owner moves away", () => {
    const grad = document.getElementById("grad")!;

    grad.style.backgroundImage = "url(a.png)";
    set_rect(grad, 0, 0, 100, 40);
    pointer("pointerdown", grad, "mouse", 10, 10);
    const overlay = document.querySelector(".aster_press_overlay")!;

    vi.advanceTimersByTime(32);
    expect(overlay.hasAttribute(PRESS_ATTRIBUTE)).toBe(true);
    set_rect(grad, 0, 300, 100, 40);
    vi.advanceTimersByTime(32);
    expect(overlay.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("cancels the press when the page scrolls", () => {
    pointer("pointerdown", button);
    document.dispatchEvent(new Event("scroll"));
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
  });

  it("keeps marked text selectable inside controls", () => {
    expect(
      mouse_down(document.getElementById("code")!, 2).defaultPrevented,
    ).toBe(false);
    expect(
      mouse_down(document.getElementById("code_button")!, 2).defaultPrevented,
    ).toBe(true);
  });

  it("skips icon buttons, menu items, tabs, switches and nav links", () => {
    for (const id of [
      "icon_button",
      "menu_item",
      "tab",
      "toggle",
      "nav_link",
      "sender",
    ]) {
      const el = document.getElementById(id)!;

      expect(find_press_target(el)).toBeNull();
      pointer("pointerdown", el);
      expect(el.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
      pointer("pointerup", el);
    }
  });

  it("never paints a box around a checkbox, switch or its label", () => {
    for (const id of [
      "option_row",
      "option_box",
      "option_text",
      "option_input",
      "switch_row",
      "switch_track",
    ]) {
      const el = document.getElementById(id)!;

      expect(find_press_target(el)).toBeNull();
      pointer("pointerdown", el);
      expect(document.querySelector(`[${PRESS_ATTRIBUTE}]`)).toBeNull();
      pointer("pointerup", el);
    }
  });

  it("presses filled primary buttons without an opt-in attribute", () => {
    const send = document.getElementById("send")!;
    const confirm = document.getElementById("confirm")!;

    expect(find_press_target(send)).toBe(send);
    expect(find_press_target(confirm)).toBe(confirm);
    pointer("pointerdown", send);
    expect(send.getAttribute(PRESS_ATTRIBUTE)).toBe("down");
  });

  it("presses an opted-in message row but not the controls inside it", () => {
    const row = document.getElementById("row")!;

    expect(find_press_target(document.getElementById("row_subject"))).toBe(row);
    expect(find_press_target(document.getElementById("row_select"))).toBeNull();
  });

  it("presses row actions but not their strip or hidden actions", () => {
    expect(find_press_target(document.getElementById("strip_gap"))).toBeNull();
    expect(find_press_target(document.getElementById("strip_action"))).toBe(
      document.getElementById("strip_action"),
    );
    expect(
      find_press_target(document.getElementById("hidden_action")),
    ).toBeNull();
  });

  it("grows the ripple from the press point to cover the target", () => {
    const g = ripple_geometry(200, 40, 30, 10);

    expect([g.from_x, g.from_y, g.to_x, g.to_y]).toEqual([30, 10, 100, 20]);
    expect(g.from_r).toBeCloseTo(20);
    expect(g.to_r * 0.65).toBeGreaterThanOrEqual(Math.hypot(100, 20) - 0.001);
  });

  it("refits the ripple when the pressed control resizes", () => {
    set_rect(button, 0, 0, 200, 40);
    pointer("pointerdown", button, "mouse", 20, 10);

    expect(button.style.getPropertyValue("--aster-ripple-to-x")).toBe("100px");
    set_rect(button, 0, 0, 400, 120);
    vi.advanceTimersByTime(32);
    const expected = ripple_geometry(400, 120, 40, 30);

    expect(button.style.getPropertyValue("--aster-ripple-to-x")).toBe("200px");
    expect(button.style.getPropertyValue("--aster-ripple-to-y")).toBe("60px");
    expect(button.style.getPropertyValue("--aster-ripple-from-x")).toBe("40px");
    expect(
      parseFloat(button.style.getPropertyValue("--aster-ripple-to-r")),
    ).toBeCloseTo(expected.to_r, 0);
    pointer("pointerup", button, "mouse", 20, 10);
    vi.advanceTimersByTime(PRESS_MIN_HOLD_MS + PRESS_RELEASE_MS + 32);
    expect(button.hasAttribute(PRESS_ATTRIBUTE)).toBe(false);
    expect(button.style.getPropertyValue("--aster-ripple-to-r")).toBe("");
  });

  it("refits the gradient overlay ripple when its owner grows", () => {
    const grad = document.getElementById("grad")!;
    const overlay_r = () =>
      parseFloat(
        (
          document.querySelector(".aster_press_overlay") as HTMLElement
        ).style.getPropertyValue("--aster-ripple-to-r"),
      );

    grad.style.backgroundImage = "url(a.png)";
    set_rect(grad, 0, 0, 100, 40);
    pointer("pointerdown", grad, "mouse", 10, 10);
    const before = overlay_r();

    set_rect(grad, 0, -10, 100, 60);
    vi.advanceTimersByTime(32);
    expect(overlay_r()).toBeGreaterThan(before);
    expect(overlay_r() * 0.65).toBeGreaterThanOrEqual(Math.hypot(50, 30) - 0.1);
  });

  it("starts keyboard ripples at the center and clamps stray points", () => {
    const centered = ripple_geometry(40, 40, null, null);
    const clamped = ripple_geometry(40, 40, -5, 90);

    expect([centered.from_x, centered.from_y]).toEqual([20, 20]);
    expect([clamped.from_x, clamped.from_y]).toEqual([0, 40]);
  });

  it("maps the ripple to a translate and scale from the press point", () => {
    const g = ripple_geometry(200, 40, 30, 10);
    const motion = ripple_motion(g);

    expect([motion.dx, motion.dy]).toEqual([-70, -10]);
    expect(motion.scale).toBeCloseTo(g.from_r / g.to_r);
    expect(motion.scale).toBeGreaterThan(0);
    expect(motion.scale).toBeLessThan(1);
  });
});
