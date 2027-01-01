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

import { use_submit_when_ready } from "./use_submit_when_ready";

const on_submit = vi.fn();
const on_timeout = vi.fn();
let root: Root;
let container: HTMLDivElement;

function Probe({ is_ready }: { is_ready: boolean }) {
  const { is_waiting, submit } = use_submit_when_ready({
    is_ready,
    on_submit,
    on_timeout,
  });

  return (
    <button type="button" onClick={submit}>
      {is_waiting ? "waiting" : "idle"}
    </button>
  );
}

function render(is_ready: boolean) {
  act(() => root.render(<Probe is_ready={is_ready} />));
}

function press() {
  act(() => container.querySelector("button")!.click());
}

describe("use_submit_when_ready", () => {
  beforeEach(() => {
    (
      globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    on_submit.mockClear();
    on_timeout.mockClear();
    container = document.createElement("div");
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    vi.useRealTimers();
  });

  it("submits at once when it is ready", () => {
    render(true);
    press();

    expect(on_submit).toHaveBeenCalledTimes(1);
    expect(container.textContent).toBe("idle");
  });

  it("keeps an early submit and sends it once when it is ready", () => {
    render(false);
    press();
    press();

    expect(on_submit).not.toHaveBeenCalled();
    expect(container.textContent).toBe("waiting");

    render(true);

    expect(on_submit).toHaveBeenCalledTimes(1);
    expect(container.textContent).toBe("idle");

    render(false);
    render(true);

    expect(on_submit).toHaveBeenCalledTimes(1);
  });

  it("gives up and reports it when it never gets ready", () => {
    render(false);
    press();
    act(() => vi.advanceTimersByTime(15000));

    expect(on_timeout).toHaveBeenCalledTimes(1);
    expect(container.textContent).toBe("idle");

    render(true);

    expect(on_submit).not.toHaveBeenCalled();
  });
});
