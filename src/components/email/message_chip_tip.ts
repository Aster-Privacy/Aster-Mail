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
import type { TranslationKey } from "@/lib/i18n/types";

export type MessageChipKind = "folder" | "label" | "system";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

type SystemFolder = "trash" | "spam" | "archive";

interface FolderFlags {
  is_trashed?: boolean;
  is_spam?: boolean;
  is_archived?: boolean;
}

export function message_chip_tip(
  t: Translate,
  kind: MessageChipKind | undefined,
  name: string,
): string | undefined {
  if (kind === "folder") return t("common.chip_folder_tip", { folder: name });
  if (kind === "label") return t("common.chip_label_tip", { label: name });
  if (kind === "system") return t("common.system_email_tip");

  return undefined;
}

function current_system_folder(flags: FolderFlags): SystemFolder | null {
  if (flags.is_trashed) return "trash";
  if (flags.is_spam) return "spam";
  if (flags.is_archived) return "archive";

  return null;
}

export function system_folder_chip_tip(
  t: Translate,
  folder: SystemFolder,
  flags: FolderFlags,
): string | undefined {
  if (current_system_folder(flags) !== folder) return undefined;

  return message_chip_tip(t, "folder", t(`mail.${folder}`));
}
