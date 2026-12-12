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
import { describe, it, expect, beforeEach, vi } from "vitest";

const get = vi.fn();
const put = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: { get: (...args: unknown[]) => get(...args), put: (...args: unknown[]) => put(...args) },
}));

import {
  SENT_COPIES_PATH,
  clear_saves_sent_copies_cache,
  load_saves_sent_copies,
  peek_saves_sent_copies,
  sent_copy_expected,
  set_saves_sent_copies,
  subscribe_saves_sent_copies,
} from "./sent_copies";

describe("sent copies setting", () => {
  beforeEach(() => {
    get.mockReset();
    put.mockReset();
    clear_saves_sent_copies_cache();
  });

  it("reads the account setting from the server", async () => {
    get.mockResolvedValue({ data: { save_sent_copies: false } });

    expect(await load_saves_sent_copies()).toBe(false);
    expect(get).toHaveBeenCalledWith(SENT_COPIES_PATH);
    expect(peek_saves_sent_copies()).toBe(false);
  });

  it("keeps the last known value when the read fails", async () => {
    get.mockResolvedValueOnce({ data: { save_sent_copies: true } });
    await load_saves_sent_copies();
    get.mockRejectedValueOnce(new Error("offline"));

    expect(await load_saves_sent_copies()).toBe(true);
    expect(peek_saves_sent_copies()).toBe(true);
  });

  it("saves the new value and tells subscribers", async () => {
    get.mockResolvedValue({ data: { save_sent_copies: true } });
    await load_saves_sent_copies();
    put.mockResolvedValue({ data: { save_sent_copies: false } });
    const listener = vi.fn();
    const stop = subscribe_saves_sent_copies(listener);

    await set_saves_sent_copies(false);
    stop();

    expect(put).toHaveBeenCalledWith(SENT_COPIES_PATH, {
      save_sent_copies: false,
    });
    expect(peek_saves_sent_copies()).toBe(false);
    expect(listener).toHaveBeenCalled();
  });

  it("restores the previous value when the save fails", async () => {
    get.mockResolvedValue({ data: { save_sent_copies: true } });
    await load_saves_sent_copies();
    put.mockResolvedValue({ error: "nope" });

    await expect(set_saves_sent_copies(false)).rejects.toThrow();
    expect(peek_saves_sent_copies()).toBe(true);
  });

  it("ignores a read that finishes after a newer save", async () => {
    let finish_read: (value: unknown) => void = () => {};

    get.mockReturnValue(
      new Promise((resolve) => {
        finish_read = resolve;
      }),
    );
    put.mockResolvedValue({ data: { save_sent_copies: false } });

    const read = load_saves_sent_copies();

    await set_saves_sent_copies(false);
    finish_read({ data: { save_sent_copies: true } });
    await read;

    expect(peek_saves_sent_copies()).toBe(false);
  });

  it("forgets the value when the account changes", async () => {
    get.mockResolvedValue({ data: { save_sent_copies: false } });
    await load_saves_sent_copies();

    clear_saves_sent_copies_cache();

    expect(peek_saves_sent_copies()).toBeNull();
  });

  it("expects no sent copy only when the setting is off and none was returned", async () => {
    expect(sent_copy_expected(undefined)).toBe(true);

    get.mockResolvedValue({ data: { save_sent_copies: false } });
    await load_saves_sent_copies();

    expect(sent_copy_expected(undefined)).toBe(false);
    expect(sent_copy_expected(null)).toBe(false);
    expect(sent_copy_expected("temp_1")).toBe(false);
    expect(sent_copy_expected("2b0f6c9e-1d0e-4a57-9f53-2f1f8f0d1c11")).toBe(
      true,
    );
  });
});
