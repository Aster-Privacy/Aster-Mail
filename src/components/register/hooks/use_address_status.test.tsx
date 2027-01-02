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

import { use_address_status } from "./use_address_status";

const check = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/auth", () => ({
  check_registration_availability: check,
}));

let root: Root;
let status = "";
const suggestion_counts = new Set<number>();

const Probe = ({ address, name }: { address: string; name: string }) => {
  const result = use_address_status(address, "aster.me", name);

  status = result.status;
  suggestion_counts.add(result.suggestions.length);

  return null;
};

const show = (address: string, name: string) =>
  act(async () => root.render(<Probe address={address} name={name} />));

beforeEach(() => {
  vi.useFakeTimers();
  check.mockReset().mockResolvedValue({ data: { available: true } });
  suggestion_counts.clear();
  root = createRoot(document.createElement("div"));
});

afterEach(async () => {
  await act(async () => root.unmount());
  vi.useRealTimers();
});

it("does not check the address again when only the display name changes", async () => {
  await show("lucas.findley", "Lucas");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(status).toBe("available");
  await show("lucas.findley", "Lucas Findley");
  expect(status).toBe("available");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(check).toHaveBeenCalledTimes(1);
});

it("gives every address of a valid length an answer", async () => {
  await show("scunthorpe", "");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(status).toBe("available");
});

it("never offers a reserved address", async () => {
  await show("te.st", "");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(status).toBe("taken");
  expect(check).not.toHaveBeenCalledWith("te.st", "aster.me");
});

it("shows every suggestion at the same time", async () => {
  check.mockImplementation(async (name: string) => ({
    data: { available: name !== "walter" },
  }));
  await show("walter", "Walter Jones");
  await act(async () => vi.advanceTimersByTimeAsync(3000));
  expect(status).toBe("taken");
  expect([...suggestion_counts]).toHaveLength(2);
  expect(Math.max(...suggestion_counts)).toBeGreaterThan(1);
});

it("stops asking after a few taken addresses", async () => {
  check.mockResolvedValue({ data: { available: false } });
  for (const address of ["anna", "bella", "clara", "diana", "elena", "fiona"]) {
    await show(address, "");
    await act(async () => vi.advanceTimersByTimeAsync(800));
  }
  expect(check.mock.calls.length).toBeLessThanOrEqual(7);
  await show("greta", "");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  await show("helena", "");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(check.mock.calls.length).toBeLessThanOrEqual(7);
  expect(status).toBe("idle");
});

it.each(["x", "ab", "a.b"])("says %s is too short right away", async (name) => {
  await show(name, "");
  expect(status).toBe("too_short");
  await act(async () => vi.advanceTimersByTimeAsync(800));
  expect(check).not.toHaveBeenCalled();
});

it("says nothing about an empty address", async () => {
  await show("", "");
  expect(status).toBe("idle");
});
