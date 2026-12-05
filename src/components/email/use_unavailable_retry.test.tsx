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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { createElement, act } from "react";
import { createRoot, type Root } from "react-dom/client";

const h = vi.hoisted(() => ({ emit_refresh_requested: vi.fn() }));

vi.mock("@/hooks/mail_events", () => ({
  emit_refresh_requested: h.emit_refresh_requested,
}));

const { use_unavailable_retry, reset_unavailable_retries } =
  await import("@/components/email/use_unavailable_retry");

function Row({ id, unavailable }: { id: string; unavailable: boolean }) {
  use_unavailable_retry(id, unavailable);

  return null;
}

function mount(rows: Array<{ id: string; unavailable: boolean }>): Root {
  let root!: Root;

  act(() => {
    root = createRoot(document.createElement("div"));
    render(root, rows);
  });

  return root;
}

function render(root: Root, rows: Array<{ id: string; unavailable: boolean }>) {
  root.render(
    createElement(
      "div",
      null,
      rows.map((row) => createElement(Row, { key: row.id, ...row })),
    ),
  );
}

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe("retrying messages that could not be loaded", () => {
  beforeEach(() => {
    (
      globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
    reset_unavailable_retries();
    h.emit_refresh_requested.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("asks for one refresh for all unavailable rows, then backs off and stops", () => {
    const root = mount([
      { id: "a", unavailable: true },
      { id: "b", unavailable: true },
    ]);

    advance(3000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(1);
    advance(10000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(2);
    advance(30000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(3);
    advance(600000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(3);

    act(() => root.unmount());
  });

  it("stops once the row loads", () => {
    const root = mount([{ id: "a", unavailable: true }]);

    act(() => render(root, [{ id: "a", unavailable: false }]));
    advance(600000);

    expect(h.emit_refresh_requested).not.toHaveBeenCalled();

    act(() => root.unmount());
  });

  it("does not start over when the row is mounted again", () => {
    const first = mount([{ id: "a", unavailable: true }]);

    advance(3000);
    advance(10000);
    advance(30000);
    act(() => first.unmount());

    const second = mount([{ id: "a", unavailable: true }]);

    advance(600000);
    expect(h.emit_refresh_requested).toHaveBeenCalledTimes(3);

    act(() => second.unmount());
  });

  it("cancels the pending retry when the row goes away", () => {
    const root = mount([{ id: "a", unavailable: true }]);

    act(() => root.unmount());
    advance(600000);

    expect(h.emit_refresh_requested).not.toHaveBeenCalled();
  });
});
