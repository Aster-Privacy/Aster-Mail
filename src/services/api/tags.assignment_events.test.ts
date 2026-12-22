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

const post = vi.fn();
const del = vi.fn();

vi.mock("./client", () => ({
  api_client: {
    post: (...args: unknown[]) => post(...args),
    delete: (...args: unknown[]) => del(...args),
    put: vi.fn(),
    get: vi.fn(),
  },
}));

import {
  add_tag_to_item,
  remove_tag_from_item,
  bulk_add_tag,
  bulk_remove_tag,
  on_tag_assignments_changed,
} from "./tags";

const listener = vi.fn();
let unsubscribe: () => void;

const actions: [string, () => Promise<unknown>][] = [
  ["add_tag_to_item", () => add_tag_to_item("a", { tag_token: "work" })],
  ["remove_tag_from_item", () => remove_tag_from_item("a", "work")],
  ["bulk_add_tag", () => bulk_add_tag(["a", "b"], "work")],
  ["bulk_remove_tag", () => bulk_remove_tag(["a", "b"], "work")],
];

beforeEach(() => {
  listener.mockReset();
  post.mockReset();
  del.mockReset();
  unsubscribe = on_tag_assignments_changed(listener);
});

afterEach(() => unsubscribe());

describe("label assignment listeners", () => {
  it.each(actions)("tells listeners after %s succeeds", async (_name, run) => {
    post.mockResolvedValue({ data: { status: "ok", affected: 2 } });
    del.mockResolvedValue({ data: { status: "ok" } });

    const response = (await run()) as { data: { status: string } };

    expect(response.data.status).toBe("ok");
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it.each(actions)("stays quiet when %s fails", async (_name, run) => {
    post.mockResolvedValue({ error: "offline" });
    del.mockResolvedValue({ error: "offline" });

    await run();

    expect(listener).not.toHaveBeenCalled();
  });

  it("stops after unsubscribing", async () => {
    unsubscribe();
    del.mockResolvedValue({ data: { status: "ok" } });
    await remove_tag_from_item("a", "work");

    expect(listener).not.toHaveBeenCalled();
  });
});
