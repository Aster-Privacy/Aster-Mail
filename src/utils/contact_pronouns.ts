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
import { clean_relation_text } from "@/utils/contact_relations";

export const MAX_PRONOUNS_LENGTH = 200;

export function clean_pronouns(raw: unknown): string | undefined {
  return clean_relation_text(raw, MAX_PRONOUNS_LENGTH) || undefined;
}

export function edited_pronouns(
  value: string | undefined,
  original: string | undefined,
): string | undefined {
  if (original?.trim() && value === original) return original;

  return clean_pronouns(value);
}
