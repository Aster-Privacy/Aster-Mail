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
function is_hidden(element: Element): boolean {
  for (let node: Element | null = element; node; node = node.parentElement) {
    if (node instanceof HTMLElement && node.style.display === "none") {
      return true;
    }
  }

  return !element.isConnected;
}

export interface LaneRowViewport {
  cover: (element: Element) => void;
  uncover: (element: Element) => void;
  set_focus: (focused: boolean) => void;
  restore: () => void;
}

export function stage_lane_row_viewport(): LaneRowViewport {
  const scope = globalThis as { IntersectionObserver?: unknown };
  const prior_observer = scope.IntersectionObserver;
  const prior_from_point = Object.getOwnPropertyDescriptor(
    document,
    "elementFromPoint",
  );
  const prior_has_focus = Object.getOwnPropertyDescriptor(document, "hasFocus");
  const prior_rect = Element.prototype.getBoundingClientRect;
  const slots = new WeakMap<Element, number>();
  const placed: Element[] = [];
  const covered = new Set<Element>();
  let focused = true;

  const slot_of = (element: Element): number => {
    let slot = slots.get(element);

    if (slot === undefined) {
      slot = placed.length;
      slots.set(element, slot);
      placed.push(element);
    }

    return slot;
  };

  Element.prototype.getBoundingClientRect = function rect(this: Element) {
    if (!this.hasAttribute("data-lane-drop")) return prior_rect.call(this);

    const left = slot_of(this) * 20;

    return {
      x: left,
      y: 0,
      left,
      top: 0,
      right: left + 10,
      bottom: 10,
      width: 10,
      height: 10,
      toJSON: () => ({}),
    } as DOMRect;
  };

  scope.IntersectionObserver = class {
    private readonly callback: IntersectionObserverCallback;

    constructor(callback: IntersectionObserverCallback) {
      this.callback = callback;
    }

    observe(target: Element) {
      const visible = !is_hidden(target);

      this.callback(
        [
          {
            target,
            isIntersecting: visible,
            intersectionRatio: visible ? 1 : 0,
          } as IntersectionObserverEntry,
        ],
        this as unknown as IntersectionObserver,
      );
    }

    unobserve() {}

    disconnect() {}

    takeRecords() {
      return [];
    }
  };

  Object.defineProperty(document, "elementFromPoint", {
    configurable: true,
    value: (x: number) => {
      const element = placed[Math.floor(x / 20)];

      if (!element || covered.has(element) || is_hidden(element)) {
        return document.body;
      }

      return element.firstElementChild ?? element;
    },
  });
  Object.defineProperty(document, "hasFocus", {
    configurable: true,
    value: () => focused,
  });

  return {
    cover: (element) => {
      covered.add(element);
    },
    uncover: (element) => {
      covered.delete(element);
    },
    set_focus: (next) => {
      focused = next;
    },
    restore: () => {
      Element.prototype.getBoundingClientRect = prior_rect;
      scope.IntersectionObserver = prior_observer;
      if (prior_from_point) {
        Object.defineProperty(document, "elementFromPoint", prior_from_point);
      } else {
        delete (document as { elementFromPoint?: unknown }).elementFromPoint;
      }
      if (prior_has_focus) {
        Object.defineProperty(document, "hasFocus", prior_has_focus);
      } else {
        delete (document as { hasFocus?: unknown }).hasFocus;
      }
    },
  };
}
