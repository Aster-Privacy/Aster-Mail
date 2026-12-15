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
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const src_root = resolve(process.cwd(), "src");

function list_sources(): string[] {
  return readdirSync(src_root, { recursive: true, encoding: "utf8" })
    .filter((path) => path.endsWith(".tsx") && !path.includes(".test."))
    .map((path) => join(src_root, path));
}

function read_mounts(): { path: string; tag: string }[] {
  return list_sources().flatMap((path) => {
    const source = readFileSync(path, "utf8");

    return (source.match(/<RecipientIdentityNotice\b[\s\S]*?\/>/g) ?? []).map(
      (tag) => ({ path, tag }),
    );
  });
}

function read_source(path: string): string {
  return readFileSync(resolve(process.cwd(), path), "utf8");
}

describe("RecipientIdentityNotice mounts", () => {
  it("passes the send state at every mount", () => {
    const mounts = read_mounts();

    expect(mounts.length).toBeGreaterThanOrEqual(6);
    for (const { path, tag } of mounts) {
      expect({ path, has_prop: /\bis_sending=/.test(tag) }).toEqual({
        path,
        has_prop: true,
      });
    }
  });

  it("treats a scheduled send as sending at every mount", () => {
    for (const { path, tag } of read_mounts()) {
      const value = tag.match(/\bis_sending=\{([\s\S]*?)\}\s/)?.[1] ?? "";
      const passes_through = value.trim() === "is_sending";

      expect({
        path,
        covers_scheduling: passes_through || value.includes("is_scheduling"),
      }).toEqual({ path, covers_scheduling: true });
    }
  });

  it.each([
    ["src/components/modals/forward_modal.tsx", "<ForwardHeader"],
    ["src/components/modals/reply_modal.tsx", "<ReplyHeader"],
  ])("%s passes the send and schedule state to its header", (path, tag) => {
    const source = read_source(path);
    const header = source.slice(source.indexOf(tag));

    expect(header.slice(0, header.indexOf("/>"))).toContain(
      "is_sending={modal.is_sending || modal.is_scheduling}",
    );
  });
});
