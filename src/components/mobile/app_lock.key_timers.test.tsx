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
import { describe, it, expect, vi, afterEach } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";

import { WebPinOverlay } from "./app_lock";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

vi.mock("@/provider", () => ({ use_should_reduce_motion: () => true }));

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

describe("pin overlay key press timers", () => {
  it.each(["1", "Backspace", "Enter"])(
    "leaves no timer behind after unmount when %s was pressed",
    async (key) => {
      vi.useFakeTimers();
      const container = document.createElement("div");

      document.body.appendChild(container);
      const root = createRoot(container);

      await act(async () => {
        root.render(
          <WebPinOverlay
            reduce_motion
            account_id="acct-1"
            digits={4}
            on_sign_out={() => undefined}
            on_unlock={() => undefined}
            pin_type="numeric"
            t={(name) => name}
          />,
        );
      });
      const before = vi.getTimerCount();

      await act(async () => {
        window.dispatchEvent(new KeyboardEvent("keydown", { key }));
      });

      expect(vi.getTimerCount()).toBeGreaterThan(before);

      await act(async () => root.unmount());

      expect(vi.getTimerCount()).toBe(before);
    },
  );
});
