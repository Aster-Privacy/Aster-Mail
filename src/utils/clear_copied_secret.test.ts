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
import { afterEach, describe, expect, it, vi } from "vitest";

import { clear_copied_secret } from "./clear_copied_secret";

describe("clear_copied_secret", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  async function run(
    current: string,
    permissions: unknown = { query: async () => ({ state: "granted" }) },
  ) {
    const read = vi.fn(async () => current);
    const write = vi.fn(async () => undefined);

    vi.useFakeTimers();
    vi.stubGlobal("navigator", {
      clipboard: { readText: read, writeText: write },
      permissions,
    });
    clear_copied_secret("secret");
    await vi.advanceTimersByTimeAsync(60_000);

    return { read, write };
  }

  it("clears a copied secret after a minute", async () => {
    expect((await run("secret")).write).toHaveBeenCalledWith("");
  });

  it("leaves a clipboard that holds something else", async () => {
    expect((await run("other")).write).not.toHaveBeenCalled();
  });

  it.each([
    ["the browser would ask", { query: async () => ({ state: "prompt" }) }],
    ["the browser can't say", {}],
    ["permissions are missing", null],
    [
      "the question isn't supported",
      { query: () => Promise.reject(new TypeError("clipboard-read")) },
    ],
  ])("never reads the clipboard when %s", async (_label, permissions) => {
    const { read, write } = await run("secret", permissions);

    expect(read).not.toHaveBeenCalled();
    expect(write).not.toHaveBeenCalled();
  });

  it("still clears in the desktop app without asking", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {});

    expect((await run("secret", null)).write).toHaveBeenCalledWith("");
  });
});
