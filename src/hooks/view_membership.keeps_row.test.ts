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
import { describe, it, expect } from "vitest";

import {
  archive_keeps_row,
  archive_source_folder,
  unarchive_keeps_row,
} from "./view_membership";

describe("archive_keeps_row", () => {
  it.each(["all", "starred", "snoozed", "sent", "tag-b", "alias-c"])(
    "keeps the row in %s",
    (view) => {
      expect(archive_keeps_row(view)).toBe(true);
    },
  );

  it.each(["inbox", "", "archive", "trash", "spam", "drafts", "folder-a"])(
    "removes the row in %s",
    (view) => {
      expect(archive_keeps_row(view)).toBe(false);
    },
  );
});

describe("archive_source_folder", () => {
  it("returns the folder token of a folder view", () => {
    expect(archive_source_folder("folder-a1b2")).toBe("a1b2");
  });

  it.each(["inbox", "all", "archive", "tag-a", "alias-a", "folder-"])(
    "returns null in %s",
    (view) => {
      expect(archive_source_folder(view)).toBeNull();
    },
  );
});

describe("unarchive_keeps_row", () => {
  it.each(["all", "starred", "folder-a", "tag-b", "inbox"])(
    "keeps the row in %s",
    (view) => {
      expect(unarchive_keeps_row(view)).toBe(true);
    },
  );

  it.each(["archive", "trash", "spam"])("removes the row in %s", (view) => {
    expect(unarchive_keeps_row(view)).toBe(false);
  });
});
