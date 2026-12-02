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

import { get_mail_item_folders } from "@/services/api/mail";
import { get_cached_folders } from "@/hooks/use_folders/cache";

export async function resolve_destination_folder_token(
  ids: string[],
): Promise<string | null> {
  if (ids.length === 0) return null;

  try {
    const response = await get_mail_item_folders(ids[0]);
    const known = new Set(get_cached_folders().map((f) => f.folder_token));
    const labels = response.data?.labels ?? [];

    return labels.find((token) => known.has(token)) ?? labels[0] ?? null;
  } catch {
    return null;
  }
}

export function move_destination_message(
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
  folder_token: string | null | undefined,
  name_lookup?: (token: string) => string | undefined,
): string {
  if (!folder_token) return t("common.moved_to_inbox_toast");

  const name =
    name_lookup?.(folder_token) ||
    get_cached_folders().find((f) => f.folder_token === folder_token)?.name ||
    t("common.folder_fallback");

  return t("common.moved_to_folder", { folder: name });
}
