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
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";

const contact_index = vi.hoisted(() => ({
  fresh: false,
  listeners: new Set<() => void>(),
  ensure: vi.fn(async () => new Map()),
}));

vi.mock("@/services/contact_email_index", () => ({
  ensure_contact_email_index: contact_index.ensure,
  is_contact_index_fresh: () => contact_index.fresh,
  subscribe_contact_index: (listener: () => void) => {
    contact_index.listeners.add(listener);

    return () => contact_index.listeners.delete(listener);
  },
}));

const { use_sender_trust_context } = await import("./use_sender_trust");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function Harness() {
  use_sender_trust_context();

  return null;
}

function notify() {
  contact_index.listeners.forEach((listener) => listener());
}

describe("use_sender_trust_context", () => {
  it("reloads contacts when they change while a list is open", () => {
    const root = createRoot(document.createElement("div"));

    act(() => root.render(<Harness />));
    expect(contact_index.ensure).toHaveBeenCalledTimes(1);

    notify();
    expect(contact_index.ensure).toHaveBeenCalledTimes(2);

    contact_index.fresh = true;
    notify();
    expect(contact_index.ensure).toHaveBeenCalledTimes(2);

    act(() => root.unmount());
    expect(contact_index.listeners.size).toBe(0);
  });
});
