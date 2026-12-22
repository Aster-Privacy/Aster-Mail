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
import type { SieveFolderLookup } from "./compiler";
import type { TranslationKey } from "@/lib/i18n";

import {
  rule_custom_folders,
  rule_system_folders,
  type RuleSystemFolderType,
} from "@/components/mail_rules/rule_folders";
import {
  MAX_FOLDER_DEPTH,
  build_folder_tree,
  type DecryptedFolder,
  type FolderTreeNode,
} from "@/hooks/use_folders/tree";

const SYSTEM_FOLDER_NAMES: Record<RuleSystemFolderType, string[]> = {
  inbox: ["INBOX"],
  archive: ["Archive"],
  spam: ["Junk", "Spam"],
  trash: ["Trash"],
};

const MAX_FOLDER_NAME_LENGTH = 100;

export const HIDDEN_CHARACTERS = /[\p{Cc}\u202A-\u202E\u2066-\u2069]/gu;

const CLOSED_FOLDERS: { name: string; label_key: TranslationKey }[] = [
  { name: "Sent", label_key: "mail.sent" },
  { name: "Drafts", label_key: "mail.drafts" },
];

export interface SieveFolderDirectory {
  lookup: (name: string) => SieveFolderLookup;
  path_of: (token: string) => string | null;
  export_name: (token: string) => string | null;
  suggest: (name: string, saved_token?: string) => string | null;
}

function fold(name: string): string {
  return name.normalize("NFC").toLowerCase();
}

function is_possible_path(name: string): boolean {
  const segments = name.split("/");

  return (
    name.search(HIDDEN_CHARACTERS) === -1 &&
    segments.length <= MAX_FOLDER_DEPTH &&
    segments.every(
      (segment) =>
        segment.length > 0 &&
        segment.length <= MAX_FOLDER_NAME_LENGTH &&
        segment.trim() === segment,
    )
  );
}

export function build_folder_directory(
  folders: DecryptedFolder[],
  label_names: string[],
  t: (key: TranslationKey) => string,
): SieveFolderDirectory {
  const custom: { path: string; name: string; token: string }[] = [];
  const visit = (nodes: FolderTreeNode[], prefix: string) => {
    for (const { folder, children } of nodes) {
      const path = `${prefix}${folder.name}`;

      custom.push({ path, name: folder.name, token: folder.folder_token });
      visit(children, `${path}/`);
    }
  };

  visit(build_folder_tree(rule_custom_folders(folders)), "");

  const system = rule_system_folders(folders).map(
    ({ folder, system_type, label_key }) => ({
      token: folder.folder_token,
      names: [...SYSTEM_FOLDER_NAMES[system_type], t(label_key)],
    }),
  );
  const closed = new Set(
    CLOSED_FOLDERS.flatMap(({ name, label_key }) => [
      fold(name),
      fold(t(label_key)),
    ]),
  );
  const labels = new Set(label_names.map(fold));

  const has_reserved_parent = (name: string) => {
    const parent = fold(name.split("/")[0]);

    return (
      name.includes("/") &&
      !custom.some((f) => fold(f.path) === parent) &&
      (closed.has(parent) ||
        system.some((f) => f.names.some((entry) => fold(entry) === parent)))
    );
  };

  const lookup = (name: string): SieveFolderLookup => {
    if (!name.trim()) return { kind: "missing" };
    const exact_name = name.normalize("NFC");
    const folded = fold(name);
    const exact = custom.filter((f) => f.path.normalize("NFC") === exact_name);
    const matches =
      exact.length > 0 ? exact : custom.filter((f) => fold(f.path) === folded);

    if (matches.length > 1) return { kind: "ambiguous" };
    if (matches.length === 1) {
      return { kind: "folder", token: matches[0].token };
    }
    const system_folder = system.find((f) =>
      f.names.some((candidate) => fold(candidate) === folded),
    );

    if (system_folder) return { kind: "folder", token: system_folder.token };
    if (closed.has(folded)) return { kind: "not_allowed" };
    if (labels.has(folded)) return { kind: "label" };
    if (!is_possible_path(name) || has_reserved_parent(name)) {
      return { kind: "not_allowed" };
    }

    return { kind: "missing" };
  };

  const path_of = (token: string) =>
    custom.find((f) => f.token === token)?.path ??
    system.find((f) => f.token === token)?.names[0] ??
    null;

  return {
    lookup,
    path_of,
    export_name: (token) => {
      const path = path_of(token);

      if (path === null) return null;
      const found = lookup(path);

      return found.kind === "folder" && found.token === token ? path : null;
    },
    suggest: (name, saved_token) => {
      const renamed = saved_token ? path_of(saved_token) : null;

      if (renamed !== null) return renamed;
      const folded = fold(name);
      const nested = custom.filter((f) => fold(f.name) === folded);

      return nested.length === 1 ? nested[0].path : null;
    },
  };
}
