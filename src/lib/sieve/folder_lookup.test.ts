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
import type { DecryptedFolder } from "@/hooks/use_folders/tree";

import { describe, expect, it } from "vitest";

import { build_folder_directory } from "./folder_lookup";

const t = (key: string) =>
  ({
    "mail.inbox": "Posteingang",
    "mail.archive": "Archiv",
    "mail.spam": "Spamordner",
    "mail.trash": "Papierkorb",
    "mail.sent": "Gesendet",
    "mail.drafts": "Entwürfe",
  })[key] ?? key;

function folder(
  name: string,
  parent_token?: string,
  folder_type = "folder",
): DecryptedFolder {
  return {
    id: name,
    folder_token: `t_${parent_token ?? ""}_${name}`,
    name,
    is_system: folder_type !== "folder",
    is_locked: false,
    folder_type,
    is_password_protected: false,
    password_set: false,
    sort_order: 0,
    parent_token,
    created_at: "",
    updated_at: "",
  };
}

const work = folder("Work");
const nested = folder("Invoices", work.folder_token);
const folders = [
  folder("inbox", undefined, "inbox"),
  folder("archive", undefined, "archive"),
  folder("spam", undefined, "spam"),
  folder("trash", undefined, "trash"),
  work,
  nested,
];
const directory = build_folder_directory(folders, ["Friends"], t);

describe("folder lookup", () => {
  it.each([
    ["Work", work.folder_token],
    ["work", work.folder_token],
    ["Work/Invoices", nested.folder_token],
    ["Archive", folders[1].folder_token],
    ["archiv", folders[1].folder_token],
    ["Junk", folders[2].folder_token],
    ["Papierkorb", folders[3].folder_token],
  ])("finds %s", (name, token) => {
    expect(directory.lookup(name)).toEqual({ kind: "folder", token });
  });

  it.each([
    ["Invoices", "missing"],
    ["New", "missing"],
    ["", "missing"],
    ["friends", "label"],
    ["Sent", "not_allowed"],
    ["Gesendet", "not_allowed"],
    ["Archive/2024", "not_allowed"],
    ["Work//x", "not_allowed"],
    [" Padded", "not_allowed"],
  ])("answers %s with %s", (name, kind) => {
    expect(directory.lookup(name)).toEqual({ kind });
  });

  it("refuses a name that two folders share", () => {
    const upper = folder("NEWS");
    const lower = folder("news");
    const shared = build_folder_directory([upper, lower], [], t);

    expect(shared.lookup("News")).toEqual({ kind: "ambiguous" });
    expect(shared.lookup("news")).toEqual({
      kind: "folder",
      token: lower.folder_token,
    });
  });

  it("suggests the nested path and the new name of a renamed folder", () => {
    expect(directory.suggest("invoices")).toBe("Work/Invoices");
    expect(directory.suggest("Old name", work.folder_token)).toBe("Work");
    expect(directory.suggest("Nothing")).toBeNull();
  });

  it("exports a folder only under a name that leads back to it", () => {
    expect(directory.export_name(nested.folder_token)).toBe("Work/Invoices");
    expect(directory.export_name("gone")).toBeNull();
    const twin_a = folder("Same");
    const twin_b = { ...folder("Same"), id: "b", folder_token: "b" };
    const twins = build_folder_directory([twin_a, twin_b], [], t);

    expect(twins.export_name("b")).toBeNull();
  });
});
