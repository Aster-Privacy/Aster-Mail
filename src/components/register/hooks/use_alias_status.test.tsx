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
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { use_alias_status } from "./use_alias_status";

const check = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/aliases/crud", () => ({
  check_alias_availability: check,
}));

let root: Root;
let status = "";

const Probe = ({ name, listed }: { name: string; listed: boolean }) => {
  status = use_alias_status(name, "aster.me", listed);

  return null;
};

const show = (name: string, listed = false) =>
  act(async () => root.render(<Probe listed={listed} name={name} />));

beforeEach(() => {
  vi.useFakeTimers();
  check.mockReset();
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

it.each([
  [{ data: { available: true } }, "available"],
  [{ data: { available: false } }, "taken"],
  [{ error: "slow down", status: 429 }, "idle"],
])("checks an alias while it is typed (%j)", async (response, expected) => {
  check.mockResolvedValue(response);
  await show("shop");
  expect(status).toBe("checking");
  await act(async () => vi.advanceTimersByTimeAsync(600));
  expect(status).toBe(expected);
});

it("ignores the answer for an older name", async () => {
  let answer = (_: unknown) => {};

  check.mockReturnValueOnce(new Promise((resolve) => (answer = resolve)));
  await show("shop");
  await act(async () => vi.advanceTimersByTimeAsync(600));
  await show("sh");
  await act(async () => answer({ data: { available: true } }));
  expect(status).toBe("too_short");
});

it("refuses an alias that is already on the list without asking", async () => {
  await show("shop", true);
  await act(async () => vi.advanceTimersByTimeAsync(600));
  expect(status).toBe("taken");
  expect(check).not.toHaveBeenCalled();
});
