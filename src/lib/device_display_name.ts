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

const DEVICE_TYPE_LABELS: ReadonlyMap<string, TranslationKey> = new Map([
  ["desktop", "settings.device_type_desktop"],
  ["bridge", "settings.bridge"],
  ["mobile", "settings.device_type_mobile"],
  ["web", "settings.device_type_web"],
]);

export function device_display_name(
  device_type: string | null | undefined,
  t: (key: TranslationKey) => string,
): string {
  const name = (device_type ?? "").trim();

  if (!name) return t("common.unknown");

  const label_key = DEVICE_TYPE_LABELS.get(name.toLowerCase());

  return label_key ? t(label_key) : name;
}
