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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { copy_pending_text } from "@/utils/copy_text";

class FakeClipboardItem {
  constructor(readonly items: Record<string, Promise<Blob>>) {}
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

describe("copy_pending_text", () => {
  let write: ReturnType<typeof vi.fn>;
  let write_text: ReturnType<typeof vi.fn>;
  let written: string | null;

  beforeEach(() => {
    written = null;
    write = vi.fn(async (items: FakeClipboardItem[]) => {
      const blob = await items[0].items["text/plain"];

      written = await blob.text();
    });
    write_text = vi.fn(async () => {
      throw new Error("not allowed after the tap");
    });
    vi.stubGlobal("ClipboardItem", FakeClipboardItem);
    vi.stubGlobal("navigator", {
      clipboard: { write, writeText: write_text },
    });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("starts the clipboard write before the value arrives", async () => {
    const pending = deferred<string | null>();
    const copied = copy_pending_text(pending.promise);

    expect(write).toHaveBeenCalledTimes(1);

    pending.resolve("https://example.test/join/abc");

    expect(await copied).toBe(true);
    expect(written).toBe("https://example.test/join/abc");
    expect(write_text).not.toHaveBeenCalled();
  });

  it("reports a failure when the value never arrives", async () => {
    expect(await copy_pending_text(Promise.resolve(null))).toBe(false);
  });

  it("falls back to a plain text write when items are not supported", async () => {
    vi.stubGlobal("ClipboardItem", undefined);
    write_text.mockResolvedValue(undefined);

    expect(await copy_pending_text(Promise.resolve("plain"))).toBe(true);
    expect(write_text).toHaveBeenCalledWith("plain");
  });
});
